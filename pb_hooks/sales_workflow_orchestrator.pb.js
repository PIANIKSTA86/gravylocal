/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — sales_workflow_orchestrator.pb.js
 * Automatización Server-Side para el ciclo de vida:
 * Facturación ➔ Agenda de Cobros (CXC) ➔ Logística & Despachos ➔ Pedidos.
 */

onRecordCreateRequest((e) => {
  e.next();
  handleSalesInvoiceWorkflow(e.record);
}, "invoices");

onRecordUpdateRequest((e) => {
  e.next();
  handleSalesInvoiceWorkflow(e.record);
}, "invoices");

onRecordCreateRequest((e) => {
  e.next();
  handleDeliveryStatusChange(e.record);
}, "logistica_deliveries");

onRecordUpdateRequest((e) => {
  e.next();
  handleDeliveryStatusChange(e.record);
}, "logistica_deliveries");

onRecordDeleteRequest((e) => {
  const delivery = e.record;
  if (!delivery) {
    e.next();
    return;
  }

  const status = String(delivery.get("status") || "").toUpperCase();
  const billingStatus = String(delivery.get("billing_status") || "").toUpperCase();
  const invoiceId = delivery.get("invoice_id");

  if (status === "ENTREGADO") {
    throw new BadRequestError("No se puede eliminar un despacho que ya figura como ENTREGADO.");
  }
  if (billingStatus === "FACTURADO") {
    throw new BadRequestError("No se puede eliminar un despacho que ya fue FACTURADO.");
  }
  if (invoiceId) {
    try {
      const inv = $app.findRecordById("invoices", invoiceId);
      if (inv && String(inv.get("status") || "").toLowerCase() === "posted") {
        throw new BadRequestError("No se puede eliminar un despacho vinculado a una factura asentada.");
      }
    } catch (err) {
      if (err instanceof BadRequestError) throw err;
    }
  }

  // Recolectar todos los pedidos vinculados antes de eliminar
  const orderIds = collectOrderIdsForDelivery(delivery);

  e.next();

  // Recalcular estado de cada pedido afectado excluyendo el despacho eliminado
  for (let i = 0; i < orderIds.length; i++) {
    recalculateSalesOrderFulfillment(orderIds[i], delivery.id);
  }
}, "logistica_deliveries");

/**
 * Orquesta la integración al asentar o actualizar una factura de venta
 */
function handleSalesInvoiceWorkflow(invoice) {
  if (!invoice) return;

  const status = String(invoice.get("status") || "").toLowerCase();
  if (status === "voided" || status === "cancelled" || status === "draft") {
    const invoiceId = invoice.id;
    const deliveryId = invoice.get("delivery_id");
    const salesOrderId = invoice.get("sales_order_id");
    try {
      const refTag = `[INV:${invoiceId}]`;
      const existing = $app.findRecordsByFilter(
        "agenda_vencimientos",
        `description ~ '${refTag.replace(/'/g, "''")}'`,
        "",
        10,
        0
      );
      for (let i = 0; i < existing.length; i++) {
        if (existing[i].get("status") === "pendiente") {
          existing[i].set("status", "anulado");
          $app.save(existing[i]);
        }
      }
    } catch (_) {}
    if (deliveryId) {
      try {
        const delivery = $app.findRecordById("logistica_deliveries", deliveryId);
        if (delivery && delivery.get("invoice_id") === invoiceId) {
          delivery.set("invoice_id", "");
          delivery.set("billing_status", "PENDIENTE");
          $app.save(delivery);
        }
      } catch (_) {}
    }
    if (salesOrderId) {
      try {
        const order = $app.findRecordById("sales_orders", salesOrderId);
        if (order && order.get("invoice_id") === invoiceId) {
          order.set("invoice_id", "");
          order.set("status", "approved");
          order.set("fulfillment_status", "PENDIENTE");
          $app.save(order);
        }
      } catch (_) {}
    }
    return;
  }
  if (status !== "posted") return; // Solo procesar facturas asentadas

  const invoiceId = invoice.id;
  const number = invoice.get("number") || "FV";
  const date = invoice.get("date") || "";
  const dueDate = invoice.get("due_date") || date;
  const total = Number(invoice.get("payable_total") || invoice.get("total") || 0);
  const paymentMethod = String(invoice.get("payment_method") || "").toUpperCase();
  const paymentForm = String(invoice.get("payment_form") || "");
  const customerId = invoice.get("customer_id");
  const salesOrderId = invoice.get("sales_order_id");
  const deliveryId = invoice.get("delivery_id");
  const hasPendingDelivery = invoice.get("has_pending_delivery") === true;

  // 1. Obtener nombre del cliente
  let customerName = "Cliente";
  try {
    if (customerId) {
      const customer = $app.findRecordById("third_parties", customerId);
      customerName = customer.get("name") || "Cliente";
    }
  } catch (err) {
    console.log("[GRAVY-SALES-ORCHESTRATOR] Error al buscar cliente: " + err);
  }

  // 2. Determinar si es venta a crédito o con vencimiento diferido
  const isCredit = (
    paymentMethod === "CREDITO" ||
    paymentMethod === "CREDIT" ||
    paymentForm === "2" ||
    (dueDate && date && dueDate > date)
  );

  // 3. Sincronizar en Agenda de Cobros (CXC)
  if (isCredit && total > 0) {
    try {
      const refTag = `[INV:${invoiceId}]`;
      const existing = $app.findRecordsByFilter(
        "agenda_vencimientos",
        `description ~ '${invoiceId}'`,
        "",
        1,
        0
      );

      const title = `Cobro Fac. ${number} — ${customerName}`;
      const description = `${refTag} Cartera comercial de venta. Cliente: ${customerName}.`;

      if (existing && existing.length > 0) {
        const rec = existing[0];
        if (rec.get("amount") !== total || rec.get("due_date") !== dueDate || rec.get("title") !== title) {
          rec.set("amount", total);
          rec.set("due_date", dueDate);
          rec.set("title", title);
          rec.set("description", description);
          $app.save(rec);
          console.log("[GRAVY-SALES-ORCHESTRATOR] CXC actualizada en agenda para factura: " + number);
        }
      } else {
        const agendaCol = $app.findCollectionByNameOrId("agenda_vencimientos");
        const newAgenda = new Record(agendaCol, {
          type: "cxc_cliente",
          title: title,
          description: description,
          due_date: dueDate,
          amount: total,
          status: "pendiente",
          assigned_roles: JSON.stringify(["auxiliar", "contador", "admin"])
        });
        $app.save(newAgenda);
        console.log("[GRAVY-SALES-ORCHESTRATOR] CXC creada automáticamente en agenda para factura: " + number);
      }
    } catch (err) {
      console.log("[GRAVY-SALES-ORCHESTRATOR] Error al registrar CXC en agenda: " + err);
    }
  }

  // 4. Si la factura se generó a partir de un despacho existente, marcar despacho como FACTURADO
  if (deliveryId) {
    try {
      const delivery = $app.findRecordById("logistica_deliveries", deliveryId);
      let dChanged = false;
      if (delivery.get("invoice_id") !== invoiceId) {
        delivery.set("invoice_id", invoiceId);
        dChanged = true;
      }
      if (delivery.get("billing_status") !== "FACTURADO") {
        delivery.set("billing_status", "FACTURADO");
        dChanged = true;
      }
      if (dChanged) {
        $app.save(delivery);
        console.log("[GRAVY-SALES-ORCHESTRATOR] Despacho " + delivery.get("number") + " enlazado y marcado como FACTURADO.");
      }
    } catch (err) {
      console.log("[GRAVY-SALES-ORCHESTRATOR] Error al actualizar despacho desde factura: " + err);
    }
  }

  // 5. Si la factura proviene de un pedido, marcar pedido como FACTURADO / invoiced
  if (salesOrderId) {
    try {
      const order = $app.findRecordById("sales_orders", salesOrderId);
      let oChanged = false;
      if (order.get("invoice_id") !== invoiceId) {
        order.set("invoice_id", invoiceId);
        oChanged = true;
      }
      if (order.get("status") !== "invoiced") {
        order.set("status", "invoiced");
        oChanged = true;
      }
      if (order.get("fulfillment_status") !== "FACTURADO") {
        order.set("fulfillment_status", "FACTURADO");
        oChanged = true;
      }
      if (oChanged) {
        $app.save(order);
        console.log("[GRAVY-SALES-ORCHESTRATOR] Pedido " + order.get("number") + " actualizado a facturado.");
      }
    } catch (err) {
      console.log("[GRAVY-SALES-ORCHESTRATOR] Error al actualizar pedido desde factura: " + err);
    }
  }
}

/**
 * Recolecta todos los IDs de sales_orders vinculados a un despacho (cabecera y líneas)
 */
function collectOrderIdsForDelivery(delivery) {
  const idSet = {};
  if (!delivery) return [];

  const singleId = delivery.get("sales_order_id");
  if (singleId) idSet[singleId] = true;

  const multiIds = delivery.get("sales_order_ids");
  if (Array.isArray(multiIds)) {
    for (let i = 0; i < multiIds.length; i++) {
      if (multiIds[i]) idSet[multiIds[i]] = true;
    }
  } else if (typeof multiIds === "string" && multiIds) {
    idSet[multiIds] = true;
  }

  try {
    const lines = $app.findRecordsByFilter(
      "logistica_delivery_lines",
      `delivery_id = '${delivery.id}'`,
      "",
      500,
      0
    );
    for (let i = 0; i < lines.length; i++) {
      const oid = lines[i].get("sales_order_id");
      if (oid) idSet[oid] = true;
    }
  } catch (_) {}

  return Object.keys(idSet);
}

/**
 * Recalcula el fulfillment_status de un pedido según sus despachos activos
 */
function recalculateSalesOrderFulfillment(orderId, excludeDeliveryId) {
  if (!orderId) return;
  try {
    const ord = $app.findRecordById("sales_orders", orderId);
    if (!ord) return;

    if (String(ord.get("status") || "").toLowerCase() === "invoiced" || String(ord.get("fulfillment_status") || "").toUpperCase() === "FACTURADO") {
      return;
    }

    const orderLines = $app.findRecordsByFilter(
      "sales_order_lines",
      `sales_order_id = '${orderId}'`,
      "",
      500,
      0
    );

    let totalOrdered = 0;
    for (let i = 0; i < orderLines.length; i++) {
      const ln = orderLines[i];
      const qty = Number(ln.get("qty") || 0);
      if (qty <= 0) continue;
      let isService = false;
      const prodId = ln.get("product_id");
      if (prodId) {
        try {
          const prod = $app.findRecordById("products", prodId);
          if (prod && String(prod.get("type") || "").toUpperCase() === "SERVICIO") {
            isService = true;
          }
        } catch (_) {}
      }
      if (!isService) totalOrdered += qty;
    }

    // Buscar despachos activos vinculados a este pedido
    const deliveries = $app.findRecordsByFilter(
      "logistica_deliveries",
      `(sales_order_id = '${orderId}' || sales_order_ids ~ '${orderId}') && status != 'CANCELADO'`,
      "-created",
      200,
      0
    );

    const activeDeliveries = [];
    const activeDeliveryMap = {};
    for (let i = 0; i < deliveries.length; i++) {
      const d = deliveries[i];
      if (excludeDeliveryId && d.id === excludeDeliveryId) continue;
      activeDeliveries.push(d);
      activeDeliveryMap[d.id] = d;
    }

    let totalPlanned = 0;
    let totalDelivered = 0;

    if (activeDeliveries.length > 0) {
      let delLines = [];
      try {
        delLines = $app.findRecordsByFilter(
          "logistica_delivery_lines",
          `sales_order_id = '${orderId}'`,
          "",
          1000,
          0
        );
      } catch (_) {}

      if (delLines.length > 0) {
        for (let i = 0; i < delLines.length; i++) {
          const dl = delLines[i];
          const parentDel = activeDeliveryMap[dl.get("delivery_id")];
          if (!parentDel) continue;
          const qPlan = Number(dl.get("qty_planned") || 0);
          const qDeliv = String(parentDel.get("status") || "").toUpperCase() === "ENTREGADO"
            ? (Number(dl.get("qty_delivered") || 0) > 0 ? Number(dl.get("qty_delivered") || 0) : qPlan)
            : Number(dl.get("qty_delivered") || 0);
          totalPlanned += qPlan;
          totalDelivered += qDeliv;
        }
      } else {
        // Fallback para despachos antiguos sin sales_order_id en líneas
        const anyDelivered = activeDeliveries.some((d) => String(d.get("status") || "").toUpperCase() === "ENTREGADO");
        totalPlanned = totalOrdered;
        totalDelivered = anyDelivered ? totalOrdered : 0;
      }
    }

    let nextFulfillment = "PENDIENTE_ENTREGA";
    let hasPendingDelivery = activeDeliveries.length > 0;
    let nextDeliveryId = activeDeliveries.length > 0 ? activeDeliveries[0].id : "";

    if (totalOrdered > 0 && totalDelivered >= totalOrdered) {
      nextFulfillment = "ENTREGADO";
    } else if (totalDelivered > 0) {
      nextFulfillment = "PARCIAL_ENTREGADO";
    } else if (totalOrdered > 0 && totalPlanned >= totalOrdered) {
      nextFulfillment = "EN_DESPACHO";
    } else if (totalPlanned > 0) {
      nextFulfillment = "PARCIAL_DESPACHO";
    } else {
      nextFulfillment = "PENDIENTE_ENTREGA";
      hasPendingDelivery = false;
      nextDeliveryId = "";
    }

    ord.set("fulfillment_status", nextFulfillment);
    ord.set("has_pending_delivery", hasPendingDelivery);
    ord.set("delivery_id", nextDeliveryId);
    $app.save(ord);
  } catch (err) {
    console.log("[GRAVY-SALES-ORCHESTRATOR] Error al recalcular fulfillment de pedido " + orderId + ": " + err);
  }
}

/**
 * Orquesta la actualización de estados cuando un despacho se crea o cambia de estado
 */
function handleDeliveryStatusChange(delivery) {
  if (!delivery) return;

  const status = String(delivery.get("status") || "").toUpperCase();
  const invoiceId = delivery.get("invoice_id");

  if (status === "ENTREGADO") {
    // Actualizar factura si existe
    if (invoiceId) {
      try {
        const inv = $app.findRecordById("invoices", invoiceId);
        if (inv.get("delivery_fulfillment_status") !== "ENTREGADO") {
          inv.set("delivery_fulfillment_status", "ENTREGADO");
          $app.save(inv);
        }
      } catch (err) {
        console.log("[GRAVY-SALES-ORCHESTRATOR] Error al actualizar factura de entrega: " + err);
      }
    }

    // Marcar qty_delivered en sus líneas si aún está en 0
    try {
      const delLines = $app.findRecordsByFilter(
        "logistica_delivery_lines",
        `delivery_id = '${delivery.id}'`,
        "",
        500,
        0
      );
      for (let i = 0; i < delLines.length; i++) {
        const dl = delLines[i];
        const qPlan = Number(dl.get("qty_planned") || 0);
        const qDel = Number(dl.get("qty_delivered") || 0);
        if (qPlan > 0 && qDel <= 0) {
          dl.set("qty_delivered", qPlan);
          $app.save(dl);
        }
      }
    } catch (_) {}
  }

  // Recalcular todos los pedidos vinculados (single, multi o líneas)
  const orderIds = collectOrderIdsForDelivery(delivery);
  for (let i = 0; i < orderIds.length; i++) {
    recalculateSalesOrderFulfillment(orderIds[i], null);
  }
}

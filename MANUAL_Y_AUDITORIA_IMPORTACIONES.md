# Manual de Funciones Campo por Campo y Auditoría Multidisciplinaria — Módulo de Importaciones (GravyLocalTABS)

**Documento maestro de análisis técnico, funcional, UX/UI y contable-aduanero (Colombia)**  
**Alcance:** `frontend/src/modules/importaciones.ts` (9,111 líneas), colecciones `imports`, `import_lines`, `import_invoices`, `import_lot_configs`, `import_pallet_configs`, y sus extensiones en `products`, `transactions`, `tx_lines`, `inventory_lots`, `inventory_pallets`, `purchase_invoices` y `settings` (`pb_hooks/migrate_importaciones*.pb.js`, `pb_hooks/migrate_import_lot_configs.pb.js`, `pb_hooks/migrate_import_reopen.pb.js`, `pb_migrations/1784400000_*`, `pb_migrations/1784500000_*`).  
**Exclusión explícita:** Simulador de Preliquidaciones (`preliquidaciones.ts` / `import_simulations`).

---

## 1. Visión General y Arquitectura del Flujo Operativo

El Módulo de Importaciones gestiona el ciclo completo de compras internacionales desde la planeación hasta la capitalización en inventario y el control de tesorería, operando bajo dos metodologías contables configurables en `openImportSettingsModal`:
- **Modo Directo (`direct`):** Causación secuencial por etapas desde las pestañas del formulario de importación (`stage_expenses` → asientos en `transactions`/`tx_lines`).
- **Modo Inverso (`inverse`):** Los comprobantes contables se registran en Contabilidad marcando `is_import = true`, `import_id` e `import_concept`, y el módulo de importaciones lee y consolida dichos asientos en tiempo real (`linkedTxLines`).

### 1.1 Ciclo de Estados y Flujo Contable

```mermaid
flowchart LR
    P["planeacion<br/>(Borrador / OC)"] --> T["transito<br/>(Embarque B/L - AWB)"]
    T --> N["nacionalizacion<br/>(DIAN / Levante)"]
    N --> R["recibido<br/>(Capitalizado en Bodega)"]
    P --> A["anulado"]
    T --> A
    N --> A
    R -- "openReopenImportModal<br/>(Pre-Flight Stock OK)" --> P
```

### 1.2 Mapa de Colecciones del Módulo

| Colección | Propósito | Relación Principal | Migración / Hook Origen |
| :--- | :--- | :--- | :--- |
| `imports` | Expediente maestro de la importación (cabecera, totales, aduana, etapas) | `supplier_id` → `third_parties`, `user_id` → `users` | `migrate_importaciones.pb.js`, `migrate_importaciones_consolidadas.pb.js`, `migrate_import_reopen.pb.js`, `1784400000` |
| `import_lines` | Líneas de producto, FOB, arancel, pesos, cubicaje y manifiesto | `import_id` → `imports` (cascade), `product_id` → `products` | `migrate_importaciones.pb.js`, `migrate_importaciones_consolidadas.pb.js` |
| `import_invoices` | Facturas comerciales de proveedores en modo consolidado y `%` de distribución | `import_id` → `imports` (cascade), `supplier_id` → `third_parties` | `migrate_importaciones_consolidadas.pb.js` |
| `import_lot_configs` | Desglose multi-lote por línea de producto (lote, cantidad, fabricación, vencimiento) | `import_id` → `imports` (cascade), `import_line_id` → `import_lines` | `migrate_import_lot_configs.pb.js` |
| `import_pallet_configs` | Desglose heterogéneo de estibas/pallets WMS por línea | `import_id` → `imports` (cascade), `import_line_id` → `import_lines` | `migrate_importaciones_consolidadas.pb.js` |
| `inventory_lots` / `inventory_pallets` | Saldos físicos por lote y LPN creados al capitalizar (`recibido`) | `import_id` → `imports`, `warehouse_id` → `warehouses` | `migrate_importaciones_consolidadas.pb.js` |

---

## 2. Manual de Funciones Campo por Campo

> **Convención de Veredicto:**
> - **Conservar:** Campo esencial para la operación, contabilidad, aduana o WMS.
> - **Simplificar / Unificar:** Campo útil pero con inconsistencias de origen, formato o duplicidad parcial.
> - **Redundante (Candidato a Retiro):** Campo duplicado, legado sin uso activo, o reemplazado por una estructura moderna.

### 2.1 Colección `imports` — Cabecera y Datos Generales

| Campo BD (`imports`) | ID / Etiqueta UI | Tipo y Restricciones | Origen | Función Operativa y Reglas de Negocio | Impacto Contable / Aduanero / WMS | Veredicto |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `number` | `imp-number` ("Nro. Importación / Consecutivo") | `text`, requerido, índice único `idx_imports_number` | Auto (`import_consecutive`) o manual | Identificador único del expediente (ej. `IMP-000099`). Bloqueado (`readonly`) si ya existe `tx_fob_id`. | Determina la subcuenta PUC de tránsito esperada (ej. `146505099`) validada en `impUpdateTransitAccountInfo`. | **Conservar** |
| `is_consolidated` | `imp-is-consolidated` ("Importación Consolidada") | `bool`, opcional | Manual (switch) o deducido | Activa modo multi-proveedor: habilita tabla `import_invoices`, columna de factura en `import_lines` y quita obligatoriedad a `supplier_id`. | Permite causación FOB por factura comercial y distribución estricta por `%` al capitalizar. | **Conservar** |
| `supplier_id` | `imp-supplier-id` ("Proveedor Internacional Principal") | `relation` → `third_parties`, opcional en consolidado | Manual (picker dinámico) | Proveedor extranjero emisor (modo simple) o consolidador principal (modo consolidado). Obligatorio si `!is_consolidated`. | Tercero principal de la etapa FOB (`220505`) en modo directo simple. | **Conservar** |
| `forwarder_supplier_id` | *(Sin input en UI)* | `relation` → `third_parties`, opcional | No capturado en formulario | Creado en esquema consolidado; leído únicamente en `renderImportRow` (línea 385) como fallback visual si no hay `supplier_id`. | Ninguno (nunca se persiste desde `openImportForm`). | **Redundante** |
| `status` | `imp-status` ("Estado") | `select`: `planeacion`, `transito`, `nacionalizacion`, `recibido`, `anulado` | Manual (`planeacion`/`transito`/`nacionalizacion`) o acción | Controla ciclo de vida. En `nacionalizacion` o `recibido` exige peso/dimensiones `> 0` para productos `BIEN`. | `recibido` solo se asigna al capitalizar (`confirmFinalizarImportacion`). | **Conservar** |
| `incoterm` | `imp-incoterm` ("Incoterm") | `select`: `FOB`, `CIF`, `EXW`, `CFR`, `CIP`, `CPT`, `DAP`, `DPU`, `DDP`, `FAS`, `FCA` | Manual | Define términos de entrega pactados con el proveedor. | Informativo / documental en detalle y reporte ejecutivo DIAN. | **Conservar** |
| `currency` | `imp-currency` ("Divisa") | `select` requerido: `USD`, `COP`, `EUR`, `CNY` | Manual (default `USD`) | Divisa de negociación de la mercancía. Actualiza etiquetas de columnas FOB y etapas. | Base para conversión a COP junto con `exchange_rate`. | **Conservar** |
| `exchange_rate` | `imp-exchange-rate` ("Tasa Cambio Base (COP)") | `number`, requerido, `min: 0.0001` | Manual (default `4000.00`) | TRM comercial base de la operación. Botón "Replicar a rubros" la copia a etapas y `dian_trm`. | Multiplica el FOB de líneas en modo directo y sirve de fallback en cálculos de etapas. | **Conservar** |
| `notes` | `imp-notes` ("Notas / Comentarios") | `text`, opcional | Manual | Observaciones generales del expediente. | Informativo. | **Conservar** |
| `date_created` | *(Sin input; auto al crear)* | `text`, requerido | Automático (API) | Fecha de creación del expediente mostrada en tabla y detalle. | Trazabilidad administrativa. | **Conservar** |
| `user_id` | *(Sin input; auto al crear)* | `relation` → `users`, requerido | Automático (sesión) | Usuario creador del expediente. | Auditoría interna. | **Conservar** |
| `purchase_invoice_id` | *(Sin input en UI)* | `relation` → `purchase_invoices`, opcional | No capturado | Campo legado pensado para enlazar una factura de compra; la capitalización crea `transactions`, no `purchase_invoices`. | Ninguno en el flujo actual. | **Redundante** |

### 2.2 Colección `imports` — Logística de Embarque y Cumplimiento Aduanero (DIAN / VUCE)

| Campo BD (`imports`) | ID / Etiqueta UI | Tipo y Restricciones | Origen | Función Operativa y Reglas de Negocio | Impacto Contable / Aduanero / WMS | Veredicto |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `bl_awb` | `imp-bl-awb` ("B/L o AWB (Nro. Guía)") | `text`, opcional | Manual | Número de Conocimiento de Embarque marítimo o Guía Aérea. Usado en buscador del listado. | Soporte documental obligatorio en aduana colombiana (Decreto 1165/2019). | **Conservar** |
| `bl_document` | `file-bl-document` ("Documento B/L") | `file`, max 5 MB (`pdf`, `image/*`) | Manual (upload) | Adjunto digital del B/L o AWB. | Soporte de auditoría y carpeta de importación. | **Conservar** |
| `transport_type` | `imp-transport-type` ("Medio de Transporte") | `select`: `maritimo`, `aereo`, `terrestre`, `courier` | Manual | Define modalidad logística de transporte internacional. | Informativo en listado, detalle y reporte DIAN. | **Conservar** |
| `estimated_arrival` | `imp-estimated-arrival` ("Fecha Est. Llegada (ETA)") | `text` (UI `type="date"`) | Manual | Fecha estimada de arribo a puerto/aeropuerto. | Clave para seguimiento logístico y `eta_snapshot` en reservas comerciales. | **Conservar** |
| `vuce_registro_num` | `imp-vuce-registro` ("Nro. Registro/Licencia VUCE") | `text`, opcional | Manual | Número de registro o licencia previa ante Ventanilla Única de Comercio Exterior. | Cumplimiento regulatorio previo al embarque (Decreto 925/2013). | **Conservar** |
| `modalidad_importacion` | `imp-modalidad-importacion` ("Modalidad de Importación") | `select`: `ORDINARIA`, `FRANQUICIA`, `TEMPORAL_REEXP`, `TEMPORAL_PERF`, `ENSAMBLE`, `URGENTES` | Manual | Régimen aduanero declarado ante la DIAN. | Cumplimiento Decreto 1165/2019 (define tratamiento de tributos). | **Conservar** |
| `canal_inspeccion` | `imp-canal-inspeccion` ("Canal de Inspección") | `select`: `AUTOMATICO`, `DOCUMENTAL`, `FISICO`, `NO_INTRUSIVO` | Manual | Selectividad asignada por el sistema SIGLO XXI / MUISCA de la DIAN. | Trazabilidad aduanera y control de tiempos en puerto. | **Conservar** |
| `proration_method` | `imp-proration-method` ("Método de Prorrateo") | `select`: `FOB_VALUE`, `GROSS_WEIGHT`, `CUBIC_VOLUME` | Manual (default `FOB_VALUE`) | Define criterio de reparto de gastos (`totalExpensesToProrateCOP`) entre líneas: por valor FOB, peso bruto (Kg) o volumen ($m^3$). | Determina directamente el `unit_cost_cop` de cada SKU al capitalizar (NIIF/NIC 2). | **Conservar** |
| `dian_declaracion_num` | `imp-dian-declaracion` ("Nro. Formulario 500 (DIAN)") | `text`, opcional | Manual | Número de la Declaración de Importación (Formulario 500 DIAN). | Soporte fiscal para IVA descontable y costo fiscal de mercancía. | **Conservar** |
| `dian_declaracion_date` | `imp-dian-declaracion-date` ("Fecha de Aceptación") | `text` (UI `type="date"`) | Manual | Fecha de aceptación de la declaración en MUISCA. | Trazabilidad aduanera. | **Conservar** |
| `dian_levante_date` | `imp-dian-levante-date` ("Fecha de Levante") | `text` (UI `type="date"`) | Manual | Fecha de autorización de levante (nacionalización). | Marca habilitación legal para disposición de mercancía en territorio colombiano. | **Conservar** |
| `dian_trm` | `imp-dian-trm` ("TRM Oficial DIAN ($)") | `number`, `min: 0` | Manual | TRM semanal oficial fijada por la DIAN para liquidar tributos aduaneros. | **Hallazgo crítico:** Actualmente no se usa para calcular `arancel_amount` ni `iva_amount` (se usa `exchange_rate`). | **Conservar y corregir uso** |

### 2.3 Colección `imports` — Costos, Etapas (`stage_expenses`), Campos Legados y Reapertura

| Campo BD (`imports`) | ID / Etiqueta UI | Tipo y Restricciones | Origen | Función Operativa y Reglas de Negocio | Impacto Contable / Aduanero / WMS | Veredicto |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `stage_expenses` | Tablas de pestañas 2 a 7 (`imp-stage-*-lines-body`) | `json` (max 2 MB) | Manual (multi-línea por etapa) | Almacena array por etapa (`freight`, `insurance`, `customs`, `local_carrier`, `local_other`, `bank_fees`) con `{id, supplier_id, invoice_num, comment, amount, trm, tx_id}`. | Fuente primaria de costos en Modo Directo; soporta múltiples facturas/terceros por etapa. | **Conservar** |
| `fob_total` | `imp-fob-total` / `kpi-fob-usd` | `number`, `min: 0` | Calculado ($\sum qty \times fob\_price$) | Total FOB en divisa de compra. | Snapshot en cabecera. | **Simplificar** (calculable) |
| `arancel_total` | `stage-customs-arancel` / `lbl-res-arancel-cop` | `number`, `min: 0` | Calculado ($\sum arancel\_amount$) | Total aranceles en COP. | Snapshot en cabecera. | **Simplificar** |
| `total_gastos_cif` | `lbl-res-cif-cop` | `number`, `min: 0` | Calculado (Flete COP + Seguro COP) | Suma de flete y seguro internacional en COP. | Snapshot en cabecera. | **Simplificar** |
| `total_gastos_locales` | `lbl-res-locales-cop` | `number`, `min: 0` | Calculado | Suma de aduana + transporte local + otros + gastos bancarios en COP. | Snapshot en cabecera. | **Simplificar** |
| `total` | `lbl-res-total-cop` | `number`, `min: 0` | Calculado | Gran Total Landed Cost en COP (`FOB + gastos + arancel`). | Base para capitalización en bodega y saldo pendiente en Control de Pagos. | **Conservar** (snapshot oficial) |
| `freight_cost`, `insurance_cost`, `gastos_nacionalizacion`, `transporte_nacional`, `otros_gastos`, `bank_fees_cost` | Derivados de `stage_expenses` | `number`, `min: 0` | Calculado al guardar | Totales resumidos por etapa (en divisa o COP según etapa) derivados de `localStageExpenses`. | Solo usados como fallback en `viewImportDetail` si no hay `linkedTxLines` ni `stage_expenses`. | **Redundante** (duplican `stage_expenses`) |
| `freight_supplier_id`, `insurance_supplier_id`, `customs_supplier_id`, `local_carrier_id`, `local_other_supplier_id`, `bank_fees_supplier_id` | Derivados de `stage_expenses[0]` | `relation` → `third_parties` | Calculado al guardar | Guardan únicamente el primer tercero (`lines[0].supplier_id`) de cada etapa. Pierden terceros adicionales. | Compatibilidad legacy; insuficientes en etapas multi-factura. | **Redundante** |
| `freight_invoice_num`, `insurance_invoice_num`, `customs_invoice_num`, `local_carrier_invoice_num`, `local_other_invoice_num`, `bank_fees_invoice_num` | Derivados de `stage_expenses` | `text` | Calculado al guardar (concatenado con `, `) | Concatenan los números de factura de cada etapa. | Solo texto informativo legacy. | **Redundante** |
| `supplier_invoice_num` | `imp-supplier-invoice-num` ("Factura Nro") | `text` | Manual (solo modo simple) | Número de factura comercial del proveedor en importación no consolidada. | Referencia en causación FOB directa. | **Conservar** (en modo simple) |
| `tx_fob_id`, `tx_freight_id`, `tx_insurance_id`, `tx_customs_id`, `tx_local_carrier_id`, `tx_local_other_id`, `tx_bank_fees_id` | Botones "Asiento" en etapas | `relation` → `transactions` | Automático al causar | Enlace directo al comprobante contable único por etapa (modo directo legacy). | Superado por `stage_expenses[].tx_id` y `tx_lines.import_id` + `import_concept`. | **Redundante** (parcial; migrar a `tx_lines`) |
| `freight_exchange_rate`, `insurance_exchange_rate`, `customs_exchange_rate`, `local_carrier_trm`, `local_other_trm`, `bank_fees_trm` | Derivados de `stage_expenses[0].trm` | `number` | Calculado al guardar | Guardan la TRM de la primera línea de cada etapa. **Nota:** El frontend también envía `freight_trm`, `insurance_trm` y `customs_trm` que **no existen en el esquema PocketBase**. | Redundantes frente a `stage_expenses[].trm`. | **Redundante** |
| `capitalization_tx_id`, `capitalization_mov_id` | *(Interno)* | `text` | Automático al capitalizar | IDs del comprobante contable (`transactions`) y movimiento de inventario creados al finalizar. | Permiten reversión atómica en `openReopenImportModal`. | **Conservar** |
| `reopened_count`, `reopened_reason`, `reopened_at` | Banner "Importación Reabierta" / `openReopenImportModal` | `number`, `text`, `text` | Automático al reabrir / Manual (`reason`) | Auditoría de reaperturas y descapitalizaciones controladas. | Trazabilidad de control interno y revisoría fiscal. | **Conservar** |

---

### 2.4 Colección `import_lines` — Detalle de Mercancía por Ítem

| Campo BD (`import_lines`) | ID / Etiqueta UI | Tipo y Restricciones | Origen | Función Operativa y Reglas de Negocio | Impacto Contable / Aduanero / WMS | Veredicto |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `import_id` | *(Relación padre)* | `relation` → `imports`, requerido, cascadeDelete | Automático | Vincula la línea al expediente. | Integridad referencial. | **Conservar** |
| `product_id` | `impl-prod-id-${idx}` | `relation` → `products`, requerido | Manual (buscador o Excel) | Producto del catálogo. Dispara alertas de Visto Bueno (`visto_bueno_required`). | Define inventario destino y costo promedio al capitalizar. | **Conservar** |
| `supplier_id` | `impl-supplier-${idx}` | `relation` → `third_parties` | Automático desde `import_invoice_id` o cabecera | Proveedor de la línea en modo consolidado. | Redundante si ya existe `import_invoice_id` (que ya tiene `supplier_id`). | **Simplificar** |
| `import_invoice_id` | `impl-invoice-${idx}` ("Proveedor / Factura") | `relation` → `import_invoices` | Manual (select en consolidado) o Excel | Asocia la línea a una factura comercial específica en importaciones consolidadas. | Clave para calcular el FOB real por factura y la distribución estricta `%` al capitalizar. | **Conservar** |
| `qty` | `impl-qty-${idx}` ("Cant. Total & Unidad") | `number`, requerido, `min: 0.001` | Manual o Excel o sync desde Lotes/Estibas | Cantidad importada en la unidad base del producto (`DIAN_UNITS_MAP`). | Base de costo unitario, inventario y conciliación de lotes/estibas. | **Conservar** |
| `fob_price` | `impl-price-${idx}` ("P. FOB") | `number`, requerido, `min: 0` | Manual (sugerido de `cost_price / TRM`) o Excel | Precio unitario FOB en la divisa del expediente. | Base de valor FOB (`qty * fob_price`). | **Conservar** |
| `arancel_rate` | `impl-arancel-${idx}` ("Arancel %") | `number`, `min: 0` | Prellenado de `products.arancel_rate_default` o manual | Porcentaje de gravamen arancelario aplicado a la línea. | Calcula `arancel_amount`. | **Conservar** |
| `arancel_amount` | *(Calculado al guardar)* | `number`, `min: 0` | Calculado | Monto de arancel en COP. **Error normativo:** se calcula sobre `lineFOBCop` y no sobre CIF × `dian_trm`. | Se suma al costo capitalizable (`total_cop`). | **Conservar y corregir fórmula** |
| `iva_rate` | `impl-iva-${idx}` (input `hidden`) | `number`, `min: 0` | Prellenado de `products.iva_rate` (default `19`) | Tarifa de IVA del producto. No es editable en la tabla de líneas. | Base teórica de IVA. | **Simplificar** (hacer visible si se liquida IVA) |
| `iva_amount` | *(Calculado al guardar)* | `number`, `min: 0` | Calculado (`lineFOBCop * iva_rate / 100`) | **Hallazgo:** Calculado sobre FOB (no CIF + Arancel), no se muestra en UI ni se suma al resumen contable. | Actualmente sin consumidor contable real. | **Simplificar / Corregir o Retirar** |
| `prorated_cost` | *(Calculado al guardar)* | `number`, `min: 0` | Calculado (`factor * totalExpensesToProrateCOP`) | Gastos internacionales y locales asignados a la línea según `proration_method`. | Componente del costo capitalizable (NIC 2). | **Conservar** |
| `unit_cost_cop` | `impl-unit-cop-${idx}` ("P. FOB + Costo IMP (COP)") | `number`, `min: 0` | Calculado (`total_cop / qty`) | Costo unitario puesto en bodega (Landed Cost unitario). | Actualiza costo promedio ponderado en `products` e `inventory_lots`. | **Conservar** |
| `total_cop` | `impl-total-cop-${idx}` ("Total (COP)") | `number`, `min: 0` | Calculado (`lineFOBCop + prorated_cost + arancel_amount`) | Costo total capitalizable de la línea en COP. | Valor de entrada al inventario (`143501`). | **Conservar** |
| `posicion_arancelaria` | `impl-pos-arancel-${idx}` ("Partida arancelaria") | `text`, opcional | Prellenado de `products.posicion_arancelaria` o manual | Subpartida arancelaria Nandina / DIAN (ej. `6907.21.00`). | Obligatoria en Declaración de Importación y reporte ejecutivo. | **Conservar** |
| `pais_origen` | `impl-pais-origen-${idx}` (input `hidden`) | `text`, opcional | Prellenado de `products.pais_origen` | País de origen de la mercancía. Oculto en UI del formulario (solo visible en detalle/reporte). | Requerido para acuerdos comerciales / preferencias arancelarias. | **Conservar** (exponer si aplica TLC) |
| `certificado_origen_num` | `impl-cert-origen-${idx}` (input `hidden`) | `text`, opcional | Prellenado (vacío en creación; input `hidden` sin UI para editarlo) | Número de certificado de origen. **No existe control UI visible para digitarlo.** | Dead-field en UI actual. | **Redundante / Huérfano en UI** |
| `manifest_number` | `impl-manifest-num-${idx}` ("Nro. Manifiesto / Declaración") | `text`, opcional | Manual o Excel | Número de manifiesto o declaración asociado a la línea. | Soporte aduanero. | **Conservar** |
| `manifest_file` | `file-manifest-${idx}` ("Archivo PDF / Soporte") | `file`, max 5 MB | Manual (upload) | Soporte PDF/imagen por línea. | Archivo documental. | **Conservar** |
| `peso_neto_total` | `impl-peso-neto-${idx}` ("Peso Neto Tot (Kg)") | `number`, `min: 0` | Auto (`products.peso_neto * qty`) o manual | Peso neto total de la línea. Exigido `> 0` para `BIEN` al pasar a `nacionalizacion` o `recibido`. | Soporte aduanero / lista de empaque. | **Conservar** |
| `peso_bruto_total` | `impl-peso-bruto-${idx}` ("Peso Bruto Tot (Kg)") | `number`, `min: 0` | Auto (`products.peso_bruto * qty`), manual o sync desde Estibas | Peso bruto total de la línea. | Usado como divisor cuando `proration_method = GROSS_WEIGHT`. | **Conservar** |
| `largo_cm`, `ancho_cm`, `alto_cm` | `impl-largo-cm-${idx}`, `impl-ancho-cm-${idx}`, `impl-alto-cm-${idx}` | `number`, `min: 0` | Prellenado de `products` o manual | Dimensiones unitarias en cm. Exigidas `> 0` para `BIEN` al nacionalizar/recibir. | Calculan `cubic_meters_total` cuando no se ingresa manual ni viene de estibas. | **Conservar** |
| `cubic_meters_total` | `impl-cbm-${idx}` ("CBM Tot") | `number`, `min: 0` | Calculado ($L \times A \times H \times qty / 10^6$), manual o sync desde Estibas | Volumen total en $m^3$. | Usado como divisor cuando `proration_method = CUBIC_VOLUME`. | **Conservar** |
| `lot_number`, `manufacturing_date`, `expiry_date` | `impl-lot-${idx}`, `impl-mfg-${idx}`, `impl-exp-${idx}` (inputs `hidden`) | `text`, opcional | Sincronizados desde `import_lot_configs` | Campos legados de lote único por línea; en multi-lote concatenan nombres con comas (`LOT-1, LOT-2`). | Reemplazados por la colección `import_lot_configs`. | **Redundante** |
| `line_order` | *(Auto al guardar)* | `number` | Automático (`index + 1`) | Orden de la línea para emparejamiento determinista con facturas, lotes y estibas. | Integridad al guardar. | **Conservar** |

---

### 2.5 Colecciones Satélite (`import_invoices`, `import_lot_configs`, `import_pallet_configs`)

#### A. `import_invoices` (Facturas Comerciales — Modo Consolidado)
- `import_id`, `supplier_id`, `invoice_number`, `invoice_date`, `payment_due_date`, `currency`, `exchange_rate`, `fob_amount`, `fob_amount_cop`, `cost_distribution_pct`, `invoice_file`, `notes`, `tx_fob_id`.
- **Observación:** `fob_amount_cop` existe en el esquema (`migrate_importaciones_consolidadas.pb.js` línea 128), pero en el guardado (líneas 5289–5300) el frontend **no envía `fob_amount_cop`**; lo recalcula en pantalla multiplicando `fob_amount * exchange_rate`. Es un campo **Redundante (calculable)**.

#### B. `import_lot_configs` (Multi-Lote)
- `import_id`, `import_line_id`, `product_id`, `lot_number`, `qty`, `manufacturing_date`, `expiry_date`, `notes`.
- Todos los campos son **esenciales** para trazabilidad sanitaria/INVIMA y creación de `inventory_lots` (aunque `notes` no se edita en el modal actual de lotes).

#### C. `import_pallet_configs` (Estibas Heterogéneas WMS)
- `import_id`, `import_line_id`, `product_id`, `pallet_qty`, `boxes_per_pallet`, `units_per_box`, `total_boxes`, `total_units`, `pallet_type`, `height_cm`, `gross_weight_kg`, `lot_number`, `notes`.
- **Hallazgos críticos:**
  1. `pallet_type` en PocketBase (`migrate_importaciones_consolidadas.pb.js` línea 257) define valores `["ESTANDAR_120x100", "EURO_120x80", "ESPECIAL", "PISO_SUELTO"]`, pero el frontend (`importaciones.ts` líneas 4172 y 5343) usa `'EUROPALLET_120x80'`, lo que puede fallar la validación `select` de PocketBase al guardar un Europallet.
  2. El frontend envía `cubic_meters` en `allPalletConfigsToSave` (línea 5357), pero el campo `cubic_meters` **no existe** en la colección `import_pallet_configs`.
  3. `total_boxes` y `total_units` son **calculables** (`pallet_qty * boxes_per_pallet * units_per_box`).

---

## 3. Matriz de Redundancias y Campos Candidatos a Retiro

| Grupo / Colección | Campos Redundantes o Huérfanos | Motivo Técnico / Funcional | Acción Recomendada |
| :--- | :--- | :--- | :--- |
| **1. Cabecera `imports` vs. `stage_expenses`** (18 campos) | `freight_cost`, `insurance_cost`, `gastos_nacionalizacion`, `transporte_nacional`, `otros_gastos`, `bank_fees_cost`, `freight_supplier_id`, `insurance_supplier_id`, `customs_supplier_id`, `local_carrier_id`, `local_other_supplier_id`, `bank_fees_supplier_id`, `freight_invoice_num`, `insurance_invoice_num`, `customs_invoice_num`, `local_carrier_invoice_num`, `local_other_invoice_num`, `bank_fees_invoice_num` | Duplican la información estructurada en `stage_expenses` (JSON multi-línea) y pierden granularidad cuando hay más de 1 factura/tercero por etapa (solo guardan `[0]`). | **Retirar del payload de escritura** una vez migrados los expedientes históricos a `stage_expenses`, o mantener solo como vista calculada en backend. |
| **2. TRMs duplicadas en `imports`** (9 campos) | `freight_exchange_rate`, `insurance_exchange_rate`, `customs_exchange_rate`, `local_carrier_trm`, `local_other_trm`, `bank_fees_trm` + los inexistentes en BD `freight_trm`, `insurance_trm`, `customs_trm` | Cada ítem dentro de `stage_expenses` ya almacena su propia `trm`. Además, `freight_trm`, `insurance_trm` y `customs_trm` ni siquiera existen en el esquema de PocketBase. | **Eliminar** de la UI y del payload; leer siempre `stage_expenses[].trm` o `tx_lines.import_trm`. |
| **3. Enlaces `tx_*_id` en `imports`** (6–7 campos) | `tx_freight_id`, `tx_insurance_id`, `tx_customs_id`, `tx_local_carrier_id`, `tx_local_other_id`, `tx_bank_fees_id` | Reemplazados por `stage_expenses[].tx_id` (en modo directo) y por `tx_lines.import_id + import_concept` (en modo inverso). | **Deprecar** tras backfill de `tx_lines.import_concept`. |
| **4. Campos sin consumidor en `imports`** (2 campos) | `forwarder_supplier_id`, `purchase_invoice_id` | Nunca se capturan ni se asignan en el flujo actual de creación, edición o capitalización. | **Retirar** del esquema y de los `expand` en consultas. |
| **5. Lote legado en `import_lines`** (3 campos) | `lot_number`, `manufacturing_date`, `expiry_date` | Duplican `import_lot_configs` y generan concatenaciones artificiales con comas cuando hay múltiples lotes. | **Retirar** tras asegurar que toda importación usa `import_lot_configs`. |
| **6. Huérfano en `import_lines`** (1 campo) | `certificado_origen_num` | Input `hidden` sin ningún control visible para que el usuario lo digite o edite. | **Retirar** o exponer en un sub-panel aduanero si se requiere para TLC. |
| **7. Calculables en satélites** (3 campos) | `import_invoices.fob_amount_cop`, `import_pallet_configs.total_boxes`, `import_pallet_configs.total_units` | Redundantes respecto a `fob_amount * exchange_rate` y `pallet_qty * boxes_per_pallet * units_per_box`. | **Opcional retirar** si no se consultan directamente por SQLite para reportes. |

---

## 4. Reporte Multidisciplinario de Hallazgos y Sugerencias

### 4.1 Product Owner & Business Analyst
- **Hallazgo:** El formulario `openImportForm` concentra ~5,000 líneas de lógica para 7 etapas contables, carga Excel, multi-factura, multi-lote, multi-pallet y pagos dentro de un único modal gigante, generando alta fricción operativa y riesgo de pérdida de cambios si el usuario cierra el modal antes de pulsar "Guardar Borrador".
- **Sugerencia:** Convertir la creación/edición en una vista dedicada con pestañas persistentes o guardado automático por sección, separando claramente el rol de **Comercio Exterior/Logística** (líneas, DIAN, estibas) del rol **Contable/Tesorería** (etapas y pagos).

### 4.2 Contadores Especialistas en Normativa Colombiana (DIAN / NIIF / PUC)
1. **Capitalización indebida de Gastos Bancarios (NIC 2 / Decreto 2420 de 2015):**
   - En `importaciones.ts` (líneas 2777–2780 y 5034–5035), `bank_fees` (PUC `530515` — Comisiones y Gastos Bancarios) se suma a `totalLocalExpensesCOP` y `totalExpensesToProrateCOP`, **capitalizándose dentro del costo del inventario (`143501`)**. Bajo NIC 2 (párrafos 11 y 16), las comisiones bancarias por giros internacionales son **gastos financieros del período**, no costos atribuibles a la adquisición.
   - **Acción:** Excluir `bank_fees` del `totalExpensesToProrateCOP` (mantenerlo visible solo como gasto financiero informativo y en control de tesorería).
2. **Base gravable errónea de Arancel e IVA en Importaciones (Decreto 1165/2019 y E.T. Art. 459):**
   - `arancel_amount` (líneas 2892 y 5180) se calcula como `lineFOBCop * (arancel_rate / 100)` usando `exchange_rate` comercial. En Colombia, el arancel se liquida sobre el **Valor en Aduana (CIF = FOB + Flete + Seguro)** multiplicado por la **TRM oficial semanal de la DIAN (`dian_trm`)**.
   - `iva_amount` (línea 5181) se calcula sobre `lineFOBCop`, cuando el Art. 459 del Estatuto Tributario establece que la base gravable del IVA en importaciones es **Valor en Aduana (CIF en COP a `dian_trm`) + Derechos de Aduana (Arancel)**.
   - **Acción:** Liquidar arancel sobre `(FOB + Flete + Seguro prorrateados) × dian_trm` e IVA sobre `(CIF_COP + Arancel)`, diferenciando contablemente el IVA descontable (`240810`) del costo capitalizable.
3. **Inconsistencia en cuenta PUC de Mercancías en Tránsito (`143505` vs `146505`):**
   - `openImportSettingsModal` (línea 7574) y `renderStageAccountingViewer` (línea 265) referencian `143505`, mientras `openReopenImportModal` (línea 6847) y `impUpdateTransitAccountInfo` hablan de `146505` (`146505099`). En el PUC colombiano, `1465` corresponde a *Inventarios en tránsito*.
   - **Acción:** Unificar la parametrización por defecto en `146505` y eliminar textos quemados en la UI.

### 4.3 Arquitecto de Software Senior & Desarrollador Full Stack
1. **Reglas de negocio y terceros quemados en código (`resolveTpKey`, líneas 5818–5877):**
   - `viewImportDetail` contiene nombres de empresas específicas quemados en el código (`COBOCE R.L.`, `MEDITERRANEAN SHIPPING COMPANY`, `GRUPO OCCIDENTAL DE LOGISTICA`, `SPRBUN`, `BANCOLOMBIA SA`). Esto rompe la multi-tenencia y reutilización del ERP.
   - **Acción:** Eliminar `resolveTpKey` y unificar terceros usando únicamente `third_parties.id` o `doc_number` (NIT).
2. **Desajuste de contrato Frontend ↔ PocketBase:**
   - `pallet_type`: el frontend envía `'EUROPALLET_120x80'` (línea 4172) pero el esquema `select` en PocketBase solo acepta `'EURO_120x80'`.
   - Campos fantasma enviados al backend: `freight_trm`, `insurance_trm`, `customs_trm` en `imports`, y `cubic_meters` en `import_pallet_configs`.
3. **Monolito de 9,111 líneas (`importaciones.ts`):**
   - Alta dependencia de funciones globales en `window.*` y manipulación directa de DOM por IDs dinámicos (`impl-*-${idx}`).
   - **Acción:** Modularizar en servicios/componentes (`import-form.ts`, `import-proration.ts`, `import-wms.ts`, `import-accounting.ts`, `import-reports.ts`).

### 4.4 Diseñador UX/UI Senior (Alineación con `web-design-system`)
1. **Sobrecarga cognitiva en filas de producto (`imp-lines-table`):**
   - La tabla fuerza `min-width: 1300px` con 4 botones apilados dentro de la primera celda y dos micro-formularios ocultos (`wrap-pesos-fields`, `wrap-manif-fields`). En pantallas portátiles (1280px) exige scroll horizontal constante.
   - **Sugerencia (`web-design-system`):** Adoptar tarjetas/filas adaptativas con tokens semánticos (`--bg-surface`, `--border-subtle`, `--radius-md`), reemplazando los micro-formularios inline por un panel lateral (*drawer*) de especificaciones técnicas por línea, y garantizar targets táctiles mínimos de `44x44px` en acciones críticas.
2. **Estilos inline hardcodeados:**
   - Mezcla colores hexadecimales fijos (`#0D2137`, `#F4F8FF`, `#F0F0F0`) con clases Tailwind, impidiendo soporte de modo oscuro (`.dark` / `[data-theme="dark"]`). Migrar a variables CSS semánticas (`--primary`, `--text-main`, `--bg-app`).
3. **Feedback de carga y errores:**
   - Reemplazar `confirm()` y `prompt()` nativos (líneas 4920 y 7506) por modales consistentes del sistema de diseño y *skeleton loaders* en lugar de spinners bloqueantes.

### 4.5 QA Engineer & Ingeniero DevOps
1. **Riesgo de condición de carrera en consecutivos y capitalización:**
   - La validación de unicidad de `number` se hace en el cliente antes de `createImport` (línea 5256), y el consecutivo `import_consecutive` puede colisionar si dos usuarios crean importaciones simultáneamente.
2. **Validación incompleta en guardado de borrador:**
   - Si el usuario cambia `qty` en la línea después de configurar lotes o pallets, los botones muestran advertencia visual (`⚠️`), pero el sistema **permite guardar y capitalizar con descuadre** entre cantidad del ítem, lotes y estibas.
3. **Cobertura de pruebas recomendada:**
   - Pruebas unitarias obligatorias sobre el motor de prorrateo (`FOB_VALUE`, `GROSS_WEIGHT`, `CUBIC_VOLUME`), cálculo de arancel/IVA sobre CIF + `dian_trm`, y pruebas E2E de ciclo completo: `Crear → Causar Etapas → Capitalizar → Reabrir (Pre-Flight) → Recapitalizar`.

---

## 5. Plan de Implementación Sugerido (Roadmap de Mejoras)

| Prioridad | Ítem | Descripción | Roles Involucrados |
| :--- | :--- | :--- | :--- |
| **P0 (Crítico)** | Corrección normativa DIAN / NIC 2 | Excluir `bank_fees` del costo capitalizable; calcular `arancel_amount` sobre CIF × `dian_trm` e `iva_amount` sobre CIF + Arancel; unificar cuenta `146505`. | Contador, Full Stack, QA |
| **P0 (Crítico)** | Reparar contrato BD (`pallet_type` y campos fantasma) | Alinear `'EURO_120x80'` en UI con PocketBase y remover `freight_trm`, `insurance_trm`, `customs_trm` y `cubic_meters` fantasma del payload. | Full Stack, QA |
| **P0 (Crítico)** | Eliminar hardcode de terceros en `resolveTpKey` | Reemplazar nombres quemados (`COBOCE`, `MSC`, `SPRBUN`, etc.) por agrupación por `third_party_id` / NIT. | Arquitecto, Full Stack |
| **P1 (Alto)** | Depuración de campos redundantes | Dejar de escribir los 27+ campos legados de cabecera/líneas en `imports` e `import_lines`, consolidando `stage_expenses`, `import_lot_configs` e `import_pallet_configs`. | Arquitecto, DevOps, Full Stack |
| **P1 (Alto)** | Bloqueo de descuadres Lote/Estiba al capitalizar | Impedir transición a `recibido` si la suma de `import_lot_configs` o `import_pallet_configs` no cuadra con `qty` (cuando estén configurados). | PO, QA, Full Stack |
| **P2 (Evolutivo)** | Refactorización modular y Rediseño UX/UI | Dividir `importaciones.ts` en submódulos, aplicar tokens de `web-design-system` (modo claro/oscuro, drawer lateral por línea) y reemplazar `prompt`/`confirm` nativos. | UX/UI, Arquitecto, Full Stack |

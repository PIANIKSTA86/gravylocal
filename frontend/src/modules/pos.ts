// --- Configuración POS ---
const POS_CONFIG_KEY = 'pos_settings_v1';
function defaultPOSConfig() {
  return {
    operational: {
      enable_discounts: true,
      enable_freight: false,
      enable_withholdings: true,
      inherit_sales_tax_rules: true,
      enable_inc: true,
      enable_bag_tax: true,
      default_bag_tax: 66,
      withholdings: {
        reterenta: true,
        reteiva: false,
        reteica: true,
      },
      default_due_days: 0,
      allow_negative_stock: false,
      require_cash_count: true,
    },
    accounting: {
      accounts: {
        sales_code: '',
        cash_code: '',
        iva_by_rate: {
          '0': '240805',
          '5': '240805',
          '19': '240805',
        },
        inc_code: '249505',
        bag_tax_code: '249510',
        other_tax_code: '249515',
        discount_code: '',
        freight_code: '',
        payment_accounts: {
          efectivo_code: '',
          transferencia_code: '',
          credito_code: '',
        },
      },
      withholding_rules: [],
    },
    special: {
      allow_price_edit: false,
      require_customer: true,
      price_source: 'base_price',
      catalog_view_mode: 'grid',
      show_product_images: true,
      prices_include_iva: false,
      default_customer_id: '',
      print_logo: true,
      enable_dian_button: true,
      keyboard_mode: false,
      uvt_value: 49799,
      uvt5_policy: 'warn',
      tax_regime_label: 'Responsable de IVA',
      software_manufacturer_company: 'GRAVY TECH SAS',
      software_manufacturer_name: 'GRAVY POS',
      ticket_title: 'DOCUMENTO EQUIVALENTE ELECTRÓNICO POS\n(Tiquete de máquina registradora con sistema P.O.S.)',
    }
  };
}

/**
 * Calcula base imponible, IVA, INC (Impoconsumo), Impuesto a Bolsas (nominal) y Otros (ICUI/IBUA) para un ítem.
 */
function calcItemTax(salesPrice: number, ivaRate: number, cfg: any, extraTax: { incRate?: number; bagTaxPerUnit?: number; otherTaxRate?: number } = {}) {
  const includesIva = !!cfg?.special?.prices_include_iva;
  const rate = Number(ivaRate || 0);
  const incRate = Number(extraTax.incRate || 0);
  const otherRate = Number(extraTax.otherTaxRate || 0);
  const bagPerUnit = Math.max(0, Number(extraTax.bagTaxPerUnit || 0));
  const totalPctRate = rate + incRate + otherRate;

  let base = salesPrice;
  let ivaAmount = 0;
  let incAmount = 0;
  let otherTaxAmount = 0;

  if (includesIva && totalPctRate > 0) {
    const netExclBag = Math.max(0, salesPrice - bagPerUnit);
    base = Math.round((netExclBag / (1 + totalPctRate / 100)) * 100) / 100;
    ivaAmount = rate > 0 ? Math.round((base * rate / 100) * 100) / 100 : 0;
    incAmount = incRate > 0 ? Math.round((base * incRate / 100) * 100) / 100 : 0;
    otherTaxAmount = otherRate > 0 ? Math.round((base * otherRate / 100) * 100) / 100 : 0;
  } else {
    base = Math.round(salesPrice * 100) / 100;
    ivaAmount = rate > 0 ? Math.round((base * rate / 100) * 100) / 100 : 0;
    incAmount = incRate > 0 ? Math.round((base * incRate / 100) * 100) / 100 : 0;
    otherTaxAmount = otherRate > 0 ? Math.round((base * otherRate / 100) * 100) / 100 : 0;
  }
  const total = Math.round((base + ivaAmount + incAmount + otherTaxAmount + bagPerUnit) * 100) / 100;
  return { base, ivaAmount, incAmount, bagTaxAmount: bagPerUnit, otherTaxAmount, total };
}

/**
 * Calcula los totales consolidados del carrito POS (incluyendo descuentos de línea/promos, descuento global, IVA, INC, Bolsas y Otros).
 */
function calcPOSCartTotals(cart: any[], cfg: any, discType: 'percent' | 'flat', discVal: number, freightVal: number) {
  let subtotal = 0;
  let ivaTotal = 0;
  let incTotal = 0;
  let bagTaxTotal = 0;
  let otherTaxTotal = 0;
  let totalLineSavings = 0;

  for (const item of cart) {
    const discountAmt = item.discount_amount || 0;
    const netUnitPrice = Math.max(0, item.sales_price - discountAmt);
    if (discountAmt > 0) {
      totalLineSavings += discountAmt * item.qty;
    }
    const tax = calcItemTax(netUnitPrice, item.iva_rate, cfg, {
      incRate: item.inc_rate || 0,
      bagTaxPerUnit: item.bag_tax_per_unit || 0,
      otherTaxRate: item.other_tax_rate || 0,
    });
    subtotal += item.qty * tax.base;
    ivaTotal += item.qty * tax.ivaAmount;
    incTotal += item.qty * tax.incAmount;
    bagTaxTotal += item.qty * tax.bagTaxAmount;
    otherTaxTotal += item.qty * tax.otherTaxAmount;
  }

  subtotal = Math.round(subtotal * 100) / 100;
  ivaTotal = Math.round(ivaTotal * 100) / 100;
  incTotal = Math.round(incTotal * 100) / 100;
  bagTaxTotal = Math.round(bagTaxTotal * 100) / 100;
  otherTaxTotal = Math.round(otherTaxTotal * 100) / 100;
  totalLineSavings = Math.round(totalLineSavings * 100) / 100;

  const discountAmount = discType === 'percent'
    ? Math.round(subtotal * (discVal / 100) * 100) / 100
    : Math.min(subtotal, Math.round(discVal * 100) / 100);
  if (discountAmount > 0 && subtotal > 0) {
    const netFactor = Math.max(0, (subtotal - discountAmount) / subtotal);
    if (ivaTotal > 0) ivaTotal = Math.round(ivaTotal * netFactor * 100) / 100;
    if (incTotal > 0) incTotal = Math.round(incTotal * netFactor * 100) / 100;
    if (otherTaxTotal > 0) otherTaxTotal = Math.round(otherTaxTotal * netFactor * 100) / 100;
  }
  const freightAmount = Math.round(Number(freightVal || 0) * 100) / 100;
  const total = Math.max(0, Math.round((subtotal - discountAmount + ivaTotal + incTotal + bagTaxTotal + otherTaxTotal + freightAmount) * 100) / 100);

  return { subtotal, ivaTotal, incTotal, bagTaxTotal, otherTaxTotal, totalLineSavings, discountAmount, freightAmount, total };
}

function playPOSBeep() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime); // Tono de 880Hz (La5)
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (_) {}
}

const POS_PROMOTIONS_KEY = 'pos_promotions_v2';

async function getPOSPromotions() {
  try {
    const raw = await (window as any).API.getSetting(POS_PROMOTIONS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function savePOSPromotions(promos: any[]) {
  await (window as any).API.setSetting(POS_PROMOTIONS_KEY, JSON.stringify(promos));
  await (window as any).API.logAudit('CONFIG', 'POSPromotions', null, 'Promociones de POS actualizadas');
}

async function openPOSPromotionsModal() {
  if (!posProducts || posProducts.length === 0) {
    try {
      posProducts = await (window as any).API.getProducts({ activeOnly: true });
    } catch (err) {
      console.warn("Error loading products for promotions modal:", err);
    }
  }
  const promos = await getPOSPromotions();
  
  const getPromoTypeBadge = (type: string) => {
    switch(type) {
      case 'bogo': return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:#EBF5FF;color:#1E3A8A"><i class="fas fa-layer-group mr-1"></i>Paga X Lleva Y</span>';
      case 'percent_product': return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:#ECFDF5;color:#065F46"><i class="fas fa-percent mr-1"></i>Descuento Producto</span>';
      case 'percent_category': return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:#F5F3FF;color:#5B21B6"><i class="fas fa-folder mr-1"></i>Descuento Categoría</span>';
      case 'flat_product': return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:#FFF8F0;color:#9A3412"><i class="fas fa-tag mr-1"></i>Precio Oferta</span>';
      default: return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 text-gray-800">${type}</span>`;
    }
  };

  const getPromoTargetLabel = (promo: any) => {
    if (promo.type === 'percent_category') {
      return `Categoría: <strong>${(window as any).esc(promo.category || '—')}</strong>`;
    }
    const prod = posProducts.find(p => p.id === promo.product_id);
    const prodName = prod ? prod.name : 'Producto no encontrado';
    const prodCode = prod ? `[${prod.code}] ` : '';
    return `<strong>${prodCode}${(window as any).esc(prodName)}</strong>`;
  };

  const getPromoValueLabel = (promo: any) => {
    if (promo.type === 'bogo') {
      return `Compra ${promo.buy_qty} lleva ${promo.get_qty} (con ${promo.discount_pct}% desc)`;
    } else if (promo.type === 'flat_product') {
      return `Descuento: <strong>${(window as any).fmt(promo.discount_flat || 0)}</strong>`;
    } else {
      return `Descuento: <strong>${promo.discount_pct}%</strong>`;
    }
  };

  let rows = '';
  if (!promos.length) {
    rows = `
      <tr>
        <td colspan="6" class="text-center py-10 text-gray-400">
          <i class="fas fa-tags text-3xl mb-2 block text-gray-300"></i>
          No hay promociones u ofertas configuradas aún.
        </td>
      </tr>
    `;
  } else {
    rows = promos.map((p: any, idx: number) => `
      <tr class="border-b" style="border-color:#E5E7EB">
        <td class="py-3 px-4 font-bold text-gray-800">${(window as any).esc(p.name)}</td>
        <td class="py-3 px-4">${getPromoTypeBadge(p.type)}</td>
        <td class="py-3 px-4 text-xs text-gray-600">${getPromoTargetLabel(p)}</td>
        <td class="py-3 px-4 text-xs text-gray-700">${getPromoValueLabel(p)}</td>
        <td class="py-3 px-4 text-center">
          <button class="btn ${p.active ? 'btn-success bg-emerald-500 hover:bg-emerald-600 text-white' : 'btn-secondary bg-gray-200 text-gray-700'} btn-xs px-2.5 py-1 font-bold border-none cursor-pointer rounded-lg" onclick="window.togglePromoActiveState(${idx})">
            ${p.active ? 'Activo' : 'Inactivo'}
          </button>
        </td>
        <td class="py-3 px-4 text-center">
          <div class="flex gap-1 justify-center">
            <button class="btn btn-outline btn-xs px-2 py-1 text-blue-600 hover:bg-blue-50 border-blue-200 cursor-pointer rounded-lg" onclick="window.openPromotionFormModal(${idx})" title="Editar"><i class="fas fa-edit"></i></button>
            <button class="btn btn-outline btn-xs px-2 py-1 text-red-600 hover:bg-red-50 border-red-200 cursor-pointer rounded-lg" onclick="window.deletePOSPromotion(${idx})" title="Eliminar"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  const modalBody = `
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="flex justify-between items-center">
        <p class="text-xs text-gray-500">Configura promociones automáticas de volumen, descuentos por categoría o precios de oferta por tiempo limitado.</p>
        <button class="btn btn-primary btn-sm flex items-center gap-1.5 font-bold cursor-pointer rounded-lg" onclick="window.openPromotionFormModal(null)"><i class="fas fa-plus"></i> Crear Promoción</button>
      </div>

      <div class="border rounded-2xl overflow-hidden" style="border-color:#E5E7EB">
        <div class="overflow-x-auto" style="max-height:400px">
          <table class="w-full text-xs text-left" style="background:#fff">
            <thead>
              <tr style="background:#F9FAFB;border-bottom:1px solid #E5E7EB;color:#374151" class="font-extrabold uppercase text-[10px]">
                <th class="py-3 px-4">Nombre</th>
                <th class="py-3 px-4">Tipo</th>
                <th class="py-3 px-4">Aplica A</th>
                <th class="py-3 px-4">Beneficio</th>
                <th class="py-3 px-4 text-center">Estado</th>
                <th class="py-3 px-4 text-center">Acción</th>
              </tr>
            </thead>
            <tbody>
              ${rows}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  const footer = `<button class="btn btn-outline cursor-pointer rounded-lg" onclick="closeModal()">Cerrar</button>`;
  (window as any).openModal('Administración de Promociones y Ofertas', modalBody, footer, true);
}

async function openPromotionFormModal(promoIdx: number | null = null) {
  if (!posProducts || posProducts.length === 0) {
    try {
      posProducts = await (window as any).API.getProducts({ activeOnly: true });
    } catch (err) {
      console.warn("Error loading products for promotion form:", err);
    }
  }
  const promos = await getPOSPromotions();
  const isEdit = promoIdx !== null;
  const promo = isEdit ? promos[promoIdx!] : {
    name: '',
    type: 'bogo',
    product_id: '',
    category: '',
    buy_qty: 2,
    get_qty: 1,
    discount_pct: 100,
    discount_flat: 0,
    active: true
  };

  const categories = [...new Set(posProducts.map(p => p.categoria?.trim()).filter(Boolean))].sort();

  const bodyHtml = `
    <div class="space-y-4" style="color:#374151">
      <div class="form-group">
        <label class="form-label font-bold block mb-1">Nombre de la Promoción <span class="text-red-500">*</span></label>
        <input type="text" id="promo-name-inp" class="form-input w-full" value="${(window as any).esc(promo.name)}" placeholder="Ej: 2x1 en Cervezas, 15% Descuento Bebidas...">
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Tipo de Promoción <span class="text-red-500">*</span></label>
          <select id="promo-type-inp" class="form-input w-full" onchange="window.onPromoTypeChange()">
            <option value="bogo" ${promo.type === 'bogo' ? 'selected' : ''}>Paga X Lleva Y (BOGO / Volumen)</option>
            <option value="percent_product" ${promo.type === 'percent_product' ? 'selected' : ''}>Descuento Porcentual por Producto</option>
            <option value="percent_category" ${promo.type === 'percent_category' ? 'selected' : ''}>Descuento Porcentual por Categoría</option>
            <option value="flat_product" ${promo.type === 'flat_product' ? 'selected' : ''}>Descuento de Valor Fijo por Producto (Oferta)</option>
          </select>
        </div>

        <div class="form-group flex items-end">
          <label class="inline-flex items-center gap-2 cursor-pointer font-bold mt-3">
            <input type="checkbox" id="promo-active-inp" class="rounded text-[#7C3AED] focus:ring-[#7C3AED]" ${promo.active ? 'checked' : ''}>
            <span>Promoción Activa</span>
          </label>
        </div>
      </div>

      <!-- Configuración Condicional: Categoría -->
      <div id="promo-category-group" class="form-group" style="display:none">
        <label class="form-label font-bold block mb-1">Seleccionar Categoría <span class="text-red-500">*</span></label>
        <select id="promo-category-inp" class="form-input w-full">
          <option value="">— Seleccionar Categoría —</option>
          ${categories.map(cat => `<option value="${(window as any).esc(cat)}"${promo.category === cat ? ' selected' : ''}>${(window as any).esc(cat)}</option>`).join('')}
        </select>
      </div>

      <!-- Configuración Condicional: Producto Buscable -->
      <div id="promo-product-group" class="form-group" style="display:none">
        <label class="form-label font-bold block mb-1">Seleccionar Producto <span class="text-red-500">*</span></label>
        <div id="promo-prod-select-wrap" class="relative">
          <input id="promo-prod-search" class="form-input w-full text-xs" autocomplete="off" placeholder="Escribe el nombre o código del producto...">
          <input id="promo-prod-id" type="hidden" value="${(window as any).esc(promo.product_id || '')}">
          <div id="promo-prod-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:150px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:90"></div>
        </div>
      </div>

      <!-- Configuración Condicional: BOGO/Volumen -->
      <div id="promo-bogo-group" class="grid grid-cols-3 gap-4" style="display:none">
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Compra Mínima (X)</label>
          <input type="number" id="promo-buy-qty-inp" class="form-input w-full font-bold text-center" min="1" value="${promo.buy_qty || 2}">
          <span class="text-[9px] text-gray-400 block mt-1">Unidades pagadas</span>
        </div>
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Lleva Con Desc. (Y)</label>
          <input type="number" id="promo-get-qty-inp" class="form-input w-full font-bold text-center" min="1" value="${promo.get_qty || 1}">
          <span class="text-[9px] text-gray-400 block mt-1">Unidades descontadas</span>
        </div>
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Descuento (%)</label>
          <input type="number" id="promo-bogo-pct-inp" class="form-input w-full font-bold text-center" min="1" max="100" value="${promo.discount_pct || 100}">
          <span class="text-[9px] text-gray-400 block mt-1">Ej: 100% para gratis</span>
        </div>
      </div>

      <!-- Configuración Condicional: Descuento Porcentual -->
      <div id="promo-percent-group" class="form-group" style="display:none">
        <label class="form-label font-bold block mb-1">Porcentaje de Descuento (%) <span class="text-red-500">*</span></label>
        <input type="number" id="promo-pct-inp" class="form-input w-full font-bold" min="1" max="100" value="${promo.discount_pct || 10}">
      </div>

      <!-- Configuración Condicional: Descuento de Valor Fijo (Oferta) -->
      <div id="promo-flat-group" class="form-group" style="display:none">
        <label class="form-label font-bold block mb-1">Valor del Descuento ($ COP) <span class="text-red-500">*</span></label>
        <input type="number" id="promo-flat-inp" class="form-input w-full font-bold" min="50" step="50" value="${promo.discount_flat || 1000}">
      </div>
    </div>
  `;

  const footer = `
    <button class="btn btn-outline cursor-pointer rounded-lg" onclick="window.openPOSPromotionsModal()">Volver</button>
    <button class="btn btn-primary cursor-pointer rounded-lg" id="btn-save-promo" onclick="window.savePOSPromotionData(${promoIdx})"><i class="fas fa-save mr-1.5"></i>Guardar Promoción</button>
  `;

  (window as any).openModal(isEdit ? 'Editar Promoción' : 'Nueva Promoción', bodyHtml, footer, false);

  (window as any).onPromoTypeChange = () => {
    const type = (document.getElementById('promo-type-inp') as HTMLSelectElement)?.value;
    const catGroup = document.getElementById('promo-category-group') as HTMLElement;
    const prodGroup = document.getElementById('promo-product-group') as HTMLElement;
    const bogoGroup = document.getElementById('promo-bogo-group') as HTMLElement;
    const pctGroup = document.getElementById('promo-percent-group') as HTMLElement;
    const flatGroup = document.getElementById('promo-flat-group') as HTMLElement;

    if (!type) return;

    if (catGroup) catGroup.style.display = type === 'percent_category' ? 'block' : 'none';
    if (prodGroup) prodGroup.style.display = (type === 'percent_product' || type === 'flat_product' || type === 'bogo') ? 'block' : 'none';
    if (bogoGroup) bogoGroup.style.display = type === 'bogo' ? 'grid' : 'none';
    if (pctGroup) pctGroup.style.display = (type === 'percent_product' || type === 'percent_category') ? 'block' : 'none';
    if (flatGroup) flatGroup.style.display = type === 'flat_product' ? 'block' : 'none';
  };

  const initPromoProductSearch = () => {
    const search = document.getElementById('promo-prod-search') as HTMLInputElement;
    const hidden = document.getElementById('promo-prod-id') as HTMLInputElement;
    const results = document.getElementById('promo-prod-results') as HTMLElement;

    console.log("initPromoProductSearch initialized", {
      searchExists: !!search,
      hiddenExists: !!hidden,
      resultsExists: !!results,
      productsCount: posProducts.length
    });

    if (!search || !hidden || !results) return;

    if (promo.product_id) {
      const match = posProducts.find(p => p.id === promo.product_id);
      search.value = match ? `${match.code} - ${match.name}` : '';
    }

    const performSearch = (val: string) => {
      console.log("performSearch called", { val });
      const query = val.toLowerCase().trim();
      const filtered = !query
        ? posProducts.slice(0, 30)
        : posProducts.filter(p => `${p.name} ${p.code}`.toLowerCase().includes(query)).slice(0, 30);

      console.log("performSearch filtered", { query, count: filtered.length, results: filtered.map(p => p.name) });

      if (!filtered.length) {
        results.innerHTML = '<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>';
        return;
      }

      results.innerHTML = filtered.map(p => `
        <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block"
                data-id="${p.id}"
                data-text="${(window as any).esc(p.code)} - ${(window as any).esc(p.name)}"
                onmousedown="event.preventDefault()"
                onclick="window.selectPromoProduct(this)">
          <div class="font-bold text-gray-800">${(window as any).esc(p.name)}</div>
          <div class="text-[10px] text-gray-500">Código: ${p.code} | Tarifa IVA: ${p.iva_rate}%</div>
        </button>
      `).join('');
    };

    search.addEventListener('focus', () => {
      console.log("Search input focused");
      performSearch(search.value);
      results.style.display = 'block';
    });
    search.addEventListener('input', () => {
      console.log("Search input typing", { value: search.value });
      hidden.value = '';
      performSearch(search.value);
      results.style.display = 'block';
    });
    search.addEventListener('blur', () => {
      console.log("Search input blurred");
      setTimeout(() => { results.style.display = 'none'; }, 200);
    });

    (window as any).selectPromoProduct = (btn: HTMLElement) => {
      const id = btn.getAttribute('data-id') || '';
      const text = btn.getAttribute('data-text') || '';
      console.log("selectPromoProduct selected", { id, text });
      hidden.value = id;
      search.value = text;
      results.style.display = 'none';
    };

    (window as any).initKeyboardAutocomplete({
      input: search,
      results,
      itemSelector: 'button',
    });
  };

  initPromoProductSearch();
  (window as any).onPromoTypeChange();
}
window.openPromotionFormModal = openPromotionFormModal;

window.savePOSPromotionData = async function(promoIdx: number | null) {
  const name = (document.getElementById('promo-name-inp') as HTMLInputElement)?.value.trim();
  const type = (document.getElementById('promo-type-inp') as HTMLSelectElement)?.value;
  const active = (document.getElementById('promo-active-inp') as HTMLInputElement)?.checked;

  if (!name) {
    (window as any).showToast('Por favor, ingresa un nombre para la promoción.', 'warning');
    return;
  }

  const pData: any = { name, type, active };

  if (type === 'percent_category') {
    const category = (document.getElementById('promo-category-inp') as HTMLSelectElement)?.value;
    if (!category) {
      (window as any).showToast('Por favor, selecciona una categoría.', 'warning');
      return;
    }
    pData.category = category;
    pData.discount_pct = parseFloat((document.getElementById('promo-pct-inp') as HTMLInputElement)?.value) || 0;
    if (pData.discount_pct <= 0 || pData.discount_pct > 100) {
      (window as any).showToast('El porcentaje de descuento debe estar entre 1 y 100.', 'warning');
      return;
    }
  } else {
    const productId = (document.getElementById('promo-prod-id') as HTMLInputElement)?.value;
    if (!productId) {
      (window as any).showToast('Por favor, selecciona un producto válido de la lista.', 'warning');
      return;
    }
    pData.product_id = productId;

    if (type === 'bogo') {
      pData.buy_qty = parseInt((document.getElementById('promo-buy-qty-inp') as HTMLInputElement)?.value) || 0;
      pData.get_qty = parseInt((document.getElementById('promo-get-qty-inp') as HTMLInputElement)?.value) || 0;
      pData.discount_pct = parseFloat((document.getElementById('promo-bogo-pct-inp') as HTMLInputElement)?.value) || 0;

      if (pData.buy_qty <= 0 || pData.get_qty <= 0) {
        (window as any).showToast('Las cantidades de compra y regalo deben ser mayores a 0.', 'warning');
        return;
      }
      if (pData.discount_pct <= 0 || pData.discount_pct > 100) {
        (window as any).showToast('El porcentaje de descuento debe estar entre 1 y 100.', 'warning');
        return;
      }
    } else if (type === 'percent_product') {
      pData.discount_pct = parseFloat((document.getElementById('promo-pct-inp') as HTMLInputElement)?.value) || 0;
      if (pData.discount_pct <= 0 || pData.discount_pct > 100) {
        (window as any).showToast('El porcentaje de descuento debe estar entre 1 y 100.', 'warning');
        return;
      }
    } else if (type === 'flat_product') {
      pData.discount_flat = parseFloat((document.getElementById('promo-flat-inp') as HTMLInputElement)?.value) || 0;
      if (pData.discount_flat <= 0) {
        (window as any).showToast('El valor de descuento debe ser mayor a 0.', 'warning');
        return;
      }
    }
  }

  try {
    const promos = await getPOSPromotions();
    if (promoIdx !== null && promoIdx !== undefined) {
      promos[promoIdx] = pData;
    } else {
      promos.push(pData);
    }
    await savePOSPromotions(promos);
    posPromotions = promos;
    (window as any).showToast('Promoción guardada con éxito.', 'success');
    
    await openPOSPromotionsModal();
    window.renderPOSCart();
  } catch (err: any) {
    (window as any).showToast('Error al guardar: ' + err.message, 'error');
  }
};

window.togglePromoActiveState = async function(idx: number) {
  try {
    const promos = await getPOSPromotions();
    if (promos[idx]) {
      promos[idx].active = !promos[idx].active;
      await savePOSPromotions(promos);
      posPromotions = promos;
      (window as any).showToast(promos[idx].active ? 'Promoción activada' : 'Promoción desactivada', 'info');
      await openPOSPromotionsModal();
      window.renderPOSCart();
    }
  } catch (err: any) {
    (window as any).showToast('Error al actualizar: ' + err.message, 'error');
  }
};

window.deletePOSPromotion = function(idx: number) {
  (window as any).confirmDialog(
    'Eliminar Promoción',
    '¿Estás seguro de que deseas eliminar esta promoción de forma permanente?',
    async () => {
      try {
        const promos = await getPOSPromotions();
        promos.splice(idx, 1);
        await savePOSPromotions(promos);
        posPromotions = promos;
        (window as any).showToast('Promoción eliminada con éxito.', 'info');
        await openPOSPromotionsModal();
        window.renderPOSCart();
      } catch (err: any) {
        (window as any).showToast('Error al eliminar: ' + err.message, 'error');
      }
    }
  );
};

async function getPOSConfig() {
  try {
    const raw = await (window as any).API.getSetting(POS_CONFIG_KEY);
    if (!raw) return defaultPOSConfig();
    const parsed = JSON.parse(raw) || {};
    const def = defaultPOSConfig();
    return {
      operational: { ...def.operational, ...parsed.operational },
      accounting: {
        ...def.accounting,
        ...(parsed.accounting || {}),
        accounts: { ...def.accounting.accounts, ...(parsed.accounting?.accounts || {}) }
      },
      special: { ...def.special, ...parsed.special }
    };
  } catch {
    return defaultPOSConfig();
  }
}

async function savePOSConfig(cfg: any) {
  await (window as any).API.setSetting(POS_CONFIG_KEY, JSON.stringify(cfg));
  await (window as any).API.logAudit('CONFIG', 'POSConfig', null, 'Configuración de POS actualizada');
}

async function openPOSSettingsModal(onSaved: any = null) {
  const [cfg, accounts, thirds] = await Promise.all([
    getPOSConfig(),
    (window as any).API.getAccounts(true),
    (window as any).API.getTerceros({ type: 'CLIENTE' }),
  ]);
  const accountOptions = (selectedCode = '') => {
    const rows = accounts.filter((a: any) => a.active && Number(a.level) >= 3).sort((a: any, b: any) => a.code.localeCompare(b.code));
    return `<option value="">— Sin definir —</option>${rows.map((a: any) => `<option value="${(window as any).esc(a.code)}"${a.code === selectedCode ? ' selected' : ''}>${(window as any).esc(a.code)} — ${(window as any).esc(a.name)}</option>`).join('')}`;
  };

  const initialIvaRates = Array.from(new Set([
    '0', '5', '19',
    ...Object.keys(cfg.accounting?.accounts?.iva_by_rate || {}),
  ])).sort((a, b) => Number(a) - Number(b));

  const formHtml = `
    <div class="space-y-5" style="color:#374151">
      <div class="rounded-xl border p-4" style="border-color:#E5E7EB;background:#FCFCFD">
        <div class="flex items-center gap-1.5 mb-3">
          <h4 class="font-bold" style="color:#0D2137"><i class="fas fa-sliders mr-2"></i>Parámetros operativos</h4>
          ${((window as any).gravyInfoTip || (() => ''))({
            title: 'Parámetros Operativos POS',
            whatIs: 'Opciones generales de comportamiento del punto de venta.',
            purpose: 'Habilitar descuentos, fletes, retenciones, impuestos especiales (INC/ICUI/IBUA/Bolsas) y control de arqueo.',
          })}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-discount" type="checkbox" ${cfg.operational.enable_discounts ? 'checked' : ''}>Habilitar descuentos</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-freight" type="checkbox" ${cfg.operational.enable_freight ? 'checked' : ''}>Habilitar fletes</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-withholding" type="checkbox" ${cfg.operational.enable_withholdings ? 'checked' : ''}>Habilitar retenciones en caja</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-inherit-sales-rules" type="checkbox" ${cfg.operational.inherit_sales_tax_rules !== false ? 'checked' : ''}>Heredar reglas de retenciones e IVA de Facturación Comercial</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-enable-inc" type="checkbox" ${cfg.operational.enable_inc !== false ? 'checked' : ''}>Habilitar Impoconsumo (INC 8%/4%) e ICUI/IBUA</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-enable-bag-tax" type="checkbox" ${cfg.operational.enable_bag_tax !== false ? 'checked' : ''}>Habilitar Impuesto Nominal Bolsas Plásticas</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-neg-stock" type="checkbox" ${cfg.operational.allow_negative_stock ? 'checked' : ''}>Permitir stock negativo</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-cash-count" type="checkbox" ${cfg.operational.require_cash_count ? 'checked' : ''}>Exigir arqueo de caja</label>
          <div class="form-group mb-0">
            <label class="form-label">Plazo por defecto (días)</label>
            <input id="pos-cfg-default-due" class="form-input" type="number" min="0" step="1" value="${(window as any).esc(String(cfg.operational.default_due_days || 0))}">
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Tarifa Bolsa Plástica ($/und)</label>
            <input id="pos-cfg-default-bag-tax" class="form-input" type="number" min="0" step="1" value="${(window as any).esc(String(cfg.operational.default_bag_tax ?? 66))}">
          </div>
        </div>
      </div>
      <div class="rounded-xl border p-4" style="border-color:#E5E7EB;background:#FCFCFD">
        <div class="flex items-center gap-1.5 mb-3">
          <h4 class="font-bold" style="color:#0D2137"><i class="fas fa-book mr-2"></i>Parámetros contables</h4>
          ${((window as any).gravyInfoTip || (() => ''))({
            title: 'Parámetros Contables POS',
            whatIs: 'Cuentas PUC predeterminadas para la contabilización automática de ventas POS.',
            purpose: 'Asegurar que cada factura POS genere su asiento de ingresos, caja/bancos, descuentos y fletes.',
          })}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Ventas Fallback (Cr)</label>
            <select id="pos-cfg-sales" class="form-input">${accountOptions(cfg.accounting.accounts.sales_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Descuentos</label>
            <select id="pos-cfg-discount-acct" class="form-input">${accountOptions(cfg.accounting.accounts.discount_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Fletes</label>
            <select id="pos-cfg-freight-acct" class="form-input">${accountOptions(cfg.accounting.accounts.freight_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Efectivo Cuenta Caja (Dr)</label>
            <select id="pos-cfg-cash-acct" class="form-input">${accountOptions(cfg.accounting?.accounts?.payment_accounts?.efectivo_code || cfg.accounting.accounts.cash_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Transferencia Cuenta Banco (Dr)</label>
            <select id="pos-cfg-transfer-acct" class="form-input">${accountOptions(cfg.accounting?.accounts?.payment_accounts?.transferencia_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Crédito Cuenta CxC (Dr)</label>
            <select id="pos-cfg-credit-acct" class="form-input">${accountOptions(cfg.accounting?.accounts?.payment_accounts?.credito_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta INC / Impoconsumo por Pagar (2495)</label>
            <select id="pos-cfg-inc-acct" class="form-input">${accountOptions(cfg.accounting?.accounts?.inc_code || '249505')}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Impuesto Bolsas Plásticas (2495)</label>
            <select id="pos-cfg-bag-acct" class="form-input">${accountOptions(cfg.accounting?.accounts?.bag_tax_code || '249510')}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta ICUI / IBUA / Otros Tributos (2495)</label>
            <select id="pos-cfg-other-tax-acct" class="form-input">${accountOptions(cfg.accounting?.accounts?.other_tax_code || '249515')}</select>
          </div>

          <div class="mt-4 rounded-xl border p-3 col-span-2" style="border-color:#E5E7EB;background:#fff">
            <div class="flex items-center justify-between mb-2">
              <label class="form-label" style="margin-bottom:0">Cuentas IVA Generado por tarifa</label>
              <button type="button" class="btn btn-outline btn-sm" id="btn-pos-cfg-add-iva-rate"><i class="fas fa-plus"></i> Agregar tarifa</button>
            </div>
            <div id="pos-cfg-iva-rates-wrap" class="space-y-2"></div>
            <p class="text-xs mt-2" style="color:#6B7280">La contabilización buscará la cuenta de pasivo según el IVA % de cada línea.</p>
          </div>
        </div>
      </div>
      <div class="rounded-xl border p-4" style="border-color:#E5E7EB;background:#FCFCFD">
        <h4 class="font-bold mb-1" style="color:#0D2137"><i class="fas fa-cogs mr-2"></i>Opciones Especiales</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-price-edit" type="checkbox" ${cfg.special.allow_price_edit ? 'checked' : ''}>Permitir editar precio en venta</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-require-customer" type="checkbox" ${cfg.special.require_customer ? 'checked' : ''}>Exigir cliente en cada venta</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-prices-include-iva" type="checkbox" ${cfg.special.prices_include_iva ? 'checked' : ''}><span>Precios <strong>incluyen IVA</strong> (precio tax-in)</span></label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-show-images" type="checkbox" ${cfg.special?.show_product_images !== false ? 'checked' : ''}><span><i class="fas fa-image text-blue-500 mr-1"></i>Mostrar <strong>fotos de productos</strong> en catálogo</span></label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-print-logo" type="checkbox" ${cfg.special.print_logo !== false ? 'checked' : ''}>Imprimir logo en tirilla</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-enable-dian" type="checkbox" ${cfg.special.enable_dian_button !== false ? 'checked' : ''}>Habilitar botón "Enviar a DIAN" al finalizar venta</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-keyboard-mode" type="checkbox" ${cfg.special.keyboard_mode ? 'checked' : ''}>Modo de trabajo sin mouse (Teclado)</label>
          <div class="form-group mb-0">
            <label class="form-label">Cliente Predeterminado</label>
            <select id="pos-cfg-default-customer" class="form-input">
              <option value="">— Consumidor Final / Ninguno —</option>
              ${thirds.map((t: any) => `<option value="${t.id}"${cfg.special?.default_customer_id === t.id ? ' selected' : ''}>${(window as any).esc(t.name)} (${t.doc_number || t.nit})</option>`).join('')}
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Origen de Precio en POS</label>
            <select id="pos-cfg-price-source" class="form-input">
              <option value="base_price" ${cfg.special.price_source === 'base_price' ? 'selected' : ''}>Precio 1 (Base)</option>
              <option value="precio_venta_2" ${cfg.special.price_source === 'precio_venta_2' ? 'selected' : ''}>Precio 2</option>
              <option value="precio_venta_3" ${cfg.special.price_source === 'precio_venta_3' ? 'selected' : ''}>Precio 3</option>
              <option value="free" ${cfg.special.price_source === 'free' ? 'selected' : ''}>Precio Libre (Cajero Digita)</option>
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Modalidad de Navegación del Catálogo</label>
            <select id="pos-cfg-catalog-view" class="form-input">
              <option value="grid" ${(cfg.special.catalog_view_mode || 'grid') === 'grid' ? 'selected' : ''}>Cuadrícula Directa con Pestañas Superiores (Recomendado)</option>
              <option value="categories" ${cfg.special.catalog_view_mode === 'categories' ? 'selected' : ''}>Navegación por Carpetas de Categorías (Oculta pestañas)</option>
              <option value="lines" ${cfg.special.catalog_view_mode === 'lines' ? 'selected' : ''}>Navegación por Carpetas de Líneas (Oculta pestañas)</option>
              <option value="flat" ${cfg.special.catalog_view_mode === 'flat' ? 'selected' : ''}>Cuadrícula Plana (Sin pestañas ni carpetas)</option>
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Valor UVT Vigente (COP)</label>
            <input id="pos-cfg-uvt-value" class="form-input" type="number" min="1" step="1" value="${(window as any).esc(String(cfg.special?.uvt_value || 49799))}">
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Política Ventas &gt; 5 UVT (DIAN)</label>
            <select id="pos-cfg-uvt5-policy" class="form-input">
              <option value="warn" ${(cfg.special?.uvt5_policy || 'warn') === 'warn' ? 'selected' : ''}>Advertir al cajero (Permitir POS)</option>
              <option value="force_fe" ${cfg.special?.uvt5_policy === 'force_fe' ? 'selected' : ''}>Forzar cambio a Factura Electrónica (FE)</option>
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Régimen Fiscal Emisor (Tirilla)</label>
            <input id="pos-cfg-tax-regime" class="form-input" type="text" value="${(window as any).esc(cfg.special?.tax_regime_label || 'Responsable de IVA')}">
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Fabricante Software POS (Tirilla/DIAN)</label>
            <input id="pos-cfg-sw-mfg" class="form-input" type="text" value="${(window as any).esc(cfg.special?.software_manufacturer_company || 'GRAVY TECH SAS')}">
          </div>
          <div class="form-group mb-0 col-span-2">
            <label class="form-label">Título impreso en Tiquete POS</label>
            <textarea id="pos-cfg-ticket-title" class="form-input w-full" rows="2" style="background:#fff;color:#0D2137;" placeholder="Título que se imprime arriba en el tiquete...">${(window as any).esc(cfg.special?.ticket_title || 'DOCUMENTO EQUIVALENTE ELECTRÓNICO POS\n(Tiquete de máquina registradora con sistema P.O.S.)')}</textarea>
          </div>
        </div>
      </div>
    </div>
  `;
  const footer = `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-pos-cfg-save">Guardar Cambios</button>`;
  (window as any).openModal('Configuración POS', formHtml, footer, false);

  setTimeout(() => {
    const ivaWrap = document.getElementById('pos-cfg-iva-rates-wrap');
    const addIvaRateRow = (rate = '', accountCode = '') => {
      if (!ivaWrap) return;
      const row = document.createElement('div');
      row.className = 'grid grid-cols-12 gap-2 items-center';
      row.innerHTML = `
        <div class="col-span-3">
          <input class="form-input pos-cfg-iva-rate" type="number" min="0" step="0.01" placeholder="Tarifa %" value="${(window as any).esc(String(rate || ''))}">
        </div>
        <div class="col-span-8">
          <select class="form-input pos-cfg-iva-acct">${accountOptions(accountCode)}</select>
        </div>
        <div class="col-span-1 text-right">
          <button type="button" class="btn btn-danger btn-sm pos-cfg-iva-del"><i class="fas fa-trash"></i></button>
        </div>`;
      row.querySelector('.pos-cfg-iva-del')?.addEventListener('click', () => row.remove());
      ivaWrap.appendChild(row);
    };

    if (initialIvaRates.length) {
      initialIvaRates.forEach((rate) => addIvaRateRow(rate, cfg.accounting.accounts.iva_by_rate?.[rate] || ''));
    } else {
      addIvaRateRow('19', '');
    }
    document.getElementById('btn-pos-cfg-add-iva-rate')?.addEventListener('click', () => addIvaRateRow('', ''));

    document.getElementById('btn-pos-cfg-save')?.addEventListener('click', async () => {
      const ivaByRate: any = {};
      const rateRows = document.querySelectorAll('#pos-cfg-iva-rates-wrap > div');
      rateRows.forEach(row => {
        const rateVal = (row.querySelector('.pos-cfg-iva-rate') as HTMLInputElement)?.value.trim();
        const acctVal = (row.querySelector('.pos-cfg-iva-acct') as HTMLSelectElement)?.value;
        if (rateVal && acctVal) {
          ivaByRate[rateVal] = acctVal;
        }
      });

      const newCfg = {
        operational: {
          enable_discounts: (document.getElementById('pos-cfg-discount') as HTMLInputElement)?.checked,
          enable_freight: (document.getElementById('pos-cfg-freight') as HTMLInputElement)?.checked,
          enable_withholdings: (document.getElementById('pos-cfg-withholding') as HTMLInputElement)?.checked,
          inherit_sales_tax_rules: (document.getElementById('pos-cfg-inherit-sales-rules') as HTMLInputElement)?.checked,
          enable_inc: (document.getElementById('pos-cfg-enable-inc') as HTMLInputElement)?.checked,
          enable_bag_tax: (document.getElementById('pos-cfg-enable-bag-tax') as HTMLInputElement)?.checked,
          default_bag_tax: Math.max(0, Number((document.getElementById('pos-cfg-default-bag-tax') as HTMLInputElement)?.value || 66)),
          allow_negative_stock: (document.getElementById('pos-cfg-neg-stock') as HTMLInputElement)?.checked,
          require_cash_count: (document.getElementById('pos-cfg-cash-count') as HTMLInputElement)?.checked,
          default_due_days: Number((document.getElementById('pos-cfg-default-due') as HTMLInputElement)?.value || 0),
          withholdings: {
            reterenta: true,
            reteiva: false,
            reteica: true,
          },
        },
        accounting: {
          accounts: {
            sales_code: (document.getElementById('pos-cfg-sales') as HTMLSelectElement)?.value,
            cash_code: (document.getElementById('pos-cfg-cash-acct') as HTMLSelectElement)?.value,
            discount_code: (document.getElementById('pos-cfg-discount-acct') as HTMLSelectElement)?.value,
            freight_code: (document.getElementById('pos-cfg-freight-acct') as HTMLSelectElement)?.value,
            inc_code: (document.getElementById('pos-cfg-inc-acct') as HTMLSelectElement)?.value || '249505',
            bag_tax_code: (document.getElementById('pos-cfg-bag-acct') as HTMLSelectElement)?.value || '249510',
            other_tax_code: (document.getElementById('pos-cfg-other-tax-acct') as HTMLSelectElement)?.value || '249515',
            payment_accounts: {
              efectivo_code: (document.getElementById('pos-cfg-cash-acct') as HTMLSelectElement)?.value,
              transferencia_code: (document.getElementById('pos-cfg-transfer-acct') as HTMLSelectElement)?.value,
              credito_code: (document.getElementById('pos-cfg-credit-acct') as HTMLSelectElement)?.value,
            },
            iva_by_rate: ivaByRate,
          },
          withholding_rules: cfg.accounting?.withholding_rules || [],
        },
        special: {
          allow_price_edit: (document.getElementById('pos-cfg-price-edit') as HTMLInputElement)?.checked,
          require_customer: (document.getElementById('pos-cfg-require-customer') as HTMLInputElement)?.checked,
          prices_include_iva: (document.getElementById('pos-cfg-prices-include-iva') as HTMLInputElement)?.checked,
          price_source: (document.getElementById('pos-cfg-price-source') as HTMLSelectElement)?.value || 'base_price',
          catalog_view_mode: (document.getElementById('pos-cfg-catalog-view') as HTMLSelectElement)?.value || 'grid',
          show_product_images: (document.getElementById('pos-cfg-show-images') as HTMLInputElement)?.checked,
          default_customer_id: (document.getElementById('pos-cfg-default-customer') as HTMLSelectElement)?.value || '',
          print_logo: (document.getElementById('pos-cfg-print-logo') as HTMLInputElement)?.checked,
          enable_dian_button: (document.getElementById('pos-cfg-enable-dian') as HTMLInputElement)?.checked,
          keyboard_mode: (document.getElementById('pos-cfg-keyboard-mode') as HTMLInputElement)?.checked,
          uvt_value: Math.max(1, Number((document.getElementById('pos-cfg-uvt-value') as HTMLInputElement)?.value || 49799)),
          uvt5_policy: (document.getElementById('pos-cfg-uvt5-policy') as HTMLSelectElement)?.value || 'warn',
          tax_regime_label: (document.getElementById('pos-cfg-tax-regime') as HTMLInputElement)?.value || 'Responsable de IVA',
          software_manufacturer_company: (document.getElementById('pos-cfg-sw-mfg') as HTMLInputElement)?.value || 'GRAVY TECH SAS',
          software_manufacturer_name: cfg.special?.software_manufacturer_name || 'GRAVY POS',
          ticket_title: (document.getElementById('pos-cfg-ticket-title') as HTMLTextAreaElement)?.value || '',
        }
      };
      await savePOSConfig(newCfg);
      posConfig = newCfg;
      (window as any).showToast('Configuración guardada', 'success');
      (window as any).closeModal();
      if (typeof (window as any).renderPOSCategoryChips === 'function') {
        (window as any).renderPOSCategoryChips();
      }
      if (typeof (window as any).filterPosProducts === 'function') {
        (window as any).filterPosProducts();
      }
      if (onSaved) onSaved();
    });
  }, 100);
}
/**
 * GRAVY v2.0 — pos.ts
 * Módulo de Punto de Venta (POS) para Cajeros.
 * - Control de turnos de caja (Apertura, Arqueo de Cierre y Discrepancias)
 * - Cuadrícula táctil de catálogo con buscador rápido e indicador de stock real
 * - Carrito dinámico con cálculo inmediato de cambio (vueltas)
 * - Contabilización automática en caliente e impresión de tirilla de 80mm
 */

'use strict';

import { pbEmployeeRoleFilter } from '../utils/employee-roles';

interface PosCartItem {
  id: string;
  code: string;
  name: string;
  sales_price: number;
  iva_rate: number;
  qty: number;
  type: string;
  manual_discount_pct?: number;
  discount_pct?: number;
  discount_amount?: number;
  promo_name?: string;
}

let activeShift: any = null;
let posProducts: any[] = [];
let posCustomers: any[] = [];
let posWarehouses: any[] = [];
let posCart: PosCartItem[] = [];
let selectedCustomerId = "";
let selectedWarehouseId = "";
let posConfig: any = null;
let posPromotions: any[] = [];
let activeCategoryFilter = "";
let activeLineFilter = "";
let posDiscountType: 'percent' | 'flat' = 'percent';
let posDiscountValue = 0;
let posFreightAmt = 0;
let loadedSalesOrderId: string | null = null;
let loadedSellerId: string | null = null;

function getPOSHeldCarts(): any[] {
  try {
    const raw = localStorage.getItem('pos_held_carts');
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

function savePOSHeldCarts(carts: any[]) {
  try {
    localStorage.setItem('pos_held_carts', JSON.stringify(carts));
  } catch (err) {
    console.error('Error saving held carts:', err);
  }
}

function updatePOSHeldBadge() {
  const badge = document.getElementById('pos-held-count-badge');
  if (badge) {
    badge.textContent = String(getPOSHeldCarts().length);
  }
}

const POS_ACTIVE_CART_KEY = 'pos_active_cart_state';

function saveActivePOSCartState() {
  try {
    if (!posCart || posCart.length === 0) {
      localStorage.removeItem(POS_ACTIVE_CART_KEY);
      return;
    }
    const state = {
      shiftId: activeShift?.id || '',
      cart: posCart,
      customerId: selectedCustomerId,
      warehouseId: selectedWarehouseId,
      discountType: posDiscountType,
      discountValue: posDiscountValue,
      freightAmt: posFreightAmt,
      loadedSalesOrderId: loadedSalesOrderId,
      loadedSellerId: loadedSellerId,
      timestamp: Date.now()
    };
    localStorage.setItem(POS_ACTIVE_CART_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Error al guardar estado activo del carrito POS:', err);
  }
}

function clearActivePOSCartState() {
  try {
    localStorage.removeItem(POS_ACTIVE_CART_KEY);
  } catch (_) {}
}

function restoreActivePOSCartState(): boolean {
  try {
    const raw = localStorage.getItem(POS_ACTIVE_CART_KEY);
    if (!raw) return false;
    const state = JSON.parse(raw);
    if (!state || !Array.isArray(state.cart) || state.cart.length === 0) {
      clearActivePOSCartState();
      return false;
    }

    // Descartar si pertenecía a un turno cerrado o si han transcurrido más de 24 horas
    if (activeShift?.id && state.shiftId && state.shiftId !== activeShift.id) {
      if (Date.now() - (state.timestamp || 0) > 24 * 3600 * 1000) {
        clearActivePOSCartState();
        return false;
      }
    }

    posCart = state.cart;
    if (state.customerId) selectedCustomerId = state.customerId;
    if (state.warehouseId) selectedWarehouseId = state.warehouseId;
    if (state.discountType) posDiscountType = state.discountType;
    if (typeof state.discountValue === 'number') posDiscountValue = state.discountValue;
    if (typeof state.freightAmt === 'number') posFreightAmt = state.freightAmt;
    if (state.loadedSalesOrderId) loadedSalesOrderId = state.loadedSalesOrderId;
    if (state.loadedSellerId) loadedSellerId = state.loadedSellerId;

    return true;
  } catch (err) {
    console.warn('Error al restaurar carrito POS activo:', err);
    return false;
  }
}

(window as any).getPOSHeldCarts = getPOSHeldCarts;
(window as any).savePOSHeldCarts = savePOSHeldCarts;
(window as any).updatePOSHeldBadge = updatePOSHeldBadge;
(window as any).saveActivePOSCartState = saveActivePOSCartState;
(window as any).clearActivePOSCartState = clearActivePOSCartState;

// Cargar estado inicial y renderizar
export async function renderPOS(container: HTMLElement) {
  const getContainer = (window as any).getPageContainer || ((x: any, k: string) => x || document.getElementById('tab-pane-' + k));
  container = getContainer(container, 'pos');
  if (!container) return;
  // Exponer función global para el botón de configuración y promociones
  window.openPOSSettingsModal = openPOSSettingsModal;
  window.openPOSPromotionsModal = openPOSPromotionsModal;

  const userRole = (window as any).pb.currentUser?.role ?? '';
  const canSeeCfg = ['admin', 'administrador', 'contador', 'superadmin'].includes(userRole);

  container.innerHTML = `
    <div class="rounded-xl border p-6 space-y-6 min-h-[600px] flex flex-col justify-between" style="border-color:#E5E7EB;background:#FCFCFD">
      ${canSeeCfg ? `
      <div class="flex justify-end gap-2 mb-2">
        <button class="btn btn-outline btn-sm cursor-pointer rounded-lg" title="Promociones y Ofertas" onclick="window.openPOSPromotionsModal()" style="color:#10B981;border-color:#10B981">
          <i class="fas fa-tags mr-1"></i> Promociones
        </button>
        <button class="btn btn-outline btn-sm cursor-pointer rounded-lg" title="Configuración POS" onclick="window.openPOSSettingsModal()" style="color:#7C3AED;border-color:#DDD6FE">
          <i class="fas fa-cog mr-1"></i> Config. POS
        </button>
      </div>` : ''}
      <div id="pos-shift-container" class="flex-grow flex flex-col justify-center items-center py-12">
        <div class="text-center" style="color:#374151">
          <i class="fas fa-spinner fa-spin text-4xl mb-4" style="color:#7C3AED"></i>
          <p class="text-sm" style="color:#6B7280">Verificando estado del turno de caja...</p>
        </div>
      </div>
    </div>
  `;

  await window.checkActiveShift();
}

window.checkActiveShift = async function() {
  const container = document.getElementById('pos-shift-container');
  if (!container) return;

  try {
    const user = (window as any).pb.currentUser;
    if (!user) {
      container.innerHTML = `
        <div class="text-center max-w-md p-6 border rounded-2xl" style="border-color:#FCA5A5;background:#FEF2F2;color:#DC2626">
          <i class="fas fa-exclamation-triangle text-4xl mb-3"></i>
          <h3 class="font-bold text-lg">Sesión no Iniciada</h3>
          <p class="text-xs mt-2" style="color:#6B7280">Por favor inicia sesión en la plataforma para poder abrir un turno de caja POS.</p>
        </div>
      `;
      return;
    }

    // Busca turno abierto
    const res = await (window as any).pb.list('pos_shifts', {
      filter: `user_id="${(window as any).pb.escapeFilterValue(user.id)}" && status="open"`,
      perPage: 1,
      ignoreBranch: true,
    });

    if (res.items.length) {
      activeShift = res.items[0];
      const selector = document.getElementById('global-branch-selector') as HTMLSelectElement;
      if (selector) selector.disabled = true;
      await window.loadPOSInterface();
    } else {
      activeShift = null;
      const registers = await (window as any).pb.listAll('pos_registers', { filter: 'active = true' }).catch(() => []);
      window.renderShiftOpeningForm(registers);
    }
  } catch (err: any) {
    container.innerHTML = `
      <div class="text-center text-red-400 p-6">
        <i class="fas fa-triangle-exclamation text-3xl mb-2"></i>
        <p class="text-sm">Error de conexión: ${err.message}</p>
        <button class="btn btn-primary btn-sm mt-4" onclick="window.checkActiveShift()">Reintentar</button>
      </div>
    `;
  }
};

// Renderiza formulario de Apertura de Caja
window.renderShiftOpeningForm = function(registers: any[] = []) {
  const selector = document.getElementById('global-branch-selector') as HTMLSelectElement;
  if (selector) selector.disabled = false;

  const container = document.getElementById('pos-shift-container');
  if (!container) return;

  // Purga proactiva de ID huérfano en localStorage
  let currentAssignedId = localStorage.getItem('gravy_pos_register_id') || '';
  if (currentAssignedId && !registers.some(r => r.id === currentAssignedId)) {
    localStorage.removeItem('gravy_pos_register_id');
    currentAssignedId = '';
  }

  let registerSelectHtml = '';
  if (registers.length > 0) {
    registerSelectHtml = `
      <div>
        <label class="form-label mb-2 block font-semibold text-xs text-gray-700">Caja Registradora / Terminal <span style="color:#EF4444">*</span></label>
        <select id="pos-opening-register" class="form-input w-full" style="background:#fff;color:#0D2137">
          <option value="">— Seleccionar Caja —</option>
          ${registers.map(r => `<option value="${r.id}" ${currentAssignedId === r.id ? 'selected' : ''}>${(window as any).esc(r.name)} (${(window as any).esc(r.terminal_key)})</option>`).join('')}
        </select>
      </div>
    `;
  } else {
    registerSelectHtml = `
      <div class="p-4 rounded-xl border border-amber-200 bg-amber-50 text-amber-900 text-xs space-y-2">
        <div class="flex items-center gap-2 font-bold text-amber-800">
          <i class="fas fa-triangle-exclamation text-sm"></i> No hay cajas registradoras activas
        </div>
        <p>Para abrir un turno POS se requiere una terminal física registrada.</p>
        <button type="button" class="btn btn-sm btn-primary w-full mt-2" onclick="window.posQuickCreateDefaultRegister()">
          <i class="fas fa-plus mr-1"></i> Aprovisionar Caja Principal (POS-01)
        </button>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="max-w-md w-full p-8 rounded-2xl border" style="border-color:#E5E7EB;background:#FCFCFD">
      <div class="text-center space-y-2 mb-6">
        <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-blue-500 text-3xl">
          <i class="fas fa-cash-register"></i>
        </div>
        <h3 class="text-xl font-bold" style="color:#0D2137">Apertura de Turno de Caja</h3>
        <p class="text-xs" style="color:#6B7280">Ingresa la base de efectivo inicial en cajón para abrir la jornada.</p>
      </div>

      <div class="space-y-4">
        <div>
          <label class="form-label mb-2 block font-semibold text-xs text-gray-700">Base Inicial en Efectivo (COP) <span style="color:#EF4444">*</span></label>
          <div class="relative">
            <span class="absolute left-3 top-2.5 text-gray-400 font-bold">$</span>
            <input type="number" id="pos-initial-cash" class="form-input w-full pl-8 font-bold text-lg" min="0" step="50" value="100000" style="background:#fff;color:#0D2137">
          </div>
        </div>

        ${registerSelectHtml}

        <div>
          <label class="form-label mb-2 block font-semibold text-xs text-gray-700">Notas de Apertura</label>
          <textarea id="pos-opening-notes" class="form-input w-full" rows="2" placeholder="Ej: Billetes sencillos para cambio, turno mañana..." style="background:#fff;color:#0D2137"></textarea>
        </div>

        <button class="btn btn-primary w-full py-3 font-bold text-sm tracking-wide mt-2" onclick="window.openPOSShift()">
          <i class="fas fa-key mr-1"></i> ABRIR CAJA Y EMPEZAR
        </button>
      </div>
    </div>
  `;

  // Botón historial de turnos (solo para roles con visión administrativa)
  const _histRole = (window as any).pb.currentUser?.role ?? 'viewer';
  const _canSeeHist = ['superadmin', 'admin', 'contador', 'auxiliar', 'auditor'].includes(_histRole);
  if (_canSeeHist) {
    const _histBtn = document.createElement('button');
    _histBtn.type = 'button';
    _histBtn.className = 'btn btn-outline w-full text-xs';
    _histBtn.style.cssText = 'border-color:#CBD5E1;color:#64748B;margin-top:8px';
    _histBtn.innerHTML = '<i class="fas fa-history mr-1"></i> Ver Historial de Turnos Anteriores';
    _histBtn.onclick = () => (window as any).showPOSShiftHistory();
    const _spaceDiv = container.querySelector('.space-y-4');
    if (_spaceDiv) _spaceDiv.appendChild(_histBtn);
  }
};

// Aprovisionamiento rápido de caja por defecto
(window as any).posQuickCreateDefaultRegister = async function() {
  try {
    const user = (window as any).pb.currentUser;
    const activeBranchId = localStorage.getItem('active_branch_id');
    const branchId = (activeBranchId && activeBranchId !== 'TODAS')
      ? activeBranchId
      : (user?.default_branch_id || null);

    const reg = await (window as any).pb.create('pos_registers', {
      name: 'Caja Principal 01',
      terminal_key: 'POS-01',
      active: true,
      branch_id: branchId || null
    });
    localStorage.setItem('gravy_pos_register_id', reg.id);
    (window as any).showToast('Caja Principal creada y asignada con éxito', 'success');
    await window.checkActiveShift();
  } catch (err: any) {
    (window as any).showToast('Error al crear caja predeterminada: ' + err.message, 'error');
  }
};

// Modal de historial de turnos cerrados con botones de reimpresión
window.showPOSShiftHistory = async function() {
  (window as any).openModal('Historial de Turnos de Caja',
    '<div class="py-8 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando historial...</div>',
    '<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',
    false
  );

  try {
    const shifts = await (window as any).pb.listAll('pos_shifts', {
      filter: 'status="closed"',
      sort: '-closed_at',
      expand: 'user_id,pos_register_id'
    });

    const modalBody = document.querySelector('.modal-body') as HTMLElement;
    if (!modalBody) return;

    if (!shifts.length) {
      modalBody.innerHTML = '<div class="py-10 text-center text-gray-400 font-semibold"><i class="fas fa-inbox text-3xl mb-3 block"></i>No hay turnos cerrados registrados aún.</div>';
      return;
    }

    const rows = shifts.map((s: any) => {
      const cajero   = (window as any).esc(s.expand?.user_id?.name || s.expand?.user_id?.email || '—');
      const terminal = (window as any).esc(s.expand?.pos_register_id?.name || '—');
      const termKey  = (window as any).esc(s.expand?.pos_register_id?.terminal_key || '');
      const aperturaDate = s.opened_at ? s.opened_at.slice(0, 16).replace('T', ' ') : '—';
      const cierreDate   = s.closed_at  ? s.closed_at.slice(0, 16).replace('T', ' ')  : '—';
      const cashExp  = (window as any).fmt(s.cash_expected ?? 0);
      const cashReal = (window as any).fmt(s.cash_actual   ?? 0);
      const diff     = (s.cash_actual ?? 0) - (s.cash_expected ?? 0);
      const diffAbs  = Math.abs(diff);
      const diffCell = diffAbs < 0.01
        ? '<span class="badge badge-green" style="font-size:9px">Cuadrada</span>'
        : (diff > 0
          ? `<span class="badge badge-orange" style="font-size:9px">Sob: ${(window as any).fmt(diff)}</span>`
          : `<span class="badge" style="font-size:9px;background:#FEF2F2;color:#DC2626">Falt: ${(window as any).fmt(diff)}</span>`);

      return `
        <tr class="border-b hover:bg-gray-50" style="border-color:#F0F0F0">
          <td class="py-2 px-3 text-xs text-gray-600">${aperturaDate}</td>
          <td class="py-2 px-3 text-xs text-gray-600">${cierreDate}</td>
          <td class="py-2 px-3 text-xs font-semibold">${cajero}</td>
          <td class="py-2 px-3 text-xs">${terminal}${termKey ? ` <span class="text-gray-400">(${termKey})</span>` : ''}</td>
          <td class="py-2 px-3 text-xs text-right">${cashExp}</td>
          <td class="py-2 px-3 text-xs text-right">${cashReal}</td>
          <td class="py-2 px-3 text-xs text-center">${diffCell}</td>
          <td class="py-2 px-3">
            <div class="flex gap-1 justify-center">
              <button title="Tirilla de Arqueo" class="btn btn-outline btn-sm" style="padding:3px 8px;font-size:10px;border-color:#64748B;color:#334155" onclick="window.printArqueoTicket('${s.id}')">
                <i class="fas fa-print mr-1"></i>Arqueo
              </button>
              <button title="Informe Diario DIAN" class="btn btn-primary btn-sm" style="padding:3px 8px;font-size:10px" onclick="window.printInformeDiarioTicket('${s.id}')">
                <i class="fas fa-file-invoice mr-1"></i>Informe
              </button>
            </div>
          </td>
        </tr>`;
    }).join('');

    modalBody.innerHTML = `
      <div class="overflow-x-auto" style="max-height:70vh">
        <table class="data-table w-full text-xs">
          <thead>
            <tr style="background:#F4F8FF">
              <th class="text-left py-2 px-3">Apertura</th>
              <th class="text-left py-2 px-3">Cierre</th>
              <th class="text-left py-2 px-3">Cajero</th>
              <th class="text-left py-2 px-3">Terminal</th>
              <th class="text-right py-2 px-3">Esperado</th>
              <th class="text-right py-2 px-3">Real</th>
              <th class="text-center py-2 px-3">Cuadre</th>
              <th class="text-center py-2 px-3">Reimprimir</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  } catch (err: any) {
    (window as any).showToast('Error al cargar historial: ' + err.message, 'error');
  }
};

// Abre el turno de caja
window.openPOSShift = async function() {
  const initialCash = parseFloat((document.getElementById('pos-initial-cash') as HTMLInputElement)?.value || '0');
  const notes = (document.getElementById('pos-opening-notes') as HTMLTextAreaElement)?.value.trim() || '';
  const registerField = document.getElementById('pos-opening-register') as HTMLSelectElement | null;
  // Solo tomar el valor del select si existe en el DOM; NO recurrir a localStorage si el usuario dejó la opción vacía
  let registerId = registerField ? registerField.value.trim() : (localStorage.getItem('gravy_pos_register_id') || '');

  if (Number.isNaN(initialCash) || initialCash < 0) {
    (window as any).showToast('La base inicial debe ser un número igual o mayor a cero.', 'warning');
    return;
  }

  if (registerField && !registerId) {
    (window as any).showToast('Por favor selecciona la caja registradora para este turno.', 'warning');
    return;
  }

  if (!registerId) {
    (window as any).showToast('Debes configurar o seleccionar una caja registradora antes de abrir turno.', 'warning');
    return;
  }

  // Validar existencia real de la caja en backend
  let shiftBranchId: string | null = null;
  try {
    const reg = await (window as any).pb.get('pos_registers', registerId);
    shiftBranchId = reg?.branch_id || null;
  } catch (err: any) {
    localStorage.removeItem('gravy_pos_register_id');
    (window as any).showToast('La caja configurada no existe o fue eliminada. Selecciona una caja válida.', 'error');
    await window.checkActiveShift();
    return;
  }

  // — Validación anti-doble turno: verificar si esta caja ya está tomada —
  try {
    const existing = await (window as any).pb.list('pos_shifts', {
      filter: `pos_register_id="${registerId}" && status="open"`,
      perPage: 1,
      expand: 'user_id'
    });
    if (existing.items.length) {
      const blocker = existing.items[0].expand?.user_id?.name || existing.items[0].expand?.user_id?.email || 'otro usuario';
      const openedAt = existing.items[0].opened_at?.slice(0, 16).replace('T', ' ') || '—';
      (window as any).showToast(`❌ Esta caja ya está abierta por: ${blocker} (desde ${openedAt}). Pídele que cierre su turno primero.`, 'error');
      return;
    }
  } catch (chkErr: any) {
    (window as any).showToast('No se pudo verificar si la caja ya tiene un turno abierto. Verifica tu conexión e intenta de nuevo.', 'error');
    return;
  }

  try {
    const user = (window as any).pb.currentUser;

    if (!shiftBranchId) {
      const activeBranchId = localStorage.getItem('active_branch_id');
      shiftBranchId = (activeBranchId && activeBranchId !== 'TODAS')
        ? activeBranchId
        : (user?.default_branch_id || null);
    }

    const shift = await (window as any).pb.create('pos_shifts', {
      user_id: user.id,
      opened_at: (window as any).nowStr(),
      cash_initial: initialCash,
      cash_sales: 0,
      cash_expected: initialCash,
      status: 'open',
      notes: notes,
      pos_register_id: registerId || null,
      branch_id: shiftBranchId || null,
    });

    if (registerId) {
      localStorage.setItem('gravy_pos_register_id', registerId);
    }

    (window as any).showToast('Turno de caja abierto correctamente', 'success');
    
    const selector = document.getElementById('global-branch-selector') as HTMLSelectElement;
    if (selector) selector.disabled = true;

    activeShift = shift;
    await window.loadPOSInterface();
  } catch (err: any) {
    (window as any).showToast(err.message || 'Error al abrir caja', 'error');
  }
};

// Carga la interfaz del POS (Catálogo + Carrito)
window.loadPOSInterface = async function() {
  const mainWrap = document.getElementById('pos-shift-container')?.parentElement;
  if (!mainWrap) return;

  try {
    // Cargar configuración de POS
    posConfig = await getPOSConfig();
    posPromotions = await getPOSPromotions();
    activeCategoryFilter = "";
    activeLineFilter = "";

    // Forzar el contenedor principal a ocupar el 100% de la altura en escritorio
    mainWrap.id = 'pos-main-container';
    mainWrap.style.minHeight = '0';
    mainWrap.style.height = '100%';
    mainWrap.className = 'rounded-xl border p-4 h-full flex flex-col justify-between';

    // Carga maestros
    const [prods, thirds, whs] = await Promise.all([
      (window as any).API.getProducts({ activeOnly: true }),
      (window as any).API.getTerceros({ type: 'CLIENTE' }),
      (window as any).API.getWarehouses(true, activeShift?.branch_id || ''),
    ]);

    posProducts = prods;
    posCustomers = thirds;

    // Filtrar bodegas permitidas por el usuario
    const user = (window as any).pb.currentUser;
    let allowedWhs = whs;
    if (user?.allowed_warehouses && user.allowed_warehouses.length > 0) {
      allowedWhs = whs.filter((w: any) => user.allowed_warehouses.includes(w.id));
    }
    posWarehouses = allowedWhs;

    // Buscar "Consumidor Final" por defecto
    const defaultId = posConfig?.special?.default_customer_id;
    const consumer = defaultId 
      ? posCustomers.find(c => c.id === defaultId) 
      : posCustomers.find(c => c.doc_number === '222222222' || c.nit === '222222222' || c.name.toLowerCase().includes('consumidor'));
    selectedCustomerId = consumer ? consumer.id : (posCustomers[0]?.id || "");

    // Bodega por defecto
    const userDefaultWhId = user?.default_warehouse_id || "";
    if (userDefaultWhId && posWarehouses.some((w: any) => w.id === userDefaultWhId)) {
      selectedWarehouseId = userDefaultWhId;
    } else {
      selectedWarehouseId = posWarehouses[0]?.id || "";
    }

    posCart = [];
    posDiscountType = 'percent';
    posDiscountValue = 0;
    posFreightAmt = 0;
    loadedSalesOrderId = null;
    loadedSellerId = null;

    // Render principal
    mainWrap.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pos-grid" style="height: 100%; min-height: 500px;">
        <!-- Panel Izquierdo: Catálogo y Buscador (Col 7) -->
        <div class="lg:col-span-7 flex flex-col justify-between space-y-3 pos-catalog-container" style="height: 100%; overflow: hidden;">
          <div class="flex items-center gap-2">
            <div class="relative flex-grow" id="pos-search-product-wrap">
              <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>
              <input type="text" id="pos-search-product" class="form-input w-full pl-9 py-2 text-xs" placeholder="Buscar por código de barra, SKU o nombre... [F3]" oninput="window.filterPosProducts()" style="background:#fff;color:#0D2137" autocomplete="off">
              <div id="pos-search-product-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:250px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:90"></div>
            </div>
            <button class="btn btn-outline py-2 px-3 text-xs" onclick="window.renderPOSStockReload()" title="Recargar Stock"><i class="fas fa-rotate"></i></button>
            <button class="btn btn-outline py-2 px-3 text-xs" onclick="window.togglePOSFullscreen()" title="Pantalla Completa (F11)"><i class="fas fa-expand"></i></button>
          </div>

          <!-- Barra de Categorías (Chips / Pills) -->
          <div id="pos-category-chips-bar" class="flex items-center gap-1.5 overflow-x-auto py-1 flex-shrink-0" style="scrollbar-width: thin; -webkit-overflow-scrolling: touch;"></div>
 
          <!-- Cuadrícula Catálogo -->
          <div class="flex-grow overflow-y-auto pr-1" id="pos-catalog-grid" style="height: 0; flex-grow: 1; min-height: 0;">
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <!-- Productos se cargan aquí -->
            </div>
          </div>
        </div>
 
        <!-- Panel Derecho: Carrito de Compras (Col 5) -->
        <div class="lg:col-span-5 flex flex-col rounded-2xl border pos-cart-container" style="border-color:#E5E7EB;background:#FCFCFD;overflow:hidden;height: 100%">

          <!-- Barra superior del Carrito -->
          <div class="flex justify-between items-center border-b px-5 pt-3 pb-2.5 flex-shrink-0" style="border-color:#E5E7EB">
            <div>
              <span class="font-bold block text-sm" style="color:#0D2137"><i class="fas fa-cart-shopping text-blue-500 mr-1"></i> Carrito de Ventas</span>
              <span class="text-xs" style="color:#6B7280">Turno de: ${(window as any).esc((window as any).pb.currentUser?.name)}</span>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              <button class="btn btn-outline btn-sm text-orange-600 flex items-center gap-1" style="border-color:#EA580C" onclick="window.posHoldCart()" title="Congelar venta actual (F7)">
                <i class="fas fa-snowflake"></i>Congelar <kbd class="bg-orange-100 text-orange-800 text-[8px] font-mono px-1 rounded">F7</kbd>
              </button>
              <button class="btn btn-outline btn-sm text-emerald-600 flex items-center gap-1" style="border-color:#059669" onclick="window.posShowHeldCartsModal()" title="Ventas en espera (F8)">
                <i class="fas fa-pause"></i>Espera <kbd class="bg-emerald-100 text-emerald-800 text-[8px] font-mono px-1 rounded">F8</kbd>
                <span id="pos-held-count-badge" class="px-1.5 py-0.2 text-[9px] bg-emerald-600 text-white rounded-full font-extrabold">${getPOSHeldCarts().length}</span>
              </button>
              <button class="btn btn-outline btn-sm" onclick="window.posLoadPendingOrderModal()" title="Cargar Pedido de Venta" style="border-color:#DDD6FE; color:#7C3AED">
                <i class="fas fa-file-import mr-1"></i>Pedido
              </button>
              ${['admin','administrador','contador','superadmin'].includes((window as any).pb.currentUser?.role) ? `
              <button class="btn btn-outline btn-sm cursor-pointer rounded-lg" title="Promociones y Ofertas" onclick="window.openPOSPromotionsModal()" style="color:#10B981;border-color:#10B981">
                <i class="fas fa-tags"></i>
              </button>
              <button class="btn btn-outline btn-sm cursor-pointer rounded-lg" title="Configuración POS" onclick="window.openPOSSettingsModal(window.loadPOSInterface)" style="color:#7C3AED;border-color:#DDD6FE">
                <i class="fas fa-cog"></i>
              </button>` : ''}


              <button class="btn btn-outline btn-sm text-red-500 hover:text-red-400" onclick="window.clearPOSCart()" title="Vaciar carrito"><i class="fas fa-trash-can"></i></button>
            </div>
          </div>

          <!-- Selector de Cliente y Bodega -->
          <div class="grid grid-cols-2 gap-3 px-5 pt-3 pb-2 flex-shrink-0">
            <div>
              <label class="text-[10px] uppercase font-bold block mb-1" style="color:#6B7280">Cliente <span class="text-gray-400 font-normal">[F4]</span></label>
              <div class="flex gap-1 items-center">
                <div id="pos-cart-customer-wrap" class="relative flex-1">
                  <input id="pos-cart-customer-search" class="form-input text-xs w-full" style="background:#fff;color:#0D2137;height:34px" autocomplete="off" placeholder="Escribe NIT o nombre... [F4]">
                  <input id="pos-cart-customer" type="hidden" value="${selectedCustomerId}">
                  <div id="pos-cart-customer-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:220px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:40"></div>
                </div>
                <button type="button" class="btn btn-outline p-2 h-[34px] flex items-center justify-center flex-shrink-0" onclick="window.posQuickAddCustomer()" title="Nuevo Cliente" style="border-color:#D1D5DB; background:#fff;">
                  <i class="fas fa-user-plus text-xs" style="color:#4B5563"></i>
                </button>
              </div>
            </div>
            <div>
              <label class="text-[10px] uppercase font-bold block mb-1" style="color:#6B7280">Bodega</label>
              <select id="pos-cart-warehouse" class="form-input w-full text-xs" onchange="window.posOnWarehouseChange()" style="background:#fff;color:#0D2137">
                ${posWarehouses.map(w => `<option value="${w.id}"${selectedWarehouseId === w.id ? ' selected' : ''}>${w.name}</option>`).join('')}
              </select>
            </div>
          </div>

          <!-- Banner Pedido Cargado -->
          <div id="pos-loaded-order-banner" class="px-5 py-2 flex-shrink-0" style="display:none">
            <div class="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl p-2 text-xs text-blue-800 font-medium">
              <span><i class="fas fa-file-invoice mr-1"></i> Pedido cargado: <strong id="pos-loaded-order-number">PED-XXXX</strong></span>
              <button class="btn btn-sm btn-outline py-0.5 px-2 text-[10px] text-blue-700 bg-white" onclick="window.posUnloadOrder()"><i class="fas fa-times"></i> Quitar</button>
            </div>
          </div>

          <!-- Lista de items del carrito (scroll independiente) -->
          <div class="flex-grow overflow-y-auto px-5 py-2 space-y-3" id="pos-cart-body" style="height: 0; flex-grow: 1; min-height: 0;">
            <!-- Items del carrito -->
          </div>

          <!-- Resumen de Totales y Pago (siempre visible al fondo) -->
          <div class="border-t px-5 pt-3 pb-4 space-y-3 flex-shrink-0" style="border-color:#E5E7EB;background:#FCFCFD">
            ${(posConfig.operational.enable_discounts || posConfig.operational.enable_freight) ? `
            <div class="grid grid-cols-2 gap-3 text-xs border-b pb-2 mb-2" style="border-color:#E5E7EB">
              ${posConfig.operational.enable_discounts ? `
              <div>
                <div class="flex justify-between items-center mb-1">
                  <label class="text-[10px] uppercase font-bold block" style="color:#6B7280">Descuento</label>
                  <select id="pos-cart-discount-type" onchange="window.posUpdateDiscountFreight()" class="text-[10px] font-bold border-none bg-transparent text-gray-500 cursor-pointer p-0 focus:ring-0 outline-none" style="height:auto; width:auto; background-image:none; padding-right:0;">
                    <option value="percent" ${posDiscountType === 'percent' ? 'selected' : ''}>%</option>
                    <option value="flat" ${posDiscountType === 'flat' ? 'selected' : ''}>$</option>
                  </select>
                </div>
                <input type="number" id="pos-cart-discount-input" class="form-input w-full text-xs py-1 px-2 font-bold" min="0" value="${posDiscountValue}" oninput="window.posUpdateDiscountFreight()" style="background:#fff;color:#0D2137;height:28px">
              </div>` : ''}
              ${posConfig.operational.enable_freight ? `
              <div>
                <label class="text-[10px] uppercase font-bold block mb-1" style="color:#6B7280">Flete ($)</label>
                <input type="number" id="pos-cart-freight-input" class="form-input w-full text-xs py-1 px-2 font-bold" min="0" value="0" oninput="window.posUpdateDiscountFreight()" style="background:#fff;color:#0D2137;height:28px">
              </div>` : ''}
            </div>` : ''}

            <div class="space-y-1 text-xs">
              ${posConfig.operational.enable_bag_tax !== false ? `
              <div class="flex justify-end pb-1">
                <button type="button" class="px-2 py-0.5 rounded-md border border-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100 text-[10px] font-bold cursor-pointer" onclick="window.addPlasticBagToPOSCart()">
                  <i class="fas fa-bag-shopping mr-1"></i> + Bolsa Plástica ($${posConfig.operational.default_bag_tax ?? 66})
                </button>
              </div>` : ''}
              <div class="flex justify-between" style="color:#6B7280"><span>Subtotal:</span> <span id="pos-cart-sub" class="font-bold" style="color:#374151">$ 0</span></div>
              <div class="flex justify-between" style="color:#6B7280"><span>Impuestos (IVA/INC/Bolsas):</span> <span id="pos-cart-iva" class="font-bold" style="color:#374151">$ 0</span></div>
              <div class="flex justify-between text-emerald-600 font-bold" id="pos-cart-promo-savings-row" style="display:none"><span>Ahorro en Promos:</span> <span id="pos-cart-promo-savings-val">-$ 0</span></div>
              ${posConfig.operational.enable_discounts ? `<div class="flex justify-between text-red-500" id="pos-cart-discount-row" style="display:none"><span>Descuento Gral:</span> <span id="pos-cart-discount-val" class="font-bold">-$ 0</span></div>` : ''}
              ${posConfig.operational.enable_freight ? `<div class="flex justify-between text-emerald-600" id="pos-cart-freight-row" style="display:none"><span>Flete:</span> <span id="pos-cart-freight-val" class="font-bold">+$ 0</span></div>` : ''}
              <div class="flex justify-between text-base border-t pt-2 font-extrabold" style="border-color:#E5E7EB;color:#0D2137">
                <span>TOTAL A PAGAR:</span> <span id="pos-cart-total" class="text-blue-500 text-lg">$ 0</span>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2 pt-1">
              <button class="btn btn-outline py-2 font-semibold text-[9px] text-orange-500 hover:text-orange-400 flex flex-col items-center justify-center gap-1" onclick="window.openArqueoPOSModal()" title="Cerrar caja y arqueo">
                <i class="fas fa-lock"></i><span>ARQUEO</span>
              </button>
              <button class="btn btn-outline py-2 font-semibold text-[9px] text-purple-600 hover:text-purple-500 hover:border-purple-400 border-purple-200 bg-purple-50/20 flex flex-col items-center justify-center gap-1" onclick="window.openPOSCashMovementsModal()" title="Registrar gastos o recaudos directos (F9)">
                <i class="fas fa-money-bill-transfer"></i><span>MOV. CAJA <kbd class="bg-purple-100 text-purple-800 text-[8px] font-mono px-1 rounded">F9</kbd></span>
              </button>
              <button class="btn btn-primary py-2 font-bold text-[9px] flex flex-col items-center justify-center gap-1" id="btn-pos-checkout" onclick="window.openPOSPaymentModal()" title="Cobrar y facturar (F2)">
                <i class="fas fa-cash-register"></i><span>FACTURAR <kbd class="bg-blue-800 text-white text-[8px] font-mono px-1 rounded">F2</kbd></span>
              </button>
            </div>
          </div>

        </div>
      </div>
    `;

    const initPosCustomerSearch = () => {
      const wrap = document.getElementById('pos-cart-customer-wrap');
      const input = document.getElementById('pos-cart-customer-search') as HTMLInputElement;
      const hidden = document.getElementById('pos-cart-customer') as HTMLInputElement;
      const results = document.getElementById('pos-cart-customer-results');
      if (!wrap || !input || !hidden || !results) return;

      const findById = (id: string) => posCustomers.find(c => c.id === id) || null;

      const sync = () => {
        const customer = findById(hidden.value);
        input.value = customer ? `${customer.doc_number || customer.nit || ''} - ${customer.name}` : '';
      };
      sync();

      const performSearch = (val: string) => {
        const query = val.toLowerCase().trim();
        const filtered = !query
          ? posCustomers.slice(0, 30)
          : posCustomers.filter(c => `${c.name} ${c.doc_number} ${c.nit}`.toLowerCase().includes(query)).slice(0, 30);

        if (!filtered.length) {
          const safeVal = (window as any).esc(val.trim());
          results.innerHTML = `
            <div class="p-3 text-xs text-center space-y-2">
              <div class="text-gray-500 font-medium">No se encontró cliente con "${safeVal || 'este criterio'}"</div>
              <button type="button" class="btn btn-sm btn-primary w-full py-1.5 text-xs font-bold flex items-center justify-center gap-1.5 rounded-lg shadow-2xs cursor-pointer"
                      onmousedown="event.preventDefault(); window.posQuickAddCustomer('${safeVal}')">
                <i class="fas fa-bolt text-amber-300"></i> Crear cliente rápido
              </button>
            </div>
          `;
          return;
        }

        results.innerHTML = filtered.map(c => `
          <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block"
                  onclick="window.selectPosCustomer('${(window as any).esc(c.id)}', '${(window as any).esc(c.doc_number || c.nit || '')} - ${(window as any).esc(c.name)}')">
            <div class="font-bold text-gray-800">${(window as any).esc(c.name)}</div>
            <div class="text-[10px] text-gray-500">Doc: ${c.doc_number || c.nit || 'S/N'}</div>
          </button>
        `).join('') + `
          <div class="p-1.5 border-t border-gray-100 bg-gray-50">
            <button type="button" class="w-full py-1 text-2xs text-blue-600 hover:text-blue-800 font-bold flex items-center justify-center gap-1 cursor-pointer"
                    onmousedown="event.preventDefault(); window.posQuickAddCustomer('${(window as any).esc(val.trim())}')">
              <i class="fas fa-plus-circle"></i> + Crear cliente rápido
            </button>
          </div>
        `;
      };

      input.addEventListener('focus', () => { performSearch(input.value); results.style.display = 'block'; });
      input.addEventListener('input', () => { hidden.value = ''; performSearch(input.value); results.style.display = 'block'; });
      input.addEventListener('blur', () => { setTimeout(() => { results.style.display = 'none'; }, 200); });

      (window as any).initKeyboardAutocomplete({
        input,
        results,
        itemSelector: 'button',
      });
    };

    (window as any).selectPosCustomer = function(id: string, text: string) {
      const hidden = document.getElementById('pos-cart-customer') as HTMLInputElement;
      const input = document.getElementById('pos-cart-customer-search') as HTMLInputElement;
      if (hidden && input) {
        hidden.value = id;
        input.value = text;
        selectedCustomerId = id;
      }
      saveActivePOSCartState();
    };

    initPosCustomerSearch();

    if (posConfig?.special?.keyboard_mode) {
      const searchInp = document.getElementById('pos-search-product') as HTMLInputElement;
      const resultsDiv = document.getElementById('pos-search-product-results');
      if (searchInp && resultsDiv) {
        (window as any).initKeyboardAutocomplete({
          input: searchInp,
          results: resultsDiv,
          itemSelector: 'button',
        });
      }
    }

    await window.loadPosProductsWithStock();

    // Restaurar carrito activo en curso si el explorador fue recargado
    const restored = restoreActivePOSCartState();
    if (restored && posCart.length > 0) {
      if (selectedCustomerId) {
        const cust = posCustomers.find((c: any) => c.id === selectedCustomerId);
        if (cust) {
          const hidden = document.getElementById('pos-cart-customer') as HTMLInputElement;
          const input = document.getElementById('pos-cart-customer-search') as HTMLInputElement;
          if (hidden) hidden.value = cust.id;
          if (input) input.value = `${cust.name} (${cust.doc_number || cust.nit || ''})`;
        }
      }
      if (selectedWarehouseId) {
        const whSelect = document.getElementById('pos-cart-warehouse') as HTMLSelectElement;
        if (whSelect) whSelect.value = selectedWarehouseId;
      }
      const discInput = document.getElementById('pos-cart-discount-input') as HTMLInputElement;
      const discTypeSelect = document.getElementById('pos-cart-discount-type') as HTMLSelectElement;
      if (discInput && posDiscountValue) discInput.value = String(posDiscountValue);
      if (discTypeSelect && posDiscountType) discTypeSelect.value = posDiscountType;
      const freightInput = document.getElementById('pos-cart-freight-input') as HTMLInputElement;
      if (freightInput && posFreightAmt) freightInput.value = String(posFreightAmt);

      if (loadedSalesOrderId) {
        const banner = document.getElementById('pos-loaded-order-banner');
        if (banner) banner.style.display = 'block';
      }

      window.renderPOSCart();
      (window as any).showToast(`Venta en curso recuperada automáticamente (${posCart.length} productos)`, 'info', 2500);
    }

    // Advertencia de navegación/recarga accidental si hay artículos en carrito
    if (!(window as any)._posBeforeUnloadAttached) {
      (window as any)._posBeforeUnloadAttached = true;
      window.addEventListener('beforeunload', (ev) => {
        if (posCart && posCart.length > 0) {
          ev.preventDefault();
          ev.returnValue = 'Tienes una venta con productos cargados en el POS. ¿Deseas recargar la página?';
          return ev.returnValue;
        }
      });
    }

    // Foco automático inicial y listeners de escáner y teclado
    setTimeout(() => {
      const searchInput = document.getElementById('pos-search-product') as HTMLInputElement;
      if (searchInput) {
        searchInput.focus();

        searchInput.addEventListener('keydown', async (ev) => {
          if (ev.key === 'Enter') {
            const resultsDiv = document.getElementById('pos-search-product-results');
            if (resultsDiv && resultsDiv.style.display !== 'none') {
              // Dejar que initKeyboardAutocomplete maneje la selección
              return;
            }
            const val = searchInput.value.trim();
            if (val === '') {
              // Enter con buscador vacío -> Ir a Cobrar
              ev.preventDefault();
              if (posCart.length > 0 && typeof (window as any).openPOSPaymentModal === 'function') {
                (window as any).openPOSPaymentModal();
              }
              return;
            }

            // Buscar coincidencia exacta por código de barra (SKU) u/o EAN
            const exactMatch = posProducts.find(p => String(p.code || '').trim() === val || String(p.ean_code || '').trim() === val);
            if (exactMatch) {
              ev.preventDefault();
              const allowNegative = posConfig?.operational?.allow_negative_stock;
              const inCart = posCart.find(item => item.id === exactMatch.id);
              const currentQty = inCart ? inCart.qty : 0;
              
              if (exactMatch.type === 'BIEN' && !allowNegative && currentQty + 1 > exactMatch.stock) {
                (window as any).showToast(`Existencias insuficientes para ${exactMatch.name} (disp. ${exactMatch.stock}).`, 'warning');
                return;
              }

              if (typeof (window as any).addToPOSCart === 'function') {
                (window as any).addToPOSCart(exactMatch.id);
              }
              playPOSBeep();

              searchInput.value = '';
              if (typeof (window as any).filterPosProducts === 'function') {
                (window as any).filterPosProducts();
              }
            }
          }
        });
      }
    }, 150);

    // Evitar que el clic en zonas muertas de la pantalla robe el foco del buscador
    const mainContainer = document.getElementById('pos-main-container') || mainWrap;
    if (mainContainer) {
      mainContainer.addEventListener('click', (ev) => {
        const target = ev.target as HTMLElement;
        const isInteractive = target.closest('input, textarea, select, button, a, [onclick], .btn, .interactive-item');
        if (!isInteractive) {
          const searchInput = document.getElementById('pos-search-product') as HTMLInputElement;
          if (searchInput) {
            searchInput.focus();
          }
        }
      });
    }

    window.renderPOSCategoryChips();
    initPOSGlobalShortcutsAndScanner();
  } catch (err: any) {
    (window as any).showToast(err.message || 'Error al iniciar POS', 'error');
  }
};

window.togglePOSFullscreen = function() {
  const el = document.getElementById('pos-main-container') || document.documentElement;
  if (!document.fullscreenElement) {
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
};

window.renderPOSStockReload = async function() {
  (window as any).showToast('Sincronizando inventario...', 'info');
  await window.loadPosProductsWithStock();
};

// Carga productos e inyecta stocks en tiempo real
window.loadPosProductsWithStock = async function() {
  try {
    const stockRows = await (window as any).API.getInventoryStock({ warehouseId: selectedWarehouseId });
    
    // Asocia cantidades a los productos
    posProducts.forEach(p => {
      if (p.type === 'SERVICIO') {
        p.stock = 9999;
      } else {
        const match = stockRows.find((s: any) => s.product_id === p.id);
        p.stock = match ? Number(match.qty_on_hand || 0) : 0;
      }
    });

    window.filterPosProducts();
    window.renderPOSCategoryChips();
  } catch (err: any) {
    (window as any).showToast('Error al actualizar existencias', 'error');
  }
};

function getProductPriceByConfig(prod: any, cfg: any) {
  const source = cfg?.special?.price_source || 'base_price';
  if (source === 'free') {
    // Si el precio es libre, sugerir base_price por defecto pero permitir editarlo.
    return Number(prod.base_price ?? 0);
  }
  const price = Number(prod[source] ?? 0);
  if (price <= 0 && source !== 'base_price') {
    return Number(prod.base_price ?? 0); // Fallback a Precio 1 si el seleccionado está en cero o no definido
  }
  return price;
}

window.renderPOSCategoryChips = function() {
  const bar = document.getElementById('pos-category-chips-bar');
  if (!bar) return;

  // Si la modalidad es por carpetas ('categories' o 'lines') o 'flat',
  // ocultar las pestañas superiores para evitar redundancia con el contenido
  const viewMode = posConfig?.special?.catalog_view_mode || 'grid';
  if (viewMode === 'categories' || viewMode === 'lines' || viewMode === 'flat') {
    bar.style.display = 'none';
    bar.innerHTML = '';
    return;
  }

  const cats = Array.from(new Set(posProducts.map((p: any) => (p.categoria || '').trim()).filter(Boolean))).sort();
  if (!cats.length) {
    bar.style.display = 'none';
    bar.innerHTML = '';
    return;
  }
  bar.style.display = 'flex';

  const isAll = !activeCategoryFilter;
  let html = `
    <button type="button" class="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 border-none cursor-pointer flex-shrink-0 ${isAll ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-400/20' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}" onclick="window.setCatalogCategoryFilter('')">
      <i class="fas fa-layer-group text-[10px]"></i> Todos <span class="text-[9px] ${isAll ? 'text-blue-100' : 'text-gray-500'}">(${posProducts.length})</span>
    </button>
  `;

  cats.forEach((cat: any) => {
    const isAct = activeCategoryFilter === cat;
    const count = posProducts.filter((p: any) => (p.categoria || '').trim() === cat).length;
    html += `
      <button type="button" class="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 border-none cursor-pointer flex-shrink-0 ${isAct ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-400/20' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}" onclick="window.setCatalogCategoryFilter('${(window as any).esc(cat)}')">
        ${(window as any).esc(cat)} <span class="text-[9px] ${isAct ? 'text-blue-100' : 'text-gray-500'}">(${count})</span>
      </button>
    `;
  });

  bar.innerHTML = html;
};

let _posScannerBuffer = '';
let _lastScannerKeyTime = 0;

function initPOSGlobalShortcutsAndScanner() {
  if ((window as any)._posShortcutsInitialized) return;
  (window as any)._posShortcutsInitialized = true;

  window.addEventListener('keydown', (ev: KeyboardEvent) => {
    const mainContainer = document.getElementById('pos-main-container');
    if (!mainContainer) return;

    // Verificar si hay un modal de confirmación o modal general abierto
    const modal = document.querySelector('.modal-container, .modal-backdrop');
    const isModalOpen = modal && window.getComputedStyle(modal).display !== 'none';

    // 1. Hotkeys de funciones rápidas
    if (ev.key === 'F2') {
      ev.preventDefault();
      if (isModalOpen) return;
      if (posCart.length > 0) {
        if (typeof (window as any).openPOSPaymentModal === 'function') {
          (window as any).openPOSPaymentModal();
        }
      } else {
        (window as any).showToast('El carrito está vacío. Agrega productos primero.', 'info');
      }
      return;
    }

    if (ev.key === 'F3') {
      ev.preventDefault();
      const sInp = document.getElementById('pos-search-product') as HTMLInputElement;
      if (sInp) {
        sInp.focus();
        sInp.select();
      }
      return;
    }

    if (ev.key === 'F4') {
      ev.preventDefault();
      const cInp = document.getElementById('pos-cart-customer-search') as HTMLInputElement;
      if (cInp) {
        cInp.focus();
        cInp.select();
      }
      return;
    }

    if (ev.key === 'F7') {
      ev.preventDefault();
      if (!isModalOpen && typeof (window as any).posHoldCart === 'function') {
        (window as any).posHoldCart();
      }
      return;
    }

    if (ev.key === 'F8') {
      ev.preventDefault();
      if (!isModalOpen && typeof (window as any).posShowHeldCartsModal === 'function') {
        (window as any).posShowHeldCartsModal();
      }
      return;
    }

    if (ev.key === 'F9') {
      ev.preventDefault();
      if (!isModalOpen && typeof (window as any).openPOSCashMovementsModal === 'function') {
        (window as any).openPOSCashMovementsModal();
      }
      return;
    }

    if (ev.key === 'F11') {
      ev.preventDefault();
      (window as any).togglePOSFullscreen();
      return;
    }

    // 2. Lector de Código de Barras (Hardware USB/Bluetooth)
    if (isModalOpen) return;

    const target = ev.target as HTMLElement;
    const isWriting = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT';

    const now = Date.now();
    const interval = now - _lastScannerKeyTime;
    _lastScannerKeyTime = now;

    if (ev.key === 'Enter') {
      if (_posScannerBuffer.length >= 3) {
        const scannedCode = _posScannerBuffer.trim();
        _posScannerBuffer = '';
        const match = posProducts.find((p: any) =>
          (p.code && p.code.toLowerCase() === scannedCode.toLowerCase()) ||
          (p.barcode && p.barcode.toLowerCase() === scannedCode.toLowerCase()) ||
          (p.ean_code && p.ean_code.toLowerCase() === scannedCode.toLowerCase())
        );

        if (match) {
          ev.preventDefault();
          const allowNegative = posConfig?.operational?.allow_negative_stock;
          const inCart = posCart.find(x => x.id === match.id);
          const currentQty = inCart ? inCart.qty : 0;
          if (match.type === 'BIEN' && !allowNegative && currentQty + 1 > match.stock) {
            (window as any).showToast(`Existencias insuficientes para ${match.name} (disp. ${match.stock}).`, 'warning');
            return;
          }
          (window as any).addToPOSCart(match.id);
          (window as any).showToast(`+1 ${(window as any).esc(match.name)} (Escaneado)`, 'success');
          const searchInput = document.getElementById('pos-search-product') as HTMLInputElement;
          if (searchInput) searchInput.value = '';
          return;
        }
      }
      _posScannerBuffer = '';
      return;
    }

    // Si el usuario escribe en un campo normalmente con cadencia humana (> 70ms), no es escáner
    if (isWriting && interval > 70) {
      _posScannerBuffer = '';
      return;
    }

    if (ev.key.length === 1) {
      if (interval > 80) {
        _posScannerBuffer = ev.key;
      } else {
        _posScannerBuffer += ev.key;
      }
    }
  });
}

window.setCatalogCategoryFilter = function(cat: string) {
  activeCategoryFilter = cat;
  window.filterPosProducts();
  window.renderPOSCategoryChips();
};

window.setCatalogLineFilter = function(ln: string) {
  activeLineFilter = ln;
  window.filterPosProducts();
};

window.clearCatalogFilter = function() {
  activeCategoryFilter = "";
  activeLineFilter = "";
  window.filterPosProducts();
  window.renderPOSCategoryChips();
};

window.filterPosProducts = function() {
  const query = (document.getElementById('pos-search-product') as HTMLInputElement)?.value.toLowerCase().trim() || '';
  const resultsDiv = document.getElementById('pos-search-product-results');

  if (posConfig?.special?.keyboard_mode && query) {
    if (resultsDiv) {
      const filtered = posProducts.filter(p => `${p.name} ${p.code} ${p.ean_code || ''}`.toLowerCase().includes(query));
      if (!filtered.length) {
        resultsDiv.innerHTML = '<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>';
        resultsDiv.style.display = 'block';
        return;
      }

      resultsDiv.innerHTML = filtered.slice(0, 30).map(p => {
        const price = getProductPriceByConfig(p, posConfig);
        const isOutOfStock = p.type === 'BIEN' && p.stock <= 0;
        const allowNegative = posConfig?.operational?.allow_negative_stock;
        const isBlocked = isOutOfStock && !allowNegative;

        return `
          <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block ${isBlocked ? 'opacity-55 cursor-not-allowed' : ''}"
                  data-id="${p.id}"
                  data-name="${(window as any).esc(p.name)}"
                  onmousedown="event.preventDefault()"
                  ${isBlocked ? 'disabled' : `onclick="window.onKeyboardSelectProduct('${p.id}')"`}>
            <div class="font-bold text-gray-800">${(window as any).esc(p.name)}</div>
            <div class="text-[10px] text-gray-500">Cód: ${p.code} | Stock: ${p.type === 'SERVICIO' ? 'Servicio' : p.stock} | Precio: ${(window as any).fmt(price)}</div>
          </button>
        `;
      }).join('');
      resultsDiv.style.display = 'block';
    }
    return;
  }

  if (resultsDiv) {
    resultsDiv.style.display = 'none';
    resultsDiv.innerHTML = '';
  }

  const grid = document.getElementById('pos-catalog-grid');
  if (!grid) return;

  // Si hay una búsqueda, resetear filtros condicionales de navegación
  if (query) {
    activeCategoryFilter = "";
    activeLineFilter = "";
  }

  const viewMode = posConfig?.special?.catalog_view_mode || 'grid';

  // 1. Mostrar categorías solo si la modalidad es 'categories' y no hay filtros ni búsquedas activas
  if (viewMode === 'categories' && !activeCategoryFilter && !query) {
    const cats = [...new Set(posProducts.map(p => p.categoria?.trim()).filter(Boolean))].sort();
    if (posProducts.some(p => !p.categoria?.trim())) {
      cats.push("Sin Categoría");
    }
    grid.innerHTML = `
      <div class="mb-3 px-1 flex items-center gap-2">
        <span class="text-xs font-bold uppercase tracking-wider text-gray-500"><i class="fas fa-folder-open text-blue-500 mr-1"></i> Categorías de Producto</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        ${cats.map(cat => `
          <div class="rounded-xl border p-5 text-center cursor-pointer transition-all duration-200 hover:scale-[1.02] flex flex-col justify-center items-center gap-3 hover:border-blue-300 shadow-sm" 
               style="border-color:#E5E7EB;background:#FCFCFD"
               onclick="window.setCatalogCategoryFilter('${(window as any).esc(cat)}')">
            <div class="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 text-lg">
              <i class="fas fa-folder"></i>
            </div>
            <span class="font-bold text-xs text-gray-700 truncate max-w-full" title="${(window as any).esc(cat)}">${(window as any).esc(cat)}</span>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }

  // 2. Mostrar líneas solo si la modalidad es 'lines' y no hay filtros ni búsquedas activas
  if (viewMode === 'lines' && !activeLineFilter && !query) {
    const lns = [...new Set(posProducts.map(p => p.linea?.trim()).filter(Boolean))].sort();
    if (posProducts.some(p => !p.linea?.trim())) {
      lns.push("Sin Línea");
    }
    grid.innerHTML = `
      <div class="mb-3 px-1 flex items-center gap-2">
        <span class="text-xs font-bold uppercase tracking-wider text-gray-500"><i class="fas fa-tags text-violet-500 mr-1"></i> Líneas de Producto</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        ${lns.map(ln => `
          <div class="rounded-xl border p-5 text-center cursor-pointer transition-all duration-200 hover:scale-[1.02] flex flex-col justify-center items-center gap-3 hover:border-violet-300 shadow-sm" 
               style="border-color:#E5E7EB;background:#FCFCFD"
               onclick="window.setCatalogLineFilter('${(window as any).esc(ln)}')">
            <div class="w-12 h-12 rounded-full bg-violet-50 flex items-center justify-center text-violet-500 text-lg">
              <i class="fas fa-tag"></i>
            </div>
            <span class="font-bold text-xs text-gray-700 truncate max-w-full" title="${(window as any).esc(ln)}">${(window as any).esc(ln)}</span>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }

  // 3. Filtrar lista de productos
  const filtered = posProducts.filter(p => {
    if (query) {
      return `${p.name} ${p.code} ${p.ean_code || ''}`.toLowerCase().includes(query);
    }
    if (activeCategoryFilter) {
      if (activeCategoryFilter === "Sin Categoría") {
        return !p.categoria?.trim();
      }
      return p.categoria?.trim() === activeCategoryFilter;
    }
    if (activeLineFilter) {
      if (activeLineFilter === "Sin Línea") {
        return !p.linea?.trim();
      }
      return p.linea?.trim() === activeLineFilter;
    }
    return true;
  });

  if (!filtered.length) {
    let returnBtn = "";
    if (activeCategoryFilter || activeLineFilter) {
      returnBtn = `<button class="btn btn-outline btn-sm mt-3" onclick="window.clearCatalogFilter()"><i class="fas fa-chevron-left"></i> Volver al Catálogo</button>`;
    }
    grid.innerHTML = `
      <div class="text-center py-12 text-gray-500 w-full col-span-3">
        <i class="fas fa-box-open text-3xl mb-2 block"></i> No se encontraron productos/servicios en el catálogo.
        <br>${returnBtn}
      </div>
    `;
    return;
  }

  // Generar miga de pan solo si venimos de navegación de carpetas
  let filterBreadcrumb = "";
  if (viewMode === 'categories' && activeCategoryFilter) {
    filterBreadcrumb = `
      <div class="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl p-3 mb-3 text-xs text-blue-800 font-medium">
        <span><i class="fas fa-folder-open mr-1"></i> Categoría: <strong>${(window as any).esc(activeCategoryFilter)}</strong></span>
        <button class="btn btn-sm btn-outline py-1 px-3 text-[10px] text-blue-700 bg-white" onclick="window.clearCatalogFilter()"><i class="fas fa-chevron-left"></i> Volver a categorías</button>
      </div>
    `;
  } else if (viewMode === 'lines' && activeLineFilter) {
    filterBreadcrumb = `
      <div class="flex items-center justify-between bg-violet-50 border border-violet-100 rounded-xl p-3 mb-3 text-xs text-violet-800 font-medium">
        <span><i class="fas fa-tags mr-1"></i> Línea: <strong>${(window as any).esc(activeLineFilter)}</strong></span>
        <button class="btn btn-sm btn-outline py-1 px-3 text-[10px] text-violet-700 bg-white" onclick="window.clearCatalogFilter()"><i class="fas fa-chevron-left"></i> Volver a líneas</button>
      </div>
    `;
  }

  const maxToShow = 48;
  const itemsToShow = filtered.slice(0, maxToShow);
  const showMoreAlert = filtered.length > maxToShow 
    ? `<div class="w-full text-center py-3 px-4 text-xs bg-blue-50/80 text-blue-700 rounded-xl border border-blue-100 font-medium mt-4 col-span-2 sm:col-span-3">
         <i class="fas fa-circle-info mr-1"></i> Mostrando ${maxToShow} de ${filtered.length} productos. Refina tu búsqueda para ver otros artículos.
       </div>`
    : '';

  const showImages = posConfig?.special?.show_product_images !== false;
  const pbUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
  const authToken = (window as any).pb?.authStore?.token || (window as any).pb?.authToken || '';

  grid.innerHTML = `
    ${filterBreadcrumb}
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
      ${itemsToShow.map(p => {
        const allowNegative = posConfig?.operational?.allow_negative_stock;
        const isOutOfStock = p.type === 'BIEN' && p.stock <= 0;
        const isBlocked = isOutOfStock && !allowNegative;

        const stockLabel = p.type === 'SERVICIO' ? 'SERVICIO' : `${p.stock} DISP <i class="fas fa-circle-info ml-1" style="font-size:8px"></i>`;
        const stockBadgeClass = p.type === 'SERVICIO'
          ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
          : p.stock > 10
            ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
            : p.stock > 0
              ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
              : 'bg-red-500/10 text-red-500 border border-red-500/20';

        const price = getProductPriceByConfig(p, posConfig);
        const isFree = posConfig?.special?.price_source === 'free';
        const priceLabel = isFree ? 'Precio Libre' : (window as any).fmt(price);
        const includesIvaBadge = !isFree && posConfig?.special?.prices_include_iva
          ? `<span class="text-[8px] text-orange-500 font-bold block leading-tight">IVA incl.</span>`
          : '';

        const imageUrl = (showImages && p.image)
          ? `${pbUrl}/api/files/products/${p.id}/${p.image}?thumb=300x300${authToken ? '&token=' + authToken : ''}`
          : '';

        const imageHtml = showImages
          ? (imageUrl
              ? `<div class="w-full h-28 rounded-lg overflow-hidden mb-2 bg-gray-50 flex items-center justify-center relative border border-gray-100 group">
                   <img src="${imageUrl}" alt="${(window as any).esc(p.name)}" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\\'flex flex-col items-center justify-center text-gray-300 w-full h-full p-2 text-center\\\'><i class=\\\'fas fa-image text-xl mb-1 text-gray-300\\\'></i><span class=\\\'text-[9px] text-gray-400 font-medium\\\'>Sin imagen</span></div>'" />
                 </div>`
              : `<div class="w-full h-24 rounded-lg mb-2 bg-gray-50/70 border border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-300">
                   <i class="fas fa-box-open text-xl mb-1 text-gray-300"></i>
                   <span class="text-[9px] text-gray-400 font-medium">Sin foto</span>
                 </div>`)
          : '';

        return `
          <div class="rounded-xl border p-3 flex flex-col justify-between relative select-none cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:border-blue-300 hover:shadow-sm ${isBlocked ? 'opacity-55 cursor-not-allowed' : ''}" 
               style="border-color:#E5E7EB;background:#FCFCFD"
               onclick="${isBlocked ? '' : `window.addToPOSCart('${p.id}')`}">
            <div>
              ${imageHtml}
              <div class="flex justify-between items-start gap-1">
                <span class="text-[9px] font-mono text-gray-400 block truncate" title="${(window as any).esc(p.code || '')}">[${(window as any).esc(p.code || 'S/C')}]</span>
                <span class="text-[9px] px-1.5 py-0.5 rounded font-bold ${stockBadgeClass} hover:scale-105 active:scale-95 transition-transform flex-shrink-0" onclick="event.stopPropagation(); window.showStockBreakdownModal('${p.id}', '${(window as any).esc(p.name)}')">${stockLabel}</span>
              </div>
              <h4 class="font-semibold text-xs text-gray-800 mt-1 line-clamp-2 leading-snug" title="${(window as any).esc(p.name)}">${(window as any).esc(p.name)}</h4>
            </div>
            <div class="mt-2.5 pt-2 border-t border-gray-100 flex justify-between items-end">
              <div>
                <span class="font-extrabold text-blue-600 text-sm tracking-tight">${priceLabel}</span>
                ${includesIvaBadge}
              </div>
              <span class="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 text-xs hover:bg-blue-500/20 active:scale-95 transition-all"><i class="fas fa-plus"></i></span>
            </div>
          </div>
        `;
      }).join('')}
      ${showMoreAlert}
    </div>
  `;
};

window.posOnCustomerChange = function() {
  selectedCustomerId = (document.getElementById('pos-cart-customer') as HTMLSelectElement)?.value || "";
  saveActivePOSCartState();
};

window.posOnWarehouseChange = async function() {
  selectedWarehouseId = (document.getElementById('pos-cart-warehouse') as HTMLSelectElement)?.value || "";
  posCart = [];
  clearActivePOSCartState();
  window.renderPOSCart();
  await window.loadPosProductsWithStock();
};

window.onKeyboardSelectProduct = function(productId: string) {
  const prod = posProducts.find(p => p.id === productId);
  if (!prod) return;

  const resultsDiv = document.getElementById('pos-search-product-results');
  if (resultsDiv) resultsDiv.style.display = 'none';

  // Clear search input
  const searchInput = document.getElementById('pos-search-product') as HTMLInputElement;
  if (searchInput) searchInput.value = '';

  const price = getProductPriceByConfig(prod, posConfig);
  const allowPriceEdit = !!posConfig?.special?.allow_price_edit || posConfig?.special?.price_source === 'free';

  const html = `
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="p-3 rounded-xl bg-blue-50 border border-blue-100 text-blue-800 font-medium">
        Agregar al carrito: <strong>${(window as any).esc(prod.name)}</strong>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Cantidad</label>
          <input type="number" id="kbd-qty-inp" class="form-input w-full font-bold text-lg text-center" min="1" step="1" value="1" style="background:#fff;color:#0D2137">
        </div>
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Precio Unitario</label>
          <input type="number" id="kbd-price-inp" class="form-input w-full font-bold text-lg text-right" min="0" step="50" value="${price}" ${allowPriceEdit ? '' : 'disabled'} style="background:#fff;color:#0D2137">
        </div>
      </div>
    </div>
  `;

  const footer = `
    <button class="btn btn-outline" onclick="window.closeKbdPrompt()">Cancelar</button>
    <button class="btn btn-primary" id="btn-kbd-confirm" onclick="window.confirmKbdProductAdd('${prod.id}')">Agregar (Enter)</button>
  `;

  (window as any).openModal(`Agregar Producto`, html, footer, false);

  // Focus quantity field automatically
  setTimeout(() => {
    const qtyInp = document.getElementById('kbd-qty-inp') as HTMLInputElement;
    if (qtyInp) {
      qtyInp.focus();
      qtyInp.select();
      
      qtyInp.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          if (allowPriceEdit) {
            const priceInp = document.getElementById('kbd-price-inp') as HTMLInputElement;
            if (priceInp) {
              priceInp.focus();
              priceInp.select();
            }
          } else {
            window.confirmKbdProductAdd(prod.id);
          }
        }
      });
    }

    if (allowPriceEdit) {
      const priceInp = document.getElementById('kbd-price-inp') as HTMLInputElement;
      if (priceInp) {
        priceInp.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter') {
            ev.preventDefault();
            window.confirmKbdProductAdd(prod.id);
          }
        });
      }
    }
  }, 100);
};

window.closeKbdPrompt = function() {
  (window as any).closeModal();
  setTimeout(() => {
    const searchInput = document.getElementById('pos-search-product') as HTMLInputElement;
    if (searchInput) {
      searchInput.focus();
      if (typeof (window as any).filterPosProducts === 'function') {
        (window as any).filterPosProducts();
      }
    }
  }, 50);
};

window.confirmKbdProductAdd = function(productId: string) {
  const prod = posProducts.find(p => p.id === productId);
  if (!prod) return;

  const qty = parseFloat((document.getElementById('kbd-qty-inp') as HTMLInputElement)?.value || '0');
  const price = parseFloat((document.getElementById('kbd-price-inp') as HTMLInputElement)?.value || '0');

  if (Number.isNaN(qty) || qty <= 0) {
    (window as any).showToast('Cantidad no válida', 'warning');
    return;
  }
  if (Number.isNaN(price) || price < 0) {
    (window as any).showToast('Precio no válido', 'warning');
    return;
  }

  const allowNegative = posConfig?.operational?.allow_negative_stock;
  const inCart = posCart.find(item => item.id === productId);
  const currentQty = inCart ? inCart.qty : 0;

  if (prod.type === 'BIEN' && !allowNegative && currentQty + qty > prod.stock) {
    (window as any).showToast(`Existencias insuficientes. Stock disponible: ${prod.stock}`, 'warning');
    return;
  }

  if (inCart) {
    inCart.qty += qty;
    inCart.sales_price = price;
  } else {
    posCart.push({
      id: prod.id,
      code: prod.code,
      name: prod.name,
      sales_price: price,
      iva_rate: prod.iva_rate ?? 19,
      qty: qty,
      type: prod.type,
    });
  }

  (window as any).showToast(`Agregado al carrito: ${prod.name} (x${qty})`, 'info', 1500);
  window.renderPOSCart();
  window.closeKbdPrompt();
};

window.addToPOSCart = function(productId: string) {
  const prod = posProducts.find(p => p.id === productId);
  if (!prod) return;

  const inCart = posCart.find(item => item.id === productId);
  const currentQty = inCart ? inCart.qty : 0;

  const allowNegative = posConfig?.operational?.allow_negative_stock;

  if (prod.type === 'BIEN' && !allowNegative && currentQty + 1 > prod.stock) {
    (window as any).showToast(`No puedes vender más de ${prod.stock} unidades de este producto (stock insuficiente).`, 'warning');
    return;
  }

  if (inCart) {
    inCart.qty++;
  } else {
    const price = getProductPriceByConfig(prod, posConfig);
    posCart.push({
      id: prod.id,
      code: prod.code,
      name: prod.name,
      sales_price: price,
      iva_rate: prod.iva_rate ?? 19,
      inc_rate: Number(prod.inc_rate || 0),
      bag_tax_per_unit: Number(prod.bag_tax_per_unit || 0),
      other_tax_rate: Number(prod.other_tax_rate || 0),
      qty: 1,
      type: prod.type,
    });
  }

  (window as any).showToast(`Agregado al carrito: ${prod.name}`, 'info', 1500);
  window.renderPOSCart();
};

(window as any).togglePOSCartLineInc = function(id: string) {
  const item = posCart.find(x => x.id === id);
  if (!item) return;
  if (Number(item.inc_rate || 0) > 0) {
    item.inc_rate = 0;
  } else {
    item.inc_rate = 8;
    item.iva_rate = 0; // Consumo inmediato 8% INC excluye IVA
  }
  window.renderPOSCart();
};

(window as any).addPlasticBagToPOSCart = function() {
  if (posConfig?.operational?.enable_bag_tax === false) {
    (window as any).showToast('El impuesto a bolsas plásticas está deshabilitado en Configuración POS.', 'warning');
    return;
  }
  const bagTax = Math.max(0, Number(posConfig?.operational?.default_bag_tax ?? 66));
  const bagId = '__POS_PLASTIC_BAG__';
  const existing = posCart.find(x => x.id === bagId);
  if (existing) {
    existing.qty++;
  } else {
    posCart.push({
      id: bagId,
      code: 'BOLSA-INC',
      name: 'Bolsa Plástica (Imp. Nominal)',
      sales_price: bagTax,
      iva_rate: 0,
      inc_rate: 0,
      bag_tax_per_unit: bagTax,
      other_tax_rate: 0,
      qty: 1,
      type: 'SERVICIO',
      is_bag_tax: true,
    });
  }
  window.renderPOSCart();
};

window.updateCartQty = function(id: string, delta: number) {
  const item = posCart.find(x => x.id === id);
  if (!item) return;

  const prod = posProducts.find(p => p.id === id);
  if (!prod) return;

  const allowNegative = posConfig?.operational?.allow_negative_stock;

  if (item.qty + delta <= 0) {
    posCart = posCart.filter(x => x.id !== id);
  } else {
    if (prod.type === 'BIEN' && !allowNegative && item.qty + delta > prod.stock) {
      (window as any).showToast('Existencias insuficientes en bodega.', 'warning');
      return;
    }
    item.qty += delta;
  }

  window.renderPOSCart();
};

window.removeCartItem = function(id: string) {
  posCart = posCart.filter(x => x.id !== id);
  window.renderPOSCart();
};

window.clearPOSCart = function() {
  posCart = [];
  loadedSalesOrderId = null;
  loadedSellerId = null;
  clearActivePOSCartState();
  const banner = document.getElementById('pos-loaded-order-banner');
  if (banner) banner.style.display = 'none';
  window.renderPOSCart();
};

function applyAutomaticPromotions() {
  posCart.forEach(item => {
    // Si tiene descuento manual de cajero, se respeta y no se aplican promociones automáticas
    if (item.manual_discount_pct !== undefined && item.manual_discount_pct > 0) {
      item.discount_pct = item.manual_discount_pct;
      item.discount_amount = Math.round(item.sales_price * (item.discount_pct / 100) * 100) / 100;
      item.promo_name = "Desc. Manual";
      return;
    }

    item.discount_pct = 0;
    item.discount_amount = 0;
    item.promo_name = "";

    if (!posPromotions || !posPromotions.length) return;

    let bestDiscountAmt = 0;
    let bestPromoName = "";
    let bestPromoPct = 0;

    posPromotions.forEach(promo => {
      if (!promo.active) return;

      // 1. Paga X Lleva Y (BOGO / Volumen)
      if (promo.type === 'bogo' && item.id === promo.product_id) {
        const groupSize = promo.buy_qty + promo.get_qty;
        if (item.qty >= groupSize) {
          const numGroups = Math.floor(item.qty / groupSize);
          const discountedQty = numGroups * promo.get_qty;
          const totalDiscount = discountedQty * item.sales_price * (promo.discount_pct / 100);
          const discountPerUnit = totalDiscount / item.qty;
          if (discountPerUnit > bestDiscountAmt) {
            bestDiscountAmt = discountPerUnit;
            bestPromoName = promo.name;
            bestPromoPct = Math.round((totalDiscount / (item.qty * item.sales_price)) * 100);
          }
        }
      }
      // 2. Descuento porcentual por producto
      else if (promo.type === 'percent_product' && item.id === promo.product_id) {
        const discountPerUnit = item.sales_price * (promo.discount_pct / 100);
        if (discountPerUnit > bestDiscountAmt) {
          bestDiscountAmt = discountPerUnit;
          bestPromoName = promo.name;
          bestPromoPct = promo.discount_pct;
        }
      }
      // 3. Descuento porcentual por categoría
      else if (promo.type === 'percent_category') {
        const prod = posProducts.find(p => p.id === item.id);
        if (prod && prod.categoria?.trim() === promo.category?.trim()) {
          const discountPerUnit = item.sales_price * (promo.discount_pct / 100);
          if (discountPerUnit > bestDiscountAmt) {
            bestDiscountAmt = discountPerUnit;
            bestPromoName = promo.name;
            bestPromoPct = promo.discount_pct;
          }
        }
      }
      // 4. Descuento de valor fijo por producto (Oferta)
      else if (promo.type === 'flat_product' && item.id === promo.product_id) {
        const discountPerUnit = Number(promo.discount_flat || 0);
        if (discountPerUnit > bestDiscountAmt) {
          bestDiscountAmt = discountPerUnit;
          bestPromoName = promo.name;
          bestPromoPct = Math.round((discountPerUnit / item.sales_price) * 100);
        }
      }
    });

    if (bestDiscountAmt > 0) {
      item.discount_amount = Math.round(bestDiscountAmt * 100) / 100;
      item.discount_pct = bestPromoPct;
      item.promo_name = bestPromoName;
    }
  });
}

window.updateCartItemDiscount = function(id: string, val: string) {
  const pct = parseFloat(val);
  if (Number.isNaN(pct) || pct < 0 || pct > 100) {
    (window as any).showToast('Porcentaje de descuento no válido (0 a 100)', 'warning');
    return;
  }
  const item = posCart.find(x => x.id === id);
  if (item) {
    item.manual_discount_pct = pct;
    window.renderPOSCart();
  }
};

window.renderPOSCart = function() {
  const body = document.getElementById('pos-cart-body');
  if (!body) return;

  if (!posCart.length) {
    clearActivePOSCartState();
    body.innerHTML = `
      <div class="flex-grow flex flex-col justify-center items-center py-12 text-gray-500 h-full border border-dashed border-gray-800 rounded-2xl">
        <i class="fas fa-basket-shopping text-3xl mb-2"></i>
        <p class="text-xs">Carrito vacío. Haz clic en los artículos de la izquierda.</p>
      </div>
    `;
    const sub = document.getElementById('pos-cart-sub');
    const iva = document.getElementById('pos-cart-iva');
    const tot = document.getElementById('pos-cart-total');
    if (sub) sub.textContent = (window as any).fmt(0);
    if (iva) iva.textContent = (window as any).fmt(0);
    if (tot) tot.textContent = (window as any).fmt(0);

    const discRow = document.getElementById('pos-cart-discount-row');
    if (discRow) discRow.style.display = 'none';
    const freightRow = document.getElementById('pos-cart-freight-row');
    if (freightRow) freightRow.style.display = 'none';
    const promoRow = document.getElementById('pos-cart-promo-savings-row');
    if (promoRow) promoRow.style.display = 'none';

    const discInput = document.getElementById('pos-cart-discount-input') as HTMLInputElement;
    if (discInput) discInput.value = '0';
    const discTypeSelect = document.getElementById('pos-cart-discount-type') as HTMLSelectElement;
    if (discTypeSelect) discTypeSelect.value = 'percent';
    const freightInput = document.getElementById('pos-cart-freight-input') as HTMLInputElement;
    if (freightInput) freightInput.value = '0';
 
    posDiscountType = 'percent';
    posDiscountValue = 0;
    posFreightAmt = 0;
    return;
  }

  // Aplicar promociones antes de renders y totales
  applyAutomaticPromotions();

  let subtotal = 0;
  let ivaTotal = 0;
  let totalLineSavings = 0;
  const includesIva = !!posConfig?.special?.prices_include_iva;

  body.innerHTML = posCart.map(item => {
    const discountAmt = item.discount_amount || 0;
    const netUnitPrice = item.sales_price - discountAmt;
    if (discountAmt > 0) {
      totalLineSavings += discountAmt * item.qty;
    }

    const tax = calcItemTax(netUnitPrice, item.iva_rate, posConfig, {
      incRate: item.inc_rate || 0,
      bagTaxPerUnit: item.bag_tax_per_unit || 0,
      otherTaxRate: item.other_tax_rate || 0,
    });
    const itemSub = item.qty * tax.base;
    const itemIva = item.qty * tax.ivaAmount;
    const itemTotal = item.qty * tax.total;
    subtotal += itemSub;
    ivaTotal += itemIva;

    const isPriceEditable = posConfig?.special?.price_source === 'free' || posConfig?.special?.allow_price_edit;
    
    let priceDisplay = '';
    if (isPriceEditable) {
      priceDisplay = `<input type="number" min="0" step="50" class="form-input py-0.5 px-1 text-xs w-20 font-bold inline-block text-right" value="${item.sales_price}" onchange="window.updateCartItemPrice('${item.id}', this.value)" style="background:#fff;color:#0D2137;border:1px solid #DCE6F8;height:24px">`;
    } else {
      priceDisplay = `<strong>${(window as any).fmt(item.sales_price)}</strong>`;
    }
    if (discountAmt > 0) {
      priceDisplay = `<span class="text-gray-400 line-through mr-1">${(window as any).fmt(item.sales_price)}</span>` + priceDisplay + ` <span class="text-[10px] text-emerald-600 font-bold">(${(window as any).fmt(netUnitPrice)} net)</span>`;
    }

    const prod = posProducts.find(p => p.id === item.id);
    const stockLabelVal = item.type === 'SERVICIO' ? 'SERVICIO' : `${prod ? prod.stock : 0} DISP`;
    const stockCartHtml = item.type === 'SERVICIO'
      ? ''
      : `<span>| Stock: </span><span class="cursor-pointer hover:underline text-blue-600 font-bold" onclick="window.showStockBreakdownModal('${item.id}', '${(window as any).esc(item.name)}')">${stockLabelVal} <i class="fas fa-circle-info text-[9px]"></i></span>`;

    const extraTaxBadges = [
      (item.inc_rate > 0 ? `<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold">INC ${item.inc_rate}%</span>` : ''),
      (item.bag_tax_per_unit > 0 ? `<span class="px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 text-[9px] font-bold">Bolsa ${(window as any).fmt(item.bag_tax_per_unit)}</span>` : ''),
      (item.other_tax_rate > 0 ? `<span class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[9px] font-bold">ICUI ${item.other_tax_rate}%</span>` : ''),
      (posConfig?.operational?.enable_inc !== false && !item.is_bag_tax ? `<button type="button" class="px-1.5 py-0.5 rounded border border-amber-300 text-amber-700 hover:bg-amber-50 text-[9px] font-semibold cursor-pointer bg-white" onclick="window.togglePOSCartLineInc('${item.id}')" title="Alternar Impoconsumo 8%">${item.inc_rate > 0 ? 'Quitar INC' : '+INC 8%'}</button>` : ''),
    ].filter(Boolean).join(' ');

    const ivaLabel = includesIva
      ? `<span class="text-orange-500 font-bold">(IVA incl. ${item.iva_rate}%)</span> ${extraTaxBadges} ${stockCartHtml}`
      : `<span>| IVA: ${item.iva_rate}%</span> ${extraTaxBadges} ${stockCartHtml}`;

    const manualDiscInput = posConfig.operational.enable_discounts
      ? `<div class="flex items-center gap-1.5 mt-1 text-[11px]">
           <span class="text-gray-500">Desc %:</span>
           <input type="number" min="0" max="100" class="form-input text-center font-bold text-gray-800" value="${item.manual_discount_pct ?? 0}" onchange="window.updateCartItemDiscount('${item.id}', this.value)" style="background:#FFFFFF;color:#0D2137;border:1px solid #CBD5E1;height:28px;width:48px;padding:2px 4px;font-size:11px;border-radius:6px">
         </div>`
      : '';

    const promoBadge = (item.promo_name && item.promo_name !== 'Desc. Manual')
      ? `<span class="badge text-[9px] mt-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded-md flex items-center gap-1 max-w-max font-bold"><i class="fas fa-tag"></i> ${item.promo_name} (-${(window as any).fmt(discountAmt * item.qty)})</span>`
      : '';

    return `
      <div class="rounded-xl p-3 border flex justify-between items-center gap-3 transition-all" style="border-color:#E2E8F0;background:#FFFFFF;box-shadow:0 1px 2px rgba(13,33,55,0.04)">
        <div class="flex-grow">
          <h5 class="font-bold text-xs text-slate-900 line-clamp-1">${(window as any).esc(item.name)}</h5>
          <div class="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5 flex-wrap">
            <span>Precio:</span> ${priceDisplay} ${ivaLabel}
            ${manualDiscInput}
            ${promoBadge}
            <span class="ml-auto font-bold text-slate-700">${(window as any).fmt(itemTotal)}</span>
          </div>
        </div>
        <div class="flex items-center gap-1.5">
          <div class="flex items-center gap-0.5 border rounded-lg p-0.5" style="border-color:#CBD5E1;background:#F8FAFC">
            <button type="button" class="w-9 h-9 rounded-md flex items-center justify-center text-slate-800 hover:bg-slate-200/70 active:scale-95 transition-transform border-none bg-transparent cursor-pointer" onclick="window.updateCartQty('${item.id}', -1)" title="Disminuir cantidad"><i class="fas fa-minus text-xs"></i></button>
            <span class="text-xs text-slate-900 font-bold px-2 min-w-[24px] text-center">${(window as any).fmtN(item.qty)}</span>
            <button type="button" class="w-9 h-9 rounded-md flex items-center justify-center text-slate-800 hover:bg-slate-200/70 active:scale-95 transition-transform border-none bg-transparent cursor-pointer" onclick="window.updateCartQty('${item.id}', 1)" title="Aumentar cantidad"><i class="fas fa-plus text-xs"></i></button>
          </div>
          <button type="button" class="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 active:scale-95 transition-all border-none bg-transparent cursor-pointer" onclick="window.removeCartItem('${item.id}')" title="Quitar producto"><i class="fas fa-times text-sm"></i></button>
        </div>
      </div>
    `;
  }).join('');

  const cartTotals = calcPOSCartTotals(posCart, posConfig, posDiscountType, posDiscountValue, posFreightAmt);
  subtotal = cartTotals.subtotal;
  ivaTotal = cartTotals.ivaTotal + cartTotals.incTotal + cartTotals.bagTaxTotal + cartTotals.otherTaxTotal;
  totalLineSavings = cartTotals.totalLineSavings;
  const discountAmount = cartTotals.discountAmount;
  const freightAmount = cartTotals.freightAmount;
  const total = cartTotals.total;

  const subLbl = document.getElementById('pos-cart-sub');
  const ivaLbl = document.getElementById('pos-cart-iva');
  const totLbl = document.getElementById('pos-cart-total');

  if (subLbl) subLbl.textContent = (window as any).fmt(subtotal);
  if (ivaLbl) ivaLbl.textContent = (window as any).fmt(ivaTotal);

  const discRow = document.getElementById('pos-cart-discount-row');
  const discLbl = document.getElementById('pos-cart-discount-val');
  if (discRow && discLbl) {
    if (discountAmount > 0) {
      discRow.style.display = 'flex';
      discLbl.textContent = `-${(window as any).fmt(discountAmount)}`;
    } else {
      discRow.style.display = 'none';
    }
  }

  // Ahorro en Promociones / Descuentos de línea
  const promoRow = document.getElementById('pos-cart-promo-savings-row');
  const promoLbl = document.getElementById('pos-cart-promo-savings-val');
  if (promoRow && promoLbl) {
    if (totalLineSavings > 0) {
      promoRow.style.display = 'flex';
      promoLbl.textContent = `-${(window as any).fmt(totalLineSavings)}`;
    } else {
      promoRow.style.display = 'none';
    }
  }

  const freightRow = document.getElementById('pos-cart-freight-row');
  const freightLbl = document.getElementById('pos-cart-freight-val');
  if (freightRow && freightLbl) {
    if (freightAmount > 0) {
      freightRow.style.display = 'flex';
      freightLbl.textContent = `+${(window as any).fmt(freightAmount)}`;
    } else {
      freightRow.style.display = 'none';
    }
  }

  if (totLbl) totLbl.textContent = (window as any).fmt(total);
  saveActivePOSCartState();
};

window.posUpdateDiscountFreight = function() {
  const discInput = document.getElementById('pos-cart-discount-input') as HTMLInputElement;
  const freightInput = document.getElementById('pos-cart-freight-input') as HTMLInputElement;
  const discTypeSelect = document.getElementById('pos-cart-discount-type') as HTMLSelectElement;

  if (discTypeSelect) {
    posDiscountType = discTypeSelect.value as 'percent' | 'flat';
  }
  if (discInput) {
    const val = parseFloat(discInput.value);
    if (posDiscountType === 'percent') {
      posDiscountValue = Number.isNaN(val) ? 0 : Math.max(0, Math.min(100, val));
    } else {
      posDiscountValue = Number.isNaN(val) ? 0 : Math.max(0, val);
    }
  }
  if (freightInput) {
    const val = parseFloat(freightInput.value);
    posFreightAmt = Number.isNaN(val) ? 0 : Math.max(0, val);
  }
  window.renderPOSCart();
};

window.updateCartItemPrice = function(id: string, val: string) {
  const price = parseFloat(val);
  if (Number.isNaN(price) || price < 0) {
    (window as any).showToast('Precio no válido', 'warning');
    return;
  }
  const item = posCart.find(x => x.id === id);
  if (item) {
    item.sales_price = price;
    window.renderPOSCart();
  }
};

// --- Modal de Arqueo y Cierre ---

window.openArqueoPOSModal = async function() {
  if (!activeShift) return;

  try {
    const totals = await window.calculatePOSShiftTotals(activeShift.id);
    const cashSales = totals.cashSales;
    const cashRecaudos = totals.cashRecaudos;
    const cashEgresos = totals.cashEgresos;
    const bankRecaudos = totals.bankRecaudos || 0;
    const bankEgresos = totals.bankEgresos || 0;
    const expectedCash = totals.expectedCash;

    const bodyHtml = `
      <div class="space-y-5 text-sm" style="color:#374151">
        <div class="text-center p-4 rounded-xl mb-3" style="background:#F3F4F6">
          <span class="text-xs text-gray-500 block uppercase font-bold">Total Esperado en Efectivo Físico</span>
          <span class="text-2xl font-black text-blue-700">${(window as any).fmt(expectedCash)}</span>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div><div class="text-xs text-gray-500">Base Efectivo Apertura</div><div class="font-bold text-gray-800">${(window as any).fmt(activeShift.cash_initial)}</div></div>
          <div><div class="text-xs text-gray-500">Ventas en Efectivo (+)</div><div class="font-bold text-gray-800">${(window as any).fmt(cashSales)}</div></div>
          <div><div class="text-xs text-gray-500">Recaudos en Efectivo (+)</div><div class="font-bold text-green-600">${(window as any).fmt(cashRecaudos)}</div></div>
          <div><div class="text-xs text-gray-500">Egresos en Efectivo (-)</div><div class="font-bold text-red-600">${(window as any).fmt(cashEgresos)}</div></div>
        </div>

        <div class="p-3.5 rounded-xl space-y-2" style="background:#EFF6FF;border:1px solid #BFDBFE">
          <span class="text-[10px] text-blue-800 block uppercase font-bold tracking-wider">Movimientos por Banco (No afectan caja física)</span>
          <div class="grid grid-cols-2 gap-4 text-xs">
            <div><div class="text-gray-500">Recaudos por Transf. (+)</div><div class="font-bold text-blue-700">${(window as any).fmt(bankRecaudos)}</div></div>
            <div><div class="text-gray-500">Egresos por Transf. (-)</div><div class="font-bold text-blue-700">${(window as any).fmt(bankEgresos)}</div></div>
          </div>
        </div>

        <div class="border-t pt-4 space-y-4" style="border-color:#E5E7EB">
          <div>
            <label class="form-label font-bold text-gray-700 mb-1.5 block">Efectivo Físico Contado en Cajón <span style="color:#EF4444">*</span></label>
            <div class="relative">
              <span class="absolute left-3 top-2.5 text-gray-400 font-bold">$</span>
              <input type="number" id="pos-close-actual" class="form-input w-full pl-8 font-black text-lg text-gray-900" min="0" step="50" value="${expectedCash}">
            </div>
            <p class="text-[10px] text-gray-400 mt-1">Digita el valor real de los billetes y monedas que tienes en la caja física.</p>
          </div>

          <div>
            <label class="form-label font-bold text-gray-700 mb-1.5 block">Notas y Observaciones de Cierre</label>
            <textarea id="pos-close-notes" class="form-input w-full text-gray-800" rows="3" placeholder="Ej: Faltante por entrega de vueltas, descuadre de sencillo, todo cuadra ok..."></textarea>
          </div>
        </div>
      </div>
    `;

    const footer = `
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-danger" id="btn-pos-close-shift" onclick="window.closePOSShift()"><i class="fas fa-lock mr-1"></i> CERTIFICAR Y CERRAR TURNO</button>
    `;

    (window as any).openModal(`Cierre de Caja y Arqueo Diario`, bodyHtml, footer, false);
  } catch (err: any) {
    (window as any).showToast('Error al calcular arqueo', 'error');
  }
};

window.closePOSShift = async function() {
  const btn = document.getElementById('btn-pos-close-shift') as HTMLButtonElement;
  const counted = parseFloat((document.getElementById('pos-close-actual') as HTMLInputElement)?.value || '0');
  const notes = (document.getElementById('pos-close-notes') as HTMLTextAreaElement)?.value.trim() || '';

  if (Number.isNaN(counted) || counted < 0) {
    (window as any).showToast('Digita una cantidad de efectivo físico válida.', 'warning');
    return;
  }

  if (btn) { btn.disabled = true; btn.textContent = 'Guardando cierre...'; }

  try {
    // Recalcular
     const totals = await window.calculatePOSShiftTotals(activeShift.id);
     const cashSales = totals.cashSales;
     const cashRecaudos = totals.cashRecaudos;
     const cashEgresos = totals.cashEgresos;
     const bankRecaudos = totals.bankRecaudos || 0;
     const bankEgresos = totals.bankEgresos || 0;
     const expected = totals.expectedCash;
 
     await (window as any).pb.update('pos_shifts', activeShift.id, {
       closed_at: (window as any).nowStr(),
       cash_sales: cashSales,
       cash_recaudos: cashRecaudos,
       cash_egresos: cashEgresos,
       bank_recaudos: bankRecaudos,
       bank_egresos: bankEgresos,
       cash_expected: expected,
       cash_actual: counted,
       status: 'closed',
       notes: notes
    });

    const diff = counted - expected;
    const closedShiftId = activeShift.id;
    activeShift = null;
    clearActivePOSCartState();

    // Mostrar modal con resumen de cierre y opciones de impresión
    const diffText = Math.abs(diff) < 0.01 
      ? '<span class="text-green-600 font-bold">Caja Cuadrada</span>' 
      : (diff > 0 
          ? `<span class="text-orange-600 font-bold">Sobrante: ${(window as any).fmt(diff)}</span>` 
          : `<span class="text-red-600 font-bold">Faltante: ${(window as any).fmt(diff)}</span>`);

    const successHtml = `
      <div class="space-y-4 text-center text-sm" style="color:#374151">
        <div class="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xl mx-auto mb-2">
          <i class="fas fa-check-double"></i>
        </div>
        <h4 class="font-extrabold text-base text-gray-900">¡Turno de Caja Cerrado con Éxito!</h4>
        <p class="text-xs text-gray-500">Se han guardado todos los datos contables y de arqueo del turno.</p>
        
        <div class="bg-gray-50 p-3.5 rounded-xl border max-w-sm mx-auto text-left space-y-1.5" style="border-color:#E2E8F0">
          <div class="flex justify-between"><span>Efectivo Esperado:</span><span class="font-bold">${(window as any).fmt(expected)}</span></div>
          <div class="flex justify-between"><span>Efectivo Contado:</span><span class="font-bold">${(window as any).fmt(counted)}</span></div>
          <div class="flex justify-between border-t pt-1.5 mt-1.5"><span>Diferencia:</span><span>${diffText}</span></div>
        </div>

        <div class="grid grid-cols-1 gap-2 max-w-xs mx-auto pt-3">
          <button class="btn btn-secondary justify-center text-xs py-2" onclick="window.printArqueoTicket('${closedShiftId}')">
            <i class="fas fa-print mr-2"></i> Imprimir Tirilla de Arqueo
          </button>
          <button class="btn btn-primary justify-center text-xs py-2" onclick="window.printInformeDiarioTicket('${closedShiftId}')">
            <i class="fas fa-file-invoice mr-2"></i> Imprimir Informe Diario POS
          </button>
        </div>
      </div>
    `;

    const successFooter = `
      <button class="btn btn-outline justify-center w-full text-xs" id="btn-finish-closing-wizard">Finalizar y Salir</button>
    `;

    (window as any).openModal(`Cierre Contable Certificado`, successHtml, successFooter, false);

    setTimeout(() => {
      document.getElementById('btn-finish-closing-wizard')?.addEventListener('click', () => {
        (window as any).closeModal();
        activeShift = null;
        const selector = document.getElementById('global-branch-selector') as HTMLSelectElement;
        if (selector) selector.disabled = false;

        if (typeof (window as any).reloadTab === 'function') {
          (window as any).reloadTab('pos');
        } else {
          const targetContainer = document.getElementById('pos-main-container') || ((window as any).getTabPane ? (window as any).getTabPane('pos') : null);
          if (targetContainer) {
            (window as any).renderPOS(targetContainer);
          } else {
            window.renderShiftOpeningForm();
          }
        }
      });
    }, 50);

  } catch (err: any) {
    (window as any).showToast(err.message || 'Error al cerrar caja', 'error');
    if (btn) { btn.disabled = false; btn.textContent = 'CERTIFICAR Y CERRAR TURNO'; }
  }
};

window.printArqueoTicket = async function(shiftId: string) {
  try {
    const shift = await (window as any).pb.get('pos_shifts', shiftId, { expand: 'user_id,pos_register_id' });
    const invoices = await (window as any).pb.listAll('invoices', {
      filter: `pos_shift_id="${shiftId}" && status="posted"`
    });

    const [compName, compNit, compAddress, compPhone] = await Promise.all([
      (window as any).API.getSetting('company_name').catch(() => 'GRAVY S.A.S'),
      (window as any).API.getSetting('company_nit').catch(() => '1130636393-2'),
      (window as any).API.getSetting('company_address').catch(() => ''),
      (window as any).API.getSetting('company_phone').catch(() => ''),
    ]);

    let efecSales = 0;
    let transSales = 0;
    let credSales = 0;
    let otherSales = 0;
    const totalInvoices = invoices.length;

    invoices.forEach((inv: any) => {
      const total = inv.payable_total ?? inv.total ?? 0;
      const pm = inv.payment_method;
      if (pm === 'EFECTIVO') {
        efecSales += total;
      } else if (pm === 'TRANSFERENCIA') {
        transSales += total;
      } else if (pm === 'CREDITO') {
        credSales += total;
      } else if (pm === 'MIXTO' && inv.payment_split) {
        try {
          const split = typeof inv.payment_split === 'string' ? JSON.parse(inv.payment_split) : inv.payment_split;
          efecSales += split.EFECTIVO || 0;
          transSales += split.TRANSFERENCIA || 0;
          credSales += split.CREDITO || 0;
        } catch (_) {
          otherSales += total;
        }
      } else {
        otherSales += total;
      }
    });

    const totalSales = efecSales + transSales + credSales + otherSales;

    const printWin = window.open('', '_blank');
    if (!printWin) {
      (window as any).showToast('Por favor permite ventanas emergentes.', 'warning');
      return;
    }

    const recs = shift.cash_recaudos || 0;
    const egrs = shift.cash_egresos || 0;
    const expected = shift.cash_initial + efecSales + recs - egrs;
    const diff = shift.cash_actual - expected;
    const diffText = Math.abs(diff) < 0.01 
      ? 'CUADRADO' 
      : (diff > 0 ? `SOBRANTE: ${(window as any).fmt(diff)}` : `FALTANTE: ${(window as any).fmt(diff)}`);

    let html = `
      <html>
      <head>
        <title>Arqueo POS - ${shift.id}</title>
        <style>
          @page { size: 80mm auto; margin: 0; }
          body { font-family: monospace; font-size: 11px; margin: 2mm; color:#000; width: 62mm; line-height: 1.3; }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          .flex-between { display: flex; justify-content: space-between; }
          .hr { border-top: 1px dashed #000; margin: 5px 0; }
          .dbl-hr { border-top: 1.5px double #000; margin: 5px 0; }
        </style>
      </head>
      <body>
        <div class="center bold">${(window as any).esc(compName)}</div>
        <div class="center">NIT: ${(window as any).esc(compNit)}</div>
        ${compAddress ? `<div class="center">${(window as any).esc(compAddress)}</div>` : ''}
        ${compPhone ? `<div class="center">Teléfono: ${(window as any).esc(compPhone)}</div>` : ''}
        <div class="dbl-hr"></div>
        <div class="center bold">ARQUEO Y CUADRE DE CAJA</div>
        <div class="dbl-hr"></div>
        <div><strong>Turno ID:</strong> ${shift.id}</div>
        <div><strong>Cajero:</strong> ${(window as any).esc(shift.expand?.user_id?.name || '—')}</div>
        <div><strong>Terminal:</strong> ${(window as any).esc(shift.expand?.pos_register_id?.name || '—')} (${(window as any).esc(shift.expand?.pos_register_id?.terminal_key || '—')})</div>
        <div><strong>Apertura:</strong> ${shift.opened_at}</div>
        <div><strong>Cierre:</strong> ${shift.closed_at || (window as any).nowStr()}</div>
        <div class="dbl-hr"></div>
        <div class="center bold">RESUMEN DE EFECTIVO</div>
        <div class="hr"></div>
        <div class="flex-between"><span>Base Apertura:</span><span>${(window as any).fmt(shift.cash_initial)}</span></div>
        <div class="flex-between"><span>Ventas Efectivo:</span><span>${(window as any).fmt(efecSales)}</span></div>
        <div class="flex-between"><span>Recaudos Caja (+):</span><span>${(window as any).fmt(recs)}</span></div>
        <div class="flex-between"><span>Egresos Caja (-):</span><span>${(window as any).fmt(egrs)}</span></div>
        <div class="hr"></div>
        <div class="flex-between bold"><span>Efectivo Esperado:</span><span>${(window as any).fmt(expected)}</span></div>
        <div class="flex-between bold"><span>Efectivo Real Contado:</span><span>${(window as any).fmt(shift.cash_actual)}</span></div>
        <div class="hr"></div>
        <div class="flex-between bold"><span>Diferencia:</span><span>${diffText}</span></div>
        <div class="dbl-hr"></div>
        <div class="center bold">OTROS MEDIOS DE PAGO</div>
        <div class="hr"></div>
        <div class="flex-between"><span>Ventas Transf. (Banco):</span><span>${(window as any).fmt(transSales)}</span></div>
        <div class="flex-between"><span>Recaudos Transf. (+):</span><span>${(window as any).fmt(shift.bank_recaudos || 0)}</span></div>
        <div class="flex-between"><span>Egresos Transf. (-):</span><span>${(window as any).fmt(shift.bank_egresos || 0)}</span></div>
        <div class="flex-between"><span>Ventas a Crédito:</span><span>${(window as any).fmt(credSales)}</span></div>
        ${otherSales > 0 ? `<div class="flex-between"><span>Otros Métodos:</span><span>${(window as any).fmt(otherSales)}</span></div>` : ''}
        <div class="dbl-hr"></div>
        <div class="center bold">TOTAL DE VENTAS</div>
        <div class="hr"></div>
        <div class="flex-between"><span>No. Transacciones:</span><span>${totalInvoices}</span></div>
        <div class="flex-between"><span>Efectivo:</span><span>${(window as any).fmt(efecSales)}</span></div>
        <div class="flex-between"><span>Transferencias:</span><span>${(window as any).fmt(transSales)}</span></div>
        <div class="flex-between"><span>Crédito:</span><span>${(window as any).fmt(credSales)}</span></div>
        ${otherSales > 0 ? `<div class="flex-between"><span>Otros:</span><span>${(window as any).fmt(otherSales)}</span></div>` : ''}
        <div class="hr"></div>
        <div class="flex-between bold" style="font-size:13px"><span>TOTAL VENTAS:</span><span>${(window as any).fmt(totalSales)}</span></div>
        <div class="dbl-hr"></div>
        <div><strong>Observaciones:</strong></div>
        <div style="font-style:italic">${(window as any).esc(shift.notes || 'Ninguna')}</div>
        <div class="dbl-hr" style="margin-top:25px"></div>
        <br>
        <div class="center">_______________________________</div>
        <div class="center">Firma Cajero</div>
        <br><br>
        <div class="center">_______________________________</div>
        <div class="center">Firma Auditor/Admin</div>
        <script>
          window.onload = function() { window.print(); setTimeout(function(){ window.close(); }, 500); }
        </script>
      </body>
      </html>
    `;
    printWin.document.write(html);
    printWin.document.close();
  } catch (err: any) {
    (window as any).showToast('Error al imprimir arqueo: ' + err.message, 'error');
  }
};

window.printInformeDiarioTicket = async function(shiftId: string) {
  try {
    const shift = await (window as any).pb.get('pos_shifts', shiftId, { expand: 'user_id,pos_register_id' });
    const invoices = await (window as any).pb.listAll('invoices', {
      filter: `pos_shift_id="${shiftId}" && status="posted"`,
      sort: 'number'
    });

    const [compName, compNit, compAddress, compPhone, compCity] = await Promise.all([
      (window as any).API.getSetting('company_name').catch(() => 'GRAVY S.A.S'),
      (window as any).API.getSetting('company_nit').catch(() => '1130636393-2'),
      (window as any).API.getSetting('company_address').catch(() => ''),
      (window as any).API.getSetting('company_phone').catch(() => ''),
      (window as any).API.getSetting('company_city').catch(() => ''),
    ]);

    const invoiceIds = invoices.map((inv: any) => inv.id);
    const lines: any[] = [];
    if (invoiceIds.length > 0) {
      for (let i = 0; i < invoiceIds.length; i += 30) {
        const chunk = invoiceIds.slice(i, i + 30);
        const filter = chunk.map(id => `invoice_id="${id}"`).join(' || ');
        const chunkLines = await (window as any).pb.listAll('invoice_lines', {
          filter,
          expand: 'product_id'
        });
        lines.push(...chunkLines);
      }
    }

    const departments: { [name: string]: { exento: number, gravado: { [rate: number]: { base: number, iva: number } } } } = {};
    
    lines.forEach((l: any) => {
      const catName = l.expand?.product_id?.categoria?.trim() || 'General';
      const rate = Number(l.iva_rate || 0);
      const sub = Number(l.subtotal || 0);
      const iva = Number(l.iva_amount || 0);

      if (!departments[catName]) {
        departments[catName] = { exento: 0, gravado: {} };
      }

      if (rate === 0) {
        departments[catName].exento += sub;
      } else {
        if (!departments[catName].gravado[rate]) {
          departments[catName].gravado[rate] = { base: 0, iva: 0 };
        }
        departments[catName].gravado[rate].base += sub;
        departments[catName].gravado[rate].iva += iva;
      }
    });

    const posMetaByInvId: Record<string, any> = {};
    invoices.forEach((inv: any) => {
      const m = String(inv.notes || '').match(/\[POS_TAX_META:(.*?)\]/);
      if (m && m[1]) {
        try { posMetaByInvId[inv.id] = JSON.parse(m[1]); } catch (_) {}
      }
    });

    const taxSummary: { [rate: number]: { base: number, iva: number } } = {};
    let shiftIncTotal = 0;
    let shiftBagTotal = 0;
    let shiftOtherTaxTotal = 0;
    lines.forEach((l: any) => {
      const rate = Number(l.iva_rate || 0);
      const sub = Number(l.subtotal || 0);
      const iva = Number(l.iva_amount || 0);
      if (!taxSummary[rate]) {
        taxSummary[rate] = { base: 0, iva: 0 };
      }
      taxSummary[rate].base += sub;
      taxSummary[rate].iva += iva;
      shiftIncTotal += Number(l.inc_amount || 0);
      shiftBagTotal += Number(l.bag_tax_amount || 0);
      shiftOtherTaxTotal += Number(l.other_tax_amount || 0);
    });
    if (shiftIncTotal === 0 && shiftBagTotal === 0 && shiftOtherTaxTotal === 0) {
      Object.values(posMetaByInvId).forEach((meta: any) => {
        shiftIncTotal += Number(meta?.incTotal || 0);
        shiftBagTotal += Number(meta?.bagTaxTotal || 0);
        shiftOtherTaxTotal += Number(meta?.otherTaxTotal || 0);
      });
    }

    let payCashVal = 0, payCashCount = 0;
    let payCardVal = 0, payCardCount = 0;
    let payCreditVal = 0, payCreditCount = 0;
    let payVoucherVal = 0, payVoucherCount = 0;
    let payOtherVal = 0, payOtherCount = 0;

    invoices.forEach((inv: any) => {
      const total = inv.payable_total ?? inv.total ?? 0;
      const pm = inv.payment_method;

      if (pm === 'EFECTIVO') {
        payCashVal += total;
        payCashCount++;
      } else if (pm === 'TRANSFERENCIA') {
        payOtherVal += total;
        payOtherCount++;
      } else if (pm === 'CREDITO') {
        payCreditVal += total;
        payCreditCount++;
      } else if (pm === 'MIXTO' && inv.payment_split) {
        try {
          const split = typeof inv.payment_split === 'string' ? JSON.parse(inv.payment_split) : inv.payment_split;
          if (split.EFECTIVO > 0) { payCashVal += split.EFECTIVO; }
          if (split.TRANSFERENCIA > 0) { payOtherVal += split.TRANSFERENCIA; }
          if (split.CREDITO > 0) { payCreditVal += split.CREDITO; }
          payOtherCount++;
        } catch (_) {
          payOtherVal += total;
          payOtherCount++;
        }
      } else {
        payOtherVal += total;
        payOtherCount++;
      }
    });

    const initTrans = invoices.length > 0 ? invoices[0].number : 'N/A';
    const endTrans = invoices.length > 0 ? invoices[invoices.length - 1].number : 'N/A';
    const grandTotal = invoices.reduce((sum, inv) => sum + (inv.payable_total ?? inv.total ?? 0), 0);

    const printWin = window.open('', '_blank');
    if (!printWin) {
      (window as any).showToast('Por favor permite ventanas emergentes.', 'warning');
      return;
    }

    let deptHtml = '';
    for (const deptName of Object.keys(departments).sort()) {
      const d = departments[deptName];
      deptHtml += `<div class="bold" style="margin-top:4px">- DEPT: ${deptName}</div>`;
      if (d.exento > 0) {
        deptHtml += `<div class="flex-between" style="padding-left:8px"><span>* Exento:</span><span>${(window as any).fmt(d.exento)}</span></div>`;
      }
      for (const rate of Object.keys(d.gravado).map(Number).sort((a,b)=>a-b)) {
        const g = d.gravado[rate];
        deptHtml += `
          <div class="flex-between" style="padding-left:8px">
            <span>* Gravado ${rate}%:</span>
            <span>Base: ${(window as any).fmt(g.base)} | IVA: ${(window as any).fmt(g.iva)}</span>
          </div>
        `;
      }
    }

    let taxSummaryHtml = '';
    for (const rate of Object.keys(taxSummary).map(Number).sort((a,b)=>a-b)) {
      const t = taxSummary[rate];
      taxSummaryHtml += `
        <div class="flex-between">
          <span>TARIFA ${rate}%:</span>
          <span>Base: ${(window as any).fmt(t.base)} | IVA: ${(window as any).fmt(t.iva)}</span>
        </div>
      `;
    }

    let html = `
      <html>
      <head>
        <title>Informe Diario POS - ${shift.id}</title>
        <style>
          @page { size: 80mm auto; margin: 0; }
          body { font-family: monospace; font-size: 11px; margin: 2mm; color:#000; width: 62mm; line-height: 1.3; }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          .flex-between { display: flex; justify-content: space-between; }
          .hr { border-top: 1px dashed #000; margin: 5px 0; }
          .dbl-hr { border-top: 1.5px double #000; margin: 5px 0; }
        </style>
      </head>
      <body>
        <div class="center bold">${(window as any).esc(compName)}</div>
        <div class="center">NIT: ${(window as any).esc(compNit)}</div>
        ${compAddress ? `<div class="center">${(window as any).esc(compAddress)}</div>` : ''}
        ${compCity ? `<div class="center">Ciudad: ${(window as any).esc(compCity)}</div>` : ''}
        <div class="dbl-hr"></div>
        <div class="center bold">COMPROBANTE INFORME DIARIO DE VENTAS</div>
        <div class="center">(Resolución 000055 de 2016 - DIAN)</div>
        <div class="dbl-hr"></div>
        <div><strong>Fecha Informe:</strong> ${shift.closed_at ? shift.closed_at.slice(0, 10) : new Date().toLocaleDateString()}</div>
        <div><strong>Cajero / Servidor:</strong> ${(window as any).esc(shift.expand?.user_id?.name || '—')}</div>
        <div><strong>Máquina POS:</strong> ${(window as any).esc(shift.expand?.pos_register_id?.name || '—')} (${(window as any).esc(shift.expand?.pos_register_id?.terminal_key || '—')})</div>
        <div><strong>Ubicación:</strong> ${(window as any).esc(compAddress || 'Establecimiento Principal')}</div>
        <div class="dbl-hr"></div>
        <div class="center bold">RANGO DE OPERACIONES</div>
        <div class="hr"></div>
        <div class="flex-between"><span>Transacción Inicial:</span><span>${initTrans}</span></div>
        <div class="flex-between"><span>Transacción Final:</span><span>${endTrans}</span></div>
        <div class="flex-between"><span>Total Transacciones:</span><span>${invoices.length}</span></div>
        <div class="dbl-hr"></div>
        <div class="center bold">AGRUPACIÓN POR DEPARTAMENTOS</div>
        <div class="hr"></div>
        ${deptHtml || '<div class="center">Sin ventas registradas</div>'}
        <div class="dbl-hr"></div>
        <div class="center bold">DESGLOSE DE IMPUESTOS Y TRIBUTOS</div>
        <div class="hr"></div>
        ${taxSummaryHtml || '<div class="center">Sin IVA registrado</div>'}
        ${shiftIncTotal > 0 ? `<div class="flex-between"><span>INC (Impoconsumo):</span><span>${(window as any).fmt(shiftIncTotal)}</span></div>` : ''}
        ${shiftBagTotal > 0 ? `<div class="flex-between"><span>Imp. Bolsas Plásticas:</span><span>${(window as any).fmt(shiftBagTotal)}</span></div>` : ''}
        ${shiftOtherTaxTotal > 0 ? `<div class="flex-between"><span>ICUI / IBUA:</span><span>${(window as any).fmt(shiftOtherTaxTotal)}</span></div>` : ''}
        <div class="dbl-hr"></div>
        <div class="center bold">TOTALIZACIÓN MEDIOS DE PAGO</div>
        <div class="hr"></div>
        <div class="flex-between"><span>Efectivo:</span><span>(${payCashCount}) ${(window as any).fmt(payCashVal)}</span></div>
        <div class="flex-between"><span>Tarjetas (D/C):</span><span>(${payCardCount}) ${(window as any).fmt(payCardVal)}</span></div>
        <div class="flex-between"><span>Ventas a Crédito:</span><span>(${payCreditCount}) ${(window as any).fmt(payCreditVal)}</span></div>
        <div class="flex-between"><span>Vales/Bonos:</span><span>(${payVoucherCount}) ${(window as any).fmt(payVoucherVal)}</span></div>
        <div class="flex-between"><span>Otros (Transf/Mixto):</span><span>(${payOtherCount}) ${(window as any).fmt(payOtherVal)}</span></div>
        <div class="hr"></div>
        <div class="flex-between bold"><span>TOTAL REGISTRADO:</span><span>${(window as any).fmt(grandTotal)}</span></div>
        <div class="dbl-hr" style="margin-top:20px"></div>
        <div class="center">
          Inventario de Máquinas POS:<br>
          Serial: ${(window as any).esc(shift.expand?.pos_register_id?.id || 'S/N')} | Terminal: ${(window as any).esc(shift.expand?.pos_register_id?.terminal_key || 'POS-1')}<br>
          Ubicación: ${(window as any).esc(compAddress || 'Sede Principal')}
        </div>
        <script>
          window.onload = function() { window.print(); setTimeout(function(){ window.close(); }, 500); }
        </script>
      </body>
      </html>
    `;
    printWin.document.write(html);
    printWin.document.close();
  } catch (err: any) {
    (window as any).showToast('Error al imprimir informe diario: ' + err.message, 'error');
  }
};

// Variable de tipo de comprobante fiscal en POS
let currentPOSDocType: 'POS' | 'FE' = 'POS';

window.selectPosDocType = function(type: 'POS' | 'FE') {
  currentPOSDocType = type;
  const btnPos = document.getElementById('btn-pos-doc-pos');
  const btnFe = document.getElementById('btn-pos-doc-fe');
  const hint = document.getElementById('pos-doc-type-hint');
  const warn = document.getElementById('pos-fe-warning');

  if (type === 'POS') {
    if (btnPos) btnPos.className = "btn btn-sm btn-primary text-xs py-1 px-3 font-bold";
    if (btnFe) btnFe.className = "btn btn-sm btn-outline text-xs py-1 px-3 font-bold text-gray-600";
    if (hint) hint.textContent = "Ticket POS (Doc. Equivalente)";
    if (warn) warn.style.display = "none";
  } else {
    if (btnPos) btnPos.className = "btn btn-sm btn-outline text-xs py-1 px-3 font-bold text-gray-600";
    if (btnFe) btnFe.className = "btn btn-sm btn-primary text-xs py-1 px-3 font-bold";
    if (hint) hint.textContent = "Factura Electrónica de Venta (FE)";
    
    const cust = posCustomers.find((c: any) => c.id === selectedCustomerId);
    const isFinalConsumer = !cust || cust.doc_number === '222222222' || cust.nit === '222222222' || (cust.name || '').toLowerCase().includes('consumidor');
    if (warn) warn.style.display = isFinalConsumer ? "block" : "none";
  }
};

// --- Modal de Pago Rápido POS ---

window.openPOSPaymentModal = async function() {
  if (!posCart.length) {
    (window as any).showToast('Agrega productos al carrito primero.', 'warning');
    return;
  }

  currentPOSDocType = 'POS'; // Reset a POS por defecto

  let sellers: any[] = [];
  let bankAccounts: any[] = [];
  try {
    const [sList, bList] = await Promise.all([
      (window as any).pb.listAll('third_parties', { filter: pbEmployeeRoleFilter(['VENDEDOR', 'CAJERO']), sort: 'name' }),
      (window as any).pb.listAll('bank_accounts', { filter: 'active=true', sort: 'name' })
    ]);
    sellers = sList;
    bankAccounts = bList;
  } catch (err) {
    console.warn("Fallo al obtener maestros en POS payment modal:", err);
  }

  const { subtotal, ivaTotal, incTotal, bagTaxTotal, otherTaxTotal, discountAmount, freightAmount, total } = calcPOSCartTotals(
    posCart, posConfig, posDiscountType, posDiscountValue, posFreightAmt
  );
  const uvtValue = Number(posConfig?.special?.uvt_value || 49799);
  const maxPosUvt5 = uvtValue * 5;
  const forceFeOn5Uvt = posConfig?.special?.uvt5_policy === 'force_fe' && total > maxPosUvt5;
  if (total > maxPosUvt5) {
    (window as any).showToast(
      forceFeOn5Uvt
        ? `Normativa DIAN (> 5 UVT / ${(window as any).fmt(maxPosUvt5)}): Se ha cambiado automáticamente a Factura Electrónica.`
        : `Aviso DIAN: Esta venta supera 5 UVT (${(window as any).fmt(maxPosUvt5)}). Si el cliente requiere deducción de costos/gastos o factura electrónica, cambia a FE.`,
      'warning',
      7000
    );
  }
  const includesIva = !!posConfig?.special?.prices_include_iva;

  let activeRetRules: any[] = [];
  if (posConfig?.operational?.enable_withholdings) {
    try {
      if (posConfig?.operational?.inherit_sales_tax_rules !== false) {
        const rawSales = await (window as any).API.getSetting('sales_settings_v2');
        if (rawSales) {
          const parsedSales = JSON.parse(rawSales);
          if (Array.isArray(parsedSales?.accounting?.withholding_rules)) {
            activeRetRules = parsedSales.accounting.withholding_rules;
          }
        }
      } else if (Array.isArray(posConfig?.accounting?.withholding_rules)) {
        activeRetRules = posConfig.accounting.withholding_rules;
      }
    } catch (_) {}
  }
  (window as any).__posActiveRetRules = activeRetRules;

  let ivaModeDetails = `Base: ${(window as any).fmt(subtotal)}`;
  if (discountAmount > 0) ivaModeDetails += ` - Desc: ${(window as any).fmt(discountAmount)}`;
  if (ivaTotal > 0) ivaModeDetails += ` + IVA: ${(window as any).fmt(ivaTotal)}`;
  if (incTotal > 0) ivaModeDetails += ` + INC: ${(window as any).fmt(incTotal)}`;
  if (bagTaxTotal > 0) ivaModeDetails += ` + Bolsas: ${(window as any).fmt(bagTaxTotal)}`;
  if (otherTaxTotal > 0) ivaModeDetails += ` + Otros Imp: ${(window as any).fmt(otherTaxTotal)}`;
  if (freightAmount > 0) ivaModeDetails += ` + Flete: ${(window as any).fmt(freightAmount)}`;

  const ivaModeLabel = includesIva
    ? `<span class="text-[10px] text-orange-600 font-bold"><i class="fas fa-circle-info mr-1"></i>Precios con IVA incluido — ${ivaModeDetails}</span>`
    : `<span class="text-[10px] text-gray-400">${ivaModeDetails}</span>`;

  const bodyHtml = `
    <div class="space-y-5 text-sm" style="color:#374151">
      <div class="text-center p-4 rounded-xl" style="background:#EEF2F6">
        <span class="text-xs text-gray-500 uppercase font-black block">Total a Recaudar</span>
        <span class="text-3xl font-extrabold text-blue-700" id="pos-pay-tot" data-val="${total}">${(window as any).fmt(total)}</span>
        <div class="mt-1">${ivaModeLabel}</div>
      </div>

      <!-- Selector de Tipo de Documento Fiscal -->
      <div class="p-3 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between">
        <div>
          <span class="text-xs font-bold text-gray-800 block">Comprobante Fiscal</span>
          <span class="text-[10px] text-gray-500" id="pos-doc-type-hint">Ticket POS (Doc. Equivalente)</span>
        </div>
        <div class="flex gap-1" id="pos-doc-type-toggle">
          <button type="button" class="btn btn-sm btn-primary text-xs py-1 px-3 font-bold" id="btn-pos-doc-pos" onclick="window.selectPosDocType('POS')">
            <i class="fas fa-receipt mr-1"></i> Ticket POS
          </button>
          <button type="button" class="btn btn-sm btn-outline text-xs py-1 px-3 font-bold text-gray-600" id="btn-pos-doc-fe" onclick="window.selectPosDocType('FE')">
            <i class="fas fa-file-invoice mr-1"></i> Factura Electrónica
          </button>
        </div>
      </div>
      <div id="pos-fe-warning" style="display:none;" class="p-2.5 rounded-lg border border-amber-200 bg-amber-50 text-amber-900 text-xs">
        <i class="fas fa-circle-exclamation mr-1 text-amber-700"></i> Recuerda verificar que el cliente seleccionado tenga NIT/Cédula y correo electrónico para emisión electrónica DIAN.
      </div>

      <div class="form-group mb-2">
        <label class="form-label font-bold text-gray-700 mb-1 block">Vendedor Asignado</label>
        <select id="pos-pay-seller" class="form-input w-full">
          <option value="">— Seleccionar Vendedor —</option>
          ${sellers.map(s => `<option value="${(window as any).esc(s.id)}"${loadedSellerId === s.id ? ' selected' : ''}>${(window as any).esc(s.name)}</option>`).join('')}
        </select>
      </div>

      <div class="grid grid-cols-4 gap-2" id="pos-pay-methods-grid">
        <button type="button" class="btn btn-outline py-2.5 px-1 flex flex-col items-center gap-1 active text-xs" data-pos-method="EFECTIVO" onclick="window.selectPosPayMethod('EFECTIVO')">
          <i class="fas fa-money-bill-wave text-lg text-emerald-600"></i><span class="font-bold">Efectivo</span>
        </button>
        <button type="button" class="btn btn-outline py-2.5 px-1 flex flex-col items-center gap-1 text-xs" data-pos-method="TRANSFERENCIA" onclick="window.selectPosPayMethod('TRANSFERENCIA')">
          <i class="fas fa-credit-card text-lg text-blue-600"></i><span class="font-bold">Transfer.</span>
        </button>
        <button type="button" class="btn btn-outline py-2.5 px-1 flex flex-col items-center gap-1 text-xs" data-pos-method="CREDITO" onclick="window.selectPosPayMethod('CREDITO')">
          <i class="fas fa-calendar-days text-lg text-orange-600"></i><span class="font-bold">Crédito</span>
        </button>
        <button type="button" class="btn btn-outline py-2.5 px-1 flex flex-col items-center gap-1 text-xs" data-pos-method="MIXTO" onclick="window.selectPosPayMethod('MIXTO')">
          <i class="fas fa-layer-group text-lg text-violet-600"></i><span class="font-bold">Mixto</span>
        </button>
      </div>

      <!-- Sección Transferencia / Banco Destino (Visible solo si método es TRANSFERENCIA) -->
      <div id="pos-pay-transfer-sec" class="space-y-4 border-t pt-4" style="border-color:#E5E7EB; display:none">
        <div>
          <label class="form-label font-bold text-gray-700 mb-1.5 block">Cuenta Bancaria Destino <span style="color:#EF4444">*</span></label>
          <select id="pos-pay-bank-account" class="form-input w-full">
            ${bankAccounts.map(b => `<option value="${(window as any).esc(b.id)}">${(window as any).esc(b.bank)} — ${(window as any).esc(b.number)} (${(window as any).esc(b.name)})</option>`).join('')}
          </select>
          <p class="text-[10px] text-gray-400 mt-1">Selecciona la cuenta destino donde el cliente transfirió el dinero.</p>
        </div>
      </div>

      <!-- Sección Efectivo -->
      <div id="pos-pay-cash-sec" class="space-y-4 border-t pt-4" style="border-color:#E5E7EB">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="form-label font-bold text-gray-700 mb-1.5 block">Efectivo Recibido</label>
            <input type="number" id="pos-received-cash" class="form-input w-full font-black text-xl text-emerald-800" min="${total}" step="50" value="${total}" oninput="window.posCalcChange()">
          </div>
          <div>
            <label class="form-label font-bold text-gray-500 mb-1.5 block">Vueltas (Cambio)</label>
            <div class="text-2xl font-black text-emerald-600 pt-2" id="pos-val-change">$ 0</div>
          </div>
        </div>

        <div>
          <label class="text-[10px] text-gray-500 font-bold uppercase block mb-1">Denominaciones rápidas</label>
          <div class="flex gap-2 flex-wrap" id="pos-quick-bills-wrap">
            <!-- Cargados por JS -->
          </div>
        </div>
      </div>

      <!-- Sección Pago Mixto -->
      <div id="pos-pay-mixed-sec" class="space-y-4 border-t pt-4" style="border-color:#E5E7EB; display:none">
        <p class="text-xs text-gray-500 font-bold mb-2">Distribuye el total entre las formas de pago:</p>
        <div class="space-y-3">
          <div class="grid grid-cols-12 gap-3 items-center">
            <div class="col-span-4 font-bold text-emerald-600"><i class="fas fa-money-bill-wave mr-1"></i> Efectivo</div>
            <div class="col-span-8">
              <input type="number" id="pos-mixed-efectivo" class="form-input w-full text-right font-bold text-emerald-800" min="0" value="${total}" oninput="window.posMixedCalc()">
            </div>
          </div>
          <div class="grid grid-cols-12 gap-3 items-center">
            <div class="col-span-4 font-bold text-blue-600"><i class="fas fa-credit-card mr-1"></i> Transferencia</div>
            <div class="col-span-8">
              <input type="number" id="pos-mixed-transferencia" class="form-input w-full text-right font-bold text-blue-800" min="0" value="0" oninput="window.posMixedCalc()">
            </div>
          </div>
          <div class="grid grid-cols-12 gap-3 items-center" id="pos-mixed-bank-row" style="display:none">
            <div class="col-span-4 text-xs font-bold text-blue-500">Banco Destino <span style="color:#EF4444">*</span></div>
            <div class="col-span-8">
              <select id="pos-mixed-bank-account" class="form-input w-full text-xs" style="height:34px">
                ${bankAccounts.map(b => `<option value="${(window as any).esc(b.id)}">${(window as any).esc(b.bank)} — ${(window as any).esc(b.number)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="grid grid-cols-12 gap-3 items-center">
            <div class="col-span-4 font-bold text-orange-600"><i class="fas fa-calendar-days mr-1"></i> Crédito</div>
            <div class="col-span-8">
              <input type="number" id="pos-mixed-credito" class="form-input w-full text-right font-bold text-orange-800" min="0" value="0" oninput="window.posMixedCalc()">
            </div>
          </div>
        </div>

        <div class="border-t pt-3 flex justify-between items-center text-xs font-bold" style="border-color:#E5E7EB">
          <span>Total asignado:</span>
          <span id="pos-mixed-assigned-val" class="text-emerald-600 font-extrabold text-sm">$ 0</span>
        </div>
        <div class="flex justify-between items-center text-xs font-bold text-gray-500" id="pos-mixed-status-row" style="display:none">
          <span>Falta asignar:</span>
          <span id="pos-mixed-status-val" class="font-extrabold text-sm">$ 0</span>
        </div>

        <div class="grid grid-cols-12 gap-3 items-center border-t pt-3" style="border-color:#E5E7EB">
          <div class="col-span-4 text-xs font-bold text-gray-700">Efectivo Recibido</div>
          <div class="col-span-4">
            <input type="number" id="pos-mixed-received" class="form-input w-full text-right font-bold text-emerald-800 text-xs py-1" min="0" value="${total}" oninput="window.posMixedCalc()">
          </div>
          <div class="col-span-4 text-right">
            <span class="text-[9px] text-gray-400 block font-bold uppercase">Vueltas</span>
            <span id="pos-mixed-change" class="font-extrabold text-emerald-600 text-sm">$ 0</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const footer = `
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-pos-pay-confirm" onclick="window.confirmPOSPayment()"><i class="fas fa-circle-check mr-1"></i> CONFIRMAR E IMPRIMIR</button>
  `;

  (window as any).openModal(`Checkout y Recaudo POS`, bodyHtml, footer, false);

  window.selectPosPayMethod('EFECTIVO');

  // Auto-enfocar y seleccionar el input de efectivo recibido + Enter para cobrar
  setTimeout(() => {
    const fld = document.getElementById('pos-received-cash') as HTMLInputElement;
    if (fld) {
      fld.focus();
      fld.select();
      fld.onkeydown = (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          const confirmBtn = document.getElementById('btn-pos-pay-confirm') as HTMLButtonElement;
          if (confirmBtn && !confirmBtn.disabled) {
            if (typeof (window as any).confirmPOSPayment === 'function') {
              (window as any).confirmPOSPayment();
            }
          }
        }
      };
    }
  }, 150);
};

let currentPOSPayMethod = 'EFECTIVO';

window.selectPosPayMethod = function(method: string) {
  currentPOSPayMethod = method;
  
  const btns = document.querySelectorAll('#pos-pay-methods-grid button');
  btns.forEach(btn => {
    const active = btn.getAttribute('data-pos-method') === method;
    btn.classList.toggle('active', active);
    (btn as HTMLButtonElement).style.borderColor = active ? '#7C3AED' : '#E5E7EB';
    (btn as HTMLButtonElement).style.background = active ? '#F5F3FF' : '#fff';
  });

  const cashSec = document.getElementById('pos-pay-cash-sec');
  const mixedSec = document.getElementById('pos-pay-mixed-sec');
  const transferSec = document.getElementById('pos-pay-transfer-sec');
  
  if (cashSec) cashSec.style.display = method === 'EFECTIVO' ? 'block' : 'none';
  if (mixedSec) mixedSec.style.display = method === 'MIXTO' ? 'block' : 'none';
  if (transferSec) transferSec.style.display = method === 'TRANSFERENCIA' ? 'block' : 'none';

  if (method === 'EFECTIVO') {
    window.loadQuickBills();
    window.posCalcChange();
    const confirmBtn = document.getElementById('btn-pos-pay-confirm') as HTMLButtonElement;
    if (confirmBtn) confirmBtn.disabled = false;
  } else if (method === 'MIXTO') {
    const efecInput = document.getElementById('pos-mixed-efectivo') as HTMLInputElement;
    const transInput = document.getElementById('pos-mixed-transferencia') as HTMLInputElement;
    const credInput = document.getElementById('pos-mixed-credito') as HTMLInputElement;
    const recInput = document.getElementById('pos-mixed-received') as HTMLInputElement;

    const tot = parseFloat(document.getElementById('pos-pay-tot')?.getAttribute('data-val') || '0');
    if (efecInput) efecInput.value = String(tot);
    if (transInput) transInput.value = '0';
    if (credInput) credInput.value = '0';
    if (recInput) recInput.value = String(tot);

    window.posMixedCalc();

    setTimeout(() => {
      if (efecInput) {
        efecInput.focus();
        efecInput.select();
      }
      if (recInput) {
        recInput.onkeydown = (ev) => {
          if (ev.key === 'Enter') {
            ev.preventDefault();
            const confirmBtn = document.getElementById('btn-pos-pay-confirm') as HTMLButtonElement;
            if (confirmBtn && !confirmBtn.disabled) {
              if (typeof (window as any).confirmPOSPayment === 'function') {
                (window as any).confirmPOSPayment();
              }
            }
          }
        };
      }
    }, 150);
  } else {
    const confirmBtn = document.getElementById('btn-pos-pay-confirm') as HTMLButtonElement;
    if (confirmBtn) confirmBtn.disabled = false;
  }
};

window.loadQuickBills = function() {
  const tot = parseFloat(document.getElementById('pos-pay-tot')?.getAttribute('data-val') || '0');
  const wrap = document.getElementById('pos-quick-bills-wrap');
  if (!wrap) return;

  const bills = [1000, 2000, 5000, 10000, 20000, 50000, 100000];
  const higher = bills.filter(b => b >= tot).slice(0, 4);

  if (!higher.includes(tot)) {
    higher.unshift(tot);
  }

  wrap.innerHTML = higher.map(b => `
    <button type="button" class="btn btn-outline py-2 px-3 font-bold text-xs" onclick="window.setPosReceivedCash(${b})">${b === tot ? 'EXACTO' : (window as any).fmt(b)}</button>
  `).join('');
};

window.setPosReceivedCash = function(val: number) {
  const fld = document.getElementById('pos-received-cash') as HTMLInputElement;
  if (fld) {
    fld.value = String(val);
    window.posCalcChange();
  }
};

window.posCalcChange = function() {
  const tot = parseFloat(document.getElementById('pos-pay-tot')?.getAttribute('data-val') || '0');
  const received = parseFloat((document.getElementById('pos-received-cash') as HTMLInputElement)?.value || '0') || 0;
  const change = Math.max(0, received - tot);

  const lbl = document.getElementById('pos-val-change');
  if (lbl) {
    lbl.textContent = (window as any).fmt(change);
  }
};

window.posMixedCalc = function() {
  const total = parseFloat(document.getElementById('pos-pay-tot')?.getAttribute('data-val') || '0');
  const efec = parseFloat((document.getElementById('pos-mixed-efectivo') as HTMLInputElement)?.value || '0') || 0;
  const trans = parseFloat((document.getElementById('pos-mixed-transferencia') as HTMLInputElement)?.value || '0') || 0;
  const cred = parseFloat((document.getElementById('pos-mixed-credito') as HTMLInputElement)?.value || '0') || 0;

  const assigned = efec + trans + cred;
  const diff = total - assigned;

  const bankRow = document.getElementById('pos-mixed-bank-row');
  if (bankRow) {
    bankRow.style.display = trans > 0 ? 'grid' : 'none';
  }

  const assignedLbl = document.getElementById('pos-mixed-assigned-val');
  const statusRow = document.getElementById('pos-mixed-status-row');
  const statusVal = document.getElementById('pos-mixed-status-val');
  const confirmBtn = document.getElementById('btn-pos-pay-confirm') as HTMLButtonElement;

  if (assignedLbl) assignedLbl.textContent = (window as any).fmt(assigned);

  if (efec < 0 || trans < 0 || cred < 0) {
    if (assignedLbl) assignedLbl.className = "text-red-500 font-extrabold text-sm";
    if (confirmBtn) confirmBtn.disabled = true;
    return;
  }

  if (Math.abs(diff) < 0.01) {
    if (assignedLbl) {
      assignedLbl.className = "text-emerald-600 font-extrabold text-sm";
      assignedLbl.innerHTML = `${(window as any).fmt(assigned)} <i class="fas fa-circle-check"></i>`;
    }
    if (statusRow) statusRow.style.display = 'none';
    if (confirmBtn) confirmBtn.disabled = false;
  } else {
    if (assignedLbl) assignedLbl.className = "text-red-500 font-extrabold text-sm";
    if (statusRow) {
      statusRow.style.display = 'flex';
      const statusText = diff > 0 ? 'Falta asignar:' : 'Excedente:';
      statusRow.firstElementChild!.textContent = statusText;
      if (statusVal) {
        statusVal.textContent = (window as any).fmt(Math.abs(diff));
        statusVal.className = diff > 0 ? "text-red-500 font-extrabold text-sm" : "text-orange-500 font-extrabold text-sm";
      }
    }
    if (confirmBtn) confirmBtn.disabled = true;
  }

  const received = parseFloat((document.getElementById('pos-mixed-received') as HTMLInputElement)?.value || '0') || 0;
  const change = Math.max(0, received - efec);
  const changeLbl = document.getElementById('pos-mixed-change');
  if (changeLbl) {
    changeLbl.textContent = (window as any).fmt(change);
  }
};

// --- Procesar y Guardar Venta POS ---

let _isConfirmingPOSPayment = false;
let _pendingPosInvoiceId: string | null = null;

window.confirmPOSPayment = async function() {
  if (_isConfirmingPOSPayment) return;
  _isConfirmingPOSPayment = true;
  const btn = document.getElementById('btn-pos-pay-confirm') as HTMLButtonElement;
  if (btn) { btn.disabled = true; btn.textContent = 'Validando...'; }
  try {
  const tot = parseFloat(document.getElementById('pos-pay-tot')?.getAttribute('data-val') || '0');
  const sellerId = (document.getElementById('pos-pay-seller') as HTMLSelectElement)?.value || null;

  let received = 0;
  let change = 0;
  let paymentSplit = null;
  let bankAccountId = null;

  if (currentPOSPayMethod === 'EFECTIVO') {
    received = parseFloat((document.getElementById('pos-received-cash') as HTMLInputElement)?.value || '0') || 0;
    if (received < tot - 0.01) {
      (window as any).showToast('El dinero recibido no puede ser inferior al total a pagar.', 'warning');
      return;
    }
    change = received - tot;
  } else if (currentPOSPayMethod === 'TRANSFERENCIA') {
    bankAccountId = (document.getElementById('pos-pay-bank-account') as HTMLSelectElement)?.value || null;
    if (!bankAccountId) {
      (window as any).showToast('Por favor selecciona la cuenta bancaria destino.', 'warning');
      return;
    }
  } else if (currentPOSPayMethod === 'MIXTO') {
    const efec = parseFloat((document.getElementById('pos-mixed-efectivo') as HTMLInputElement)?.value || '0') || 0;
    const trans = parseFloat((document.getElementById('pos-mixed-transferencia') as HTMLInputElement)?.value || '0') || 0;
    const cred = parseFloat((document.getElementById('pos-mixed-credito') as HTMLInputElement)?.value || '0') || 0;
    
    if (efec < 0 || trans < 0 || cred < 0) {
      (window as any).showToast('Los montos de pago mixto no pueden ser negativos.', 'warning');
      return;
    }

    if (Math.abs(tot - (efec + trans + cred)) > 0.01) {
      (window as any).showToast('La asignación de valores no coincide con el total.', 'warning');
      return;
    }
    
    received = parseFloat((document.getElementById('pos-mixed-received') as HTMLInputElement)?.value || '0') || 0;
    if (received < efec - 0.01) {
      (window as any).showToast('El efectivo recibido no puede ser inferior a la porción en efectivo asignada.', 'warning');
      return;
    }
    change = received - efec;
    if (trans > 0) {
      bankAccountId = (document.getElementById('pos-mixed-bank-account') as HTMLSelectElement)?.value || null;
      if (!bankAccountId) {
        (window as any).showToast('Por favor selecciona la cuenta bancaria para la porción de transferencia.', 'warning');
        return;
      }
    }
    paymentSplit = JSON.stringify({ EFECTIVO: efec, TRANSFERENCIA: trans, CREDITO: cred });
  }

  if (btn) { btn.disabled = true; btn.textContent = 'Emitiendo ticket contable...'; }

    const invoiceNumber = "AUTO";

    const lines = posCart.map(item => {
      const discountAmt = item.discount_amount || 0;
      const netUnitPrice = item.sales_price - discountAmt;
      
      const originalTax = calcItemTax(item.sales_price, item.iva_rate, posConfig);
      const tax = calcItemTax(netUnitPrice, item.iva_rate, posConfig, {
        incRate: item.inc_rate || 0,
        bagTaxPerUnit: item.bag_tax_per_unit || 0,
        otherTaxRate: item.other_tax_rate || 0,
      });
      
      const lineBase = Math.round((item.qty * tax.base) * 100) / 100;
      const lineIva  = Math.round((item.qty * tax.ivaAmount) * 100) / 100;
      const lineInc  = Math.round((item.qty * tax.incAmount) * 100) / 100;
      const lineBag  = Math.round((item.qty * tax.bagTaxAmount) * 100) / 100;
      const lineOther = Math.round((item.qty * tax.otherTaxAmount) * 100) / 100;
      const discountRateExclIva = originalTax.base - tax.base;

      return {
        product_id: item.is_bag_tax ? null : item.id,
        description: item.is_bag_tax ? item.name : undefined,
        qty: item.qty,
        unit_price: Math.round(originalTax.base * 100) / 100,
        iva_rate: item.iva_rate,
        iva_amount: lineIva,
        inc_rate: item.inc_rate || 0,
        inc_amount: lineInc,
        bag_tax_per_unit: item.bag_tax_per_unit || 0,
        bag_tax_amount: lineBag,
        other_tax_rate: item.other_tax_rate || 0,
        other_tax_amount: lineOther,
        subtotal: lineBase,
        total: Math.round((lineBase + lineIva + lineInc + lineBag + lineOther) * 100) / 100,
        discount_pct: item.discount_pct || 0,
        discount_rate: Math.round(discountRateExclIva * 100) / 100
      };
    });

    const { subtotal, ivaTotal, incTotal, bagTaxTotal, otherTaxTotal, discountAmount, freightAmount } = calcPOSCartTotals(
      posCart, posConfig, posDiscountType, posDiscountValue, posFreightAmt
    );

    // Precalcular comisiones si es histórico
    let commissionRate = 0;
    let commissionAmount = 0;
    if (sellerId) {
      try {
        const commSettingsRaw = await (window as any).API.getSetting('commission_settings_v1');
        const commSettings = commSettingsRaw ? JSON.parse(commSettingsRaw) : { method: 'dinamico' };
        if (commSettings.method === 'historico') {
          // Cargar reglas de comisión activas ordenadas por prioridad explícita
          const rules = await (window as any).pb.listAll('commission_rules', { filter: 'active=true', sort: 'priority,name' });
          const round2 = (n: number) => Math.round((Number(n || 0) + Number.EPSILON) * 100) / 100;
          if (lines.length > 0) {
            for (const line of lines) {
              const matchedRule = rules.find((r: any) => r.seller_id === sellerId && r.product_id === line.product_id) ||
                                  rules.find((r: any) => !r.seller_id && r.product_id === line.product_id) ||
                                  rules.find((r: any) => r.seller_id === sellerId && r.type === 'total_sale') ||
                                  rules.find((r: any) => !r.seller_id && r.type === 'total_sale');
              if (matchedRule) {
                commissionAmount += (Number(matchedRule.rate || 0) / 100) * Number(line.subtotal || 0);
              }
            }
          } else {
            const totalRule = rules.find((r: any) => r.seller_id === sellerId && r.type === 'total_sale') ||
                              rules.find((r: any) => !r.seller_id && r.type === 'total_sale');
            if (totalRule) {
              commissionAmount = (Number(totalRule.rate || 0) / 100) * Number(subtotal || 0);
            }
          }
          commissionAmount = round2(commissionAmount);
          commissionRate = subtotal > 0 ? round2((commissionAmount / subtotal) * 100) : 0;
        }
      } catch (err) {
        console.warn("Fallo al pre-calcular comisión histórica en POS:", err);
      }
    }

    let posPayForm = '1';
    let posPayDianCode = '10';
    let posDueDate = (window as any).todayStr();

    if (currentPOSPayMethod === 'CREDITO') {
      posPayForm = '2';
      posPayDianCode = '30';
      let creditDays = 30;
      if (selectedCustomerId && typeof posCustomers !== 'undefined' && Array.isArray(posCustomers)) {
        const cust = posCustomers.find(c => c.id === selectedCustomerId);
        if (cust && Number(cust.payment_days) > 0) {
          creditDays = Number(cust.payment_days);
        }
      }
      const d = new Date();
      d.setDate(d.getDate() + creditDays);
      posDueDate = d.toISOString().slice(0, 10);
    } else if (currentPOSPayMethod === 'TRANSFERENCIA') {
      posPayForm = '1';
      posPayDianCode = '47';
    } else if (currentPOSPayMethod === 'MIXTO') {
      try {
        const parsedSplit = JSON.parse(paymentSplit || '{}');
        if (Number(parsedSplit.CREDITO || 0) > 0 && Number(parsedSplit.EFECTIVO || 0) === 0 && Number(parsedSplit.TRANSFERENCIA || 0) === 0) {
          posPayForm = '2';
          posPayDianCode = '30';
          let creditDays = 30;
          if (selectedCustomerId && typeof posCustomers !== 'undefined' && Array.isArray(posCustomers)) {
            const cust = posCustomers.find(c => c.id === selectedCustomerId);
            if (cust && Number(cust.payment_days) > 0) {
              creditDays = Number(cust.payment_days);
            }
          }
          const d = new Date();
          d.setDate(d.getDate() + creditDays);
          posDueDate = d.toISOString().slice(0, 10);
        } else if (Number(parsedSplit.TRANSFERENCIA || 0) > Number(parsedSplit.EFECTIVO || 0)) {
          posPayDianCode = '47';
        }
      } catch (_) {}
    }

    const isFE = currentPOSDocType === 'FE';
    if (isFE) {
      const cust = posCustomers.find((c: any) => c.id === selectedCustomerId);
      const custDocVal = String(cust?.doc_number || cust?.nit || '').replace(/[^0-9]/g, '');
      const isFinalConsumer = !cust || custDocVal === '222222222' || custDocVal === '222222222222' || (cust.name || '').toLowerCase().includes('consumidor');
      if (isFinalConsumer) {
        (window as any).showToast('Para emitir Factura Electrónica debes asignar un cliente con NIT o Cédula válido, no Consumidor Final.', 'warning');
        if (btn) { btn.disabled = false; btn.textContent = 'CONFIRMAR E IMPRIMIR'; }
        return;
      }
      if (!cust.email || !String(cust.email).includes('@')) {
        (window as any).showToast('El cliente seleccionado no tiene correo electrónico válido para recibir la Factura Electrónica.', 'warning');
        if (btn) { btn.disabled = false; btn.textContent = 'CONFIRMAR E IMPRIMIR'; }
        return;
      }
    }

    const posTaxMeta = {
      incTotal,
      bagTaxTotal,
      otherTaxTotal,
      lines: lines.map((l: any, idx: number) => ({
        idx,
        incRate: l.inc_rate || 0,
        incAmount: l.inc_amount || 0,
        bagTaxPerUnit: l.bag_tax_per_unit || 0,
        bagTaxAmount: l.bag_tax_amount || 0,
        otherTaxRate: l.other_tax_rate || 0,
        otherTaxAmount: l.other_tax_amount || 0,
      })).filter((x: any) => x.incAmount > 0 || x.bagTaxAmount > 0 || x.otherTaxAmount > 0),
    };
    const hasExtraTaxes = incTotal > 0 || bagTaxTotal > 0 || otherTaxTotal > 0;
    const baseNotes = isFE ? `Factura Electrónica emitida en POS turno #${activeShift.id.slice(-5)}` : `Venta POS turno #${activeShift.id.slice(-5)}`;
    const fullNotes = hasExtraTaxes ? `${baseNotes} [POS_TAX_META:${JSON.stringify(posTaxMeta)}]` : baseNotes;

    const header = {
      number: invoiceNumber,
      customer_id: selectedCustomerId,
      warehouse_id: selectedWarehouseId,
      seller_id: sellerId,
      commission_rate: commissionRate,
      commission_amount: commissionAmount,
      date: (window as any).todayStr(),
      due_date: posDueDate,
      notes: fullNotes,
      payment_method: currentPOSPayMethod,
      payment_form: posPayForm,
      payment_dian_code: posPayDianCode,
      ret_total: 0,
      subtotal,
      iva_total: ivaTotal,
      total: Math.max(0, Math.round((subtotal - discountAmount + ivaTotal + incTotal + bagTaxTotal + otherTaxTotal + freightAmount) * 100) / 100),
      payable_total: Math.max(0, Math.round((subtotal - discountAmount + ivaTotal + incTotal + bagTaxTotal + otherTaxTotal + freightAmount) * 100) / 100),
      status: 'draft',
      pos_shift_id: activeShift.id,
      branch_id: activeShift.branch_id || null,
      discount_amount: discountAmount,
      freight_amount: freightAmount,
      payment_split: paymentSplit,
      bank_account_id: bankAccountId,
      sales_order_id: loadedSalesOrderId,
      is_electronic: isFE,
    };

    // 1. Crea factura (reutiliza borrador si falló el postInvoice previo)
    let inv: any = null;
    if (_pendingPosInvoiceId) {
      inv = await (window as any).pb.get('invoices', _pendingPosInvoiceId).catch(() => null);
    }
    if (!inv) {
      inv = await (window as any).API.createInvoice(header, lines);
      _pendingPosInvoiceId = inv.id;
    }

    // 2. Contabiliza en caliente
    await (window as any).API.postInvoice(inv.id);
    _pendingPosInvoiceId = null;

    (window as any).showToast('Venta procesada y contabilizada', 'success');

    // Cerrar el modal de pago antes de mostrar la tirilla
    (window as any).closeModal();

    // Vaciar carrito y refrescar la vista de inmediato
    posCart = [];
    loadedSalesOrderId = null;
    loadedSellerId = null;
    const banner = document.getElementById('pos-loaded-order-banner');
    if (banner) banner.style.display = 'none';
    window.renderPOSCart();

    // Muestra simulador de Tirilla Térmica
    window.showThermalTicketReceipt(inv.id, received, change);
  } catch (err: any) {
    (window as any).showToast(err.message || 'Error al procesar cobro', 'error');
  } finally {
    _isConfirmingPOSPayment = false;
    if (btn) { btn.disabled = false; btn.textContent = 'CONFIRMAR E IMPRIMIR'; }
  }
};

function generateStableCufe(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  let val = hash;
  const rand = () => {
    val = (val * 1664525 + 1013904223) | 0;
    return Math.abs(val) % 16;
  };
  const chars = '0123456789abcdef';
  let cufe = '';
  for (let i = 0; i < 96; i++) {
    cufe += chars[rand()];
  }
  return cufe;
}

/**
 * Construye el bloque QR y CUFE de la tirilla térmica.
 * - En modo DIAN (enable_dian_button !== false): solo muestra QR/CUFE si el documento fue aceptado ante la DIAN.
 * - En modalidad sin firma DIAN (enable_dian_button === false): genera CUFE y QR de simulación completa.
 */
function buildThermalQrAndCufeHtml(einvoiceDoc: any, isAccepted: boolean, invoiceId: string, allowSimulatedCufe: boolean, isPrintMode: boolean) {
  const realCufe = (einvoiceDoc?.cufe && String(einvoiceDoc.cufe).trim().length >= 32) ? String(einvoiceDoc.cufe).trim() : '';
  const cufeVal = (realCufe && isAccepted)
    ? realCufe
    : (allowSimulatedCufe ? generateStableCufe(invoiceId) : '');
  const sep = isPrintMode ? '<div class="dbl-hr"></div>' : '<div>================================</div>';
  const centerClass = isPrintMode ? 'class="center" ' : '';

  if (cufeVal) {
    const certAt = einvoiceDoc?.sent_at ? String(einvoiceDoc.sent_at).replace(' ', 'T').slice(0, 19) : '';
    return `
      ${sep}
      <div ${centerClass}style="text-align:center;margin-top:8px">
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent('https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey=' + cufeVal)}" style="display:inline-block;width:120px;height:120px;" alt="QR DIAN"/>
      </div>
      <div ${centerClass}style="word-break:break-all;text-align:center;margin-top:4px;line-height:1.1">
        <strong>CUDE:</strong><br>${cufeVal}
      </div>
      ${certAt ? `<div ${centerClass}style="text-align:center;margin-top:3px;font-size:10px">Fecha de certificación: ${certAt}</div>` : ''}
    `;
  }

  return `
    ${sep}
    <div ${centerClass}style="word-break:break-word;text-align:center;margin-top:6px;line-height:1.2;${isPrintMode ? '' : 'color:#475569'}">
      <strong>CUFE / CUDE:</strong><br>(Pendiente de emisión DIAN — Sin validez electrónica)
    </div>
  `;
}

// --- Tirilla Térmica 80mm Simulador ---

window.showThermalTicketReceipt = async function(invoiceId: string, receivedCash: number, changeCash: number) {
  try {
    if (!posConfig) {
      posConfig = await getPOSConfig();
    }
    const inv = await (window as any).pb.get('invoices', invoiceId, { expand: 'customer_id,warehouse_id,tx_id,tx_id.tx_type_id,pos_shift_id,pos_shift_id.user_id,pos_shift_id.pos_register_id' });
    const lines = await (window as any).API.getInvoiceLines(invoiceId);

    const [compName, compNit, compAddress, compPhone, compEmail, compCity, compCountry, compLogo] = await Promise.all([
      (window as any).API.getSetting('company_name').catch(() => 'GRAVY S.A.S'),
      (window as any).API.getSetting('company_nit').catch(() => '1130636393-2'),
      (window as any).API.getSetting('company_address').catch(() => ''),
      (window as any).API.getSetting('company_phone').catch(() => ''),
      (window as any).API.getSetting('company_email').catch(() => ''),
      (window as any).API.getSetting('company_city').catch(() => ''),
      (window as any).API.getSetting('company_country').catch(() => ''),
      (window as any).API.getSetting('company_logo').catch(() => ''),
    ]);

    let einvoiceDoc = null;
    if (inv.tx_id) {
      try {
        const docRes = await (window as any).pb.list('einvoice_docs', {
          filter: `tx_id="${inv.tx_id}"`,
          perPage: 1
        });
        if (docRes.items.length) {
          einvoiceDoc = docRes.items[0];
        }
      } catch (err) {
        console.log("No einvoice doc found or error querying", err);
      }
    }

    let prefix = '';
    if (inv.number && inv.number.includes('-')) {
      prefix = inv.number.split('-')[0].trim().toUpperCase();
    }
    
    let docType = 'POS';
    if (inv.number && (inv.number.startsWith('FE') || inv.number.startsWith('FV') || inv.number.startsWith('NC') || inv.number.startsWith('ND'))) {
      if (inv.number.startsWith('FE') || inv.number.startsWith('FV')) docType = 'FV';
      else if (inv.number.startsWith('NC')) docType = 'NC';
      else if (inv.number.startsWith('ND')) docType = 'ND';
    } else if (!inv.pos_shift_id) {
      docType = 'FV';
    }

    const isAccepted = einvoiceDoc && einvoiceDoc.status === 'aceptada';
    const rawTitle = (docType === 'FV' || docType === 'POS')
      ? 'FACTURA ELECTRÓNICA DE VENTA'
      : (posConfig?.special?.ticket_title || 'FACTURA ELECTRÓNICA DE VENTA');
    const title = (window as any).esc(rawTitle).replace(/\n/g, '<br>');

    let clientName = inv.expand?.customer_id?.name || 'Consumidor Final';
    let clientDoc = inv.expand?.customer_id?.doc_number || inv.expand?.customer_id?.nit || '222222222222';
    if (clientDoc === '222222222') {
      clientDoc = '222222222222';
    }

    const resolutionName = inv.expand?.tx_id?.expand?.tx_type_id?.name || 'DOCUMENTO EQUIVALENTE DE VENTA';
    const resolutionDesc = inv.expand?.tx_id?.expand?.tx_type_id?.description || '';

    let resolutionInfoHtml = '';
    try {
      const registerId = inv.expand?.pos_shift_id?.pos_register_id || '';
      let filter = `document_type="${docType}" && active=true`;
      
      let resList = [];
      if (registerId && docType === 'POS') {
        resList = await (window as any).pb.listAll('dian_resolutions', { 
          filter: `${filter} && pos_register_id="${(window as any).pb.escapeFilterValue(registerId)}"` 
        });
      }
      
      if (!resList.length) {
        let fallbackFilter = `${filter}`;
        if (docType === 'POS') {
          fallbackFilter += ` && pos_register_id=""`;
        }
        if (prefix) {
          fallbackFilter += ` && prefix="${(window as any).pb.escapeFilterValue(prefix)}"`;
        }
        resList = await (window as any).pb.listAll('dian_resolutions', { filter: fallbackFilter });
      }
      
      if (!resList.length) {
        resList = await (window as any).pb.listAll('dian_resolutions', { filter: `document_type="${docType}" && active=true` });
      }

      let resolution = null;
      if (resList.length) {
        const parts = inv.number.split('-');
        const invNum = parseInt(parts[parts.length - 1], 10) || 0;
        resolution = resList.find((r: any) => invNum >= r.number_from && invNum <= r.number_to);
        if (!resolution) {
          resolution = resList.find((r: any) => r.active) || resList[0];
        }
      }
      if (resolution) {
        const rDate = resolution.resolution_date ? resolution.resolution_date.slice(0, 10) : '—';
        const eDate = resolution.expiration_date ? resolution.expiration_date.slice(0, 10) : '—';
        const rPrefix = resolution.prefix ? resolution.prefix + ' ' : '';
        const docLabel = resolution.document_type === 'FV' ? 'Autorización Numeración Facturación' : 'Autorización Numeración Facturación POS';
        let monthsStr = '';
        if (resolution.resolution_date && resolution.expiration_date) {
          try {
            const d1 = new Date(rDate);
            const d2 = new Date(eDate);
            const m = (d2.getFullYear() - d1.getFullYear()) * 12 + (d2.getMonth() - d1.getMonth());
            if (m > 0) monthsStr = ` - ${m} meses`;
          } catch (_) {}
        }
        resolutionInfoHtml = `
          <div class="text-center" style="margin-top:4px;line-height:1.2">
            ${docLabel} No. ${resolution.resolution_number}<br>
            Vigente desde ${rDate} hasta ${eDate}${monthsStr}<br>
            Numeración: AUTORIZADA<br>
            Prefijo ${rPrefix}del ${resolution.number_from} al ${resolution.number_to}
          </div>
        `;
      }
    } catch (err) {
      console.warn("Error resolviendo resolución DIAN para ticket:", err);
    }

    let posTaxMeta: any = null;
    const rawNotesStr = String(inv.notes || '');
    const taxMetaMatch = rawNotesStr.match(/\[POS_TAX_META:(.*?)\]/);
    if (taxMetaMatch && taxMetaMatch[1]) {
      try { posTaxMeta = JSON.parse(taxMetaMatch[1]); } catch (_) {}
    }
    const metaLinesMap: Record<number, any> = {};
    if (posTaxMeta && Array.isArray(posTaxMeta.lines)) {
      posTaxMeta.lines.forEach((ml: any) => { metaLinesMap[Number(ml.idx)] = ml; });
    }

    const taxGroups: { [rate: number]: { base: number, tax: number } } = {};
    const incGroups: { [rate: number]: { base: number, tax: number } } = {};
    let totalBagCount = 0;
    let totalBagTax = 0;
    let totalOtherTax = 0;

    lines.forEach((l: any, idx: number) => {
      const mLine = metaLinesMap[idx] || {};
      const rate = Number(l.iva_rate || 0);
      const incRate = Number(l.inc_rate || mLine.incRate || 0);
      const incAmt = Number(l.inc_amount || mLine.incAmount || 0);
      const bagAmt = Number(l.bag_tax_amount || mLine.bagTaxAmount || 0);
      const otherAmt = Number(l.other_tax_amount || mLine.otherTaxAmount || 0);

      if (bagAmt > 0) {
        totalBagCount += Number(l.qty || 1);
        totalBagTax += bagAmt;
      } else if (!(incAmt > 0 || incRate > 0)) {
        if (!taxGroups[rate]) taxGroups[rate] = { base: 0, tax: 0 };
        taxGroups[rate].base += Number(l.subtotal || 0);
        taxGroups[rate].tax += Number(l.iva_amount || 0);
      }
      if (incAmt > 0 || incRate > 0) {
        if (!incGroups[incRate]) incGroups[incRate] = { base: 0, tax: 0 };
        incGroups[incRate].base += Number(l.subtotal || 0);
        incGroups[incRate].tax += incAmt;
      }
      if (otherAmt > 0) totalOtherTax += otherAmt;
    });

    const includesIva = !!posConfig?.special?.prices_include_iva;
    let totalLineDiscounts = 0;
    for (const l of lines) {
      const lineDisc = (Number(l.qty || 0) * Number(l.unit_price || 0)) - Number(l.subtotal || 0);
      if (lineDisc > 0) {
        if (includesIva) {
          totalLineDiscounts += lineDisc * (1 + (l.iva_rate || 0) / 100);
        } else {
          totalLineDiscounts += lineDisc;
        }
      }
    }
    totalLineDiscounts = Math.round(totalLineDiscounts * 100) / 100;

    let taxBreakdownHtml = `
      <div>--------------------------------</div>
      <div style="font-weight:bold;text-align:center">DESGLOSE DE IMPUESTOS Y TRIBUTOS</div>
      <div style="display:flex;justify-content:space-between;font-weight:bold">
        <span style="width:34%">Tributo</span>
        <span style="width:33%;text-align:right">Base</span>
        <span style="width:33%;text-align:right">Valor</span>
      </div>
    `;
    for (const rate of Object.keys(taxGroups).map(Number).sort((a,b)=>a-b)) {
      const g = taxGroups[rate];
      const lbl = rate === 0 ? 'Vta Exc (0%)' : `Vta ${rate}%`;
      taxBreakdownHtml += `
        <div style="display:flex;justify-content:space-between">
          <span style="width:34%">${lbl}</span>
          <span style="width:33%;text-align:right">${(window as any).fmt(g.base)}</span>
          <span style="width:33%;text-align:right">${(window as any).fmt(g.tax)}</span>
        </div>
      `;
    }
    for (const incRate of Object.keys(incGroups).map(Number).sort((a,b)=>a-b)) {
      const g = incGroups[incRate];
      taxBreakdownHtml += `
        <div style="display:flex;justify-content:space-between">
          <span style="width:34%">INC ${incRate}%</span>
          <span style="width:33%;text-align:right">${(window as any).fmt(g.base)}</span>
          <span style="width:33%;text-align:right">${(window as any).fmt(g.tax)}</span>
        </div>
      `;
    }
    if (totalBagTax > 0) {
      taxBreakdownHtml += `
        <div style="display:flex;justify-content:space-between">
          <span style="width:34%">INC Bolsas (${totalBagCount})</span>
          <span style="width:33%;text-align:right">$ 0</span>
          <span style="width:33%;text-align:right">${(window as any).fmt(totalBagTax)}</span>
        </div>
      `;
    }
    if (totalOtherTax > 0) {
      taxBreakdownHtml += `
        <div style="display:flex;justify-content:space-between">
          <span style="width:34%">ICUI/IBUA</span>
          <span style="width:33%;text-align:right">—</span>
          <span style="width:33%;text-align:right">${(window as any).fmt(totalOtherTax)}</span>
        </div>
      `;
    }

    const allowSimulatedCufe = posConfig?.special?.enable_dian_button === false;
    const qrAndCufeHtml = buildThermalQrAndCufeHtml(einvoiceDoc, isAccepted, invoiceId, allowSimulatedCufe, false);

    let splitHtml = '';
    if (inv.payment_method === 'MIXTO' && inv.payment_split) {
      try {
        const split = typeof inv.payment_split === 'string' ? JSON.parse(inv.payment_split) : inv.payment_split;
        splitHtml = Object.keys(split).map(k => {
          if (split[k] > 0) {
            return `<div style="display:flex;justify-content:space-between;padding-left:10px"><span>- ${k}:</span><span>${(window as any).fmt(split[k])}</span></div>`;
          }
          return '';
        }).join('');
      } catch (_) {}
    }

    let errorDianHtml = '';
    const isPendingValidation = einvoiceDoc && einvoiceDoc.status === 'en_validacion';
    if (isPendingValidation) {
      errorDianHtml = `
        <div class="p-3 mb-3 rounded-xl border text-amber-900 bg-amber-50 border-amber-200 text-xs flex items-start justify-between gap-3">
          <div>
            <div class="font-bold flex items-center gap-1.5 mb-1 text-amber-900">
              <i class="fas fa-clock text-sm"></i> En validación ante la DIAN
            </div>
            <p class="font-medium">${(window as any).esc(einvoiceDoc.dian_response || 'El documento está siendo validado. Consulta su estado antes de reintentar.')}</p>
          </div>
          <button type="button" class="btn btn-sm btn-outline flex-shrink-0 text-xs" onclick="window.checkPosDianStatus('${invoiceId}', ${receivedCash}, ${changeCash})">
            <i class="fas fa-rotate mr-1"></i> Consultar Estado
          </button>
        </div>
      `;
    } else if (einvoiceDoc && (einvoiceDoc.status === 'rechazada' || (einvoiceDoc.dian_response && einvoiceDoc.dian_response.toLowerCase().includes('error')))) {
      errorDianHtml = `
        <div class="p-3 mb-3 rounded-xl border text-red-800 bg-red-50 border-red-200 text-xs flex items-start justify-between gap-3">
          <div>
            <div class="font-bold flex items-center gap-1.5 mb-1 text-red-900">
              <i class="fas fa-circle-exclamation text-sm"></i> Rechazado por la DIAN / Error de Emisión
            </div>
            <p class="font-medium">${(window as any).esc(einvoiceDoc.dian_response || 'Error desconocido al emitir a la DIAN.')}</p>
          </div>
          <button type="button" class="btn btn-sm btn-outline flex-shrink-0 text-xs" onclick="window.emitPosToDian('${invoiceId}', ${receivedCash}, ${changeCash})">
            <i class="fas fa-paper-plane mr-1"></i> Reintentar
          </button>
        </div>
      `;
    }

    const ticketHtml = `
      <div class="space-y-4" style="color:#222">
        ${errorDianHtml}
        <p class="text-xs text-center text-gray-500">A continuación puedes previsualizar e imprimir la tirilla térmica legal de venta de 80mm.</p>
        
        <div id="pos-thermal-tirilla" class="mx-auto p-5 border shadow-inner font-mono text-[11px] leading-tight text-black max-w-[280px]" style="background:#fffff8;border-color:#e2e8f0;box-shadow:inset 0 0 10px rgba(0,0,0,0.05)">
          ${(posConfig?.special?.print_logo !== false && compLogo) ? `
            <div class="text-center" style="margin-bottom:8px">
              <img src="data:image/png;base64,${compLogo}" style="max-height:130px; max-width:250px; display:inline-block; object-fit:contain;" />
            </div>
          ` : ''}
          <div class="text-center" style="font-weight:bold">${(window as any).esc(compName)}</div>
          <div class="text-center">NIT: ${(window as any).esc(compNit)}</div>
          <div class="text-center" style="font-size:10px">${(window as any).esc(posConfig?.special?.tax_regime_label || 'Responsable de IVA')}</div>
          ${compAddress ? `<div class="text-center">${(window as any).esc(compAddress)}</div>` : ''}
          ${compPhone ? `<div class="text-center">Teléfono: ${(window as any).esc(compPhone)}</div>` : ''}
          <div class="text-center">================================</div>
          <div class="text-center" style="font-weight:bold;line-height:1.2">${title}</div>
          <div class="text-center" style="font-weight:bold">${inv.number}</div>
          <div>================================</div>
          <div>Fecha Emisión: ${(window as any).fmtDate(inv.date)} ${((einvoiceDoc?.sent_at || inv.created || '').slice(11, 16) || (window as any).nowStr().slice(11, 16))} | ${inv.payment_form === '2' || inv.payment_method === 'CREDITO' ? 'CRÉDITO' : 'CONTADO'}</div>
          <div>Caja: ${(window as any).esc(inv.expand?.pos_shift_id?.expand?.pos_register_id?.name || 'Principal')} | Turno: ${(window as any).esc(inv.expand?.pos_shift_id?.shift_number || (inv.pos_shift_id ? String(inv.pos_shift_id).slice(-6).toUpperCase() : '—'))}</div>
          <div>Cajero: ${(window as any).esc(inv.expand?.pos_shift_id?.expand?.user_id?.name || (window as any).pb.currentUser?.name || 'Cajero POS')}</div>
          <div>Cliente: ${(window as any).esc(clientName)}</div>
          <div>NIT/C.C: ${clientDoc}</div>
          <div>================================</div>
          <div style="font-weight:bold;display:flex;justify-content:space-between"><span>REG DETALLE</span><span>TOTAL</span></div>
          <div>--------------------------------</div>
          ${lines.map((l: any, idx: number) => {
            const mLine = metaLinesMap[idx] || {};
            const incRate = Number(l.inc_rate || mLine.incRate || 0);
            const bagAmt = Number(l.bag_tax_amount || mLine.bagTaxAmount || 0);
            const unitOrigPrice = includesIva ? Math.round(l.unit_price * (1 + (l.iva_rate || 0) / 100) * 100) / 100 : l.unit_price;
            const lineTaxLbl = bagAmt > 0 ? `Bolsa Nominal: ${(window as any).fmt(bagAmt)}` : (incRate > 0 ? `INC: ${incRate}%` : `IVA: ${l.iva_rate ?? 0}%`);
            const rawU = String(l.expand?.product_id?.unit || '94').toUpperCase();
            const unitLbl = (rawU === '94' || rawU === 'EA' || rawU === 'UND') ? 'UN' : (rawU === 'KGM' || rawU === 'KG') ? 'kg' : (rawU === 'GRM' || rawU === 'GR') ? 'gr' : rawU;
            const regNo = String(idx + 1).padStart(3, '0');
            return `
              <div style="margin-bottom:4px">
                <div style="font-weight:bold">${regNo} ${(window as any).esc(l.expand?.product_id?.name || l.description)}</div>
                <div style="color:#000;">Cód: ${(window as any).esc(l.expand?.product_id?.code || '—')} | ${lineTaxLbl}</div>
                <div style="display:flex;justify-content:space-between">
                  <span>${(window as any).fmtN(l.qty)} ${unitLbl} x ${(window as any).fmt(unitOrigPrice)}${l.discount_pct > 0 ? ` (Desc. ${l.discount_pct}%)` : ''}</span>
                  <span>${(window as any).fmt(l.total)}</span>
                </div>
              </div>
            `;
          }).join('')}
          <div>--------------------------------</div>
          ${totalLineDiscounts > 0 ? `<div style="display:flex;justify-content:space-between"><span>Subtotal Bruto:</span><span>${(window as any).fmt((inv.subtotal || 0) + totalLineDiscounts)}</span></div><div style="display:flex;justify-content:space-between;color:#10b981"><span>Dscto Promoción:</span><span>-${(window as any).fmt(totalLineDiscounts)}</span></div>` : ''}
          <div style="display:flex;justify-content:space-between"><span>TOTAL SIN IVA:</span><span>${(window as any).fmt(inv.subtotal || 0)}</span></div>
          ${inv.discount_amount > 0 ? `<div style="display:flex;justify-content:space-between;color:#dc2626"><span>Descuento Gral:</span><span>-${(window as any).fmt(inv.discount_amount)}</span></div>` : ''}
          ${inv.freight_amount > 0 ? `<div style="display:flex;justify-content:space-between;color:#059669"><span>Flete:</span><span>+${(window as any).fmt(inv.freight_amount)}</span></div>` : ''}
          <div style="display:flex;justify-content:space-between"><span>IVA:</span><span>${(window as any).fmt(inv.iva_total || 0)}</span></div>
          ${(posTaxMeta?.incTotal > 0) ? `<div style="display:flex;justify-content:space-between"><span>IMPOCONSUMO:</span><span>${(window as any).fmt(posTaxMeta.incTotal)}</span></div>` : ''}
          ${totalBagTax > 0 ? `<div style="display:flex;justify-content:space-between"><span>Imp. Bolsas:</span><span>${(window as any).fmt(totalBagTax)}</span></div>` : ''}
          ${totalOtherTax > 0 ? `<div style="display:flex;justify-content:space-between"><span>ICUI / IBUA:</span><span>${(window as any).fmt(totalOtherTax)}</span></div>` : ''}
          ${(inv.ret_total > 0) ? `<div style="display:flex;justify-content:space-between;color:#dc2626"><span>Retenciones:</span><span>-${(window as any).fmt(inv.ret_total)}</span></div>` : ''}
          <div style="display:flex;justify-content:space-between;font-weight:bold;"><span>TOTAL:</span><span>${(window as any).fmt(inv.payable_total ?? inv.total ?? 0)}</span></div>
          <div style="display:flex;justify-content:space-between;font-size:10px;color:#333"><span>Total Registros:</span><span>${String(lines.length).padStart(4, '0')}</span></div>
          <div style="display:flex;justify-content:space-between;font-size:10px;color:#333"><span>Total Cantidades:</span><span>${lines.reduce((a: number, l: any) => a + Number(l.qty || 0), 0).toFixed(3)}</span></div>
          ${taxBreakdownHtml}
          <div>================================</div>
          <div style="display:flex;justify-content:space-between"><span>Forma Pago:</span><span>${inv.payment_form === '2' || inv.payment_method === 'CREDITO' ? `Crédito (Vence ${inv.due_date || inv.date})` : 'Contado'}</span></div>
          <div style="display:flex;justify-content:space-between"><span>Medio Pago:</span><span>${inv.payment_dian_code || '10'} ${inv.payment_method}</span></div>
          ${splitHtml}
          ${(inv.payment_method === 'EFECTIVO' || (inv.payment_method === 'MIXTO' && receivedCash > 0)) ? `
            <div style="display:flex;justify-content:space-between"><span>Recibido:</span><span>${(window as any).fmt(receivedCash)}</span></div>
            <div style="display:flex;justify-content:space-between;font-weight:bold"><span>Vueltas:</span><span>${(window as any).fmt(changeCash)}</span></div>
          ` : ''}
          <div>================================</div>
          ${(resolutionName && !resolutionName.toLowerCase().includes('factura de venta pos')) ? `
            <div class="text-center" style="font-weight:bold">${resolutionName}</div>
          ` : ''}
          ${resolutionDesc ? `<div class="text-center">${resolutionDesc}</div>` : ''}
          ${resolutionInfoHtml}
          <div class="text-center" style="margin-top:6px">
            Software: ${(window as any).esc(posConfig?.special?.software_manufacturer_name || 'GRAVY POS')}<br>
            Fabricante: ${(window as any).esc(posConfig?.special?.software_manufacturer_company || 'JULIAN ESPINOSA ARRUBLA')} (NIT ${(window as any).esc(posConfig?.special?.software_manufacturer_nit || '1130636393-2')})<br>
            Proveedor Tecnológico (Software Propio): ${(window as any).esc(compName)} NIT ${(window as any).esc(compNit)}
          </div>
          ${qrAndCufeHtml}
        </div>
      </div>
    `;

    let footer = `
      <button class="btn btn-outline" onclick="closeModal(); window.renderPOSCart(); window.loadPosProductsWithStock();">Nueva Venta</button>
    `;
    if (!isAccepted && posConfig?.special?.enable_dian_button !== false) {
      if (isPendingValidation) {
        footer += `
          <button id="btn-pos-dian-status" class="btn btn-secondary" onclick="window.checkPosDianStatus('${invoiceId}', ${receivedCash}, ${changeCash})"><i class="fas fa-rotate mr-1"></i> Consultar Estado DIAN</button>
        `;
      } else {
        footer += `
          <button id="btn-pos-emit-dian" class="btn btn-secondary" onclick="window.emitPosToDian('${invoiceId}', ${receivedCash}, ${changeCash})"><i class="fas fa-paper-plane mr-1"></i> Emitir a DIAN</button>
        `;
      }
    }
    footer += `
      <button class="btn btn-primary" onclick="window.printThermalReceipt('${invoiceId}', ${receivedCash}, ${changeCash})"><i class="fas fa-print"></i> Imprimir Tirilla</button>
    `;

    (window as any).openModal(`Tirilla de Venta Emitida`, ticketHtml, footer, false);
  } catch (err: any) {
    (window as any).showToast('Error al generar tirilla', 'error');
  }
};

window.checkPosDianStatus = async function(invoiceId: string, receivedCash: number = 0, changeCash: number = 0) {
  const btn = document.getElementById('btn-pos-dian-status') as HTMLButtonElement | null;
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Consultando...'; }
  try {
    const inv = await (window as any).pb.get('invoices', invoiceId);
    if (!inv.tx_id) {
      (window as any).showToast('Esta venta no tiene transacción contable asociada.', 'warning');
      return;
    }
    const res = await (window as any).pb.send('/api/dian/check-status', {
      method: 'POST',
      body: JSON.stringify({ txId: inv.tx_id }),
      headers: { 'Content-Type': 'application/json' }
    });
    if (res && res.success) {
      (window as any).showToast(`Estado DIAN actualizado: ${res.status || 'Procesado'}`, res.status === 'aceptada' ? 'success' : 'info');
      (window as any).closeModal();
      window.showThermalTicketReceipt(invoiceId, receivedCash, changeCash);
    } else {
      (window as any).showToast(res?.dianResponse || res?.message || 'Aún en validación ante la DIAN.', 'warning');
    }
  } catch (err: any) {
    (window as any).showToast(err?.response?.message || err?.message || 'Error consultando estado DIAN', 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-rotate mr-1"></i> Consultar Estado DIAN'; }
  }
};

window.emitPosToDian = async function(invoiceId: string, receivedCash: number = 0, changeCash: number = 0) {
  try {
    const inv = await (window as any).pb.get('invoices', invoiceId);
    const txId = inv.tx_id;
    if (!txId) {
      (window as any).showToast('Esta venta no tiene transacción contable asociada.', 'warning');
      return;
    }
    
    (window as any).confirmDialog(
      'Emitir Factura POS a la DIAN',
      `¿Deseas firmar digitalmente y emitir el tiquete POS <strong>${inv.number}</strong> a la DIAN como factura electrónica?`,
      async () => {
        const emitBtn = document.getElementById('btn-pos-emit-dian') as HTMLButtonElement | null;
        if (emitBtn) { emitBtn.disabled = true; emitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Emitiendo...'; }
        try {
          (window as any).showToast('Generando y emitiendo XML POS a DIAN...', 'info');
          const res = await (window as any).pb.send('/api/dian/emit', {
            method: 'POST',
            body: JSON.stringify({ txId: txId }),
            headers: { 'Content-Type': 'application/json' }
          });
          
          if (res && res.pendingValidation) {
            (window as any).showToast(res.dianResponse || 'Documento en validación DIAN. Consulta su estado en unos segundos.', 'warning');
            (window as any).closeModal();
            window.showThermalTicketReceipt(invoiceId, receivedCash, changeCash);
          } else if (res && res.success) {
            (window as any).showToast(`Tiquete POS ${inv.number} emitido correctamente a la DIAN. Estado: ${res.status}. ${res.simulated ? '(MODO SIMULADO)' : ''}`, 'success');
            (window as any).closeModal();
            window.showThermalTicketReceipt(invoiceId, receivedCash, changeCash);
          } else {
            (window as any).showToast(`Error al emitir: ${res.dianResponse || 'Respuesta desconocida'}`, 'error');
          }
        } catch (err: any) {
          const errMsg = err.response?.message || err.message || 'Error en comunicación';
          (window as any).showToast(errMsg, 'error');
        } finally {
          if (emitBtn) { emitBtn.disabled = false; emitBtn.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Emitir a DIAN'; }
        }
      }
    );
  } catch (err: any) {
    (window as any).showToast('Error al cargar datos del tiquete: ' + err.message, 'error');
  }
};

window.printThermalReceipt = async function(invoiceId: string, receivedCash: number, changeCash: number) {
  try {
    if (!posConfig) {
      posConfig = await getPOSConfig();
    }
    const inv = await (window as any).pb.get('invoices', invoiceId, { expand: 'customer_id,warehouse_id,tx_id,tx_id.tx_type_id,pos_shift_id,pos_shift_id.user_id,pos_shift_id.pos_register_id' });
    const lines = await (window as any).API.getInvoiceLines(invoiceId);

    const [compName, compNit, compAddress, compPhone, compEmail, compCity, compCountry, compLogo] = await Promise.all([
      (window as any).API.getSetting('company_name').catch(() => 'GRAVY S.A.S'),
      (window as any).API.getSetting('company_nit').catch(() => '1130636393-2'),
      (window as any).API.getSetting('company_address').catch(() => ''),
      (window as any).API.getSetting('company_phone').catch(() => ''),
      (window as any).API.getSetting('company_email').catch(() => ''),
      (window as any).API.getSetting('company_city').catch(() => ''),
      (window as any).API.getSetting('company_country').catch(() => ''),
      (window as any).API.getSetting('company_logo').catch(() => ''),
    ]);

    let einvoiceDoc = null;
    if (inv.tx_id) {
      try {
        const docRes = await (window as any).pb.list('einvoice_docs', {
          filter: `tx_id="${inv.tx_id}"`,
          perPage: 1
        });
        if (docRes.items.length) {
          einvoiceDoc = docRes.items[0];
        }
      } catch (err) {
        console.log("No einvoice doc found or error querying", err);
      }
    }

    let prefix = '';
    if (inv.number && inv.number.includes('-')) {
      prefix = inv.number.split('-')[0].trim().toUpperCase();
    }
    
    let docType = 'POS';
    if (inv.number && (inv.number.startsWith('FE') || inv.number.startsWith('FV') || inv.number.startsWith('NC') || inv.number.startsWith('ND'))) {
      if (inv.number.startsWith('FE') || inv.number.startsWith('FV')) docType = 'FV';
      else if (inv.number.startsWith('NC')) docType = 'NC';
      else if (inv.number.startsWith('ND')) docType = 'ND';
    } else if (!inv.pos_shift_id) {
      docType = 'FV';
    }

    const isAccepted = einvoiceDoc && einvoiceDoc.status === 'aceptada';
    const rawTitle = (docType === 'FV' || docType === 'POS')
      ? 'FACTURA ELECTRÓNICA DE VENTA'
      : (posConfig?.special?.ticket_title || 'FACTURA ELECTRÓNICA DE VENTA');
    const title = (window as any).esc(rawTitle).replace(/\n/g, '<br>');

    let clientName = inv.expand?.customer_id?.name || 'Consumidor Final';
    let clientDoc = inv.expand?.customer_id?.doc_number || inv.expand?.customer_id?.nit || '222222222222';
    if (clientDoc === '222222222') {
      clientDoc = '222222222222';
    }

    const resolutionName = inv.expand?.tx_id?.expand?.tx_type_id?.name || 'DOCUMENTO EQUIVALENTE DE VENTA';
    const resolutionDesc = inv.expand?.tx_id?.expand?.tx_type_id?.description || '';

    let resolutionInfoHtml = '';
    try {
      const registerId = inv.expand?.pos_shift_id?.pos_register_id || '';
      let filter = `document_type="${docType}" && active=true`;
      
      let resList = [];
      if (registerId && docType === 'POS') {
        resList = await (window as any).pb.listAll('dian_resolutions', { 
          filter: `${filter} && pos_register_id="${(window as any).pb.escapeFilterValue(registerId)}"` 
        });
      }
      
      if (!resList.length) {
        let fallbackFilter = `${filter}`;
        if (docType === 'POS') {
          fallbackFilter += ` && pos_register_id=""`;
        }
        if (prefix) {
          fallbackFilter += ` && prefix="${(window as any).pb.escapeFilterValue(prefix)}"`;
        }
        resList = await (window as any).pb.listAll('dian_resolutions', { filter: fallbackFilter });
      }
      
      if (!resList.length) {
        resList = await (window as any).pb.listAll('dian_resolutions', { filter: `document_type="${docType}" && active=true` });
      }

      let resolution = null;
      if (resList.length) {
        const parts = inv.number.split('-');
        const invNum = parseInt(parts[parts.length - 1], 10) || 0;
        resolution = resList.find((r: any) => invNum >= r.number_from && invNum <= r.number_to);
        if (!resolution) {
          resolution = resList.find((r: any) => r.active) || resList[0];
        }
      }
      if (resolution) {
        const rDate = resolution.resolution_date ? resolution.resolution_date.slice(0, 10) : '—';
        const eDate = resolution.expiration_date ? resolution.expiration_date.slice(0, 10) : '—';
        const rPrefix = resolution.prefix ? resolution.prefix + ' ' : '';
        const docLabel = resolution.document_type === 'FV' ? 'Resolución Facturación Electrónica' : 'Autorización Facturación POS';
        resolutionInfoHtml = `
          <div class="center" style="margin-top:4px;line-height:1.2">
            ${docLabel} No. ${resolution.resolution_number}<br>
            Fecha Res: ${rDate} | Vigencia hasta: ${eDate}<br>
            Rango: ${rPrefix}${resolution.number_from} al ${rPrefix}${resolution.number_to}
          </div>
        `;
      }
    } catch (err) {
      console.warn("Error resolviendo resolución DIAN para ticket impreso:", err);
    }

    const taxGroups: { [rate: number]: { base: number, tax: number } } = {};
    for (const l of lines) {
      const rate = Number(l.iva_rate || 0);
      if (!taxGroups[rate]) {
        taxGroups[rate] = { base: 0, tax: 0 };
      }
      taxGroups[rate].base += Number(l.subtotal || 0);
      taxGroups[rate].tax += Number(l.iva_amount || 0);
    }

    const includesIva = !!posConfig?.special?.prices_include_iva;
    let totalLineDiscounts = 0;
    for (const l of lines) {
      const lineDisc = (Number(l.qty || 0) * Number(l.unit_price || 0)) - Number(l.subtotal || 0);
      if (lineDisc > 0) {
        if (includesIva) {
          totalLineDiscounts += lineDisc * (1 + (l.iva_rate || 0) / 100);
        } else {
          totalLineDiscounts += lineDisc;
        }
      }
    }
    totalLineDiscounts = Math.round(totalLineDiscounts * 100) / 100;

    let taxBreakdownHtml = `
      <div class="hr"></div>
      <div class="center bold">DESGLOSE DE IMPUESTOS (IVA)</div>
      <div class="flex-between bold">
        <span>Tarifa</span>
        <span>Base</span>
        <span>Impuesto</span>
      </div>
    `;
    for (const rate of Object.keys(taxGroups).map(Number).sort((a,b)=>a-b)) {
      const g = taxGroups[rate];
      taxBreakdownHtml += `
        <div class="flex-between">
          <span>IVA ${rate}%</span>
          <span>${(window as any).fmt(g.base)}</span>
          <span>${(window as any).fmt(g.tax)}</span>
        </div>
      `;
    }

    const allowSimulatedCufe = posConfig?.special?.enable_dian_button === false;
    const qrAndCufeHtml = buildThermalQrAndCufeHtml(einvoiceDoc, isAccepted, invoiceId, allowSimulatedCufe, true);

    let splitHtml = '';
    if (inv.payment_method === 'MIXTO' && inv.payment_split) {
      try {
        const split = typeof inv.payment_split === 'string' ? JSON.parse(inv.payment_split) : inv.payment_split;
        splitHtml = Object.keys(split).map(k => {
          if (split[k] > 0) {
            return `<div class="flex-between" style="padding-left:10px"><span>- ${k}:</span><span>${(window as any).fmt(split[k])}</span></div>`;
          }
          return '';
        }).join('');
      } catch (_) {}
    }

    const printWin = window.open('', '_blank');
    if (!printWin) {
      (window as any).showToast('Por favor permite ventanas emergentes.', 'warning');
      return;
    }

    printWin.document.write(`
      <html>
      <head>
        <title>Tirilla POS — ${inv.number}</title>
        <style>
          @page { size: 80mm auto; margin: 0; }
          body { font-family: monospace; font-size: 11px; margin: 2mm; color:#000; width: 62mm; line-height: 1.3; }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          .flex-between { display: flex; justify-content: space-between; }
          .hr { border-top: 1px dashed #000; margin: 5px 0; }
          .dbl-hr { border-top: 1.5px double #000; margin: 5px 0; }
          .total-row { font-weight: bold; }
        </style>
      </head>
      <body>
        ${(posConfig?.special?.print_logo !== false && compLogo) ? `
          <div class="center" style="margin-bottom:8px">
            <img src="data:image/png;base64,${compLogo}" style="max-height:130px; max-width:250px; display:inline-block; object-fit:contain;" />
          </div>
        ` : ''}
        <div class="center bold">${(window as any).esc(compName)}</div>
        <div class="center">NIT: ${(window as any).esc(compNit)}</div>
        ${compAddress ? `<div class="center">${(window as any).esc(compAddress)}</div>` : ''}
        ${compPhone ? `<div class="center">Teléfono: ${(window as any).esc(compPhone)}</div>` : ''}
        <div class="dbl-hr"></div>
        <div class="center bold">${title}</div>
        <div class="center bold">${inv.number}</div>
        <div class="dbl-hr"></div>
        <div>Fecha: ${(window as any).fmtDate(inv.date)} ${(window as any).nowStr().slice(11, 16)}</div>
        <div>Cajero: ${(window as any).esc((window as any).pb.currentUser?.name)}</div>
        <div>Cliente: ${(window as any).esc(clientName)}</div>
        <div>NIT/C.C: ${clientDoc}</div>
        <div class="dbl-hr"></div>
        <div class="flex-between bold"><span>DETALLE</span><span>TOTAL</span></div>
        <div class="hr"></div>
        ${lines.map((l: any) => {
          const unitOrigPrice = includesIva ? Math.round(l.unit_price * (1 + (l.iva_rate || 0) / 100) * 100) / 100 : l.unit_price;
          return `
            <div style="margin-bottom:3px">
              <div class="bold">${(window as any).esc(l.expand?.product_id?.name || l.description)}</div>
              <div style="color:#000;">Cód: ${(window as any).esc(l.expand?.product_id?.code || '—')} | IVA: ${l.iva_rate ?? 0}%</div>
              <div class="flex-between">
                <span>${(window as any).fmtN(l.qty)} ${(window as any).esc(l.expand?.product_id?.unit || 'Und')} x ${(window as any).fmt(unitOrigPrice)}${l.discount_pct > 0 ? ` (Desc. ${l.discount_pct}%)` : ''}</span>
                <span>${(window as any).fmt(l.total)}</span>
              </div>
            </div>
          `;
        }).join('')}
        <div class="hr"></div>
        <div class="flex-between"><span>Subtotal:</span><span>${(window as any).fmt(inv.subtotal || 0)}</span></div>
        ${totalLineDiscounts > 0 ? `<div class="flex-between" style="color:#10b981"><span>Ahorro Promos:</span><span>-${(window as any).fmt(totalLineDiscounts)}</span></div>` : ''}
        ${inv.discount_amount > 0 ? `<div class="flex-between" style="color:#dc2626"><span>Descuento Gral:</span><span>-${(window as any).fmt(inv.discount_amount)}</span></div>` : ''}
        ${inv.freight_amount > 0 ? `<div class="flex-between" style="color:#059669"><span>Flete:</span><span>+${(window as any).fmt(inv.freight_amount)}</span></div>` : ''}
        <div class="flex-between"><span>IVA:</span><span>${(window as any).fmt(inv.iva_total || 0)}</span></div>
        <div class="flex-between total-row"><span>TOTAL:</span><span>${(window as any).fmt(inv.payable_total ?? inv.total ?? 0)}</span></div>
        ${taxBreakdownHtml}
        <div class="dbl-hr"></div>
        <div class="flex-between"><span>Método Pago:</span><span>${inv.payment_method}</span></div>
        ${splitHtml}
        ${(inv.payment_method === 'EFECTIVO' || (inv.payment_method === 'MIXTO' && receivedCash > 0)) ? `
          <div class="flex-between"><span>Recibido:</span><span>${(window as any).fmt(receivedCash)}</span></div>
          <div class="flex-between bold"><span>Vueltas:</span><span>${(window as any).fmt(changeCash)}</span></div>
        ` : ''}
        <div class="dbl-hr"></div>
        ${(resolutionName && !resolutionName.toLowerCase().includes('factura de venta pos')) ? `
          <div class="center bold">${resolutionName}</div>
        ` : ''}
        ${resolutionDesc ? `<div class="center">${resolutionDesc}</div>` : ''}
        ${resolutionInfoHtml}
        <div class="center" style="margin-top:6px">
          Software: GRAVY POS | Fabricante: ${(window as any).esc(compName)} (NIT ${(window as any).esc(compNit)})
        </div>
        ${qrAndCufeHtml}
        <script>
          window.onload = function() { window.print(); setTimeout(function(){ window.close(); }, 500); }
        </script>
      </body>
      </html>
    `);
    printWin.document.close();
  } catch (err: any) {
    (window as any).showToast('Error al imprimir tirilla', 'error');
  }
};

// Inyecciones globales
(window as any).renderPOS = renderPOS;

// --- Funciones del Modal Express de Cliente POS ---
function computeQcDV(nit: string): string {
  if (!nit || !/^\d+$/.test(nit)) return '';
  const vpri = [0, 3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
  let x = 0;
  const z = nit.length;
  for (let i = 0; i < z; i++) {
    const y = parseInt(nit.charAt(z - 1 - i), 10);
    x += y * vpri[i + 1];
  }
  const y = x % 11;
  return (y > 1) ? String(11 - y) : String(y);
}

window.posQcOnPersonTypeChange = function(ptype: string) {
  const naturalWrap = document.getElementById('pos-qc-natural-names');
  const juridicaWrap = document.getElementById('pos-qc-juridica-name');
  const docTypeSelect = document.getElementById('pos-qc-doc-type') as HTMLSelectElement;

  if (ptype === 'JURIDICA') {
    if (naturalWrap) naturalWrap.style.display = 'none';
    if (juridicaWrap) juridicaWrap.style.display = 'block';
    if (docTypeSelect) docTypeSelect.value = 'NIT';
  } else {
    if (naturalWrap) naturalWrap.style.display = 'grid';
    if (juridicaWrap) juridicaWrap.style.display = 'none';
    if (docTypeSelect) docTypeSelect.value = 'CC';
  }
  (window as any).posQcRecalcDv();
};

window.posQcRecalcDv = function() {
  const docNumInput = document.getElementById('pos-qc-doc-num') as HTMLInputElement;
  const dvInput = document.getElementById('pos-qc-dv') as HTMLInputElement;
  if (!docNumInput || !dvInput) return;
  const raw = docNumInput.value.replace(/\D/g, '');
  dvInput.value = computeQcDV(raw);
};

window.posQcOnDocInput = function() {
  const docNumInput = document.getElementById('pos-qc-doc-num') as HTMLInputElement;
  const warnBox = document.getElementById('pos-qc-dup-warn');
  const warnName = document.getElementById('pos-qc-dup-name');
  if (!docNumInput) return;

  (window as any).posQcRecalcDv();

  const cleanNum = docNumInput.value.trim();
  (window as any).__posQcExistingCustomer = null;

  if (cleanNum && cleanNum.length >= 5 && Array.isArray(posCustomers)) {
    const matched = posCustomers.find(c => 
      c.doc_number === cleanNum || c.nit === cleanNum ||
      c.doc_number === cleanNum.replace(/\D/g, '') || c.nit === cleanNum.replace(/\D/g, '')
    );
    if (matched) {
      (window as any).__posQcExistingCustomer = matched;
      if (warnBox) warnBox.style.display = 'flex';
      if (warnName) warnName.textContent = `${matched.name} (${matched.doc_number || matched.nit || ''})`;
      return;
    }
  }

  if (warnBox) warnBox.style.display = 'none';
};

window.posQcSelectExisting = function() {
  const existing = (window as any).__posQcExistingCustomer;
  if (existing) {
    (window as any).selectPosCustomer(existing.id, `${existing.doc_number || existing.nit || ''} - ${existing.name}`);
    (window as any).closeModal();
    (window as any).showToast(`Cliente ${existing.name} seleccionado en la venta.`, 'info');
    setTimeout(() => {
      const searchInput = document.getElementById('pos-search-product') as HTMLInputElement;
      if (searchInput) searchInput.focus();
    }, 150);
  }
};

window.posQcOpenFullForm = function() {
  (window as any).closeModal();
  if (typeof (window as any).openTerceroForm === 'function') {
    (window as any).openTerceroForm(null, async (createdRecord: any) => {
      try {
        const thirds = await (window as any).API.getTerceros({ type: 'CLIENTE' });
        posCustomers = thirds;
        selectedCustomerId = createdRecord.id;
        const hidden = document.getElementById('pos-cart-customer') as HTMLInputElement;
        const input = document.getElementById('pos-cart-customer-search') as HTMLInputElement;
        if (hidden && input) {
          hidden.value = createdRecord.id;
          const docNum = createdRecord.doc_number || createdRecord.nit || '';
          input.value = docNum ? `${docNum} - ${createdRecord.name}` : createdRecord.name;
        }
        (window as any).showToast('Cliente creado y seleccionado en la venta.', 'success');
      } catch (err: any) {
        (window as any).showToast('Error al recargar clientes: ' + err.message, 'error');
      }
    });
  }
};

window.posQcSaveCustomer = async function() {
  if ((window as any).__posQcExistingCustomer) {
    (window as any).posQcSelectExisting();
    return;
  }

  const ptypeRadio = document.querySelector('input[name="pos-qc-ptype"]:checked') as HTMLInputElement;
  const ptype = ptypeRadio ? ptypeRadio.value : 'NATURAL';
  const isNatural = ptype === 'NATURAL';

  const docTypeSelect = document.getElementById('pos-qc-doc-type') as HTMLSelectElement;
  const docType = docTypeSelect ? docTypeSelect.value : 'CC';

  const docNumInput = document.getElementById('pos-qc-doc-num') as HTMLInputElement;
  const docNum = docNumInput ? docNumInput.value.trim() : '';

  const dvInput = document.getElementById('pos-qc-dv') as HTMLInputElement;
  const dv = dvInput ? dvInput.value.trim() : (computeQcDV(docNum) || '');

  if (!docNum) {
    (window as any).showToast('Ingresa el número de identificación del cliente.', 'warning');
    docNumInput?.focus();
    return;
  }

  let firstName = '';
  let lastName = '';
  let fullName = '';

  if (isNatural) {
    const fnInput = document.getElementById('pos-qc-first-name') as HTMLInputElement;
    const lnInput = document.getElementById('pos-qc-last-name') as HTMLInputElement;
    firstName = fnInput ? fnInput.value.trim() : '';
    lastName = lnInput ? lnInput.value.trim() : '';

    if (!firstName) {
      (window as any).showToast('Ingresa el nombre del cliente.', 'warning');
      fnInput?.focus();
      return;
    }
    fullName = [firstName, lastName].filter(Boolean).join(' ');
  } else {
    const bnInput = document.getElementById('pos-qc-biz-name') as HTMLInputElement;
    const bizName = bnInput ? bnInput.value.trim() : '';
    if (!bizName) {
      (window as any).showToast('Ingresa la razón social de la empresa.', 'warning');
      bnInput?.focus();
      return;
    }
    fullName = bizName;
  }

  const emailInput = document.getElementById('pos-qc-email') as HTMLInputElement;
  const email = emailInput ? emailInput.value.trim() : '';

  const phoneInput = document.getElementById('pos-qc-phone') as HTMLInputElement;
  const phone = phoneInput ? phoneInput.value.trim() : '';

  const addressInput = document.getElementById('pos-qc-address') as HTMLInputElement;
  const address = addressInput ? addressInput.value.trim() : '';

  const cityInput = document.getElementById('pos-qc-city') as HTMLInputElement;
  const city = cityInput ? cityInput.value.trim() : 'Bogotá D.C.';

  const saveBtn = document.getElementById('pos-qc-save-btn') as HTMLButtonElement;
  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1.5"></i> Guardando...';
  }

  try {
    // 1. Verificar si ya existe en PocketBase por documento
    const escapedDoc = (window as any).pb.escapeFilterValue(docNum);
    const existingList = await (window as any).pb.listAll('third_parties', {
      filter: `doc_number = "${escapedDoc}"`
    });

    if (existingList && existingList.length > 0) {
      const existing = existingList[0];
      if (!posCustomers.some(c => c.id === existing.id)) {
        posCustomers.unshift(existing);
      }
      (window as any).selectPosCustomer(existing.id, `${existing.doc_number || existing.nit || ''} - ${existing.name}`);
      (window as any).closeModal();
      (window as any).showToast(`El cliente ya existía (${existing.name}) y fue asignado a la venta.`, 'info');
      setTimeout(() => {
        const searchInput = document.getElementById('pos-search-product') as HTMLInputElement;
        if (searchInput) searchInput.focus();
      }, 150);
      return;
    }

    // 2. Crear Tercero en PocketBase
    const newThirdPayload = {
      person_type: isNatural ? 'NATURAL' : 'JURIDICA',
      type: 'CLIENTE',
      doc_type: docType,
      doc_number: docNum,
      dv: dv,
      name: fullName,
      first_name: firstName,
      last_name: lastName,
      business_name: !isNatural ? fullName : '',
      email: email,
      phone: phone,
      address: address || 'Sin dirección',
      city: city || 'Bogotá D.C.',
      city_code: '11001',
      department: 'Bogotá',
      dept_code: '11',
      country: 'CO',
      tax_regime: isNatural ? 'NO_RESP' : 'COMUN',
      active: true,
      credit_limit: 0,
      max_invoices: 1,
      payment_days: 0,
      payment_method: '10'
    };

    const createdRecord = await (window as any).pb.create('third_parties', newThirdPayload);

    // 3. Crear automáticamente Sede Principal para facturación
    try {
      await (window as any).pb.create('third_party_branches', {
        third_party_id: createdRecord.id,
        code: '001',
        name: 'Sede Principal',
        is_main: true,
        country: 'CO',
        city: city || 'Bogotá D.C.',
        city_code: '11001',
        address: address || 'Sin dirección',
        phone: phone,
        email: email
      });
    } catch (bErr) {
      console.warn("Advertencia creando sede principal express:", bErr);
    }

    // 4. Actualizar lista de clientes en memoria de POS
    if (Array.isArray(posCustomers)) {
      posCustomers.unshift(createdRecord);
    }

    // 5. Asignar cliente a la venta
    (window as any).selectPosCustomer(createdRecord.id, `${docNum} - ${fullName}`);
    (window as any).closeModal();
    (window as any).showToast('Cliente creado y asignado a la venta.', 'success');

    // 6. Foco automático para seguir vendiendo
    setTimeout(() => {
      const searchInput = document.getElementById('pos-search-product') as HTMLInputElement;
      if (searchInput) searchInput.focus();
    }, 150);

  } catch (err: any) {
    console.error("Error guardando cliente express:", err);
    (window as any).showToast('Error al guardar cliente: ' + (err.message || err), 'error');
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.innerHTML = '<i class="fas fa-check mr-1.5"></i> Guardar y Asignar a Venta';
    }
  }
};

window.posQuickAddCustomer = function(initialQuery = '') {
  (window as any).__posQcExistingCustomer = null;
  const trimmed = typeof initialQuery === 'string' ? initialQuery.trim() : '';
  const isDigitsOnly = /^\d+$/.test(trimmed);
  const initialDoc = isDigitsOnly ? trimmed : '';
  const initialName = !isDigitsOnly ? trimmed : '';
  const initialDv = initialDoc ? computeQcDV(initialDoc) : '';

  const bodyHtml = `
    <div id="pos-qc-container" class="space-y-3.5 text-xs text-slate-800" onkeydown="if(event.key==='Enter'&&event.target.tagName!=='TEXTAREA') window.posQcSaveCustomer()">
      <!-- Cabecera explicativa con badge de agilidad -->
      <div class="flex items-center justify-between bg-blue-50/70 p-2.5 rounded-xl border border-blue-200">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-sm font-bold shadow-xs">
            <i class="fas fa-user-check"></i>
          </div>
          <div>
            <h4 class="font-bold text-slate-800 text-xs">Registro Express de Cliente</h4>
            <p class="text-[11px] text-slate-500">Datos para Factura Electrónica y POS sin frenar la fila.</p>
          </div>
        </div>
        <span class="text-3xs font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
          <i class="fas fa-bolt mr-1"></i> Express POS
        </span>
      </div>

      <!-- Tipo de Persona -->
      <div class="flex items-center gap-4 bg-slate-50 p-2 rounded-xl border border-slate-200">
        <span class="font-bold text-slate-700 text-xs">Tipo Persona:</span>
        <label class="inline-flex items-center gap-1.5 cursor-pointer font-semibold text-slate-700">
          <input type="radio" name="pos-qc-ptype" value="NATURAL" checked onchange="window.posQcOnPersonTypeChange('NATURAL')" class="accent-blue-600 cursor-pointer">
          <span>Natural</span>
        </label>
        <label class="inline-flex items-center gap-1.5 cursor-pointer font-semibold text-slate-700">
          <input type="radio" name="pos-qc-ptype" value="JURIDICA" onchange="window.posQcOnPersonTypeChange('JURIDICA')" class="accent-blue-600 cursor-pointer">
          <span>Jurídica (Empresa)</span>
        </label>
      </div>

      <!-- Identificación y DV -->
      <div class="grid grid-cols-12 gap-2">
        <div class="col-span-4">
          <label class="block font-bold text-slate-700 mb-1">Tipo Doc. <span class="text-red-500">*</span></label>
          <select id="pos-qc-doc-type" class="form-input w-full text-xs font-semibold" style="height:36px" onchange="window.posQcRecalcDv()">
            <option value="CC" selected>Cédula (CC)</option>
            <option value="NIT">NIT</option>
            <option value="CE">Cédula Ext. (CE)</option>
            <option value="PP">Pasaporte</option>
            <option value="TI">Tarjeta Identidad</option>
            <option value="DIE">Doc. Extranjero</option>
          </select>
        </div>
        <div class="col-span-6">
          <label class="block font-bold text-slate-700 mb-1">Número Documento <span class="text-red-500">*</span></label>
          <input type="text" id="pos-qc-doc-num" class="form-input w-full text-xs font-mono font-bold" style="height:36px"
                 placeholder="Ej: 1020304050" value="${(window as any).esc(initialDoc)}" oninput="window.posQcOnDocInput()" autocomplete="off">
        </div>
        <div class="col-span-2">
          <label class="block font-bold text-slate-700 mb-1 text-center" title="Dígito Verificación DIAN">DV</label>
          <input type="text" id="pos-qc-dv" class="form-input w-full text-xs font-mono font-bold text-center bg-slate-100" style="height:36px"
                 readonly placeholder="-" value="${(window as any).esc(initialDv)}">
        </div>
      </div>

      <!-- Alerta si cliente ya existe -->
      <div id="pos-qc-dup-warn" class="p-2.5 bg-amber-50 border border-amber-300 rounded-xl text-amber-900 text-xs flex items-center justify-between" style="display:none">
        <div class="flex items-center gap-2">
          <i class="fas fa-circle-exclamation text-amber-600 text-sm"></i>
          <span>Ya registrado: <strong id="pos-qc-dup-name">...</strong></span>
        </div>
        <button type="button" class="btn btn-sm btn-primary py-0.5 px-2 text-xs font-bold cursor-pointer" onclick="window.posQcSelectExisting()">
          Seleccionar
        </button>
      </div>

      <!-- Nombres / Razón Social -->
      <div id="pos-qc-natural-names" class="grid grid-cols-2 gap-2">
        <div>
          <label class="block font-bold text-slate-700 mb-1">Nombres <span class="text-red-500">*</span></label>
          <input type="text" id="pos-qc-first-name" class="form-input w-full text-xs font-semibold" style="height:36px"
                 placeholder="Nombres" value="${(window as any).esc(initialName)}">
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Apellidos</label>
          <input type="text" id="pos-qc-last-name" class="form-input w-full text-xs font-semibold" style="height:36px" placeholder="Apellidos">
        </div>
      </div>

      <div id="pos-qc-juridica-name" style="display:none">
        <label class="block font-bold text-slate-700 mb-1">Razón Social <span class="text-red-500">*</span></label>
        <input type="text" id="pos-qc-biz-name" class="form-input w-full text-xs font-semibold" style="height:36px"
               placeholder="Nombre de la empresa" value="${(window as any).esc(initialName)}">
      </div>

      <!-- Correo y Teléfono -->
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block font-bold text-slate-700 mb-1">Correo Electrónico <span class="text-blue-600 font-normal">(FE / POS)</span></label>
          <input type="email" id="pos-qc-email" class="form-input w-full text-xs" style="height:36px" placeholder="cliente@correo.com">
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Teléfono / Celular <span class="text-slate-400 font-normal">(Opcional)</span></label>
          <input type="tel" id="pos-qc-phone" class="form-input w-full text-xs" style="height:36px" placeholder="3001234567">
        </div>
      </div>

      <!-- Dirección y Ciudad -->
      <div class="grid grid-cols-12 gap-2">
        <div class="col-span-8">
          <label class="block font-bold text-slate-700 mb-1">Dirección <span class="text-slate-400 font-normal">(Opcional)</span></label>
          <input type="text" id="pos-qc-address" class="form-input w-full text-xs" style="height:36px" placeholder="Calle, Carrera, Local...">
        </div>
        <div class="col-span-4">
          <label class="block font-bold text-slate-700 mb-1">Ciudad</label>
          <input type="text" id="pos-qc-city" class="form-input w-full text-xs" style="height:36px" value="Bogotá D.C.">
        </div>
      </div>

      <!-- Footer interno con tips y enlace a ficha completa -->
      <div class="flex justify-between items-center pt-2 text-[11px] text-slate-500 border-t border-slate-100">
        <span><kbd class="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-3xs font-mono font-bold">Enter</kbd> para guardar rápido</span>
        <button type="button" class="text-blue-600 hover:text-blue-800 underline font-semibold cursor-pointer" onclick="window.posQcOpenFullForm()">
          ¿Ficha completa o RUT? Clic aquí
        </button>
      </div>
    </div>
  `;

  const footerHtml = `
    <button class="btn btn-outline cursor-pointer" onclick="closeModal()">Cancelar (Esc)</button>
    <button class="btn btn-primary cursor-pointer font-bold flex items-center gap-1.5" id="pos-qc-save-btn" onclick="window.posQcSaveCustomer()">
      <i class="fas fa-check"></i> Guardar y Asignar a Venta
    </button>
  `;

  (window as any).openModal('<i class="fas fa-bolt text-amber-500 mr-1.5"></i> Crear Cliente Express POS', bodyHtml, footerHtml, false);

  setTimeout(() => {
    if (initialDoc) {
      const nameInput = document.getElementById('pos-qc-first-name') as HTMLInputElement;
      if (nameInput) nameInput.focus();
      (window as any).posQcOnDocInput();
    } else {
      const docInput = document.getElementById('pos-qc-doc-num') as HTMLInputElement;
      if (docInput) docInput.focus();
    }
  }, 120);
};

window.posLoadPendingOrderModal = async function() {
  let filter = 'status="pending"';
  const currentCust = posCustomers.find(c => c.id === selectedCustomerId);
  const isGeneric = currentCust && (currentCust.doc_number === '222222222' || currentCust.nit === '222222222' || currentCust.name.toLowerCase().includes('consumidor'));
  if (selectedCustomerId && !isGeneric) {
    filter += ` && customer_id="${(window as any).pb.escapeFilterValue(selectedCustomerId)}"`;
  }
  
  try {
    const orders = await (window as any).API.getSalesOrders({ filter, perPage: 100 });
    const list = orders.items || [];
    
    let html = "";
    if (!list.length) {
      html = `<div class="p-8 text-center text-gray-400"><i class="fas fa-info-circle mr-2"></i>No hay pedidos pendientes ${selectedCustomerId && !isGeneric ? 'para este cliente' : ''}.</div>`;
    } else {
      html = `
        <div class="overflow-x-auto text-sm" style="color:#374151">
          <table class="data-table w-full">
            <thead>
              <tr style="background:#F4F8FF">
                <th>Número</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th class="text-right">Total</th>
                <th class="text-center">Acción</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((o: any) => `
                <tr>
                  <td><span class="font-mono font-semibold">${(window as any).esc(o.number)}</span></td>
                  <td>${(window as any).esc(o.date)}</td>
                  <td>${(window as any).esc(o.expand?.customer_id?.name || '—')}</td>
                  <td class="text-right font-semibold font-mono">${(window as any).fmt(o.total || 0)}</td>
                  <td class="text-center">
                    <button class="btn btn-primary btn-sm" onclick="window.posApplyOrderToCart('${o.id}')">Cargar</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }
    
    (window as any).openModal('Cargar Pedido Pendiente en POS', html, `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>`, false);
    
    (window as any).posApplyOrderToCart = async function(orderId: string) {
      (window as any).closeModal();
      try {
        (window as any).showToast('Cargando pedido...', 'info');
        const order = await (window as any).pb.get('sales_orders', orderId, { expand: 'customer_id' });
        const orderLines = await (window as any).API.getSalesOrderLines(orderId);

        loadedSalesOrderId = order.id;
        loadedSellerId = order.seller_id || null;

        selectedCustomerId = order.customer_id;
        const hidden = document.getElementById('pos-cart-customer') as HTMLInputElement;
        const input = document.getElementById('pos-cart-customer-search') as HTMLInputElement;
        if (hidden && input) {
          hidden.value = selectedCustomerId;
          const match = posCustomers.find(c => c.id === selectedCustomerId);
          input.value = match ? `${match.doc_number || match.nit || ''} - ${match.name}` : '';
        }

        // Set warehouse if specified
        if (order.warehouse_id) {
          selectedWarehouseId = order.warehouse_id;
          const whSelect = document.getElementById('pos-cart-warehouse') as HTMLSelectElement;
          if (whSelect) whSelect.value = selectedWarehouseId;
          await window.loadPosProductsWithStock();
        }

        // Set discount if it exists on order
        const discInput = document.getElementById('pos-cart-discount-input') as HTMLInputElement;
        const discTypeSelect = document.getElementById('pos-cart-discount-type') as HTMLSelectElement;
        if (order.discount_amount) {
          posDiscountType = 'flat';
          posDiscountValue = order.discount_amount;
          if (discTypeSelect) discTypeSelect.value = 'flat';
          if (discInput) discInput.value = String(posDiscountValue);
        } else {
          posDiscountType = 'percent';
          posDiscountValue = 0;
          if (discTypeSelect) discTypeSelect.value = 'percent';
          if (discInput) discInput.value = '0';
        }

        // Load lines into posCart
        const includesIva = !!posConfig?.special?.prices_include_iva;
        posCart = orderLines.map((l: any) => {
          const prod = l.expand?.product_id;
          const salesPrice = includesIva 
            ? Math.round(l.unit_price * (1 + (l.iva_rate || 0) / 100) * 100) / 100 
            : l.unit_price;

          return {
            id: l.product_id,
            code: prod?.code || '',
            name: prod?.name || l.description || '',
            sales_price: salesPrice,
            iva_rate: l.iva_rate ?? 19,
            qty: l.qty,
            type: prod?.type || 'BIEN'
          };
        });

        // Show loaded order banner
        const banner = document.getElementById('pos-loaded-order-banner');
        const numLabel = document.getElementById('pos-loaded-order-number');
        if (banner && numLabel) {
          numLabel.textContent = order.number;
          banner.style.display = 'block';
        }

        window.renderPOSCart();
        (window as any).showToast(`Pedido ${order.number} cargado con éxito`, 'success');
      } catch (err: any) {
        console.error(err);
        (window as any).showToast('Error al cargar líneas del pedido: ' + err.message, 'error');
      }
    };
  } catch (err: any) {
    (window as any).showToast('Error al buscar pedidos: ' + err.message, 'error');
  }
};

window.posUnloadOrder = function() {
  loadedSalesOrderId = null;
  loadedSellerId = null;
  const banner = document.getElementById('pos-loaded-order-banner');
  if (banner) banner.style.display = 'none';
  posCart = [];
  window.renderPOSCart();
  (window as any).showToast('Pedido desvinculado del carrito', 'info');
};

window.posHoldCart = function() {
  if (!posCart.length) {
    (window as any).showToast('El carrito está vacío. No hay nada que congelar.', 'warning');
    return;
  }

  const customerInput = document.getElementById('pos-cart-customer-search') as HTMLInputElement;
  const currentCustomerName = customerInput ? customerInput.value.trim() : 'Consumidor Final';

  const bodyHtml = `
    <div class="space-y-4 text-sm" style="color:#374151">
      <p class="text-gray-600">Esto guardará temporalmente los productos de esta venta en la lista "En Espera" para que puedas realizar otra transacción de inmediato.</p>
      <div class="form-group">
        <label class="form-label font-bold text-xs mb-1 block">Identificador / Referencia de la venta <span class="text-red-500">*</span></label>
        <input type="text" id="pos-hold-ref" class="form-input w-full" value="${(window as any).esc(currentCustomerName)}" placeholder="Ej: Mesa 3, Señor de azul, etc.">
      </div>
    </div>
  `;

  const footerHtml = `
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-confirm-hold"><i class="fas fa-snowflake mr-1"></i>Congelar Venta</button>
  `;

  (window as any).openModal('Congelar Venta (Poner en Espera)', bodyHtml, footerHtml, false);

  setTimeout(() => {
    const confirmBtn = document.getElementById('btn-confirm-hold');
    const refInput = document.getElementById('pos-hold-ref') as HTMLInputElement;
    if (refInput) {
      refInput.focus();
      refInput.select();
      
      refInput.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
          confirmBtn?.click();
        }
      });
    }

    confirmBtn?.addEventListener('click', () => {
      const refLabel = refInput ? refInput.value.trim() : currentCustomerName;
      if (!refLabel) {
        (window as any).showToast('Por favor, ingresa un identificador o referencia.', 'warning');
        return;
      }

      const discountInput = document.getElementById('pos-cart-discount-input') as HTMLInputElement;
      const freightInput = document.getElementById('pos-cart-freight-input') as HTMLInputElement;

      const heldCart = {
        id: 'hc_' + Date.now(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toLocaleDateString(),
        label: refLabel,
        customerId: selectedCustomerId,
        customerSearchText: currentCustomerName,
        warehouseId: selectedWarehouseId,
        cart: JSON.parse(JSON.stringify(posCart)),
        discountType: posDiscountType,
        discountValue: posDiscountValue,
        discountPct: posDiscountType === 'percent' ? posDiscountValue : 0,
        freightAmt: freightInput ? parseFloat(freightInput.value) || 0 : posFreightAmt,
        loadedSalesOrderId,
        loadedSellerId
      };
 
      const carts = (window as any).getPOSHeldCarts();
      carts.push(heldCart);
      (window as any).savePOSHeldCarts(carts);
 
      posCart = [];
      loadedSalesOrderId = null;
      loadedSellerId = null;
      posDiscountType = 'percent';
      posDiscountValue = 0;
      posFreightAmt = 0;

      const banner = document.getElementById('pos-loaded-order-banner');
      if (banner) banner.style.display = 'none';

      const defaultId = posConfig?.special?.default_customer_id;
      const consumer = defaultId 
        ? posCustomers.find((c: any) => c.id === defaultId) 
        : posCustomers.find((c: any) => c.doc_number === '222222222' || c.nit === '222222222' || c.name.toLowerCase().includes('consumidor'));
      selectedCustomerId = consumer ? consumer.id : (posCustomers[0]?.id || "");

      const hidden = document.getElementById('pos-cart-customer') as HTMLInputElement;
      const input = document.getElementById('pos-cart-customer-search') as HTMLInputElement;
      if (hidden && input) {
        hidden.value = selectedCustomerId;
        input.value = consumer ? `${consumer.doc_number || consumer.nit || ''} - ${consumer.name}` : '';
      }

      if (discountInput) discountInput.value = '0';
      if (freightInput) freightInput.value = '0';

      (window as any).closeModal();

      window.renderPOSCart();
      (window as any).posUpdateDiscountFreight();
      (window as any).updatePOSHeldBadge();

      (window as any).showToast('Venta congelada con éxito.', 'success');
    });
  }, 50);
};

window.posShowHeldCartsModal = function() {
  const carts = (window as any).getPOSHeldCarts();
  
  if (!carts.length) {
    (window as any).openModal(
      'Ventas en Espera',
      `
      <div class="py-12 text-center text-gray-500">
        <i class="fas fa-snowflake text-4xl mb-3 text-gray-300"></i>
        <p class="font-bold text-sm">No tienes ventas congeladas en espera.</p>
        <p class="text-xs mt-1">Cuando tengas una venta activa y necesites atender a otro cliente, haz clic en el botón "Congelar".</p>
      </div>
      `,
      `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>`,
      false
    );
    return;
  }

  const calculateCartTotal = (items: any[], discountPct: number, freightAmt: number) => {
    let subtotal = 0;
    let ivaTotal = 0;
    items.forEach(it => {
      const price = it.sales_price || 0;
      const qty = it.qty || 1;
      const lineSub = price * qty;
      const lineIva = lineSub * ((it.iva_rate || 0) / 100);
      subtotal += lineSub;
      ivaTotal += lineIva;
    });
    const discountAmt = subtotal * (discountPct / 100);
    return subtotal + ivaTotal - discountAmt + freightAmt;
  };

  const bodyHtml = `
    <div class="space-y-3 text-sm" style="color:#374151">
      <p class="text-xs text-gray-500">Selecciona una venta para reanudarla en el carrito, o elimínala si ya no la necesitas.</p>
      <div class="border rounded-xl overflow-hidden max-h-[350px] overflow-y-auto">
        <table class="data-table w-full text-xs">
          <thead>
            <tr style="background:#F3F4F6">
              <th class="text-left py-2 px-3">Referencia / Identificador</th>
              <th class="text-left py-2 px-3">Hora</th>
              <th class="text-center py-2 px-3">Artículos</th>
              <th class="text-right py-2 px-3">Total</th>
              <th class="text-center py-2 px-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${carts.map((c: any) => {
              const totalVal = calculateCartTotal(c.cart, c.discountPct, c.freightAmt);
              const itemsCount = c.cart.reduce((acc: number, it: any) => acc + (it.qty || 1), 0);
              return `
                <tr class="border-b" style="border-color:#F3F4F6">
                  <td class="py-2.5 px-3 font-bold text-gray-800">${(window as any).esc(c.label)}</td>
                  <td class="py-2.5 px-3 text-xs text-gray-500">${(window as any).esc(c.timestamp)}</td>
                  <td class="py-2.5 px-3 text-center font-semibold text-gray-600">${itemsCount}</td>
                  <td class="py-2.5 px-3 text-right font-bold text-blue-700">${(window as any).fmt(totalVal)}</td>
                  <td class="py-2.5 px-3 text-center">
                    <div class="flex justify-center gap-1.5">
                      <button class="btn btn-primary btn-xs py-1 px-2.5" onclick="window.posResumeHeldCart('${c.id}')" title="Reanudar venta"><i class="fas fa-play mr-1"></i>Reanudar</button>
                      <button class="btn btn-outline btn-xs text-red-500 hover:text-red-400 py-1 px-2" style="border-color:#FCA5A5" onclick="window.posDeleteHeldCart('${c.id}')" title="Eliminar"><i class="fas fa-trash"></i></button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  const footerHtml = `
    <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
  `;

  (window as any).openModal('Ventas en Espera (Congeladas)', bodyHtml, footerHtml, true);
};

window.posResumeHeldCart = function(id: string) {
  if (posCart.length > 0) {
    (window as any).showToast('El carrito actual tiene productos. Congela o vacía la venta actual antes de reanudar.', 'warning');
    return;
  }

  const carts = (window as any).getPOSHeldCarts();
  const matchIdx = carts.findIndex((c: any) => c.id === id);
  if (matchIdx === -1) return;

  const target = carts[matchIdx];

  posCart = target.cart;
  selectedCustomerId = target.customerId;
  selectedWarehouseId = target.warehouseId;
  posDiscountType = target.discountType || 'percent';
  posDiscountValue = target.discountValue || target.discountPct || 0;
  posFreightAmt = target.freightAmt;
  loadedSalesOrderId = target.loadedSalesOrderId;
  loadedSellerId = target.loadedSellerId;
 
  const hidden = document.getElementById('pos-cart-customer') as HTMLInputElement;
  const input = document.getElementById('pos-cart-customer-search') as HTMLInputElement;
  if (hidden && input) {
    hidden.value = selectedCustomerId;
    input.value = target.customerSearchText || '';
  }
 
  const discountInput = document.getElementById('pos-cart-discount-input') as HTMLInputElement;
  const discountTypeSelect = document.getElementById('pos-cart-discount-type') as HTMLSelectElement;
  const freightInput = document.getElementById('pos-cart-freight-input') as HTMLInputElement;
  if (discountTypeSelect) discountTypeSelect.value = posDiscountType;
  if (discountInput) discountInput.value = String(posDiscountValue);
  if (freightInput) freightInput.value = String(posFreightAmt);

  const whSelect = document.getElementById('pos-cart-warehouse') as HTMLSelectElement;
  if (whSelect) whSelect.value = selectedWarehouseId;

  const banner = document.getElementById('pos-loaded-order-banner');
  if (banner) {
    if (loadedSalesOrderId) {
      banner.style.display = 'flex';
      const orderNumSpan = document.getElementById('pos-loaded-order-num');
      if (orderNumSpan) orderNumSpan.textContent = 'Pedido cargado';
    } else {
      banner.style.display = 'none';
    }
  }

  carts.splice(matchIdx, 1);
  (window as any).savePOSHeldCarts(carts);

  (window as any).closeModal();

  window.renderPOSCart();
  (window as any).posUpdateDiscountFreight();
  (window as any).updatePOSHeldBadge();

  (window as any).showToast('Venta reanudada con éxito.', 'success');
};

window.posDeleteHeldCart = function(id: string) {
  (window as any).confirmDialog(
    'Eliminar venta en espera',
    '¿Estás seguro de que deseas eliminar esta venta congelada permanentemente?',
    () => {
      const carts = (window as any).getPOSHeldCarts();
      const filtered = carts.filter((c: any) => c.id !== id);
      (window as any).savePOSHeldCarts(filtered);
      
      (window as any).updatePOSHeldBadge();
      (window as any).posShowHeldCartsModal();
      
      (window as any).showToast('Venta en espera eliminada.', 'info');
    }
  );
};

// --- Atajos de Teclado y Flujo Optimizado (Keyboard-First) ---
window.addEventListener('keydown', (e) => {
  // Solo procesar si el módulo POS está activo en la página actual
  if (!document.body.classList.contains('pos-active-page')) return;

  const isModalOpen = document.body.classList.contains('modal-open') || !!document.getElementById('modal-container');
  const activeEl = document.activeElement;
  const isEditingInput = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.tagName === 'SELECT');
  const isSearchInput = activeEl && activeEl.id === 'pos-search-product';

  if (!isModalOpen) {
    // 1. ESC / F2: Enfocar y limpiar buscador
    if (e.key === 'Escape' || e.key === 'F2') {
      const searchInput = document.getElementById('pos-search-product') as HTMLInputElement;
      if (searchInput) {
        e.preventDefault();
        searchInput.value = '';
        searchInput.focus();
        if (typeof (window as any).filterPosProducts === 'function') {
          (window as any).filterPosProducts();
        }
      }
      return;
    }

    // 2. F8 / CTRL+Enter: Abrir Modal de Checkout
    if (e.key === 'F8' || (e.key === 'Enter' && e.ctrlKey)) {
      e.preventDefault();
      if (typeof (window as any).openPOSPaymentModal === 'function') {
        (window as any).openPOSPaymentModal();
      }
      return;
    }

    // 3. + o -: Modificar cantidad del último ítem del carrito (si el buscador está vacío)
    if (isSearchInput && (e.key === '+' || e.key === '-')) {
      const searchInput = activeEl as HTMLInputElement;
      if (searchInput.value === '') {
        e.preventDefault();
        if (posCart.length > 0) {
          const lastItem = posCart[posCart.length - 1];
          const delta = e.key === '+' ? 1 : -1;
          if (typeof (window as any).updateCartQty === 'function') {
            (window as any).updateCartQty(lastItem.id, delta);
          }
        }
      }
    }

    // 4. Escribir cualquier caracter alfanumérico cuando no hay foco en ningún input enfoca automáticamente el buscador
    if (!isEditingInput && e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
      const searchInput = document.getElementById('pos-search-product') as HTMLInputElement;
      if (searchInput) {
        searchInput.focus();
        // Dejamos que el evento fluya para que el navegador escriba el caracter de inmediato
      }
    }
  } else {
    // --- Atajos en Modal de Cobro Abierto ---
    // F1-F4 para seleccionar forma de pago
    if (e.key === 'F1' || e.key === 'F2' || e.key === 'F3' || e.key === 'F4') {
      e.preventDefault();
      const methods = { 'F1': 'EFECTIVO', 'F2': 'TRANSFERENCIA', 'F3': 'CREDITO', 'F4': 'MIXTO' };
      const selected = (methods as any)[e.key];
      if (selected && typeof (window as any).selectPosPayMethod === 'function') {
        (window as any).selectPosPayMethod(selected);
      }
      return;
    }

    // Teclas 1-4 para seleccionar forma de pago si no estamos escribiendo en un input
    if (!isEditingInput && (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4')) {
      e.preventDefault();
      const methods = { '1': 'EFECTIVO', '2': 'TRANSFERENCIA', '3': 'CREDITO', '4': 'MIXTO' };
      const selected = (methods as any)[e.key];
      if (selected && typeof (window as any).selectPosPayMethod === 'function') {
        (window as any).selectPosPayMethod(selected);
      }
      return;
    }

    // Enter en el modal confirma el recaudo si el botón no está deshabilitado
    if (e.key === 'Enter') {
      const confirmBtn = document.getElementById('btn-pos-pay-confirm') as HTMLButtonElement;
      if (confirmBtn && !confirmBtn.disabled) {
        // Solo prevenir por defecto si no estamos enfocados en otro botón del modal
        if (activeEl?.tagName !== 'BUTTON') {
          e.preventDefault();
          if (typeof (window as any).confirmPOSPayment === 'function') {
            (window as any).confirmPOSPayment();
          }
        }
      }
    }
  }
});

// ─── REGISTRO DE MOVIMIENTOS DIRECTOS DE CAJA (EGRESOS / RECAUDOS) ───────────

window.calculatePOSShiftTotals = async function(shiftId: string) {
  const pb = (window as any).pb;

  // 1. Cargar ventas del turno en efectivo
  const res = await pb.listAll('invoices', {
    filter: `pos_shift_id="${shiftId}" && status="posted"`
  });
  
  const cashSales = res.reduce((sum: number, inv: any) => sum + (inv.payment_method === 'EFECTIVO' ? (inv.payable_total ?? inv.total) : 0), 0);

  // 2. Cargar movimientos directos (RC y CE) del turno (efectivo: 1105, bancos: 1110/1120)
  let cashRecaudos = 0;
  let cashEgresos = 0;
  let bankRecaudos = 0;
  let bankEgresos = 0;
  try {
    const cashLines = await pb.listAll('tx_lines', {
      filter: `tx_id.pos_shift_id="${shiftId}" && tx_id.status="active" && (account_id.code ~ "1105" || account_id.code ~ "1110" || account_id.code ~ "1120")`,
      expand: 'tx_id,tx_id.tx_type_id,account_id'
    });

    for (const l of cashLines) {
      const code = l.expand?.tx_id?.expand?.tx_type_id?.code || '';
      const accCode = l.expand?.account_id?.code || '';
      const isCash = accCode.startsWith('1105');

      if (code === 'RC') {
        const val = (l.debit || 0) - (l.credit || 0);
        if (isCash) cashRecaudos += val;
        else bankRecaudos += val;
      } else if (code === 'CE') {
        const val = (l.credit || 0) - (l.debit || 0);
        if (isCash) cashEgresos += val;
        else bankEgresos += val;
      }
    }
  } catch(err) {
    console.error("Error al calcular movimientos directos de caja:", err);
  }

  const expectedCash = activeShift.cash_initial + cashSales + cashRecaudos - cashEgresos;

  return {
    cashSales,
    cashRecaudos,
    cashEgresos,
    bankRecaudos,
    bankEgresos,
    expectedCash
  };
};

window.openPOSCashMovementsModal = async function() {
  if (!activeShift) return;

  const bodyHtml = `
    <div class="space-y-4 text-sm text-gray-700" style="font-family:'Segoe UI',sans-serif">
      <!-- Tipo de Movimiento -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Tipo de Movimiento</label>
        <div class="grid grid-cols-2 gap-3">
          <button type="button" id="btn-mov-type-egreso" class="btn btn-outline py-2.5 font-bold text-xs justify-center border-red-300 text-red-600 bg-red-50/20" onclick="window.changePOSCashMovementType('egreso')">
            <i class="fas fa-arrow-up-from-bracket mr-1.5"></i>EGRESO (GASTO)
          </button>
          <button type="button" id="btn-mov-type-recaudo" class="btn btn-outline py-2.5 font-bold text-xs justify-center border-gray-200 text-gray-500" onclick="window.changePOSCashMovementType('recaudo')">
            <i class="fas fa-arrow-down-to-bracket mr-1.5"></i>RECAUDO (INGRESO)
          </button>
        </div>
        <input type="hidden" id="mov-type-value" value="egreso">
      </div>

      <!-- Concepto -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Concepto Preconfigurado <span style="color:#EF4444">*</span></label>
        <select id="mov-concepto" class="form-input w-full" style="background:#fff;color:#0D2137">
          <option value="">Cargando conceptos...</option>
        </select>
      </div>

      <!-- Método de Pago -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Método de Pago / Origen del dinero</label>
        <select id="mov-metodo-pago" class="form-input w-full" style="background:#fff;color:#0D2137" onchange="window.onPOSMovMethodChange()">
          <option value="efectivo">Efectivo (Afecta Caja Física)</option>
          <option value="transferencia">Transferencia / Consignación (Banco)</option>
        </select>
      </div>

      <!-- Selección de Banco -->
      <div class="form-group" id="mov-bank-select-wrap" style="display:none">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Cuenta de Banco / Destino <span style="color:#EF4444">*</span></label>
        <select id="mov-cuenta-bancaria" class="form-input w-full" style="background:#fff;color:#0D2137">
          <option value="">Cargando bancos...</option>
        </select>
      </div>

      <!-- Monto -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Monto (COP) <span style="color:#EF4444">*</span></label>
        <div class="relative">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 font-bold">$</div>
          <input type="number" id="mov-monto" class="form-input w-full pl-8 font-black text-lg" min="1" step="50" placeholder="0" style="background:#fff;color:#0D2137">
        </div>
      </div>

      <!-- Tercero / Beneficiario -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Tercero / Beneficiario <span style="color:#EF4444">*</span></label>
        <div id="mov-third-wrap" class="relative">
          <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-400"><i class="fas fa-search"></i></div>
          <input id="mov-third-search" class="form-input pl-8 py-2 text-sm w-full" autocomplete="off" placeholder="Buscar por NIT o nombre..." style="background:#fff;color:#0D2137">
          <input id="mov-third-hidden" type="hidden" value="">
          <div id="mov-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:180px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:99"></div>
        </div>
      </div>

      <!-- Observaciones -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Observaciones / Descripción</label>
        <textarea id="mov-obs" class="form-input w-full text-xs" rows="2" placeholder="Ej: Pago de papelería para oficina, servicio de fletes..." style="background:#fff;color:#0D2137"></textarea>
      </div>
    </div>
  `;

  const footerHtml = `
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-mov" onclick="window.savePOSCashMovement()">
      <i class="fas fa-save mr-2"></i>REGISTRAR MOVIMIENTO
    </button>
  `;

  (window as any).openModal('Registro de Egresos y Recaudos Directos', bodyHtml, footerHtml, false);

  // Inicializar tipo y autocomplete de terceros
  setTimeout(async () => {
    window.changePOSCashMovementType('egreso');
    
    // Cargar cuentas bancarias activas
    try {
      const pb = (window as any).pb;
      const bankAccounts = await pb.listAll('bank_accounts', { expand: 'account_id', filter: 'active=true', sort: 'name' });
      const bankSelect = document.getElementById('mov-cuenta-bancaria') as HTMLSelectElement;
      if (bankSelect) {
        bankSelect.innerHTML = '<option value="">Selecciona la cuenta de banco...</option>' + bankAccounts.map((b: any) => `
          <option value="${b.expand?.account_id?.id || b.account_id}">
            ${(window as any).esc(b.name)} (${(window as any).esc(b.number || '')}) - ${(window as any).esc(b.expand?.account_id?.code || '')}
          </option>
        `).join('');
      }
    } catch(err) {
      console.warn("Fallo al obtener cuentas bancarias:", err);
    }
    
    // Autocomplete para terceros
    const wrap = document.getElementById('mov-third-wrap');
    const input = document.getElementById('mov-third-search') as HTMLInputElement;
    const hidden = document.getElementById('mov-third-hidden') as HTMLInputElement;
    const results = document.getElementById('mov-third-results');
    if (!wrap || !input || !hidden || !results) return;

    // Buscar "Consumidor Final" por defecto
    const defaultId = posConfig?.special?.default_customer_id;
    const consumer = defaultId 
      ? posCustomers.find(c => c.id === defaultId) 
      : posCustomers.find(c => c.doc_number === '222222222' || c.nit === '222222222' || c.name.toLowerCase().includes('consumidor'));
    if (consumer) {
      hidden.value = consumer.id;
      input.value = `${consumer.doc_number || consumer.nit || ''} - ${consumer.name}`;
    }

    let timer: any;
    input.addEventListener('input', () => {
      hidden.value = '';
      clearTimeout(timer);
      timer = setTimeout(async () => {
        const val = input.value.trim();
        if (!val) return;
        try {
          const res = await (window as any).pb.list('third_parties', {
            filter: `active=true && (name~"${(window as any).pb.escapeFilterValue(val)}" || doc_number~"${(window as any).pb.escapeFilterValue(val)}")`,
            perPage: 20
          });
          if (!res.items.length) {
            results.innerHTML = '<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>';
            return;
          }
          results.innerHTML = res.items.map((t: any) => `
            <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block text-gray-800"
                    onclick="window.selectPOSCashMovementThird('${(window as any).esc(t.id)}', '${(window as any).esc(t.doc_number || '')} - ${(window as any).esc(t.name)}')">
              <div class="font-bold">${(window as any).esc(t.name)}</div>
              <div class="text-[10px] text-gray-500">Doc: ${t.doc_number || 'S/N'}</div>
            </button>
          `).join('');
          results.style.display = 'block';
        } catch(_) {}
      }, 300);
    });

    input.addEventListener('focus', async () => {
      try {
        const res = await (window as any).pb.list('third_parties', { filter: 'active=true', perPage: 20, sort: 'name' });
        results.innerHTML = res.items.map((t: any) => `
          <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block text-gray-800"
                  onclick="window.selectPOSCashMovementThird('${(window as any).esc(t.id)}', '${(window as any).esc(t.doc_number || '')} - ${(window as any).esc(t.name)}')">
            <div class="font-bold">${(window as any).esc(t.name)}</div>
            <div class="text-[10px] text-gray-500">Doc: ${t.doc_number || 'S/N'}</div>
          </button>
        `).join('');
        results.style.display = 'block';
      } catch(_) {}
    });

    const outsideHandler = (ev: Event) => {
      if (!wrap.contains(ev.target as Node)) results.style.display = 'none';
    };
    document.addEventListener('click', outsideHandler);
  }, 100);
};

window.onPOSMovMethodChange = function() {
  const method = (document.getElementById('mov-metodo-pago') as HTMLSelectElement)?.value;
  const wrap = document.getElementById('mov-bank-select-wrap');
  if (wrap) wrap.style.display = method === 'transferencia' ? 'block' : 'none';
};

window.changePOSCashMovementType = async function(type: 'egreso' | 'recaudo') {
  const isEgreso = type === 'egreso';
  const valInput = document.getElementById('mov-type-value') as HTMLInputElement;
  if (valInput) valInput.value = type;

  const btnEgreso = document.getElementById('btn-mov-type-egreso');
  const btnRecaudo = document.getElementById('btn-mov-type-recaudo');

  if (isEgreso) {
    btnEgreso?.classList.add('border-red-300', 'text-red-600', 'bg-red-50/20');
    btnEgreso?.classList.remove('border-gray-200', 'text-gray-500');
    btnRecaudo?.classList.add('border-gray-200', 'text-gray-500');
    btnRecaudo?.classList.remove('border-green-300', 'text-green-600', 'bg-green-50/20');
  } else {
    btnRecaudo?.classList.add('border-green-300', 'text-green-600', 'bg-green-50/20');
    btnRecaudo?.classList.remove('border-gray-200', 'text-gray-500');
    btnEgreso?.classList.add('border-gray-200', 'text-gray-500');
    btnEgreso?.classList.remove('border-red-300', 'text-red-600', 'bg-red-50/20');
  }

  const select = document.getElementById('mov-concepto') as HTMLSelectElement;
  if (select) {
    select.innerHTML = '<option value="">Cargando conceptos...</option>';
    try {
      const concepts = await (window as any).pb.listAll('cash_concepts', {
        filter: `active=true && type="${type}"`,
        sort: 'name'
      });
      if (!concepts.length) {
        select.innerHTML = '<option value="">No hay conceptos configurados</option>';
        return;
      }
      select.innerHTML = concepts.map((c: any) => `
        <option value="${c.id}" data-account="${c.account_id}">${(window as any).esc(c.name)}</option>
      `).join('');
    } catch(err: any) {
      select.innerHTML = `<option value="">Error: ${err.message}</option>`;
    }
  }
};

window.selectPOSCashMovementThird = function(id: string, name: string) {
  const hidden = document.getElementById('mov-third-hidden') as HTMLInputElement;
  const input = document.getElementById('mov-third-search') as HTMLInputElement;
  const results = document.getElementById('mov-third-results');
  if (hidden && input) {
    hidden.value = id;
    input.value = name;
  }
  if (results) results.style.display = 'none';
};

window.savePOSCashMovement = async function() {
  const type = (document.getElementById('mov-type-value') as HTMLInputElement)?.value || 'egreso';
  const conceptSelect = document.getElementById('mov-concepto') as HTMLSelectElement;
  const montoInput = document.getElementById('mov-monto') as HTMLInputElement;
  const thirdHidden = document.getElementById('mov-third-hidden') as HTMLInputElement;
  const obsInput = document.getElementById('mov-obs') as HTMLInputElement;

  const conceptId = conceptSelect?.value;
  const conceptOpt = conceptSelect?.options[conceptSelect.selectedIndex];
  const conceptName = conceptOpt?.text || '';
  const conceptAccountId = conceptOpt?.dataset?.account || '';
  const monto = parseFloat(montoInput?.value || '0');
  const thirdPartyId = thirdHidden?.value || '';
  const obs = obsInput?.value.trim() || '';

  if (!conceptId || !conceptAccountId) {
    (window as any).showToast('Por favor selecciona un concepto válido.', 'warning');
    return;
  }
  if (Number.isNaN(monto) || monto <= 0) {
    (window as any).showToast('Por favor ingresa un monto mayor a 0.', 'warning');
    return;
  }
  if (!thirdPartyId) {
    (window as any).showToast('Por favor selecciona un tercero / beneficiario.', 'warning');
    return;
  }

  const btn = document.getElementById('btn-save-mov') as HTMLButtonElement;
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Registrando...';
  }

  try {
    const pb = (window as any).pb;
    const method = (document.getElementById('mov-metodo-pago') as HTMLSelectElement)?.value || 'efectivo';
    
    let targetAccountId = "";
    
    if (method === 'efectivo') {
      // Resolver cuenta de caja real de forma robusta
      let cashAccId = "";
      try {
        const tesoSettings = await pb.list('treasury_settings', { perPage: 1 });
        if (tesoSettings.items.length) cashAccId = tesoSettings.items[0].default_cash_account_id;
      } catch (_) { }
      if (!cashAccId) {
        try {
          let acc = await pb.list('accounts', { filter: 'code="110505"', perPage: 1 });
          if (acc.items.length) {
            cashAccId = acc.items[0].id;
          } else {
            acc = await pb.list('accounts', { filter: 'code ~ "1105"', sort: 'code', perPage: 1 });
            if (acc.items.length) cashAccId = acc.items[0].id;
          }
        } catch (_) {}
      }
      if (!cashAccId) {
        (window as any).showToast('No se encontró ninguna cuenta de caja configurada en el plan de cuentas (código 1105).', 'error');
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Registrar Movimiento';
        }
        return;
      }
      targetAccountId = cashAccId;
    } else {
      const bankSelect = document.getElementById('mov-cuenta-bancaria') as HTMLSelectElement;
      targetAccountId = bankSelect?.value;
      if (!targetAccountId) {
        (window as any).showToast('Por favor selecciona una cuenta de banco.', 'warning');
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Registrar Movimiento';
        }
        return;
      }
    }

    const isEgreso = type === 'egreso';
    const typeCode = isEgreso ? 'CE' : 'RC';

    const txTypeRes = await pb.listAll('transaction_types', { filter: `code="${typeCode}"` });
    if (!txTypeRes.length) throw new Error(`No se encontró el tipo de transacción: ${typeCode}`);

    const txLines = [
      {
        account_id: conceptAccountId,
        debit: isEgreso ? monto : 0,
        credit: isEgreso ? 0 : monto,
        description: `Concepto: ${conceptName}. ${obs}`.trim(),
        third_party_id: thirdPartyId
      },
      {
        account_id: targetAccountId,
        debit: isEgreso ? 0 : monto,
        credit: isEgreso ? monto : 0,
        description: `${method === 'efectivo' ? 'Caja' : 'Banco'} por movimiento: ${conceptName}. ${obs}`.trim(),
        third_party_id: thirdPartyId
      }
    ];

    const tx = await (window as any).API.createTransaction({
      tx_type_id: txTypeRes[0].id,
      number: 'AUTO',
      date: (window as any).nowStr().slice(0, 10),
      description: `Movimiento Caja: ${conceptName}. ${obs}`.trim(),
      third_party_id: thirdPartyId,
      status: 'active',
      pos_shift_id: activeShift.id,
      branch_id: activeShift.branch_id || null
    }, txLines);

    (window as any).showToast('Movimiento de caja registrado correctamente', 'success');

    // Cerrar modal actual
    (window as any).closeModal();
    
    // Abrir modal de éxito con opciones de impresión
    const successHtml = `
      <div class="space-y-4 text-center text-sm" style="color:#374151">
        <div class="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xl mx-auto mb-2">
          <i class="fas fa-check-double"></i>
        </div>
        <h4 class="font-extrabold text-base text-gray-900">¡Movimiento Registrado con Éxito!</h4>
        <p class="text-xs text-gray-500">Se han guardado todos los datos contables en la transacción <strong>${tx.number}</strong>.</p>
        
        <div class="bg-gray-50 p-3.5 rounded-xl border max-w-sm mx-auto text-left space-y-1.5" style="border-color:#E2E8F0">
          <div class="flex justify-between"><span>Tipo:</span><span class="font-bold">${isEgreso ? 'Egreso (Salida)' : 'Recaudo (Entrada)'}</span></div>
          <div class="flex justify-between"><span>Concepto:</span><span class="font-bold">${conceptName}</span></div>
          <div class="flex justify-between"><span>Monto:</span><span class="font-bold">${(window as any).fmt(monto)}</span></div>
        </div>

        <div class="grid grid-cols-2 gap-2 max-w-xs mx-auto pt-3">
          <button class="btn btn-secondary justify-center text-xs py-2" onclick="window.printCashMovementTicket('${tx.id}')">
            <i class="fas fa-print mr-2"></i> Imprimir Tirilla
          </button>
          <button class="btn btn-primary justify-center text-xs py-2" onclick="window.printCashMovementLetter('${tx.id}')">
            <i class="fas fa-file-invoice mr-2"></i> Ver Comprobante
          </button>
        </div>
      </div>
    `;

    const successFooter = `
      <button class="btn btn-outline justify-center w-full text-xs" onclick="closeModal()">Finalizar y Salir</button>
    `;

    (window as any).openModal(`Movimiento de Caja Certificado`, successHtml, successFooter, false);

  } catch(err: any) {
    (window as any).showToast(`Error al guardar: ${err.message}`, 'error');
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'REGISTRAR MOVIMIENTO';
    }
  }
};

window.printCashMovementTicket = async function(txId: string) {
  try {
    const pb = (window as any).pb;
    const tx = await pb.get('transactions', txId, { expand: 'third_party_id,user_id,tx_type_id' });
    const lines = await pb.listAll('tx_lines', { filter: `tx_id="${txId}"`, expand: 'account_id' });

    const [compName, compNit, compAddress, compPhone] = await Promise.all([
      (window as any).API.getSetting('company_name').catch(() => 'GRAVY S.A.S'),
      (window as any).API.getSetting('company_nit').catch(() => '1130636393-2'),
      (window as any).API.getSetting('company_address').catch(() => ''),
      (window as any).API.getSetting('company_phone').catch(() => ''),
    ]);

    const isEgreso = tx.expand?.tx_type_id?.code === 'CE';
    const title = isEgreso ? 'COMPROBANTE DE EGRESO' : 'RECIBO DE CAJA';
    const amountLine = lines.find((l: any) => l.account_id === lines[0].account_id);
    const amount = amountLine ? (isEgreso ? amountLine.debit : amountLine.credit) : 0;

    const printWin = window.open('', '_blank');
    if (!printWin) {
      (window as any).showToast('Por favor permite ventanas emergentes.', 'warning');
      return;
    }

    let html = `
      <html>
      <head>
        <title>Soporte de Caja - ${tx.number}</title>
        <style>
          @page { size: 80mm auto; margin: 0; }
          body { font-family: monospace; font-size: 11px; margin: 2mm; color:#000; width: 62mm; line-height: 1.3; }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          .flex-between { display: flex; justify-content: space-between; }
          .hr { border-top: 1px dashed #000; margin: 5px 0; }
          .dbl-hr { border-top: 1.5px double #000; margin: 5px 0; }
        </style>
      </head>
      <body>
        <div class="center bold">${(window as any).esc(compName)}</div>
        <div class="center">NIT: ${(window as any).esc(compNit)}</div>
        ${compAddress ? `<div class="center">${(window as any).esc(compAddress)}</div>` : ''}
        ${compPhone ? `<div class="center">Teléfono: ${(window as any).esc(compPhone)}</div>` : ''}
        <div class="dbl-hr"></div>
        <div class="center bold">${title}</div>
        <div class="center bold">No. ${tx.number}</div>
        <div class="dbl-hr"></div>
        <div><strong>Fecha:</strong> ${tx.date || tx.created.slice(0, 10)}</div>
        <div><strong>Tercero:</strong> ${(window as any).esc(tx.expand?.third_party_id?.name || 'Consumidor Final')}</div>
        <div><strong>Doc/NIT:</strong> ${(window as any).esc(tx.expand?.third_party_id?.doc_number || '')}</div>
        <div><strong>Cajero:</strong> ${(window as any).esc(tx.expand?.user_id?.name || '—')}</div>
        <div class="hr"></div>
        <div class="bold">DESCRIPCIÓN DEL CONCEPTO:</div>
        <div>${(window as any).esc(tx.description)}</div>
        <div class="hr"></div>
        <div class="flex-between bold" style="font-size:12px">
          <span>VALOR:</span>
          <span>${(window as any).fmt(amount)}</span>
        </div>
        <div class="dbl-hr" style="margin-top:20px"></div>
        <br>
        <div class="center">_______________________________</div>
        <div class="center">Firma Responsable</div>
        <script>
          window.onload = function() { window.print(); setTimeout(function(){ window.close(); }, 500); }
        </script>
      </body>
      </html>
    `;
    printWin.document.write(html);
    printWin.document.close();
  } catch (err: any) {
    (window as any).showToast('Error al imprimir ticket: ' + err.message, 'error');
  }
};

window.printCashMovementLetter = async function(txId: string) {
  try {
    const pb = (window as any).pb;
    const tx = await pb.get('transactions', txId, { expand: 'third_party_id,user_id,tx_type_id' });
    const lines = await pb.listAll('tx_lines', { filter: `tx_id="${txId}"`, expand: 'account_id' });

    const [compName, compNit, compAddress, compPhone, compEmail, compLegal] = await Promise.all([
      (window as any).API.getSetting('company_name').catch(() => 'GRAVY S.A.S'),
      (window as any).API.getSetting('company_nit').catch(() => '1130636393-2'),
      (window as any).API.getSetting('company_address').catch(() => ''),
      (window as any).API.getSetting('company_phone').catch(() => ''),
      (window as any).API.getSetting('company_email').catch(() => ''),
      (window as any).API.getSetting('representante_legal_name').catch(() => ''),
    ]);

    const isEgreso = tx.expand?.tx_type_id?.code === 'CE';
    const title = isEgreso ? 'COMPROBANTE DE EGRESO' : 'RECIBO DE CAJA';
    const amountLine = lines.find((l: any) => l.account_id === lines[0].account_id);
    const amount = amountLine ? (isEgreso ? amountLine.debit : amountLine.credit) : 0;
    const tNombre = tx.expand?.third_party_id?.name || 'Consumidor Final';
    const tDoc = tx.expand?.third_party_id?.doc_number || '';
    const tDir = tx.expand?.third_party_id?.address || '';
    const tPhone = tx.expand?.third_party_id?.phone || '';

    const tableRows = lines.map((l: any) => `
      <tr style="border-bottom:1px solid #E5E7EB">
        <td style="padding:10px;font-family:monospace;font-size:11px">${(window as any).esc(l.expand?.account_id?.code || '')} - ${(window as any).esc(l.expand?.account_id?.name || '')}</td>
        <td style="padding:10px;text-align:right">${l.debit > 0 ? (window as any).fmt(l.debit) : ''}</td>
        <td style="padding:10px;text-align:right">${l.credit > 0 ? (window as any).fmt(l.credit) : ''}</td>
      </tr>
    `).join('');

    const printWin = window.open('', '_blank', 'width=900,height=750');
    if (!printWin) {
      (window as any).showToast('Por favor permite ventanas emergentes.', 'warning');
      return;
    }

    let html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${title} - ${tx.number}</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 13px; color: #374151; margin: 0; padding: 20px; }
          .page { width: 216mm; margin: 0 auto; background: #fff; border: 1px solid #E5E7EB; border-radius: 8px; padding: 30px; }
          .flex-between { display: flex; justify-content: space-between; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; }
          th, td { border: 1px solid #E5E7EB; padding: 10px; text-align: left; }
          th { background: #F9FAFB; font-weight: bold; }
          .no-print { text-align: center; margin-top: 20px; }
          .no-print button { padding: 9px 24px; background: #1E40AF; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; }
          @media print { .no-print { display: none; } body { padding: 0; } .page { border: none; padding: 0; } }
        </style>
      </head>
      <body>
        <div class="page">
          <div class="flex-between" style="margin-bottom: 20px;">
            <div>
              <div style="font-size: 18px; font-weight: 800; color: #0D2137;">${(window as any).esc(compName)}</div>
              <div style="font-size: 11px; color: #6B7280;">NIT: ${compNit}</div>
              <div style="font-size: 11px; color: #6B7280;">${compAddress}</div>
              <div style="font-size: 11px; color: #6B7280;">Tel: ${compPhone} ${compEmail ? ' | ' + compEmail : ''}</div>
            </div>
            <div style="background: ${isEgreso ? '#B91C1C' : '#1D6F42'}; color: #fff; padding: 10px 20px; border-radius: 8px; text-align: center;">
              <div style="font-size: 10px; font-weight: 800; letter-spacing: 1px;">${title}</div>
              <div style="font-size: 20px; font-weight: 900; margin-top: 2px;">No. ${tx.number}</div>
            </div>
          </div>
          <hr style="border: none; border-top: 2px solid ${isEgreso ? '#B91C1C' : '#1D6F42'}; margin-bottom: 20px;">
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
            <div style="background: #F9FAFB; padding: 12px; border-radius: 8px; border: 1px solid #E5E7EB;">
              <div style="font-size: 9px; font-weight: 700; color: #6B7280; text-transform: uppercase;">DATOS DEL TERCERO</div>
              <div style="font-weight: bold; font-size: 13px; margin-top: 4px;">${(window as any).esc(tNombre)}</div>
              <div style="margin-top: 2px;">C.C. / NIT: ${tDoc}</div>
              <div style="font-size: 11px; color: #6B7280;">${tDir}</div>
            </div>
            <div style="background: #F9FAFB; padding: 12px; border-radius: 8px; border: 1px solid #E5E7EB;">
              <div style="font-size: 9px; font-weight: 700; color: #6B7280; text-transform: uppercase;">DETALLE DEL MOVIMIENTO</div>
              <div style="margin-top: 4px;"><strong>Fecha:</strong> ${tx.date || tx.created.slice(0, 10)}</div>
              <div><strong>Cajero:</strong> ${(window as any).esc(tx.expand?.user_id?.name || '—')}</div>
            </div>
          </div>

          <div style="background: #F9FAFB; border: 1.5px solid #E5E7EB; border-radius: 8px; padding: 15px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-size: 9px; font-weight: 700; color: #6B7280; text-transform: uppercase;">VALOR REGISTRADO</div>
              <div style="font-size: 24px; font-weight: 900; color: ${isEgreso ? '#B91C1C' : '#1D6F42'}; margin-top: 2px;">${(window as any).fmt(amount)}</div>
            </div>
            <div style="max-width: 60%; text-align: right;">
              <div style="font-size: 9px; font-weight: 700; color: #6B7280; text-transform: uppercase;">DESCRIPCIÓN / OBSERVACIONES</div>
              <div style="font-size: 12px; margin-top: 4px; font-style: italic;">${(window as any).esc(tx.description)}</div>
            </div>
          </div>

          <div style="margin-bottom: 20px;">
            <div style="font-size: 10px; font-weight: 700; color: #6B7280; text-transform: uppercase; margin-bottom: 6px;">ASIENTO CONTABLE EN CONTABILIDAD</div>
            <table>
              <thead>
                <tr>
                  <th>Cuenta Contable</th>
                  <th style="text-align: right; width: 150px;">Débito</th>
                  <th style="text-align: right; width: 150px;">Crédito</th>
                </tr>
              </thead>
              <tbody>
                ${tableRows}
              </tbody>
            </table>
          </div>

          <div style="display: flex; gap: 40px; justify-content: space-around; margin-top: 50px;">
            <div style="text-align: center; flex: 1;">
              <div style="border-top: 1px solid #374151; padding-top: 6px; margin-top: 40px;">
                <div style="font-size: 11px; font-weight: bold;">${(window as any).esc(tx.expand?.user_id?.name || 'Cajero')}</div>
                <div style="font-size: 10px; color: #6B7280;">Elaborado por</div>
              </div>
            </div>
            <div style="text-align: center; flex: 1;">
              <div style="border-top: 1px solid #374151; padding-top: 6px; margin-top: 40px;">
                <div style="font-size: 11px; font-weight: bold;">&nbsp;</div>
                <div style="font-size: 10px; color: #6B7280;">Firma Recibido / Autorizado</div>
                <div style="font-size: 9px; color: #9CA3AF;">NIT/C.C.: ${tDoc}</div>
              </div>
            </div>
          </div>

          <div style="margin-top: 30px; padding-top: 10px; border-top: 1px dashed #D1D5DB; text-align: center; font-size: 9px; color: #9CA3AF;">
            GRAVY v2.0 - Soporte de Caja Contable - Generado el ${new Date().toLocaleString('es-CO')}
          </div>
        </div>

        <div class="no-print">
          <button onclick="window.print()">Imprimir Comprobante</button>
          <button onclick="window.close()" style="margin-left: 10px; background: #E5E7EB; color: #374151;">Cerrar</button>
        </div>
      </body>
      </html>
    `;

    printWin.document.write(html);
    printWin.document.close();
  } catch(err: any) {
    (window as any).showToast('Error al cargar comprobante: ' + err.message, 'error');
  }
};




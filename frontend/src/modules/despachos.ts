/**
 * GRAVY v2.0 — despachos.ts
 * Módulo de Logística: Gestión de Vehículos, Capacidad de Carga y Despacho de Entregas.
 */

'use strict';

import { hasEmployeeRole } from '../utils/employee-roles';

import { SupplyChainOrchestrator } from '../services/supply-chain-orchestrator';

interface Vehicle {
  id: string;
  plate: string;
  transportista_id?: string;
  driver: string;
  capacity: number;
  status: 'DISPONIBLE' | 'EN_RUTA' | 'MANTENIMIENTO';
  notes: string;
  active: boolean;
  licencia_vence?: string;
  soat_vence?: string;
  tecnomecanica_vence?: string;
  poliza_rc_vence?: string;
  expand?: {
    transportista_id?: { name: string; doc_number?: string; nit?: string };
  };
}

interface Delivery {
  id: string;
  number: string;
  client_id: string;
  vehicle_id: string;
  address: string;
  date: string;
  status: 'PENDIENTE' | 'DESPACHADO' | 'ENTREGADO' | 'DEVUELTO' | 'CANCELADO';
  weight: number;
  notes: string;
  items: string;
  sales_order_id: string;
  invoice_id: string;
  expand?: {
    client_id?: { name: string; doc_number?: string; nit?: string };
    vehicle_id?: { plate: string; driver: string };
    sales_order_id?: { number: string };
    invoice_id?: { number: string };
  };
}

const DELIVERY_STATUS = {
  PENDIENTE:  { label: 'Pendiente',  badge: 'badge-orange' },
  DESPACHADO: { label: 'En camino',  badge: 'badge-blue'   },
  ENTREGADO:  { label: 'Entregado',  badge: 'badge-green'  },
  DEVUELTO:   { label: 'Devuelto',   badge: 'badge-red'    },
  CANCELADO:  { label: 'Cancelado',  badge: 'badge-gray'   },
};

const VEHICLE_STATUS = {
  DISPONIBLE:    { label: 'Disponible',    badge: 'badge-green'  },
  EN_RUTA:       { label: 'En Ruta',       badge: 'badge-blue'   },
  MANTENIMIENTO: { label: 'Mantenimiento', badge: 'badge-orange' },
};

function getDaysDifference(date1: string, date2: string): number {
  const d1 = new Date(date1 + 'T00:00:00');
  const d2 = new Date(date2 + 'T00:00:00');
  const diffTime = d1.getTime() - d2.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

function getDocAlert(dateStr: string | undefined, docName: string, today: string) {
  if (!dateStr) return { status: 'none', text: `${docName}: Sin registrar`, badge: 'bg-gray-100 text-gray-400' };
  if (dateStr < today) {
    return { status: 'expired', text: `${docName}: Vencido hace ${getDaysDifference(today, dateStr)} días (${dateStr})`, badge: 'bg-red-100 text-red-700 font-bold border border-red-200' };
  }
  const days = getDaysDifference(dateStr, today);
  if (days <= 30) {
    return { status: 'near', text: `${docName}: Vence en ${days} días (${dateStr})`, badge: 'bg-amber-100 text-amber-700 font-semibold border border-amber-200' };
  }
  return { status: 'ok', text: `${docName}: Vigente (${dateStr})`, badge: 'bg-green-100 text-green-700 border border-green-200' };
}

function _normType(val: any) {
  return String(val || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function _isTransportistaType(typeVal: any) {
  if (Array.isArray(typeVal)) {
    return typeVal.some((v: any) => _isTransportistaType(v));
  }
  const t = _normType(typeVal);
  return t === 'TRANSPORTISTA' || t === 'TRANPORTISTA' || t === 'PROVEEDOR';
}

function _isClientOrSupplierType(typeVal: any) {
  if (Array.isArray(typeVal)) {
    return typeVal.some((v: any) => _isClientOrSupplierType(v));
  }
  const t = _normType(typeVal);
  return t === 'CLIENTE' || t === 'PROVEEDOR';
}

let activeTab: 'deliveries' | 'vehicles' = 'deliveries';

export async function renderDespachos(container?: HTMLElement) {
  const getContainer = (window as any).getPageContainer || ((x: any) => x || document.getElementById('page-content'));
  const target = getContainer(container, 'despachos');
  if (!target) return;
  target.innerHTML = `<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando módulo de logística y despachos...</div>`;

  try {
    await _loadDespachosData(target);
  } catch (err: any) {
    target.innerHTML = `<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${(window as any).esc(err.message)}</div>`;
  }
}

async function _loadDespachosData(c: HTMLElement) {
  // 1. Cargar datos del backend
  const [deliveries, vehicles, clients] = await Promise.all([
    (window as any).pb.listAll('logistica_deliveries', { expand: 'client_id,vehicle_id,sales_order_id,invoice_id', sort: '-date,-number' }),
    (window as any).pb.listAll('logistica_vehicles', { sort: 'plate', expand: 'transportista_id' }),
    (window as any).pb.listAll('third_parties', { filter: 'active=true', sort: 'name' }),
  ]);

  (window as any)._desp_deliveries = deliveries;
  (window as any)._desp_vehicles = vehicles;
  (window as any)._desp_clients = clients;

  _repaintDespachosScreen(c, deliveries, vehicles);
}

function _repaintDespachosScreen(c: HTMLElement, deliveries: Delivery[], vehicles: Vehicle[]) {
  // Calcular KPIs
  const activeVehicles = vehicles.filter(v => v.active && v.status === 'DISPONIBLE').length;
  const pendingDeliveries = deliveries.filter(d => d.status === 'PENDIENTE' || d.status === 'DESPACHADO').length;
  const completedDeliveries = deliveries.filter(d => d.status === 'ENTREGADO').length;
  const totalWeight = deliveries.filter(d => d.status === 'ENTREGADO' || d.status === 'DESPACHADO').reduce((sum, d) => sum + (d.weight || 0), 0);

  c.innerHTML = `
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">Logística y Despachos</h3>
        ${((window as any).gravyInfoTip || (() => ''))({
          title: 'Logística y Despachos',
          whatIs: 'Planificación de rutas, asignación de vehículos y seguimiento de entregas físicas.',
          purpose: 'Controlar remisiones, entregas parciales o totales y facturación con reserva.',
          howItWorks: 'Programa entregas desde facturas o reservas y registra novedades o confirmaciones en ruta.',
        })}
      </div>
      <div class="flex gap-2">
        ${(window as any).can('canWrite') ? `<button class="btn btn-outline" id="btn-pending-sale" title="Abrir facturación con reserva"><i class="fas fa-file-invoice"></i> Facturar con Reserva</button>` : ''}
        ${activeTab === 'deliveries' 
          ? '<button class="btn btn-primary" id="btn-new-delivery"><i class="fas fa-plus"></i> Programar Entrega</button>'
          : '<button class="btn btn-primary" id="btn-new-vehicle"><i class="fas fa-plus"></i> Registrar Vehículo</button>'
        }
      </div>
    </div>

    <!-- KPIs -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
      ${_despKpi('Vehículos Disponibles', activeVehicles,                     'fas fa-truck',       '#059669', '#DCFCE7')}
      ${_despKpi('Entregas Activas',       pendingDeliveries,                  'fas fa-clock',       '#D97706', '#FEF3C7')}
      ${_despKpi('Entregas Realizadas',    completedDeliveries,                'fas fa-circle-check','#7C3AED', '#EDE9FE')}
      ${_despKpi('Peso Despachado',        `${(window as any).fmtN(totalWeight)} Kg`, 'fas fa-weight-hanging', '#7C3AED', '#EDE9FE')}
    </div>

    <!-- Tabs Selector -->
    <div class="flex gap-2 border-b mb-4" style="border-color:#F0F0F0">
      <button type="button" class="tab-btn ${activeTab === 'deliveries' ? 'active' : ''}" id="tab-btn-deliveries">
        <i class="fas fa-boxes-packing mr-1"></i> Planificación de Entregas
      </button>
      <button type="button" class="tab-btn ${activeTab === 'vehicles' ? 'active' : ''}" id="tab-btn-vehicles">
        <i class="fas fa-truck-ramp-box mr-1"></i> Control de Flota (Vehículos)
      </button>
    </div>

    <div id="despachos-tab-content">
      ${activeTab === 'deliveries' ? _renderDeliveriesTab(deliveries, vehicles) : _renderVehiclesTab(vehicles)}
    </div>
  `;

  // Asignar listeners
  document.getElementById('tab-btn-deliveries')?.addEventListener('click', () => { activeTab = 'deliveries'; _repaintDespachosScreen(c, deliveries, vehicles); });
  document.getElementById('tab-btn-vehicles')?.addEventListener('click', () => { activeTab = 'vehicles'; _repaintDespachosScreen(c, deliveries, vehicles); });

  document.getElementById('btn-pending-sale')?.addEventListener('click', () => {
    if (typeof (window as any).openPendingDeliverySaleForm === 'function') {
      (window as any).openPendingDeliverySaleForm(() => _loadDespachosData(c));
    } else {
      (window as any).showToast('La acción de facturar con reserva aún no está disponible.', 'warning');
    }
  });

  document.getElementById('btn-new-delivery')?.addEventListener('click', () => _openDeliveryForm(null, () => _loadDespachosData(c)));
  document.getElementById('btn-new-vehicle')?.addEventListener('click', () => _openVehicleForm(null, () => _loadDespachosData(c)));

  if (activeTab === 'deliveries') {
    const applyDelFilters = () => {
      const q = ((document.getElementById('del-q') as HTMLInputElement)?.value || '').toLowerCase().trim();
      const status = (document.getElementById('del-status-f') as HTMLSelectElement)?.value || '';
      const vehicleId = (document.getElementById('del-vehicle-f') as HTMLSelectElement)?.value || '';

      const rows = document.querySelectorAll('#del-table tbody tr[data-delid]');
      rows.forEach((row: any) => {
        const text = row.textContent.toLowerCase();
        const rowStatus = row.getAttribute('data-status');
        const rowVeh = row.getAttribute('data-vehicle');

        const matchQ = !q || text.includes(q);
        const matchStatus = !status || rowStatus === status;
        const matchVeh = !vehicleId || rowVeh === vehicleId;

        row.style.display = (matchQ && matchStatus && matchVeh) ? '' : 'none';
      });
    };

    document.getElementById('del-q')?.addEventListener('input', applyDelFilters);
    document.getElementById('del-status-f')?.addEventListener('change', applyDelFilters);
    document.getElementById('del-vehicle-f')?.addEventListener('change', applyDelFilters);
  }

  const tblDel = document.getElementById('del-table') as HTMLTableElement;
  if (tblDel) (window as any).makeTableSortable(tblDel);
  const tblVeh = document.getElementById('veh-table') as HTMLTableElement;
  if (tblVeh) (window as any).makeTableSortable(tblVeh);
}

function _despKpi(title: string, value: any, icon: string, color: string, bg: string) {
  return `
    <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${title}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${color};background:${bg}">
          <i class="${icon}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950">${value}</p>
    </div>
  `;
}

function _renderDeliveriesTab(deliveries: Delivery[], vehicles: Vehicle[]) {
  return `
    <!-- Filtros de Entregas -->
    <div class="bg-white rounded-2xl border p-3 mb-4 flex flex-wrap gap-3 items-center" style="border-color:#F0F0F0">
      <input id="del-q" class="form-input flex-1 min-w-48" placeholder="Buscar por consecutivo, cliente, dirección o notas...">
      <select id="del-status-f" class="form-input" style="max-width:180px">
        <option value="">Todos los estados</option>
        ${Object.entries(DELIVERY_STATUS).map(([key, value]) => `<option value="${key}">${value.label}</option>`).join('')}
      </select>
      <select id="del-vehicle-f" class="form-input" style="max-width:200px">
        <option value="">Todos los vehículos</option>
        ${vehicles.map(v => `<option value="${v.id}">${(window as any).esc(v.plate)} — ${(window as any).esc(v.expand?.transportista_id?.name || v.driver)}</option>`).join('')}
      </select>
    </div>

    <!-- Tabla de Entregas -->
    <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
      <div class="overflow-x-auto">
        <table class="data-table" id="del-table">
          <thead>
            <tr>
              <th>Consecutivo</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Vehículo Asignado</th>
              <th>Dirección de Entrega</th>
              <th class="text-right">Peso (Kg)</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${deliveries.length ? deliveries.map(d => {
              const meta = DELIVERY_STATUS[d.status] || { label: d.status, badge: 'badge-gray' };
              const client = d.expand?.client_id;
              const veh = d.expand?.vehicle_id;
              return `
                <tr data-delid="${(window as any).esc(d.id)}" data-status="${(window as any).esc(d.status)}" data-vehicle="${(window as any).esc(d.vehicle_id || '')}">
                  <td><span class="font-mono font-semibold text-sm" style="color:#7C3AED">${(window as any).esc(d.number)}</span></td>
                  <td>${(window as any).esc(d.date)}</td>
                  <td class="font-medium">${client ? (window as any).esc(client.name) : '—'}</td>
                  <td>${veh ? `<span class="font-semibold text-xs text-gray-700">${(window as any).esc(veh.plate)}</span> <span class="text-[10px] text-gray-500">(${(window as any).esc(veh.expand?.transportista_id?.name || veh.driver)})</span>` : '<span class="text-orange-600 font-semibold italic text-xs">Sin asignar</span>'}</td>
                  <td class="text-xs truncate max-w-xs" title="${(window as any).esc(d.address)}">${(window as any).esc(d.address)}</td>
                  <td class="text-right font-mono text-xs">${d.weight ? (window as any).fmtN(d.weight) : '—'}</td>
                  <td><span class="badge ${meta.badge}">${meta.label}</span></td>
                  <td class="text-right">
                    <div class="inline-flex items-center gap-1.5 justify-end">
                      <button type="button" class="btn btn-outline btn-sm px-2.5 text-gray-700 hover:text-purple-700 hover:border-purple-300 transition-all inline-flex items-center gap-1.5 shadow-2xs" title="Ver detalle de despacho" onclick="window._editDelivery('${(window as any).esc(d.id)}')">
                        <i class="fas fa-eye text-xs text-purple-600"></i>
                        <span class="text-xs font-semibold">Ver</span>
                      </button>
                      <button type="button" class="btn btn-outline btn-sm px-2 text-gray-500 hover:text-gray-900 border-gray-200 hover:border-gray-300 shadow-2xs transition-colors" title="Más opciones" onclick="window.openDeliveryActionMenu(event, { id: '${(window as any).esc(d.id)}', number: '${(window as any).esc(d.number)}', status: '${(window as any).esc(d.status)}', invoice_id: '${(window as any).esc(d.invoice_id || '')}' })">
                        <i class="fas fa-ellipsis-vertical text-xs"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('') : `
              <tr><td colspan="8" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-boxes-packing mr-2"></i>No hay despachos ni entregas programadas.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function _renderVehiclesTab(vehicles: Vehicle[]) {
  return `
    <!-- Tabla de Flota -->
    <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
      <div class="overflow-x-auto">
        <table class="data-table" id="veh-table">
          <thead>
            <tr>
              <th>Placa</th>
              <th>Conductor</th>
              <th class="text-right">Capacidad de Carga</th>
              <th>Documentación</th>
              <th>Estado</th>
              <th>Habilitado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${vehicles.length ? vehicles.map(v => {
              const meta = VEHICLE_STATUS[v.status] || { label: v.status, badge: 'badge-gray' };
              const today = (window as any).todayStr();
              const licAlert = getDocAlert(v.licencia_vence, 'Licencia', today);
              const soatAlert = getDocAlert(v.soat_vence, 'SOAT', today);
              const tecAlert = getDocAlert(v.tecnomecanica_vence, 'Tecnicomecánica', today);
              const rcAlert = getDocAlert(v.poliza_rc_vence, 'Póliza RC', today);
              
              const docBadge = (alert: any, label: string) => {
                return `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${alert.badge}" title="${(window as any).esc(alert.text)}">${label}</span>`;
              };
              return `
                <tr>
                  <td><span class="font-mono font-bold text-gray-800" style="font-size:13px">${(window as any).esc(v.plate)}</span></td>
                  <td class="font-medium">${(window as any).esc(v.expand?.transportista_id?.name || v.driver)}</td>
                  <td class="text-right font-mono text-xs font-semibold text-blue-700">${(window as any).fmtN(v.capacity)} Kg</td>
                  <td>
                    <div class="flex gap-1 items-center font-sans">
                      ${docBadge(licAlert, 'L')}
                      ${docBadge(soatAlert, 'S')}
                      ${docBadge(tecAlert, 'T')}
                      ${docBadge(rcAlert, 'P')}
                    </div>
                  </td>
                  <td><span class="badge ${meta.badge}">${meta.label}</span></td>
                  <td>${v.active !== false ? '<span class="badge badge-green">Sí</span>' : '<span class="badge badge-gray">No</span>'}</td>
                  <td>
                    <div class="flex gap-1">
                      <button class="btn btn-outline btn-sm" title="Editar" onclick="window._editVehicle('${(window as any).esc(v.id)}')"><i class="fas fa-pen"></i></button>
                      <button class="btn btn-danger btn-sm" title="Eliminar" onclick="window._deleteVehicle('${(window as any).esc(v.id)}', '${(window as any).esc(v.plate)}')"><i class="fas fa-trash"></i></button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('') : `
              <tr><td colspan="6" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-truck-fast mr-2"></i>No hay vehículos de flota registrados.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ==========================================
// VEHICULOS ACCIONES
// ==========================================
async function _openVehicleForm(veh: Vehicle | null = null, onDone: any = null) {
  const transportistas = await (window as any).pb.listAll('third_parties', {
    filter: 'active=true',
    sort: 'name',
  }).then((list: any[]) => list.filter((item: any) => _isTransportistaType(item.type) || hasEmployeeRole(item, 'CONDUCTOR'))).catch(() => []);

  const formHtml = `
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label font-bold">Placa del Vehículo <span style="color:#EF4444">*</span></label>
          <input id="veh-plate" class="form-input font-mono" placeholder="Ej: AAA-123" style="text-transform:uppercase" oninput="this.value=this.value.toUpperCase()" value="${(window as any).esc(veh?.plate || '')}">
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Transportista <span style="color:#EF4444">*</span></label>
          <div id="veh-transportista-search-wrap" class="relative flex gap-1 items-center">
            <input id="veh-transportista-search" class="form-input flex-1" autocomplete="off" placeholder="NIT o nombre del transportista...">
            <button type="button" class="btn btn-outline p-2 h-[34px] flex items-center justify-center flex-shrink-0" onclick="window._despQuickAddTransportista()" title="Nuevo Transportista" style="border-color:#D1D5DB; background:#fff;">
              <i class="fas fa-user-plus text-xs" style="color:#4B5563"></i>
            </button>
            <input id="veh-transportista-id" type="hidden" value="${(window as any).esc(veh?.transportista_id || '')}">
            <div id="veh-transportista-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:40"></div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="form-group">
          <label class="form-label font-bold">Capacidad Carga (Kg) <span style="color:#EF4444">*</span></label>
          <input id="veh-capacity" type="number" min="0" class="form-input text-right font-semibold text-blue-700" placeholder="0" value="${veh?.capacity ?? ''}">
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Estado Flota <span style="color:#EF4444">*</span></label>
          <select id="veh-status" class="form-input">
            ${Object.entries(VEHICLE_STATUS).map(([key, val]) => `<option value="${key}" ${veh?.status === key ? 'selected' : ''}>${val.label}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Habilitado</label>
          <select id="veh-active" class="form-input">
            <option value="true" ${veh?.active !== false ? 'selected' : ''}>Sí</option>
            <option value="false" ${veh?.active === false ? 'selected' : ''}>No</option>
          </select>
        </div>
      </div>

      <!-- Control de Documentación -->
      <div class="border-t pt-3" style="border-color:#F0F0F0">
        <h4 class="font-bold text-xs uppercase tracking-wider mb-2 text-blue-800 flex items-center gap-1">
          <i class="fas fa-file-shield"></i> Control de Documentación (Vencimientos)
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div class="form-group">
            <label class="form-label font-bold">Vencimiento Licencia de Conducción</label>
            <input id="veh-licencia-vence" type="date" class="form-input" value="${veh?.licencia_vence || ''}">
          </div>
          <div class="form-group">
            <label class="form-label font-bold">Vencimiento SOAT</label>
            <input id="veh-soat-vence" type="date" class="form-input" value="${veh?.soat_vence || ''}">
          </div>
          <div class="form-group">
            <label class="form-label font-bold">Vencimiento Tecnicomecánica</label>
            <input id="veh-tecnomecanica-vence" type="date" class="form-input" value="${veh?.tecnomecanica_vence || ''}">
          </div>
          <div class="form-group">
            <label class="form-label font-bold">Vencimiento Póliza Responsabilidad Civil</label>
            <input id="veh-poliza-rc-vence" type="date" class="form-input" value="${veh?.poliza_rc_vence || ''}">
          </div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label font-bold">Notas del Vehículo</label>
        <textarea id="veh-notes" class="form-input" rows="3" placeholder="Detalles mecánicos, tipo de furgón, etc...">${(window as any).esc(veh?.notes || '')}</textarea>
      </div>
    </div>
  `;

  const footer = `
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-vehicle"><i class="fas fa-floppy-disk"></i> Guardar Vehículo</button>
  `;

  (window as any).openModal(veh ? `Editar Vehículo: ${veh.plate}` : 'Registrar Nuevo Vehículo', formHtml, footer, false);

  function initVehTransportistaSearch() {
    const input = document.getElementById('veh-transportista-search') as HTMLInputElement;
    const hidden = document.getElementById('veh-transportista-id') as HTMLInputElement;
    const results = document.getElementById('veh-transportista-results') as HTMLElement;
    if (!input || !hidden || !results) return;

    const current = veh?.transportista_id ? transportistas.find((t: any) => t.id === veh.transportista_id) : transportistas.find((t: any) => String(t.name || '').toLowerCase() === String(veh?.driver || '').toLowerCase());
    if (current) {
      hidden.value = current.id;
      input.value = `${current.doc_number || current.nit || ''} - ${current.name}`;
    } else if (veh?.driver) {
      input.value = veh.driver;
    }

    let highlighted = -1;

    const highlightItem = (idx: number, items: NodeListOf<Element>) => {
      items.forEach((el: any) => { el.style.background = ''; });
      if (idx >= 0 && idx < items.length) {
        (items[idx] as any).style.background = '#EEF4FF';
        (items[idx] as any).scrollIntoView({ block: 'nearest' });
      }
    };

    const performSearch = (val: string) => {
      const query = val.toLowerCase().trim();
      const filtered = !query
        ? transportistas.slice(0, 30)
        : transportistas.filter((t: any) => `${t.name} ${t.doc_number} ${t.nit}`.toLowerCase().includes(query)).slice(0, 30);

      if (!filtered.length) {
        results.innerHTML = '<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>';
        highlighted = -1;
        return;
      }

      results.innerHTML = filtered.map((t: any, i: number) => `
        <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block"
                onclick="window._despSelectTransportista('${(window as any).esc(t.id)}', '${(window as any).esc(t.doc_number || t.nit || '')} - ${(window as any).esc(t.name)}')">
          <div class="font-bold text-gray-800">${(window as any).esc(t.name)}</div>
          <div class="text-[10px] text-gray-500">Doc: ${t.doc_number || t.nit || 'S/N'}</div>
        </button>
      `).join('');
      highlighted = -1;
    };

    input.addEventListener('focus', () => { performSearch(input.value); results.style.display = 'block'; });
    input.addEventListener('input', () => { hidden.value = ''; performSearch(input.value); results.style.display = 'block'; });
    input.addEventListener('blur', () => { setTimeout(() => { results.style.display = 'none'; }, 200); });

    input.addEventListener('keydown', (ev: KeyboardEvent) => {
      const items = results.querySelectorAll('button');
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        highlighted = Math.min(highlighted + 1, items.length - 1);
        highlightItem(highlighted, items);
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        highlighted = Math.max(highlighted - 1, 0);
        highlightItem(highlighted, items);
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        if (!input.value.trim()) return;
        const query = input.value.toLowerCase().trim();
        const filtered = transportistas.filter((t: any) => `${t.name} ${t.doc_number} ${t.nit}`.toLowerCase().includes(query)).slice(0, 30);
        const selected = highlighted >= 0 ? filtered[highlighted] : filtered[0];
        if (selected) {
          (window as any)._despSelectTransportista(selected.id, `${selected.doc_number || selected.nit || ''} - ${selected.name}`);
        }
      } else if (ev.key === 'Escape') {
        results.style.display = 'none';
      }
    });

    results.addEventListener('mousedown', (ev) => ev.preventDefault());
  }

  (window as any)._despSelectTransportista = function(id: string, text: string) {
    const hidden = document.getElementById('veh-transportista-id') as HTMLInputElement;
    const input = document.getElementById('veh-transportista-search') as HTMLInputElement;
    const results = document.getElementById('veh-transportista-results') as HTMLElement;
    if (hidden && input) {
      hidden.value = id;
      input.value = text;
      if (results) results.style.display = 'none';
    }
  };

  (window as any)._despQuickAddTransportista = function() {
    if (typeof (window as any).openTerceroForm === 'function') {
      (window as any).openTerceroForm({ type: 'PROVEEDOR' }, async (createdRecord: any) => {
        try {
          const thirds = await (window as any).pb.listAll('third_parties', { filter: 'active=true', sort: 'name' });
          const latestTransportistas = thirds.filter((item: any) => _isTransportistaType(item.type) || hasEmployeeRole(item, 'CONDUCTOR'));
          transportistas.length = 0;
          transportistas.push(...latestTransportistas);
          const currentInput = document.getElementById('veh-transportista-search') as HTMLInputElement;
          (window as any)._despTransportistasCache = latestTransportistas;
          const docNum = createdRecord.doc_number || createdRecord.nit || '';
          const selectText = docNum ? `${docNum} - ${createdRecord.name}` : createdRecord.name;
          (window as any)._despSelectTransportista(createdRecord.id, selectText);
          if (currentInput) currentInput.focus();
          (window as any).showToast('Transportista creado y seleccionado.', 'success');
        } catch (err: any) {
          (window as any).showToast('Error al recargar transportistas: ' + err.message, 'error');
        }
      });
    } else {
      (window as any).showToast('Módulo de terceros no disponible.', 'warning');
    }
  };

  initVehTransportistaSearch();

  setTimeout(() => {
    const input = document.getElementById('veh-transportista-search') as HTMLInputElement | null;
    if (input) {
      input.focus();
      input.select();
    }
  }, 80);

  document.getElementById('btn-save-vehicle')?.addEventListener('click', async () => {
    try {
      const plate = (document.getElementById('veh-plate') as HTMLInputElement)?.value.trim();
      const transportistaId = (document.getElementById('veh-transportista-id') as HTMLInputElement)?.value.trim();
      const transportistaText = (document.getElementById('veh-transportista-search') as HTMLInputElement)?.value.trim();
      const capacity = parseFloat((document.getElementById('veh-capacity') as HTMLInputElement)?.value || '0');
      const status = (document.getElementById('veh-status') as HTMLSelectElement)?.value;
      const active = (document.getElementById('veh-active') as HTMLSelectElement)?.value === 'true';
      const notes = (document.getElementById('veh-notes') as HTMLTextAreaElement)?.value.trim();
      const licencia_vence = (document.getElementById('veh-licencia-vence') as HTMLInputElement)?.value || '';
      const soat_vence = (document.getElementById('veh-soat-vence') as HTMLInputElement)?.value || '';
      const tecnomecanica_vence = (document.getElementById('veh-tecnomecanica-vence') as HTMLInputElement)?.value || '';
      const poliza_rc_vence = (document.getElementById('veh-poliza-rc-vence') as HTMLInputElement)?.value || '';

      if (!plate) throw new Error('Por favor ingresa la placa del vehículo.');
      if (!transportistaText) throw new Error('Por favor selecciona un transportista.');
      if (isNaN(capacity) || capacity <= 0) throw new Error('La capacidad de carga debe ser mayor a cero.');

      const selectedTransportista = transportistas.find((t: any) => t.id === transportistaId) || transportistas.find((t: any) => {
        const normalizedText = transportistaText.toLowerCase().replace(/\s+/g, ' ').trim();
        const normalizedName = String(t.name || '').toLowerCase().replace(/\s+/g, ' ').trim();
        const normalizedDoc = String(t.doc_number || t.nit || '').toLowerCase().replace(/\s+/g, ' ').trim();
        return normalizedText === normalizedName || (normalizedDoc && normalizedText.includes(normalizedDoc));
      }) || null;
      if (!selectedTransportista) {
        throw new Error('Debes seleccionar un transportista de la lista o crearlo antes de guardar.');
      }
      const driver = selectedTransportista.name;
      const data = { 
        plate, 
        driver, 
        transportista_id: selectedTransportista.id, 
        capacity, 
        status, 
        active, 
        notes,
        licencia_vence,
        soat_vence,
        tecnomecanica_vence,
        poliza_rc_vence
      };

      const today = (window as any).todayStr();
      const expiredDocs: string[] = [];
      if (licencia_vence && licencia_vence < today) expiredDocs.push('Licencia');
      if (soat_vence && soat_vence < today) expiredDocs.push('SOAT');
      if (tecnomecanica_vence && tecnomecanica_vence < today) expiredDocs.push('Tecnicomecánica');
      if (poliza_rc_vence && poliza_rc_vence < today) expiredDocs.push('Póliza RC');

      if (veh) {
        await (window as any).pb.update('logistica_vehicles', veh.id, data);
        if (expiredDocs.length > 0) {
          (window as any).showToast(`Vehículo actualizado, pero tiene documentos vencidos: ${expiredDocs.join(', ')}`, 'warning');
        } else {
          (window as any).showToast('Vehículo actualizado correctamente', 'success');
        }
        await (window as any).API.logAudit('UPDATE', 'logistica_vehicles', veh.id, `Vehículo con placa "${plate}" modificado`);
      } else {
        const created = await (window as any).pb.create('logistica_vehicles', data);
        if (expiredDocs.length > 0) {
          (window as any).showToast(`Vehículo registrado, pero tiene documentos vencidos: ${expiredDocs.join(', ')}`, 'warning');
        } else {
          (window as any).showToast('Vehículo registrado correctamente', 'success');
        }
        await (window as any).API.logAudit('CREATE', 'logistica_vehicles', created.id, `Vehículo con placa "${plate}" y transportista "${driver}" registrado`);
      }

      (window as any).closeModal();
      if (onDone) onDone();
    } catch (err: any) {
      (window as any).showToast(err.message || 'Error al guardar vehículo', 'error');
    }
  });
}

(window as any)._editVehicle = function(id: string) {
  const list: Vehicle[] = (window as any)._desp_vehicles || [];
  const veh = list.find(v => v.id === id);
  if (veh) {
    _openVehicleForm(veh, () => {
      if ((window as any).reloadTab) (window as any).reloadTab('despachos');
      else renderDespachos();
    });
  }
};

(window as any)._deleteVehicle = async function(id: string, plate: string) {
  if (!confirm(`¿Estás seguro de que deseas eliminar el vehículo con placa "${plate}"?`)) return;

  try {
    await (window as any).pb.delete('logistica_vehicles', id);
    (window as any).showToast('Vehículo eliminado con éxito', 'success');
    await (window as any).API.logAudit('DELETE', 'logistica_vehicles', id, `Vehículo con placa "${plate}" eliminado de la flota`);

    if ((window as any).reloadTab) (window as any).reloadTab('despachos');
    else renderDespachos();
  } catch (err: any) {
    (window as any).showToast(err.message || 'Error al eliminar vehículo', 'error');
  }
};

// ==========================================
// ENTREGAS ACCIONES
// ==========================================
export interface UnifiedDeliveryModalOptions {
  delivery?: Delivery | null;
  preselectedClientId?: string;
  preselectedOrderIds?: string[];
  onDone?: () => void;
}

async function _openDeliveryForm(del: Delivery | null = null, onDone: any = null) {
  return openUnifiedDeliveryModal({ delivery: del, onDone });
}

export async function openUnifiedDeliveryModal(opts: UnifiedDeliveryModalOptions = {}) {
  const del = opts.delivery || null;
  const onDone = opts.onDone || null;

  if (!Array.isArray((window as any)._desp_clients) || !(window as any)._desp_clients.length) {
    (window as any)._desp_clients = await (window as any).pb.listAll('third_parties', { filter: 'active=true', sort: 'name' }).catch(() => []);
  }
  if (!Array.isArray((window as any)._desp_vehicles) || !(window as any)._desp_vehicles.length) {
    (window as any)._desp_vehicles = await (window as any).pb.listAll('logistica_vehicles', { filter: 'active=true', sort: 'plate', expand: 'transportista_id' }).catch(() => []);
  }
  if (!Array.isArray((window as any)._desp_deliveries)) {
    (window as any)._desp_deliveries = await (window as any).pb.listAll('logistica_deliveries', { sort: '-date,-created' }).catch(() => []);
  }

  const clients = (window as any)._desp_clients || [];
  const deliveryThirdParties = clients.filter((c: any) => _isClientOrSupplierType(c.type));
  const vehicles = (window as any)._desp_vehicles || [];
  const activeVehicles = vehicles.filter((v: any) => v.active && v.status === 'DISPONIBLE');

  // Si estamos editando, incluimos el vehículo actual de la entrega aunque esté ocupado/inactivo
  if (del && del.vehicle_id) {
    const currentVeh = vehicles.find((v: any) => v.id === del.vehicle_id);
    if (currentVeh && !activeVehicles.find((v: any) => v.id === currentVeh.id)) {
      activeVehicles.push(currentVeh);
    }
  }

  const [invoices, salesOrders, allDeliveryLines] = await Promise.all([
    (window as any).pb.listAll('invoices', { sort: '-number', expand: 'customer_id' }).catch(() => []),
    (window as any).pb.listAll('sales_orders', { sort: '-number', expand: 'customer_id' }).catch(() => []),
    (window as any).pb.listAll('logistica_delivery_lines', { expand: 'delivery_id' }).catch(() => []),
  ]);

  const initialClientId = del?.client_id || opts.preselectedClientId || '';
  const initialOrderIds: string[] = Array.from(new Set([
    ...(Array.isArray((del as any)?.sales_order_ids) ? (del as any).sales_order_ids : []),
    ...(del?.sales_order_id ? [del.sales_order_id] : []),
    ...(Array.isArray(opts.preselectedOrderIds) ? opts.preselectedOrderIds : []),
  ].filter(Boolean)));

  const initialClientObj = initialClientId
    ? (deliveryThirdParties.find((c: any) => c.id === initialClientId) || clients.find((c: any) => c.id === initialClientId))
    : null;
  const initialAddress = del?.address || initialClientObj?.address || '';
  const originalVehicleOptionLabel: Record<string, string> = {};

  const toNum = (v: any) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };

  const isPendingDeliveryInvoice = (inv: any) => {
    const status = String(inv?.status || '').toLowerCase();
    const hasPending = !!inv?.has_pending_delivery;
    const fulfillment = String(inv?.delivery_fulfillment_status || '').toUpperCase().trim();
    const pendingByStatus = fulfillment === 'PENDIENTE' || fulfillment === 'PARCIAL' || fulfillment === '';
    return status === 'posted' && hasPending && pendingByStatus;
  };

  const invoiceWeightCache: Record<string, number> = {};
  const invoiceLinesCache: Record<string, any[]> = {};
  const invoiceLabelCache: Record<string, string> = {};
  const orderWeightCache: Record<string, number> = {};
  const orderLinesCache: Record<string, any[]> = {};

  const getInvoiceLabel = (inv: any) => `${inv.number} (${(window as any).fmt(inv.total || 0)})`;

  const calcInvoiceWeightKg = async (invoiceId: string) => {
    if (!invoiceId) return 0;
    if (invoiceWeightCache[invoiceId] !== undefined) return invoiceWeightCache[invoiceId];

    const lines = await (window as any).API.getInvoiceLines(invoiceId).catch(() => []);
    const total = (lines || []).reduce((sum: number, l: any) => {
      const qty = Math.max(0, toNum(l.qty));
      const byLineBruto = toNum(l.peso_bruto_total);
      const byLineNeto = toNum(l.peso_neto_total);
      const prod = l.expand?.product_id || {};
      const unitWeight = toNum(prod.peso_bruto) || toNum(prod.peso_neto) || toNum(prod.peso) || toNum(prod.unit_weight);
      const lineWeight = byLineBruto > 0 ? byLineBruto : (byLineNeto > 0 ? byLineNeto : (qty * unitWeight));
      return sum + Math.max(0, lineWeight);
    }, 0);

    invoiceWeightCache[invoiceId] = total;
    return total;
  };

  const getInvoiceLinesCached = async (invoiceId: string) => {
    if (!invoiceId) return [];
    if (invoiceLinesCache[invoiceId]) return invoiceLinesCache[invoiceId];
    const lines = await (window as any).API.getInvoiceLines(invoiceId).catch(() => []);
    invoiceLinesCache[invoiceId] = Array.isArray(lines) ? lines : [];
    return invoiceLinesCache[invoiceId];
  };

  const calcOrderWeightKg = async (orderId: string) => {
    if (!orderId) return 0;
    if (orderWeightCache[orderId] !== undefined) return orderWeightCache[orderId];
    const lines = await (window as any).API.getSalesOrderLines(orderId).catch(() => []);
    const total = (lines || []).reduce((sum: number, l: any) => {
      const qty = Math.max(0, toNum(l.qty));
      const prod = l.expand?.product_id || {};
      const unitWeight = toNum(prod.peso_x_und_empaque) || toNum(prod.peso_bruto) || toNum(prod.peso_neto) || toNum(prod.peso) || toNum(prod.unit_weight) || 30;
      return sum + Math.max(0, qty * unitWeight);
    }, 0);
    orderWeightCache[orderId] = total;
    return total;
  };

  const getOrderLinesCached = async (orderId: string) => {
    if (!orderId) return [];
    if (orderLinesCache[orderId]) return orderLinesCache[orderId];
    const lines = await (window as any).API.getSalesOrderLines(orderId).catch(() => []);
    orderLinesCache[orderId] = Array.isArray(lines) ? lines : [];
    return orderLinesCache[orderId];
  };

  const _parseDispMeta = (notesStr: string) => {
    let meta: any = { ruta: '', lugarCargue: '' };
    const m = String(notesStr || '').match(/<!--DISP_META:([\s\S]*?)-->/);
    if (m) {
      try { meta = { ...meta, ...JSON.parse(m[1]) }; } catch (_) {}
    }
    return meta;
  };
  const dispMeta = _parseDispMeta(del?.notes || '');
  const cleanNotesVal = String(del?.notes || '').replace(/<!--DISP_META:[\s\S]*?-->/g, '').trim();

  const defaultTab = (initialOrderIds.length > 0 || !del?.invoice_id) ? 'order' : 'invoice';
  let activeSourceTab: 'order' | 'invoice' = defaultTab;

  const formHtml = `
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label font-bold">Consecutivo Despacho</label>
          <input id="del-number" class="form-input font-mono" readonly value="${(window as any).esc(del?.number || 'AUTO')}" style="background:#F3F4F6">
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Fecha Entrega <span style="color:#EF4444">*</span></label>
          <input id="del-date" type="date" class="form-input" value="${del?.date || (window as any).todayStr()}">
        </div>
      </div>

      <div class="form-group relative">
        <label class="form-label font-bold">Cliente <span style="color:#EF4444">*</span></label>
        <div id="del-client-search-wrap" class="relative flex gap-1 items-center">
          <input id="del-client-search" class="form-input" autocomplete="off" placeholder="Escribe NIT o nombre del tercero...">
          <button type="button" class="btn btn-outline p-2 h-[34px] flex items-center justify-center flex-shrink-0" onclick="window._despQuickAddCustomer()" title="Nuevo Tercero" style="border-color:#D1D5DB; background:#fff;">
            <i class="fas fa-user-plus text-xs" style="color:#4B5563"></i>
          </button>
          <input id="del-client-id" type="hidden" value="${(window as any).esc(initialClientId)}">
          <div id="del-client-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:160px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:100"></div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label font-bold">Ruta Logística (Origen — Destino)</label>
          <input id="del-route" class="form-input" placeholder="Ej: BUENAVENTURA - BOGOTA" value="${(window as any).esc(dispMeta.ruta || '')}">
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Lugar de Cargue (Bodega / Puerto Origen)</label>
          <input id="del-cargue-lugar" class="form-input" placeholder="Ej: BODEGA CENTRAL / PUERTO BUENAVENTURA" value="${(window as any).esc(dispMeta.lugarCargue || '')}">
        </div>
      </div>

      <div class="form-group">
        <label class="form-label font-bold">Dirección de Entrega <span style="color:#EF4444">*</span></label>
        <input id="del-address" class="form-input" placeholder="Ej: Calle 10 # 5-43, Furgón 3" value="${(window as any).esc(initialAddress)}">
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="form-group">
          <label class="form-label font-bold">Vehículo / Conductor</label>
          <select id="del-vehicle" class="form-input">
            <option value="">— Sin asignar —</option>
            ${activeVehicles.map((v: any) => `<option value="${(window as any).esc(v.id)}"${del?.vehicle_id === v.id ? ' selected' : ''}>${(window as any).esc(v.plate)} — ${(window as any).esc(v.expand?.transportista_id?.name || v.driver)}</option>`).join('')}
          </select>
          <div id="del-vehicle-capacity-hint" class="text-xs mt-1" style="color:#6B7280">Selecciona factura(s) para validar capacidad mínima de carga.</div>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Peso Carga (Kg)</label>
          <input id="del-weight" type="number" min="0" step="0.01" class="form-input text-right font-semibold" placeholder="0" value="${del?.weight ?? ''}" readonly style="background:#F9FAFB">
          <div class="text-xs mt-1" style="color:#6B7280">Cálculo automático según los productos de las facturas vinculadas.</div>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Estado Despacho <span style="color:#EF4444">*</span></label>
          <select id="del-status" class="form-input">
            ${Object.entries(DELIVERY_STATUS).map(([key, val]) => `<option value="${key}" ${del?.status === key ? 'selected' : ''}>${val.label}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Alertas de Vehículo y Agendamiento -->
      <div id="del-vehicle-alerts-wrapper" class="space-y-2">
        <div id="del-vehicle-doc-alerts"></div>
        <div id="del-vehicle-schedule-info"></div>
        <div id="del-vehicle-week-agenda-panel" class="hidden border rounded-xl p-3 bg-gray-50 mt-3" style="border-color:#E5E7EB"></div>
      </div>

      <div class="border-t pt-3" style="border-color:#F0F0F0">
        <div class="flex items-center justify-between mb-2">
          <label class="form-label font-bold mb-0">Documento de Origen / Respaldo Logístico</label>
          <div class="inline-flex rounded-lg border p-0.5 bg-gray-100" style="border-color:#E5E7EB;">
            <button type="button" id="tab-src-order" class="px-3 py-1 text-xs font-semibold rounded-md transition-colors ${defaultTab === 'order' ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}">
              <i class="fas fa-boxes-packing mr-1"></i> Pedido de Venta
            </button>
            <button type="button" id="tab-src-invoice" class="px-3 py-1 text-xs font-semibold rounded-md transition-colors ${defaultTab === 'invoice' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}">
              <i class="fas fa-file-invoice mr-1"></i> Factura de Venta
            </button>
          </div>
        </div>

        <!-- Panel Pedidos de Venta -->
        <div id="panel-src-order" class="${defaultTab === 'order' ? '' : 'hidden'} space-y-2.5">
          <div id="del-order-list" class="rounded-xl border p-2" style="border-color:#E5E7EB; max-height:180px; overflow:auto; background:#fff"></div>
          <input id="del-sales-order-ids" type="hidden" value="${(window as any).esc(initialOrderIds.join(','))}">
          <div id="del-order-items-breakdown" class="rounded-xl border overflow-hidden hidden" style="border-color:#E5E7EB; background:#FAFAFA"></div>
          <div class="text-xs" style="color:#6B7280">Puedes seleccionar uno o varios pedidos del cliente y ajustar las cantidades a despachar parcialmente en esta fecha.</div>
        </div>

        <!-- Panel Facturas de Venta -->
        <div id="panel-src-invoice" class="${defaultTab === 'invoice' ? '' : 'hidden'}">
          <div id="del-invoice-list" class="rounded-xl border p-2" style="border-color:#E5E7EB; max-height:200px; overflow:auto; background:#fff"></div>
          <input id="del-invoice-ids" type="hidden" value="${(window as any).esc(del?.invoice_id || '')}">
          <div class="text-xs mt-1" style="color:#6B7280">Despachos de facturas vigentes con entrega pendiente. Puedes seleccionar una o varias.</div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label font-bold">Ítems / Detalles de la Carga <span style="color:#EF4444">*</span></label>
        <textarea id="del-items" class="form-input" rows="3" placeholder="Ej: 10 Cajas de Producto A, 5 Bolsas de Producto B...">${(window as any).esc(del?.items || '')}</textarea>
        <div class="flex items-center justify-between mt-1 gap-2">
          <div class="text-xs" style="color:#6B7280">Se autocompleta con el consolidado de productos de las facturas seleccionadas.</div>
          <button type="button" id="btn-del-items-autofill" class="btn btn-outline btn-sm">Autocompletar</button>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label font-bold">Observaciones de Entrega</label>
        <input id="del-notes" class="form-input" placeholder="Ej: llamar al cliente al llegar, ingresar por portería trasera..." value="${(window as any).esc(cleanNotesVal || '')}">
        <div class="flex items-center justify-between mt-1 gap-2">
          <div class="text-xs" style="color:#6B7280">Puedes autogenerar una observación base y luego editarla.</div>
          <button type="button" id="btn-del-notes-autofill" class="btn btn-outline btn-sm">Autocompletar</button>
        </div>
      </div>
    </div>
  `;

  const footer = `
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-delivery"><i class="fas fa-floppy-disk"></i> Programar Entrega</button>
  `;

  (window as any).openModal(del ? `Editar Entrega: ${del.number}` : 'Programar Nueva Entrega', formHtml, footer, true);

  // Inicializar buscador autocompletable de terceros (clientes/proveedores)
  const input = document.getElementById('del-client-search') as HTMLInputElement;
  const hidden = document.getElementById('del-client-id') as HTMLInputElement;
  const results = document.getElementById('del-client-results');

  if (input && hidden && results) {
    if (initialClientId) {
      const match = initialClientObj || deliveryThirdParties.find((c: any) => c.id === initialClientId) || clients.find((c: any) => c.id === initialClientId);
      if (match) input.value = `${match.doc_number || match.nit || ''} - ${match.name}`;
    }

    const performSearch = (val: string) => {
      const query = val.toLowerCase().trim();
      const filtered = !query 
        ? deliveryThirdParties.slice(0, 20)
        : deliveryThirdParties.filter((c: any) => `${c.name} ${c.doc_number} ${c.nit}`.toLowerCase().includes(query)).slice(0, 20);

      if (!filtered.length) {
        results.innerHTML = '<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>';
        return;
      }

      results.innerHTML = filtered.map((c: any) => `
        <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block"
                onclick="window._selectDelClient('${(window as any).esc(c.id)}', '${(window as any).esc(c.doc_number || c.nit || '')} - ${(window as any).esc(c.name)}')">
          <div class="font-bold text-gray-800">${(window as any).esc(c.name)}</div>
          <div class="text-[10px] text-gray-500">Doc: ${c.doc_number || c.nit || 'S/N'}</div>
        </button>
      `).join('');
    };

    input.addEventListener('focus', () => { performSearch(input.value); results.style.display = 'block'; });
    input.addEventListener('input', () => { hidden.value = ''; performSearch(input.value); results.style.display = 'block'; });
    input.addEventListener('blur', () => { setTimeout(() => { results.style.display = 'none'; }, 200); });

    results.addEventListener('mousedown', (ev) => ev.preventDefault());

    if (typeof (window as any).initKeyboardAutocomplete === 'function') {
      (window as any).initKeyboardAutocomplete({
        input,
        results,
        itemSelector: 'button',
      });
    }

    (window as any)._selectDelClient = function(id: string, text: string) {
      hidden.value = id;
      input.value = text;
      results.style.display = 'none';
      void refreshSourceDocumentsAndCapacity();
    };
  }

  const dateInput = document.getElementById('del-date') as HTMLInputElement | null;
  const invoiceList = document.getElementById('del-invoice-list') as HTMLElement | null;
  const invoiceIdsHidden = document.getElementById('del-invoice-ids') as HTMLInputElement | null;
  const orderList = document.getElementById('del-order-list') as HTMLElement | null;
  const orderIdsHidden = document.getElementById('del-sales-order-ids') as HTMLInputElement | null;
  const orderItemsBreakdown = document.getElementById('del-order-items-breakdown') as HTMLElement | null;
  const tabOrderBtn = document.getElementById('tab-src-order') as HTMLButtonElement | null;
  const tabInvoiceBtn = document.getElementById('tab-src-invoice') as HTMLButtonElement | null;
  const panelOrder = document.getElementById('panel-src-order') as HTMLElement | null;
  const panelInvoice = document.getElementById('panel-src-invoice') as HTMLElement | null;

  const vehicleSelect = document.getElementById('del-vehicle') as HTMLSelectElement | null;
  const weightInput = document.getElementById('del-weight') as HTMLInputElement | null;
  const vehicleHint = document.getElementById('del-vehicle-capacity-hint') as HTMLElement | null;
  const itemsInput = document.getElementById('del-items') as HTMLTextAreaElement | null;
  const autofillItemsBtn = document.getElementById('btn-del-items-autofill') as HTMLButtonElement | null;
  const notesInput = document.getElementById('del-notes') as HTMLInputElement | null;
  const autofillNotesBtn = document.getElementById('btn-del-notes-autofill') as HTMLButtonElement | null;

  let itemsDirtyByUser = !!(del?.items || '').trim();
  let lastAutoItemsValue = '';
  let notesDirtyByUser = !!(del?.notes || '').trim();
  let lastAutoNotesValue = '';

  const switchSourceTab = (tab: 'order' | 'invoice') => {
    activeSourceTab = tab;
    if (tab === 'order') {
      panelOrder?.classList.remove('hidden');
      panelInvoice?.classList.add('hidden');
      tabOrderBtn?.classList.add('bg-white', 'text-indigo-700', 'shadow-sm');
      tabOrderBtn?.classList.remove('text-gray-500');
      tabInvoiceBtn?.classList.remove('bg-white', 'text-blue-700', 'shadow-sm');
      tabInvoiceBtn?.classList.add('text-gray-500');
    } else {
      panelInvoice?.classList.remove('hidden');
      panelOrder?.classList.add('hidden');
      tabInvoiceBtn?.classList.add('bg-white', 'text-blue-700', 'shadow-sm');
      tabInvoiceBtn?.classList.remove('text-gray-500');
      tabOrderBtn?.classList.remove('bg-white', 'text-indigo-700', 'shadow-sm');
      tabOrderBtn?.classList.add('text-gray-500');
    }
    void enforceVehicleCapacity();
  };

  tabOrderBtn?.addEventListener('click', () => switchSourceTab('order'));
  tabInvoiceBtn?.addEventListener('click', () => switchSourceTab('invoice'));

  const parseSelectedInvoiceIds = () => {
    if (!invoiceList) return [] as string[];
    const ids = Array.from(invoiceList.querySelectorAll('input[type="checkbox"][data-invoice-id]:checked'))
      .map((el: any) => String(el.getAttribute('data-invoice-id') || '').trim())
      .filter(Boolean);
    return Array.from(new Set(ids));
  };

  const setSelectedInvoiceIdsHidden = (ids: string[]) => {
    if (invoiceIdsHidden) invoiceIdsHidden.value = ids.join(',');
  };

  const getClientId = () => ((document.getElementById('del-client-id') as HTMLInputElement)?.value || '').trim();

  const parseSelectedOrderIds = () => {
    if (!orderList) return [] as string[];
    const checked = Array.from(orderList.querySelectorAll('input[type="checkbox"][data-order-id]:checked'))
      .map((el: any) => String(el.getAttribute('data-order-id') || '').trim())
      .filter(Boolean);
    return Array.from(new Set(checked));
  };

  const setSelectedOrderIdsHidden = (ids: string[]) => {
    if (orderIdsHidden) orderIdsHidden.value = ids.join(',');
  };

  // Mapa de cantidades ya comprometidas en otros despachos activos
  const dispatchedByOrderLine: Record<string, number> = {};
  const dispatchedByOrderProd: Record<string, number> = {};
  const currentDeliveryQtyByOrderLine: Record<string, number> = {};
  const currentDeliveryQtyByOrderProd: Record<string, number> = {};

  for (const dl of (allDeliveryLines || [])) {
    const parentDel = dl.expand?.delivery_id;
    const parentStatus = String(parentDel?.status || '').toUpperCase();
    if (parentStatus === 'CANCELADO') continue;
    const qty = Math.max(0, toNum(dl.qty_planned));
    if (qty <= 0) continue;

    const solId = String(dl.sales_order_line_id || '').trim();
    const soId = String(dl.sales_order_id || '').trim();
    const prodId = String(dl.product_id || '').trim();

    if (del && dl.delivery_id === del.id) {
      if (solId) currentDeliveryQtyByOrderLine[solId] = (currentDeliveryQtyByOrderLine[solId] || 0) + qty;
      if (soId && prodId) currentDeliveryQtyByOrderProd[`${soId}_${prodId}`] = (currentDeliveryQtyByOrderProd[`${soId}_${prodId}`] || 0) + qty;
    } else {
      if (solId) dispatchedByOrderLine[solId] = (dispatchedByOrderLine[solId] || 0) + qty;
      if (soId && prodId) dispatchedByOrderProd[`${soId}_${prodId}`] = (dispatchedByOrderProd[`${soId}_${prodId}`] || 0) + qty;
    }
  }

  // Estado editable en memoria de cantidades a despachar por línea de pedido
  const partialQtyDraft: Record<string, number> = {};

  const getOrderFulfillmentBadge = (ord: any) => {
    const f = String(ord.fulfillment_status || '').toUpperCase();
    if (f === 'PARCIAL_DESPACHO' || f === 'PARCIAL_ENTREGADO') return { label: 'Parcial', cls: 'badge-amber' };
    if (f === 'EN_DESPACHO') return { label: 'En Despacho', cls: 'badge-blue' };
    if (f === 'ENTREGADO') return { label: 'Entregado', cls: 'badge-green' };
    if (ord.status === 'invoiced') return { label: 'Facturado', cls: 'badge-green' };
    return { label: 'Pendiente', cls: 'badge-orange' };
  };

  const renderOrderSelector = (selectedOrderIds: string[]) => {
    if (!orderList) return;
    const clientId = getClientId();
    if (!clientId) {
      orderList.innerHTML = '<div class="px-2 py-3 text-xs text-gray-500">Selecciona primero un cliente para cargar sus pedidos pendientes.</div>';
      if (orderItemsBreakdown) { orderItemsBreakdown.innerHTML = ''; orderItemsBreakdown.classList.add('hidden'); }
      return;
    }

    const clientOrders = salesOrders.filter((ord: any) => ord.customer_id === clientId && ord.status !== 'cancelled');
    const pendingOrders = clientOrders.filter((ord: any) => {
      const f = String(ord.fulfillment_status || '').toUpperCase();
      return (
        ord.status === 'pending' ||
        f !== 'ENTREGADO' ||
        selectedOrderIds.includes(ord.id)
      );
    });

    for (const sid of selectedOrderIds) {
      if (!pendingOrders.find((x: any) => x.id === sid)) {
        const oldOrd = salesOrders.find((x: any) => x.id === sid);
        if (oldOrd) pendingOrders.push(oldOrd);
      }
    }

    if (!pendingOrders.length) {
      orderList.innerHTML = '<div class="px-2 py-3 text-xs text-gray-500">No hay pedidos vigentes pendientes de entrega para este cliente.</div>';
      if (orderItemsBreakdown) { orderItemsBreakdown.innerHTML = ''; orderItemsBreakdown.classList.add('hidden'); }
      return;
    }

    orderList.innerHTML = pendingOrders.map((ord: any) => {
      const checked = selectedOrderIds.includes(ord.id);
      const amount = (window as any).fmt(ord.total || 0);
      const dateStr = (window as any).fmtDate(ord.date);
      const badge = getOrderFulfillmentBadge(ord);
      return `
        <label class="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg hover:bg-indigo-50 cursor-pointer transition-colors mb-1" style="border:1px solid ${checked ? '#818CF8' : '#F3F4F6'}; background:${checked ? '#EEF2FF' : '#fff'}">
          <span class="flex items-center gap-2.5 min-w-0">
            <input type="checkbox" data-order-id="${(window as any).esc(ord.id)}" ${checked ? 'checked' : ''}>
            <span class="text-xs min-w-0">
              <strong class="font-mono text-indigo-900">${(window as any).esc(ord.number)}</strong>
              <span style="color:#6B7280"> · ${dateStr} · ${amount}</span>
            </span>
          </span>
          <span class="badge ${badge.cls}">${badge.label}</span>
        </label>
      `;
    }).join('');

    orderList.querySelectorAll('input[type="checkbox"][data-order-id]').forEach((el: any) => {
      el.addEventListener('change', async () => {
        const currentSelected = parseSelectedOrderIds();
        setSelectedOrderIdsHidden(currentSelected);
        await renderOrderItemsBreakdown(currentSelected);
        await enforceVehicleCapacity();
      });
    });
  };

  interface PartialOrderLineRow {
    orderId: string;
    orderNumber: string;
    orderLineId: string;
    productId: string;
    productName: string;
    orderedQty: number;
    alreadyDispatched: number;
    pendingQty: number;
    qtyToDispatch: number;
    unitWeight: number;
  }

  let currentPartialRows: PartialOrderLineRow[] = [];

  const renderOrderItemsBreakdown = async (selectedOrderIds: string[]) => {
    if (!orderItemsBreakdown) return;
    if (!selectedOrderIds.length) {
      currentPartialRows = [];
      orderItemsBreakdown.innerHTML = '';
      orderItemsBreakdown.classList.add('hidden');
      return;
    }

    const rows: PartialOrderLineRow[] = [];
    for (const oid of selectedOrderIds) {
      const ord = salesOrders.find((x: any) => x.id === oid);
      const ordNum = ord?.number || oid;
      const lines = await getOrderLinesCached(oid);
      for (const l of (lines || [])) {
        const prod = l.expand?.product_id || {};
        if (String(prod.type || '').toUpperCase() === 'SERVICIO') continue;
        const orderedQty = Math.max(0, toNum(l.qty));
        if (orderedQty <= 0) continue;

        const alreadyByLine = dispatchedByOrderLine[l.id] || 0;
        const alreadyByProd = alreadyByLine > 0 ? 0 : (dispatchedByOrderProd[`${oid}_${l.product_id}`] || 0);
        const alreadyDispatched = Math.min(orderedQty, alreadyByLine || alreadyByProd);
        const pendingQty = Math.max(0, orderedQty - alreadyDispatched);

        let defaultQty = pendingQty;
        if (partialQtyDraft[l.id] !== undefined) {
          defaultQty = Math.min(pendingQty, Math.max(0, partialQtyDraft[l.id]));
        } else if (del) {
          const curQty = currentDeliveryQtyByOrderLine[l.id] ?? currentDeliveryQtyByOrderProd[`${oid}_${l.product_id}`];
          if (curQty !== undefined) defaultQty = Math.min(pendingQty, Math.max(0, curQty));
        }
        partialQtyDraft[l.id] = defaultQty;

        const unitWeight = toNum(prod.peso_x_und_empaque) || toNum(prod.peso_bruto) || toNum(prod.peso_neto) || toNum(prod.peso) || toNum(prod.unit_weight) || 0;

        rows.push({
          orderId: oid,
          orderNumber: ordNum,
          orderLineId: l.id,
          productId: l.product_id,
          productName: String(prod.name || l.description || l.product_id || 'Producto').trim(),
          orderedQty,
          alreadyDispatched,
          pendingQty,
          qtyToDispatch: defaultQty,
          unitWeight,
        });
      }
    }

    currentPartialRows = rows;
    if (!rows.length) {
      orderItemsBreakdown.innerHTML = '<div class="p-3 text-xs text-gray-500">Los pedidos seleccionados no tienen ítems físicos pendientes de despacho.</div>';
      orderItemsBreakdown.classList.remove('hidden');
      return;
    }

    orderItemsBreakdown.classList.remove('hidden');
    orderItemsBreakdown.innerHTML = `
      <div class="px-3 py-2 border-b bg-slate-100/80 flex items-center justify-between text-[11px] font-bold text-slate-700" style="border-color:#E5E7EB">
        <span><i class="fas fa-sliders mr-1 text-indigo-600"></i> Control de Entrega por Ítem (Total o Parcial)</span>
        <span class="text-[10px] font-normal text-slate-500">${rows.length} línea(s) física(s)</span>
      </div>
      <div class="max-h-52 overflow-auto">
        <table class="w-full text-xs">
          <thead class="bg-white border-b text-[10px] uppercase text-slate-500" style="border-color:#E5E7EB">
            <tr>
              <th class="py-1.5 px-2.5 text-left">Pedido</th>
              <th class="py-1.5 px-2 text-left">Producto</th>
              <th class="py-1.5 px-2 text-right">Pedido</th>
              <th class="py-1.5 px-2 text-right">Desp.</th>
              <th class="py-1.5 px-2 text-right">Pend.</th>
              <th class="py-1.5 px-2.5 text-right w-28">A Despachar</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 bg-white">
            ${rows.map((r) => `
              <tr>
                <td class="py-1.5 px-2.5 font-mono font-semibold text-indigo-800 whitespace-nowrap">${(window as any).esc(r.orderNumber)}</td>
                <td class="py-1.5 px-2 text-slate-800">${(window as any).esc(r.productName)}</td>
                <td class="py-1.5 px-2 text-right font-mono text-slate-600">${(window as any).fmtN(r.orderedQty)}</td>
                <td class="py-1.5 px-2 text-right font-mono text-slate-500">${(window as any).fmtN(r.alreadyDispatched)}</td>
                <td class="py-1.5 px-2 text-right font-mono font-semibold ${r.pendingQty > 0 ? 'text-amber-700' : 'text-emerald-600'}">${(window as any).fmtN(r.pendingQty)}</td>
                <td class="py-1.5 px-2.5 text-right">
                  <input type="number" min="0" max="${r.pendingQty}" step="any"
                    class="del-partial-qty-input form-input text-right font-mono text-xs py-1 px-2 h-7"
                    data-order-line-id="${(window as any).esc(r.orderLineId)}"
                    value="${r.qtyToDispatch}"
                    ${r.pendingQty <= 0 ? 'disabled' : ''}>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    orderItemsBreakdown.querySelectorAll('.del-partial-qty-input').forEach((inp: any) => {
      inp.addEventListener('input', () => {
        const solId = String(inp.getAttribute('data-order-line-id') || '');
        const row = currentPartialRows.find(r => r.orderLineId === solId);
        if (!row) return;
        let val = parseFloat(inp.value);
        if (isNaN(val) || val < 0) val = 0;
        if (val > row.pendingQty) {
          val = row.pendingQty;
          inp.value = String(val);
        }
        row.qtyToDispatch = val;
        partialQtyDraft[solId] = val;
        void enforceVehicleCapacity();
      });
    });
  };

  const renderInvoiceSelector = (selectedIds: string[]) => {
    if (!invoiceList) return;
    const clientId = getClientId();
    if (!clientId) {
      invoiceList.innerHTML = '<div class="px-2 py-3 text-xs text-gray-500">Selecciona primero un cliente/proveedor para cargar sus facturas pendientes.</div>';
      return;
    }

    const pendingForClient = invoices.filter((inv: any) => inv.customer_id === clientId && isPendingDeliveryInvoice(inv));

    // En edición, mantener visible la factura previamente vinculada aunque no esté pendiente.
    if (del?.invoice_id && !pendingForClient.find((x: any) => x.id === del.invoice_id)) {
      const oldInv = invoices.find((x: any) => x.id === del.invoice_id && x.customer_id === clientId);
      if (oldInv) pendingForClient.push(oldInv);
    }

    if (!pendingForClient.length) {
      invoiceList.innerHTML = '<div class="px-2 py-3 text-xs text-gray-500">No hay facturas vigentes con entrega pendiente para este cliente.</div>';
      return;
    }

    pendingForClient.forEach((inv: any) => {
      invoiceLabelCache[inv.id] = getInvoiceLabel(inv);
    });

    invoiceList.innerHTML = pendingForClient.map((inv: any) => {
      const checked = selectedIds.includes(inv.id);
      const deliveryStatus = String(inv.delivery_fulfillment_status || '').toUpperCase().trim() || 'PENDIENTE';
      const amount = (window as any).fmt(inv.total || 0);
      return `
        <label class="flex items-center justify-between gap-2 px-2 py-2 rounded-lg hover:bg-gray-50 cursor-pointer" style="border:1px solid #F3F4F6">
          <span class="flex items-center gap-2 min-w-0">
            <input type="checkbox" data-invoice-id="${(window as any).esc(inv.id)}" ${checked ? 'checked' : ''}>
            <span class="text-xs min-w-0">
              <strong class="font-mono">${(window as any).esc(inv.number)}</strong>
              <span style="color:#6B7280"> - ${amount}</span>
            </span>
          </span>
          <span class="badge ${deliveryStatus === 'PARCIAL' ? 'badge-blue' : 'badge-orange'}">${deliveryStatus}</span>
        </label>
      `;
    }).join('');
  };

  const buildItemsSummaryFromLines = (lines: any[]) => {
    const grouped = new Map<string, { qty: number; name: string }>();

    for (const ln of lines || []) {
      const qty = Math.max(0, toNum(ln?.qty));
      if (qty <= 0) continue;
      const prod = ln?.expand?.product_id;
      const name = String(prod?.name || ln?.description || ln?.product_name || ln?.product_id || 'Producto').trim();
      const key = String(ln?.product_id || name).trim() || name;
      const current = grouped.get(key) || { qty: 0, name };
      current.qty += qty;
      if (!current.name && name) current.name = name;
      grouped.set(key, current);
    }

    if (!grouped.size) return '';

    return Array.from(grouped.values())
      .sort((a, b) => a.name.localeCompare(b.name, 'es'))
      .map((it) => `${(window as any).fmtN(it.qty)} x ${it.name}`)
      .join('\n');
  };

  const refreshItemsFromSelectedInvoices = async (force = false) => {
    if (!itemsInput) return;
    if (itemsDirtyByUser && !force) return;

    const selectedIds = parseSelectedInvoiceIds();
    if (!selectedIds.length) {
      if (force) {
        itemsInput.value = '';
        lastAutoItemsValue = '';
        itemsDirtyByUser = false;
      }
      return;
    }

    const allLines = (await Promise.all(selectedIds.map((id) => getInvoiceLinesCached(id)))).flat();
    const summary = buildItemsSummaryFromLines(allLines);
    if (summary) {
      itemsInput.value = summary;
      lastAutoItemsValue = summary;
      itemsDirtyByUser = false;
    }
  };

  const buildAutoNotesText = () => {
    const selectedIds = parseSelectedInvoiceIds();
    const invoiceNumbers = selectedIds
      .map((id) => {
        const inv = invoices.find((x: any) => x.id === id);
        return inv?.number || '';
      })
      .filter(Boolean);
    const weightVal = toNum(weightInput?.value || 0);
    const addressVal = ((document.getElementById('del-address') as HTMLInputElement)?.value || '').trim();

    const parts: string[] = [];
    if (invoiceNumbers.length) parts.push(`Entrega asociada a factura(s): ${invoiceNumbers.join(', ')}`);
    if (weightVal > 0) parts.push(`Peso estimado de carga: ${(window as any).fmtN(weightVal)} Kg`);
    if (addressVal) parts.push(`Destino: ${addressVal}`);
    return parts.join(' | ');
  };

  const refreshNotesFromSelectedInvoices = (force = false) => {
    if (!notesInput) return;
    if (notesDirtyByUser && !force) return;

    const autoText = buildAutoNotesText();
    if (!autoText && !force) return;

    notesInput.value = autoText;
    lastAutoNotesValue = autoText;
    notesDirtyByUser = false;
  };

  const checkSelectedVehicleDocs = () => {
    const vehicleId = vehicleSelect?.value;
    const alertContainer = document.getElementById('del-vehicle-doc-alerts');
    if (!alertContainer) return;
    alertContainer.innerHTML = '';

    if (!vehicleId) return;

    const vehicle = vehicles.find((v: any) => v.id === vehicleId);
    if (!vehicle) return;

    const today = (window as any).todayStr();
    const alerts = [
      getDocAlert(vehicle.licencia_vence, 'Licencia de Conducción', today),
      getDocAlert(vehicle.soat_vence, 'SOAT', today),
      getDocAlert(vehicle.tecnomecanica_vence, 'Revisión Tecnicomecánica', today),
      getDocAlert(vehicle.poliza_rc_vence, 'Póliza de Responsabilidad Civil', today)
    ];

    const expiredAlerts = alerts.filter(a => a.status === 'expired');
    const nearAlerts = alerts.filter(a => a.status === 'near');

    if (expiredAlerts.length > 0 || nearAlerts.length > 0) {
      let alertHtml = `
        <div class="p-3 rounded-xl border mt-2 text-xs space-y-1 bg-amber-50" style="border-color:#FDE68A; color:#92400E font-sans">
          <div class="font-bold flex items-center gap-1 mb-1">
            <i class="fas fa-triangle-exclamation"></i> Alertas de Documentación del Vehículo:
          </div>
      `;

      if (expiredAlerts.length > 0) {
        alertHtml += `
          <div class="space-y-1">
            <div class="font-semibold text-red-700">Documentación VENCIDA (¡Acción Requerida!):</div>
            <ul class="list-disc pl-4 space-y-0.5 text-red-700">
              ${expiredAlerts.map(a => `<li>${(window as any).esc(a.text)}</li>`).join('')}
            </ul>
          </div>
        `;
      }

      if (nearAlerts.length > 0) {
        alertHtml += `
          <div class="space-y-1 ${expiredAlerts.length > 0 ? 'mt-2' : ''}">
            <div class="font-semibold text-amber-700">Documentación Próxima a Vencer:</div>
            <ul class="list-disc pl-4 space-y-0.5 text-amber-700">
              ${nearAlerts.map(a => `<li>${(window as any).esc(a.text)}</li>`).join('')}
            </ul>
          </div>
        `;
      }

      alertHtml += `</div>`;
      alertContainer.innerHTML = alertHtml;
    }
  };

  const checkVehicleSchedule = () => {
    const vehicleId = vehicleSelect?.value;
    const dateVal = dateInput?.value;
    const scheduleContainer = document.getElementById('del-vehicle-schedule-info');
    if (!scheduleContainer) return;
    scheduleContainer.innerHTML = '';

    if (!vehicleId || !dateVal) return;

    const vehicle = vehicles.find((v: any) => v.id === vehicleId);
    if (!vehicle) return;

    const allDeliveries: Delivery[] = (window as any)._desp_deliveries || [];
    const sameDayDeliveries = allDeliveries.filter(d => 
      d.vehicle_id === vehicleId && 
      d.date === dateVal && 
      d.status !== 'CANCELADO' && 
      d.id !== (del?.id || '')
    );

    const vehicleCapacity = toNum(vehicle.capacity);
    const currentDeliveryWeight = parseFloat(weightInput?.value || '0') || 0;
    const otherDeliveriesWeight = sameDayDeliveries.reduce((sum, d) => sum + toNum(d.weight), 0);
    const totalCommittedWeight = otherDeliveriesWeight + currentDeliveryWeight;

    const percentUsed = vehicleCapacity > 0 ? (totalCommittedWeight / vehicleCapacity) * 100 : 0;

    let scheduleHtml = '';

    const viewAgendaBtn = `
      <button type="button" class="btn btn-outline btn-xs flex items-center gap-1 mt-1 text-blue-700" 
              onclick="window._despToggleWeekAgenda('${(window as any).esc(vehicleId)}', '${(window as any).esc(dateVal)}')">
        <i class="fas fa-calendar-days"></i> Ver agenda semanal de este vehículo
      </button>
    `;

    if (sameDayDeliveries.length > 0) {
      const isOverCapacity = totalCommittedWeight > vehicleCapacity;
      const alertBg = isOverCapacity ? '#FEF2F2' : '#EFF6FF';
      const alertBorder = isOverCapacity ? '#FCA5A5' : '#BFDBFE';
      const alertText = isOverCapacity ? '#991B1B' : '#1E40AF';
      const alertIcon = isOverCapacity ? 'fa-triangle-exclamation' : 'fa-info-circle';

      scheduleHtml = `
        <div class="p-3 rounded-xl border mt-2 text-xs space-y-2" style="background:${alertBg}; border-color:${alertBorder}; color:${alertText}">
          <div class="font-bold flex items-center justify-between">
            <span class="flex items-center gap-1">
              <i class="fas ${alertIcon}"></i> Asignaciones para esta fecha (${(window as any).fmtDate(dateVal)}):
            </span>
            <span class="font-semibold px-2 py-0.5 rounded ${isOverCapacity ? 'bg-red-200 text-red-800' : 'bg-blue-200 text-blue-800'}">
              Carga total: ${(window as any).fmtN(totalCommittedWeight)} / ${(window as any).fmtN(vehicleCapacity)} Kg (${percentUsed.toFixed(1)}%)
            </span>
          </div>
          <div class="text-[11px] space-y-1">
            <div class="font-semibold text-gray-700">Otras entregas programadas hoy (${sameDayDeliveries.length}):</div>
            <ul class="list-disc pl-4 space-y-0.5 text-gray-600">
              ${sameDayDeliveries.map(d => {
                const clientName = d.expand?.client_id?.name || 'Cliente';
                return `<li><strong>${(window as any).esc(d.number)}</strong>: ${clientName.slice(0, 25)} (${(window as any).fmtN(d.weight || 0)} Kg) - ${(window as any).esc(d.address)}</li>`;
              }).join('')}
            </ul>
          </div>
          ${isOverCapacity ? `
            <div class="font-bold text-red-700 flex items-center gap-1 mt-1">
              <i class="fas fa-circle-exclamation"></i> ¡ALERTA DE CAPACIDAD! La carga total supera la capacidad máxima del vehículo por ${(window as any).fmtN(totalCommittedWeight - vehicleCapacity)} Kg.
            </div>
          ` : ''}
          <div class="flex justify-end pt-1">
            ${viewAgendaBtn}
          </div>
        </div>
      `;
    } else {
      scheduleHtml = `
        <div class="p-2 rounded-xl border mt-2 text-xs flex items-center justify-between" style="background:#F0FDF4; border-color:#BBF7D0; color:#166534">
          <span class="flex items-center gap-1 font-medium">
            <i class="fas fa-circle-check"></i> Disponible: Sin otras entregas programadas para esta fecha.
          </span>
          ${viewAgendaBtn}
        </div>
      `;
    }

    scheduleContainer.innerHTML = scheduleHtml;
  };

  const getWeekDays = (baseDate: Date) => {
    const day = baseDate.getDay();
    const diff = baseDate.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(baseDate.setDate(diff));
    
    const days: { dateStr: string; dateObj: Date; label: string }[] = [];
    const weekdaysNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    
    for (let i = 0; i < 7; i++) {
      const current = new Date(monday);
      current.setDate(monday.getDate() + i);
      const yyyy = current.getFullYear();
      const mm = String(current.getMonth() + 1).padStart(2, '0');
      const dd = String(current.getDate()).padStart(2, '0');
      const dateStr = `${yyyy}-${mm}-${dd}`;
      days.push({
        dateStr,
        dateObj: current,
        label: `${weekdaysNames[i]} ${current.getDate()}/${current.getMonth() + 1}`
      });
    }
    return days;
  };

  let agendaCurrentBaseDateStr = '';

  const renderWeekAgenda = (vehicleId: string, baseDateStr: string) => {
    const panel = document.getElementById('del-vehicle-week-agenda-panel');
    if (!panel) return;

    agendaCurrentBaseDateStr = baseDateStr;
    const baseDate = new Date(baseDateStr + 'T00:00:00');
    const weekDays = getWeekDays(baseDate);
    const startOfWeek = weekDays[0].dateStr;
    const endOfWeek = weekDays[6].dateStr;

    const vehicle = vehicles.find((v: any) => v.id === vehicleId);
    if (!vehicle) return;

    const allDeliveries: Delivery[] = (window as any)._desp_deliveries || [];
    const weekDeliveries = allDeliveries.filter(d => 
      d.vehicle_id === vehicleId && 
      d.date >= startOfWeek && 
      d.date <= endOfWeek && 
      d.status !== 'CANCELADO'
    );

    const vehicleCapacity = toNum(vehicle.capacity);

    let html = `
      <div class="space-y-3 font-sans">
        <!-- Navegación de Semana -->
        <div class="flex items-center justify-between bg-white p-2 rounded-lg border border-gray-200">
          <button type="button" class="btn btn-outline btn-xs flex items-center gap-1" id="agenda-prev-week" style="font-size:11px; padding: 2px 6px;">
            <i class="fas fa-chevron-left"></i> Anterior
          </button>
          <span class="font-bold text-xs text-gray-700 text-center">
            Semana del ${weekDays[0].dateObj.getDate()} de ${weekDays[0].dateObj.toLocaleDateString('es-ES', {month: 'short'})} 
            al ${weekDays[6].dateObj.getDate()} de ${weekDays[6].dateObj.toLocaleDateString('es-ES', {month: 'short'})} (${weekDays[0].dateObj.getFullYear()})
          </span>
          <button type="button" class="btn btn-outline btn-xs flex items-center gap-1" id="agenda-next-week" style="font-size:11px; padding: 2px 6px;">
            Siguiente <i class="fas fa-chevron-right"></i>
          </button>
        </div>

        <div class="flex items-center justify-between text-[11px] text-gray-500 px-1">
          <span>Vehículo: <strong class="text-gray-700">${(window as any).esc(vehicle.plate)}</strong> (${(window as any).esc(vehicle.driver)})</span>
          <span>Capacidad: <strong class="text-blue-700">${(window as any).fmtN(vehicleCapacity)} Kg</strong></span>
        </div>

        <!-- Grid de Días -->
        <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
    `;

    weekDays.forEach(day => {
      const dayDeliveries = [...weekDeliveries.filter(d => d.date === day.dateStr)];
      
      const isSelectedDate = day.dateStr === dateInput?.value;
      const isCurrentInList = dayDeliveries.some(d => d.id === (del?.id || ''));
      
      const curWeight = parseFloat(weightInput?.value || '0') || 0;
      if (isSelectedDate && !isCurrentInList && curWeight > 0) {
        dayDeliveries.push({
          id: del?.id || 'TEMP',
          number: del?.number || 'AUTO',
          client_id: getClientId(),
          vehicle_id: vehicleId,
          address: '',
          date: day.dateStr,
          status: 'PENDIENTE',
          weight: curWeight,
          notes: '',
          items: '',
          sales_order_id: '',
          invoice_id: ''
        });
      }

      const totalWeight = dayDeliveries.reduce((sum, d) => sum + toNum(d.weight), 0);
      const isOver = totalWeight > vehicleCapacity;
      const isToday = day.dateStr === (window as any).todayStr();

      let dayBg = 'bg-white border-gray-200';
      let dayHeaderColor = 'bg-gray-100 text-gray-700 border-b border-gray-200';
      if (isToday) {
        dayBg = 'bg-blue-50 border-blue-200';
        dayHeaderColor = 'bg-blue-600 text-white';
      } else if (isSelectedDate) {
        dayBg = 'bg-amber-50 border-amber-300';
        dayHeaderColor = 'bg-amber-500 text-white';
      }

      let usageBadge = '';
      if (dayDeliveries.length > 0) {
        if (isOver) {
          usageBadge = `<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-red-100 text-red-700 border border-red-200 w-full text-center block">Excedido (${(window as any).fmtN(totalWeight)} Kg)</span>`;
        } else {
          const pct = vehicleCapacity > 0 ? (totalWeight / vehicleCapacity) * 100 : 0;
          usageBadge = `<span class="px-1.5 py-0.5 rounded text-[9px] font-bold ${pct > 80 ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-green-100 text-green-700 border border-green-200'} w-full text-center block">${pct.toFixed(0)}% (${(window as any).fmtN(totalWeight)} Kg)</span>`;
        }
      } else {
        usageBadge = `<span class="px-1.5 py-0.5 rounded text-[9px] font-medium bg-gray-100 text-gray-400 w-full text-center block">Libre</span>`;
      }

      html += `
        <div class="rounded-lg border flex flex-col min-h-[120px] overflow-hidden ${dayBg}" style="box-shadow: 0 1px 2px rgba(0,0,0,0.02)">
          <div class="px-2 py-0.5 text-center font-bold text-[9px] ${dayHeaderColor}">
            ${day.label}
          </div>
          <div class="p-1.5 flex-1 flex flex-col justify-between space-y-1">
            <!-- Entregas -->
            <div class="space-y-1 overflow-y-auto max-h-[70px]">
              ${dayDeliveries.length > 0 ? dayDeliveries.map(d => `
                <div class="p-1 rounded text-[9px] border border-gray-100 bg-white" title="${(window as any).esc(d.expand?.client_id?.name || 'Cliente')} - ${(window as any).esc(d.address)}">
                  <div class="font-bold text-blue-900 truncate">${(window as any).esc(d.number)}</div>
                  <div class="font-mono text-gray-500">${(window as any).fmtN(d.weight || 0)} Kg</div>
                </div>
              `).join('') : `
                <div class="text-[9px] text-gray-400 text-center py-3 italic">Vacío</div>
              `}
            </div>
            
            <!-- Resumen Carga -->
            <div>
              ${usageBadge}
            </div>
          </div>
        </div>
      `;
    });

    html += `
        </div>
        <div class="flex justify-end pt-1">
          <button type="button" class="btn btn-outline btn-xs" onclick="document.getElementById('del-vehicle-week-agenda-panel').classList.add('hidden')">Cerrar agenda</button>
        </div>
      </div>
    `;

    panel.innerHTML = html;

    document.getElementById('agenda-prev-week')?.addEventListener('click', () => {
      const prevDate = new Date(baseDate);
      prevDate.setDate(baseDate.getDate() - 7);
      const yyyy = prevDate.getFullYear();
      const mm = String(prevDate.getMonth() + 1).padStart(2, '0');
      const dd = String(prevDate.getDate()).padStart(2, '0');
      renderWeekAgenda(vehicleId, `${yyyy}-${mm}-${dd}`);
    });

    document.getElementById('agenda-next-week')?.addEventListener('click', () => {
      const nextDate = new Date(baseDate);
      nextDate.setDate(baseDate.getDate() + 7);
      const yyyy = nextDate.getFullYear();
      const mm = String(nextDate.getMonth() + 1).padStart(2, '0');
      const dd = String(nextDate.getDate()).padStart(2, '0');
      renderWeekAgenda(vehicleId, `${yyyy}-${mm}-${dd}`);
    });
  };

  (window as any)._despToggleWeekAgenda = (vehicleId: string, baseDateStr: string) => {
    const panel = document.getElementById('del-vehicle-week-agenda-panel');
    if (!panel) return;
    if (panel.classList.contains('hidden')) {
      panel.classList.remove('hidden');
      renderWeekAgenda(vehicleId, baseDateStr);
    } else {
      panel.classList.add('hidden');
    }
  };

  const refreshWeekAgendaIfVisible = () => {
    const panel = document.getElementById('del-vehicle-week-agenda-panel');
    if (panel && !panel.classList.contains('hidden')) {
      const vehicleId = vehicleSelect?.value;
      const dateVal = dateInput?.value;
      if (vehicleId && dateVal) {
        renderWeekAgenda(vehicleId, dateVal);
      } else {
        panel.classList.add('hidden');
      }
    }
  };

  const refreshItemsAndNotesFromSelectedOrders = async (force = false) => {
    const selectedOrderIds = parseSelectedOrderIds();
    if (!selectedOrderIds.length) return;

    const grouped = new Map<string, { qty: number; name: string }>();
    for (const r of currentPartialRows) {
      if (r.qtyToDispatch <= 0) continue;
      const key = String(r.productId || r.productName);
      const cur = grouped.get(key) || { qty: 0, name: r.productName };
      cur.qty += r.qtyToDispatch;
      grouped.set(key, cur);
    }

    const summary = Array.from(grouped.values())
      .sort((a, b) => a.name.localeCompare(b.name, 'es'))
      .map((it) => `${(window as any).fmtN(it.qty)} x ${it.name}`)
      .join('\n');

    if ((summary || force) && (!itemsDirtyByUser || force)) {
      if (itemsInput) itemsInput.value = summary;
      lastAutoItemsValue = summary;
      itemsDirtyByUser = false;
    }

    const selectedOrders = selectedOrderIds
      .map((id) => salesOrders.find((x: any) => x.id === id))
      .filter(Boolean);
    if (selectedOrders.length && (!notesDirtyByUser || force) && notesInput) {
      const nums = selectedOrders.map((o: any) => o.number).join(', ');
      notesInput.value = `Despacho programado desde Pedido(s): ${nums}`;
      lastAutoNotesValue = notesInput.value;
      notesDirtyByUser = false;
    }
    const addrInput = document.getElementById('del-address') as HTMLInputElement | null;
    if (addrInput && !addrInput.value.trim()) {
      const client = selectedOrders[0]?.expand?.customer_id;
      if (client?.address) addrInput.value = client.address;
    }
  };

  const enforceVehicleCapacity = async () => {
    const selectedOrderIds = parseSelectedOrderIds();
    setSelectedOrderIdsHidden(selectedOrderIds);
    const selectedIds = parseSelectedInvoiceIds();
    setSelectedInvoiceIdsHidden(selectedIds);

    let requiredWeight = 0;
    if (activeSourceTab === 'order' && selectedOrderIds.length) {
      requiredWeight = currentPartialRows.reduce((sum, r) => sum + (Math.max(0, r.qtyToDispatch) * Math.max(0, r.unitWeight)), 0);
      await refreshItemsAndNotesFromSelectedOrders(false);
    } else if (activeSourceTab === 'invoice' && selectedIds.length) {
      const weights = await Promise.all(selectedIds.map((id) => calcInvoiceWeightKg(id).catch(() => 0)));
      requiredWeight = weights.reduce((s, w) => s + toNum(w), 0);
      await refreshItemsFromSelectedInvoices(false);
      refreshNotesFromSelectedInvoices(false);
    } else if (del?.weight) {
      requiredWeight = toNum(del.weight);
    }

    if (weightInput) {
      weightInput.value = requiredWeight > 0 ? requiredWeight.toFixed(2) : (del?.weight ? String(del.weight) : '');
    }

    if (!vehicleSelect) return;

    Array.from(vehicleSelect.options).forEach((opt: any) => {
      const vId = String(opt.value || '');
      if (!vId) return;
      const veh = activeVehicles.find((v: any) => v.id === vId);
      const baseLabel = originalVehicleOptionLabel[vId] || opt.textContent || '';
      if (!originalVehicleOptionLabel[vId]) originalVehicleOptionLabel[vId] = baseLabel;
      const cap = toNum(veh?.capacity);
      const blocked = requiredWeight > 0 && cap < requiredWeight;
      opt.disabled = blocked;
      opt.textContent = blocked ? `${baseLabel} (capacidad insuficiente)` : baseLabel;
    });

    const selectedVehicleId = vehicleSelect.value;
    if (selectedVehicleId) {
      const selectedVehicle = activeVehicles.find((v: any) => v.id === selectedVehicleId);
      const selectedCap = toNum(selectedVehicle?.capacity);
      if (requiredWeight > 0 && selectedCap < requiredWeight) {
        vehicleSelect.value = '';
        (window as any).showToast('El vehículo seleccionado no cumple la capacidad mínima para la carga requerida.', 'warning');
      }
    }

    if (vehicleHint) {
      const ton = requiredWeight / 1000;
      vehicleHint.textContent = requiredWeight > 0
        ? `Carga requerida: ${(window as any).fmtN(requiredWeight)} Kg (${ton.toFixed(2)} Ton). Solo se habilitan vehículos con capacidad igual o superior.`
        : 'Selecciona pedido o factura(s) para validar capacidad mínima de carga.';
    }

    checkSelectedVehicleDocs();
    checkVehicleSchedule();
    refreshWeekAgendaIfVisible();
  };

  const refreshSourceDocumentsAndCapacity = async () => {
    const selectedNow = parseSelectedInvoiceIds();
    renderInvoiceSelector(selectedNow.length ? selectedNow : (invoiceIdsHidden?.value || '').split(',').map(s => s.trim()).filter(Boolean));
    const currentOrderIds = (orderIdsHidden?.value || '').split(',').map(s => s.trim()).filter(Boolean);
    const ordersToRender = currentOrderIds.length ? currentOrderIds : initialOrderIds;
    renderOrderSelector(ordersToRender);
    await renderOrderItemsBreakdown(ordersToRender);

    if (invoiceList) {
      invoiceList.querySelectorAll('input[type="checkbox"][data-invoice-id]').forEach((el: any) => {
        el.addEventListener('change', () => { void enforceVehicleCapacity(); });
      });
    }
    await enforceVehicleCapacity();
  };

  await refreshSourceDocumentsAndCapacity();

  // Listeners para cambio de vehículo y fecha para actualizar disponibilidad y documentos
  vehicleSelect?.addEventListener('change', () => {
    void enforceVehicleCapacity();
  });
  dateInput?.addEventListener('change', () => {
    void enforceVehicleCapacity();
  });

  if (itemsInput) {
    itemsInput.addEventListener('input', () => {
      const current = String(itemsInput.value || '').trim();
      itemsDirtyByUser = current !== String(lastAutoItemsValue || '').trim();
    });
  }

  autofillItemsBtn?.addEventListener('click', async () => {
    if (activeSourceTab === 'order') {
      await refreshItemsAndNotesFromSelectedOrders(true);
    } else {
      await refreshItemsFromSelectedInvoices(true);
    }
  });

  if (notesInput) {
    notesInput.addEventListener('input', () => {
      const current = String(notesInput.value || '').trim();
      notesDirtyByUser = current !== String(lastAutoNotesValue || '').trim();
    });
  }

  autofillNotesBtn?.addEventListener('click', () => {
    if (activeSourceTab === 'order') {
      const selectedOrderIds = parseSelectedOrderIds();
      const nums = selectedOrderIds
        .map((id) => salesOrders.find((x: any) => x.id === id)?.number)
        .filter(Boolean);
      if (nums.length && notesInput) {
        notesInput.value = `Despacho programado desde Pedido(s): ${nums.join(', ')}`;
      }
    } else {
      refreshNotesFromSelectedInvoices(true);
    }
  });

  (window as any)._despQuickAddCustomer = function() {
    if (typeof (window as any).openTerceroForm === 'function') {
      (window as any).openTerceroForm(null, async (createdRecord: any) => {
        try {
          const thirds = await (window as any).pb.listAll('third_parties', { filter: 'active=true', sort: 'name' });
          (window as any)._desp_clients = thirds;
          clients.length = 0;
          clients.push(...thirds);
          if (!_isClientOrSupplierType(createdRecord.type)) {
            (window as any).showToast('Tercero creado, pero su tipo no es CLIENTE ni PROVEEDOR. No aparecerá en este selector.', 'warning');
            return;
          }
          const docNum = createdRecord.doc_number || createdRecord.nit || '';
          const selectText = docNum ? `${docNum} - ${createdRecord.name}` : createdRecord.name;
          (window as any)._selectDelClient(createdRecord.id, selectText);
          (window as any).showToast('Tercero creado y seleccionado en Despachos.', 'success');
        } catch (err: any) {
          (window as any).showToast('Error al recargar terceros: ' + err.message, 'error');
        }
      });
    } else {
      (window as any).showToast('Módulo de terceros no disponible.', 'warning');
    }
  };

  // Guardar Despacho
  document.getElementById('btn-save-delivery')?.addEventListener('click', async () => {
    try {
      const number = (document.getElementById('del-number') as HTMLInputElement)?.value;
      const date = (document.getElementById('del-date') as HTMLInputElement)?.value;
      const clientId = (document.getElementById('del-client-id') as HTMLInputElement)?.value;
      const address = (document.getElementById('del-address') as HTMLInputElement)?.value.trim();
      const vehicleId = (document.getElementById('del-vehicle') as HTMLSelectElement)?.value || null;
      const weight = parseFloat((document.getElementById('del-weight') as HTMLInputElement)?.value || '0');
      const status = (document.getElementById('del-status') as HTMLSelectElement)?.value;
      const selectedOrderIds = parseSelectedOrderIds();
      const selectedInvoiceIds = ((document.getElementById('del-invoice-ids') as HTMLInputElement)?.value || '')
        .split(',')
        .map(x => x.trim())
        .filter(Boolean);
      const invoiceId = selectedInvoiceIds[0] || null;
      const salesOrderId = selectedOrderIds[0] || del?.sales_order_id || null;

      const partialLinesToSave = currentPartialRows.filter(r => r.qtyToDispatch > 0);

      const items = (document.getElementById('del-items') as HTMLTextAreaElement)?.value.trim();
      const notes = (document.getElementById('del-notes') as HTMLInputElement)?.value.trim();

      if (!date) throw new Error('Por favor selecciona una fecha de entrega.');
      if (!clientId) throw new Error('Por favor selecciona un tercero (cliente/proveedor) de la lista.');
      if (!address) throw new Error('Por favor ingresa la dirección de entrega.');
      if (!items) throw new Error('Por favor detalla los ítems a entregar.');
      if (!salesOrderId && !selectedInvoiceIds.length && !del) {
        throw new Error('Debes vincular al menos un Pedido de Venta o una Factura vigente para programar la entrega.');
      }
      if (activeSourceTab === 'order' && selectedOrderIds.length > 0 && currentPartialRows.length > 0 && !partialLinesToSave.length) {
        throw new Error('Debes indicar al menos un ítem con cantidad mayor a 0 para despachar.');
      }

      // Validar peso y dimensiones de productos tipo BIEN vinculados
      const validateLinesForDispatch = (lines: any[]) => {
        for (const l of lines || []) {
          const prod = l.expand?.product_id;
          if (prod && prod.type === 'BIEN') {
            const pesoNeto = toNum(prod.peso_neto);
            const pesoBruto = toNum(prod.peso_bruto);
            const pesoGen = toNum(prod.peso || prod.weight || prod.unit_weight);
            const largoCm = toNum(prod.largo_cm);
            const anchoCm = toNum(prod.ancho_cm);

            const hasWeight = pesoNeto > 0 || pesoBruto > 0 || pesoGen > 0;
            const hasDimensions = largoCm > 0 && anchoCm > 0;

            if (!hasWeight && !hasDimensions) {
              console.warn(`Producto "${prod.name}" no tiene peso ni dimensiones registradas en catálogo maestro.`);
            }
          }
        }
      };

      if (selectedInvoiceIds.length) {
        for (const invId of selectedInvoiceIds) {
          const lines = await getInvoiceLinesCached(invId);
          validateLinesForDispatch(lines);
        }
      } else if (salesOrderId) {
        const lines = await getOrderLinesCached(salesOrderId);
        validateLinesForDispatch(lines);
      }

      if (vehicleId) {
        const selectedVehicle = activeVehicles.find((v: any) => v.id === vehicleId);
        const selectedVehicleCapacity = toNum(selectedVehicle?.capacity);
        const requiredWeight = isNaN(weight) ? 0 : weight;
        
        // Calcular peso acumulado para advertencia de agendamiento
        const allDeliveries: Delivery[] = (window as any)._desp_deliveries || [];
        const sameDayDeliveries = allDeliveries.filter(d => 
          d.vehicle_id === vehicleId && 
          d.date === date && 
          d.status !== 'CANCELADO' && 
          d.id !== (del?.id || '')
        );
        const otherDeliveriesWeight = sameDayDeliveries.reduce((sum, d) => sum + toNum(d.weight), 0);
        const totalCommittedWeight = otherDeliveriesWeight + requiredWeight;

        if (requiredWeight > 0 && selectedVehicleCapacity < requiredWeight) {
          throw new Error(`El vehículo seleccionado no cumple con la capacidad mínima requerida para esta entrega (${(window as any).fmtN(requiredWeight)} Kg).`);
        }
        
        if (totalCommittedWeight > selectedVehicleCapacity) {
          if (!confirm(`Advertencia: El vehículo quedaría sobrecargado el día de la entrega.\nCapacidad: ${(window as any).fmtN(selectedVehicleCapacity)} Kg.\nCarga Proyectada: ${(window as any).fmtN(totalCommittedWeight)} Kg.\n¿Deseas guardar el despacho de todas formas?`)) {
            return;
          }
        }
      }

      const selectedInvoiceNumbers = selectedInvoiceIds
        .map((id) => {
          const inv = invoices.find((x: any) => x.id === id);
          return inv?.number || id;
        })
        .filter(Boolean);

      const routeVal = ((document.getElementById('del-route') as HTMLInputElement)?.value || '').trim();
      const cargueVal = ((document.getElementById('del-cargue-lugar') as HTMLInputElement)?.value || '').trim();
      const metaObj = { ruta: routeVal, lugarCargue: cargueVal };

      const notesClean = String(notes || '')
        .replace(/<!--DISP_META:[\s\S]*?-->/g, '')
        .replace(/^Facturas vinculadas:\s*.*?(\s*\|\s*)?/i, '')
        .trim();
      const linkedInvoicesNote = selectedInvoiceNumbers.length ? `Facturas vinculadas: ${selectedInvoiceNumbers.join(', ')}` : '';
      const baseNotes = [linkedInvoicesNote, notesClean].filter(Boolean).join(' | ');
      const finalNotes = metaObj.ruta || metaObj.lugarCargue 
        ? `${baseNotes} <!--DISP_META:${JSON.stringify(metaObj)}-->`.trim()
        : baseNotes;

      const data: any = {
        number,
        date,
        client_id: clientId,
        address,
        vehicle_id: vehicleId,
        weight: isNaN(weight) ? null : weight,
        status,
        sales_order_id: salesOrderId || del?.sales_order_id || null,
        sales_order_ids: selectedOrderIds.length ? selectedOrderIds : (salesOrderId ? [salesOrderId] : []),
        invoice_id: invoiceId,
        delivery_type: (selectedOrderIds.length || salesOrderId) ? 'DESDE_PEDIDO' : ((del as any)?.delivery_type || 'DIRECTO'),
        billing_status: (del as any)?.billing_status || (invoiceId ? 'FACTURADO' : ((selectedOrderIds.length || salesOrderId) ? 'PENDIENTE_FACTURAR' : 'NO_APLICA')),
        items,
        notes: finalNotes,
      };

      // Si es un nuevo despacho en 'AUTO', obtenemos consecutivo incremental
      if (!del || del.number === 'AUTO') {
        data.number = await _getAndIncrementDeliveryConsecutive();
      }
      let originalVehicleId = del?.vehicle_id || null;
      let isNewDelivery = !del;
      let savedDeliveryId = del?.id || '';

      if (del) {
        await (window as any).pb.update('logistica_deliveries', del.id, data);
        savedDeliveryId = del.id;
        (window as any).showToast('Entrega actualizada con éxito', 'success');
        await (window as any).API.logAudit('UPDATE', 'logistica_deliveries', del.id, `Entrega/Despacho "${data.number}" modificado.`);
      } else {
        const created = await (window as any).pb.create('logistica_deliveries', data);
        savedDeliveryId = created.id;
        (window as any).showToast('Entrega programada con éxito', 'success');
        await (window as any).API.logAudit('CREATE', 'logistica_deliveries', created.id, `Entrega/Despacho "${data.number}" programada para cliente.`);
      }

      // Sincronizar líneas estructuradas de despacho (para soporte multi-pedido y parciales)
      if (savedDeliveryId && activeSourceTab === 'order' && partialLinesToSave.length > 0) {
        if (del) {
          const existingLines = await (window as any).pb.listAll('logistica_delivery_lines', {
            filter: `delivery_id="${(window as any).pb.escapeFilterValue(del.id)}"`,
          }).catch(() => []);
          for (const ex of existingLines) {
            await (window as any).pb.delete('logistica_delivery_lines', ex.id).catch(() => {});
          }
        }
        let lineOrder = 1;
        for (const pl of partialLinesToSave) {
          await (window as any).pb.create('logistica_delivery_lines', {
            delivery_id: savedDeliveryId,
            line_order: lineOrder++,
            product_id: pl.productId,
            sales_order_id: pl.orderId,
            sales_order_line_id: pl.orderLineId,
            qty_planned: pl.qtyToDispatch,
            qty_delivered: status === 'ENTREGADO' ? pl.qtyToDispatch : 0,
            notes: `Pedido ${pl.orderNumber}`,
          }).catch(() => {});
        }
      }

      if (savedDeliveryId) {
        SupplyChainOrchestrator.handleDeliveryStatusChange(savedDeliveryId, status).catch(() => {});
      }

      // Guardar interacción de despacho en el historial del CRM si está asociado a factura o pedido de un trato
      const invId = invoiceId;
      const soId = salesOrderId || del?.sales_order_id || null;
      if (invId || soId) {
        try {
          let filterStr = "";
          if (invId && soId) filterStr = `invoice_id="${invId}" || sales_order_id="${soId}"`;
          else if (invId) filterStr = `invoice_id="${invId}"`;
          else if (soId) filterStr = `sales_order_id="${soId}"`;

          const deals = await (window as any).pb.listAll('crm_deals', { filter: filterStr });
          for (const deal of deals) {
            await (window as any).pb.create('crm_interactions', {
              deal_id: deal.id,
              user_id: (window as any).pb.currentUser?.id || null,
              type: 'OTRO',
              request_details: `${isNewDelivery ? 'Despacho registrado/programado' : 'Despacho actualizado'}: ${data.number}`,
              response_details: `Dirección: ${address}. Estado despacho: ${status}. Carga: ${items.slice(0, 100)}...`,
              response_at: (window as any).todayStr()
            });
          }
        } catch (crmErr) {
          console.error("Error al registrar despacho en CRM:", crmErr);
        }
      }
      // Si se asignó un vehículo y el estado es "DESPACHADO" (En ruta), cambiamos estado del vehículo
      if (vehicleId) {
        if (status === 'DESPACHADO') {
          await (window as any).pb.update('logistica_vehicles', vehicleId, { status: 'EN_RUTA' });
        } else if (status === 'ENTREGADO' || status === 'CANCELADO' || status === 'DEVUELTO') {
          await (window as any).pb.update('logistica_vehicles', vehicleId, { status: 'DISPONIBLE' });
        }
      } else if (originalVehicleId) {
        // Si se removió el vehículo, lo ponemos disponible
        await (window as any).pb.update('logistica_vehicles', originalVehicleId, { status: 'DISPONIBLE' });
      }

      (window as any).closeModal();
      if (onDone) onDone();
    } catch (err: any) {
      const isWarning = err.message.includes('requiere peso y dimensiones') || err.message.includes('debe tener registrados');
      (window as any).showToast(err.message || 'Error al guardar entrega', isWarning ? 'warning' : 'error');
    }
  });
}

async function _getAndIncrementDeliveryConsecutive(): Promise<string> {
  try {
    const raw = await (window as any).API.getSetting('delivery_consecutive');
    const next = (parseInt(raw || '0', 10) || 0) + 1;
    await (window as any).API.setSetting('delivery_consecutive', String(next));
    return `DESP-${String(next).padStart(5, '0')}`;
  } catch (_) {
    return `DESP-${Date.now().toString().slice(-6)}`;
  }
}

(window as any)._editDelivery = function(id: string) {
  const list: Delivery[] = (window as any)._desp_deliveries || [];
  const del = list.find(d => d.id === id);
  if (del) {
    _openDeliveryForm(del, () => {
      if ((window as any).reloadTab) (window as any).reloadTab('despachos');
      else renderDespachos();
    });
  }
};

(window as any).openUnifiedDeliveryModal = openUnifiedDeliveryModal;

(window as any)._deleteDelivery = async function(id: string, number: string) {
  const list: Delivery[] = (window as any)._desp_deliveries || [];
  const del = list.find(d => d.id === id);

  if (del && String(del.status || '').toUpperCase() === 'ENTREGADO') {
    (window as any).showToast('No se puede eliminar un despacho que ya figura como ENTREGADO. Usa Devoluciones si requieres revertir mercancía.', 'warning');
    return;
  }
  if (del && String((del as any).billing_status || '').toUpperCase() === 'FACTURADO') {
    (window as any).showToast('No se puede eliminar un despacho que ya fue FACTURADO.', 'warning');
    return;
  }

  if (!confirm(`¿Estás seguro de que deseas eliminar el despacho/entrega "${number}"? Los pedidos vinculados volverán a quedar disponibles según su saldo pendiente.`)) return;

  try {
    await (window as any).pb.delete('logistica_deliveries', id);
    (window as any).showToast('Entrega eliminada y estado de pedidos actualizado', 'success');
    await (window as any).API.logAudit('DELETE', 'logistica_deliveries', id, `Entrega/Despacho "${number}" eliminada.`);

    // Si tenía un vehículo asignado, lo liberamos
    if (del && del.vehicle_id) {
      await (window as any).pb.update('logistica_vehicles', del.vehicle_id, { status: 'DISPONIBLE' });
    }

    if ((window as any).reloadTab) (window as any).reloadTab('despachos');
    else renderDespachos();
  } catch (err: any) {
    (window as any).showToast(err.message || 'Error al eliminar entrega', 'error');
  }
};

// Resolver artículos del despacho con desglose cerámico completo
async function _resolveDispatchProducts(d: Delivery) {
  const items: Array<{
    code: string;
    description: string;
    format: string;
    m2OrUndPerBox: number;
    unitName: string;
    boxesQty: number;
    pesoKg: number;
    totalPeso: number;
    totalM2: number;
    boxesPerPallet: number;
    palletsQty: number;
  }> = [];

  let rawLines: any[] = [];
  if (d.invoice_id) {
    try {
      const invLines = await (window as any).API.getInvoiceLines(d.invoice_id);
      if (Array.isArray(invLines) && invLines.length) rawLines = invLines;
    } catch (_) {}
  }
  if (!rawLines.length && d.sales_order_id) {
    try {
      const soLines = await (window as any).API.getSalesOrderLines(d.sales_order_id);
      if (Array.isArray(soLines) && soLines.length) rawLines = soLines;
    } catch (_) {}
  }

  if (rawLines.length) {
    for (const l of rawLines) {
      const p = l.expand?.product_id || {};
      const code = p.code || p.barcode || l.product_code || '—';
      const description = p.name || l.description || 'Producto';
      
      let format = '—';
      if (p.largo_cm && p.ancho_cm) {
        format = `${p.largo_cm}*${p.ancho_cm}`;
      } else {
        const m = String(description).match(/\b(\d{2,3}\s*[\*xX]\s*\d{2,3})\b/);
        format = m ? m[1].replace(/\s+/g, '') : (p.formato || '60*60');
      }

      const m2OrUndPerBox = Number(p.und_empaque || 1.44) || 1.44;
      const unitName = (p.unit && String(p.unit).toUpperCase() !== 'M2') ? String(p.unit).toUpperCase() : 'CAJA';
      const isM2 = String(p.unit || '').toUpperCase() === 'M2';

      let boxesQty = 0;
      let totalM2 = 0;

      if (l.boxes_qty && Number(l.boxes_qty) > 0) {
        boxesQty = Number(l.boxes_qty);
        totalM2 = Math.round(boxesQty * m2OrUndPerBox * 100) / 100;
      } else if (isM2) {
        totalM2 = Number(l.qty || 0);
        boxesQty = m2OrUndPerBox > 0 ? Math.round((totalM2 / m2OrUndPerBox) * 100) / 100 : totalM2;
      } else {
        boxesQty = Number(l.qty || 0);
        totalM2 = Math.round(boxesQty * m2OrUndPerBox * 100) / 100;
      }

      const pesoKg = Number(p.peso_x_und_empaque || p.peso || p.peso_bruto || 30) || 30;
      const totalPeso = Math.round(boxesQty * pesoKg * 100) / 100;
      const boxesPerPallet = Number(p.cajas_en_pallet || 40) || 40;
      const palletsQty = boxesPerPallet > 0 ? Math.round((boxesQty / boxesPerPallet) * 100) / 100 : 0;

      items.push({
        code,
        description,
        format,
        m2OrUndPerBox,
        unitName,
        boxesQty,
        pesoKg,
        totalPeso,
        totalM2,
        boxesPerPallet,
        palletsQty
      });
    }
  } else {
    // Si no proviene de líneas de BD, desglosar texto de carga manual
    const textLines = String(d.items || '').split('\n').map(s => s.trim()).filter(Boolean);
    for (const tl of textLines) {
      const match = tl.match(/^(\d+(?:\.\d+)?)\s*(?:x|de)?\s*(.*)$/i);
      const qty = match ? parseFloat(match[1]) : 1;
      const desc = match ? match[2] : tl;
      const mFormat = desc.match(/\b(\d{2,3}\s*[\*xX]\s*\d{2,3})\b/);
      const format = mFormat ? mFormat[1].replace(/\s+/g, '') : '60*60';
      const m2OrUndPerBox = 1.44;
      const boxesQty = qty;
      const pesoKg = 30;
      const totalPeso = Math.round(boxesQty * pesoKg * 100) / 100;
      const totalM2 = Math.round(boxesQty * m2OrUndPerBox * 100) / 100;
      const boxesPerPallet = 40;
      const palletsQty = Math.round((boxesQty / boxesPerPallet) * 100) / 100;

      items.push({
        code: 'DESP-' + Math.floor(1000 + Math.random() * 9000),
        description: desc,
        format,
        m2OrUndPerBox,
        unitName: 'CAJA',
        boxesQty,
        pesoKg,
        totalPeso,
        totalM2,
        boxesPerPallet,
        palletsQty
      });
    }
  }

  return items;
}

// Imprimir/Visualizar la Hoja de Ruta / Orden de Cargue y Despacho
(window as any)._printHojaRuta = async function(deliveryId: string) {
  const list: Delivery[] = (window as any)._desp_deliveries || [];
  const d = list.find(del => del.id === deliveryId);
  if (!d) return;

  const [compName, compNit, compAddress, compPhone, compEmail, compCity, logoBase64] = await Promise.all([
    (window as any).API.getSetting('company_name').catch(() => 'GRAVY S.A.S'),
    (window as any).API.getSetting('company_nit').catch(() => '1130636393-2'),
    (window as any).API.getSetting('company_address').catch(() => ''),
    (window as any).API.getSetting('company_phone').catch(() => ''),
    (window as any).API.getSetting('company_email').catch(() => ''),
    (window as any).API.getSetting('company_city').catch(() => 'BOGOTA'),
    (window as any).API.getSetting('company_logo').catch(() => ''),
  ]);

  const client = d.expand?.client_id as any;
  const veh = d.expand?.vehicle_id as any;
  const orderNum = d.expand?.sales_order_id?.number || '—';
  const invoiceNum = d.expand?.invoice_id?.number || '—';

  // Metadatos de ruta y cargue
  const m = String(d.notes || '').match(/<!--DISP_META:([\s\S]*?)-->/);
  let meta: any = {};
  if (m) {
    try { meta = JSON.parse(m[1]); } catch (_) {}
  }
  const cleanNotes = String(d.notes || '')
    .replace(/<!--DISP_META:[\s\S]*?-->/g, '')
    .replace(/^Facturas vinculadas:\s*.*?(\s*\|\s*)?/i, '')
    .trim();

  const rutaStr = meta.ruta || `${compCity || 'ORIGEN'} - ${client?.city || 'DESTINO'}`;
  const cargueLugarStr = meta.lugarCargue || compAddress || 'BODEGA PRINCIPAL DE DESPACHOS';

  const items = await _resolveDispatchProducts(d);

  const totCajas = items.reduce((s, it) => s + it.boxesQty, 0);
  const totPeso = items.reduce((s, it) => s + it.totalPeso, 0);
  const totM2 = items.reduce((s, it) => s + it.totalM2, 0);
  const totPallets = items.reduce((s, it) => s + it.palletsQty, 0);

  const logoHtml = logoBase64 
    ? `<img src="data:image/png;base64,${logoBase64}" style="max-height:65px; max-width:180px; object-fit:contain;" alt="Logo" />`
    : `<div style="font-size:18px; font-weight:900; color:#111827; letter-spacing:1px; line-height:1.2;">${(window as any).esc(compName)}</div>`;

  const previewHtml = `
    <div id="printable-dispatch-area" class="bg-white text-gray-900 mx-auto" style="font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size:10px; line-height:1.3; max-width:820px; padding:10px;">
      
      <!-- Encabezado Superior -->
      <table style="width:100%; border-collapse:collapse; margin-bottom:8px;">
        <tr>
          <td style="width:30%; vertical-align:middle;">
            ${logoHtml}
            <div style="font-size:11px; font-weight:bold; color:#111827; margin-top:3px;">${(window as any).esc(compName)}</div>
            <div style="font-size:9.5px; color:#4b5563;">NIT: ${(window as any).esc(compNit)}</div>
            ${compAddress ? `<div style="font-size:9.5px; color:#4b5563;">${(window as any).esc(compAddress)}</div>` : ''}
            ${compPhone ? `<div style="font-size:9.5px; color:#4b5563;">Tel: ${(window as any).esc(compPhone)}</div>` : ''}
          </td>
          <td style="width:42%; text-align:center; vertical-align:middle; padding:0 8px;">
            <h1 style="margin:0; font-size:16px; font-weight:900; letter-spacing:0.5px; color:#111827; text-transform:uppercase;">ORDEN DE CARGUE Y DESPACHO</h1>
            <div style="font-size:10px; font-weight:bold; color:#374151; margin-top:2px;">CONTROL DE TRANSPORTE Y ENTREGA DE MERCANCÍA</div>
            <div style="font-size:9px; color:#6b7280;">SOPORTE LOGÍSTICO Y METROLOGÍA DE CARGA</div>
          </td>
          <td style="width:28%; vertical-align:top; text-align:right;">
            <table style="width:100%; border-collapse:collapse; font-size:9.5px; text-align:center; border:1px solid #1f2937;">
              <tr style="background:#f3f4f6; border-bottom:1px solid #1f2937;">
                <td style="padding:2px 4px; font-weight:bold; font-size:8.5px;">FECHA DEL DESPACHO</td>
              </tr>
              <tr style="border-bottom:1px solid #1f2937;">
                <td style="padding:3px 4px; font-weight:bold;">${(window as any).fmtDate(d.date)}</td>
              </tr>
              <tr style="background:#f3f4f6; border-bottom:1px solid #1f2937;">
                <td style="padding:2px 4px; font-weight:bold; font-size:8.5px;">No. OC / PEDIDO</td>
              </tr>
              <tr style="border-bottom:1px solid #1f2937;">
                <td style="padding:4px 4px; font-weight:800; font-size:12px; font-family:monospace;">${(window as any).esc(orderNum)}</td>
              </tr>
              <tr style="background:#f3f4f6; border-bottom:1px solid #1f2937;">
                <td style="padding:2px 4px; font-weight:bold; font-size:8.5px;">DESPACHO No.</td>
              </tr>
              <tr style="border-bottom:1px solid #1f2937;">
                <td style="padding:4px 4px; font-weight:900; font-size:14px; font-family:monospace; color:#1e3a8a;">${(window as any).esc(d.number)}</td>
              </tr>
              <tr style="background:#f3f4f6; border-bottom:1px solid #1f2937;">
                <td style="padding:2px 4px; font-weight:bold; font-size:8.5px;">FACTURA VINCULADA</td>
              </tr>
              <tr>
                <td style="padding:3px 4px; font-weight:bold; font-family:monospace;">${(window as any).esc(invoiceNum)}</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <!-- Bloques de Información (Cliente, Ruta, Cargue, Descargue) -->
      <table style="width:100%; border-collapse:collapse; margin-bottom:8px; font-size:9.5px; border:1px solid #1f2937;">
        <tr>
          <!-- CLIENTE -->
          <td style="width:50%; vertical-align:top; border-right:1px solid #1f2937; border-bottom:1px solid #1f2937; padding:0;">
            <table style="width:100%; border-collapse:collapse;">
              <tr style="background:#f3f4f6; border-bottom:1px solid #1f2937;">
                <th colspan="2" style="padding:3px 6px; text-align:left; font-size:9px; text-transform:uppercase; font-weight:bold;">CLIENTE / DESTINATARIO</th>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold; width:28%; border-bottom:1px solid #e5e7eb;">EMPRESA:</td>
                <td style="padding:3px 6px; border-bottom:1px solid #e5e7eb; font-weight:600;">${client ? (window as any).esc(client.name) : '—'}</td>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold; border-bottom:1px solid #e5e7eb;">CONTACTO:</td>
                <td style="padding:3px 6px; border-bottom:1px solid #e5e7eb;">${client ? (window as any).esc(client.contact_name || client.name) : '—'}</td>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold; border-bottom:1px solid #e5e7eb;">TELÉFONO:</td>
                <td style="padding:3px 6px; border-bottom:1px solid #e5e7eb;">${client ? (window as any).esc(client.phone || client.mobile || '—') : '—'}</td>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold;">DOC / NIT:</td>
                <td style="padding:3px 6px;">${client ? (window as any).esc(client.doc_number || client.nit || '—') : '—'}</td>
              </tr>
            </table>
          </td>

          <!-- RUTA Y VEHICULO -->
          <td style="width:50%; vertical-align:top; border-bottom:1px solid #1f2937; padding:0;">
            <table style="width:100%; border-collapse:collapse;">
              <tr style="background:#f3f4f6; border-bottom:1px solid #1f2937;">
                <th colspan="2" style="padding:3px 6px; text-align:left; font-size:9px; text-transform:uppercase; font-weight:bold;">RUTA Y VEHÍCULO</th>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold; width:36%; border-bottom:1px solid #e5e7eb;">RUTA:</td>
                <td style="padding:3px 6px; border-bottom:1px solid #e5e7eb; font-weight:bold; color:#1e3a8a;">${(window as any).esc(rutaStr)}</td>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold; border-bottom:1px solid #e5e7eb;">EMPRESA TRANSP.:</td>
                <td style="padding:3px 6px; border-bottom:1px solid #e5e7eb;">${veh?.expand?.transportista_id?.name ? (window as any).esc(veh.expand.transportista_id.name) : 'TRANSPORTE PROPIO / CONVENIO'}</td>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold; border-bottom:1px solid #e5e7eb;">CONDUCTOR:</td>
                <td style="padding:3px 6px; border-bottom:1px solid #e5e7eb; font-weight:600;">${veh ? (window as any).esc(veh.driver) : '—'}</td>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold;">PLACA / CELULAR:</td>
                <td style="padding:3px 6px;">
                  <strong style="font-family:monospace; font-size:11px;">${veh ? (window as any).esc(veh.plate) : '—'}</strong>
                  ${veh?.driver_phone || veh?.expand?.transportista_id?.phone ? ` | Tel: ${(window as any).esc(veh.driver_phone || veh.expand?.transportista_id?.phone)}` : ''}
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <!-- LUGAR DE CARGUE -->
          <td style="vertical-align:top; border-right:1px solid #1f2937; padding:0;">
            <table style="width:100%; border-collapse:collapse;">
              <tr style="background:#f3f4f6; border-bottom:1px solid #1f2937;">
                <th colspan="2" style="padding:3px 6px; text-align:left; font-size:9px; text-transform:uppercase; font-weight:bold;">LUGAR DE CARGUE (ORIGEN)</th>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold; width:28%; border-bottom:1px solid #e5e7eb;">EMPRESA:</td>
                <td style="padding:3px 6px; border-bottom:1px solid #e5e7eb;">${(window as any).esc(compName)}</td>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold; border-bottom:1px solid #e5e7eb;">DIRECCIÓN:</td>
                <td style="padding:3px 6px; border-bottom:1px solid #e5e7eb;">${(window as any).esc(cargueLugarStr)}</td>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold;">CONTACTO / TEL:</td>
                <td style="padding:3px 6px;">DESPACHOS LOGÍSTICA | Tel: ${(window as any).esc(compPhone || '—')}</td>
              </tr>
            </table>
          </td>

          <!-- LUGAR DE DESCARGUE -->
          <td style="vertical-align:top; padding:0;">
            <table style="width:100%; border-collapse:collapse;">
              <tr style="background:#f3f4f6; border-bottom:1px solid #1f2937;">
                <th colspan="2" style="padding:3px 6px; text-align:left; font-size:9px; text-transform:uppercase; font-weight:bold;">LUGAR DE DESCARGUE / ENTREGA (DESTINO)</th>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold; width:36%; border-bottom:1px solid #e5e7eb;">DESTINATARIO:</td>
                <td style="padding:3px 6px; border-bottom:1px solid #e5e7eb;">${client ? (window as any).esc(client.name) : '—'}</td>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold; border-bottom:1px solid #e5e7eb;">DIRECCIÓN:</td>
                <td style="padding:3px 6px; border-bottom:1px solid #e5e7eb; font-weight:600;">${(window as any).esc(d.address || client?.address || '—')}</td>
              </tr>
              <tr>
                <td style="padding:3px 6px; font-weight:bold;">CONTACTO / TEL:</td>
                <td style="padding:3px 6px;">${client ? (window as any).esc(client.contact_name || client.name) : '—'} | Tel: ${client ? (window as any).esc(client.phone || client.mobile || '—') : '—'}</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <!-- Tabla de Productos con Metrología Cerámica -->
      <table style="width:100%; border-collapse:collapse; margin-bottom:8px; font-size:9px; border:1px solid #1f2937;">
        <thead>
          <tr style="background:#f3f4f6; border-bottom:1px solid #1f2937; text-align:center;">
            <th style="padding:4px 3px; border-right:1px solid #1f2937; width:9%;">CÓDIGO</th>
            <th style="padding:4px 4px; border-right:1px solid #1f2937; text-align:left; width:27%;">DESCRIPCIÓN DEL PRODUCTO</th>
            <th style="padding:4px 3px; border-right:1px solid #1f2937; width:8%;">FORMATO / TALLA</th>
            <th style="padding:4px 3px; border-right:1px solid #1f2937; width:7%;">m² O UND X CAJA</th>
            <th style="padding:4px 3px; border-right:1px solid #1f2937; width:7%;">UNIDAD EMPAQUE</th>
            <th style="padding:4px 3px; border-right:1px solid #1f2937; width:7%;">CANTIDAD (CAJAS)</th>
            <th style="padding:4px 3px; border-right:1px solid #1f2937; width:7%;">PESO KG (X CAJA)</th>
            <th style="padding:4px 3px; border-right:1px solid #1f2937; width:8%;">TOTAL PESO (KG)</th>
            <th style="padding:4px 3px; border-right:1px solid #1f2937; width:8%;">CANT M² O UNIDADES</th>
            <th style="padding:4px 3px; border-right:1px solid #1f2937; width:6%;">CAJAS X PALLET</th>
            <th style="padding:4px 3px; width:6%;">CANT. PALLETS</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(it => `
            <tr style="border-bottom:1px solid #e5e7eb; text-align:center;">
              <td style="padding:4px 3px; border-right:1px solid #e5e7eb; font-family:monospace; font-weight:600;">${(window as any).esc(it.code)}</td>
              <td style="padding:4px 4px; border-right:1px solid #e5e7eb; text-align:left; font-weight:600;">${(window as any).esc(it.description)}</td>
              <td style="padding:4px 3px; border-right:1px solid #e5e7eb;">${(window as any).esc(it.format)}</td>
              <td style="padding:4px 3px; border-right:1px solid #e5e7eb;">${(window as any).fmtN(it.m2OrUndPerBox)}</td>
              <td style="padding:4px 3px; border-right:1px solid #e5e7eb;">${(window as any).esc(it.unitName)}</td>
              <td style="padding:4px 3px; border-right:1px solid #e5e7eb; font-weight:bold;">${(window as any).fmtN(it.boxesQty)}</td>
              <td style="padding:4px 3px; border-right:1px solid #e5e7eb;">${(window as any).fmtN(it.pesoKg)}</td>
              <td style="padding:4px 3px; border-right:1px solid #e5e7eb; font-weight:bold;">${(window as any).fmtN(it.totalPeso)}</td>
              <td style="padding:4px 3px; border-right:1px solid #e5e7eb;">${(window as any).fmtN(it.totalM2)}</td>
              <td style="padding:4px 3px; border-right:1px solid #e5e7eb;">${(window as any).fmtN(it.boxesPerPallet)}</td>
              <td style="padding:4px 3px; font-weight:bold;">${(window as any).fmtN(it.palletsQty)}</td>
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr style="background:#f3f4f6; border-top:1.5px solid #1f2937; font-weight:bold; text-align:center;">
            <td colspan="5" style="padding:5px 6px; text-align:right; border-right:1px solid #1f2937; text-transform:uppercase; font-size:9.5px;">TOTALES DE CARGA:</td>
            <td style="padding:5px 3px; border-right:1px solid #1f2937; font-size:10px;">${(window as any).fmtN(totCajas)}</td>
            <td style="padding:5px 3px; border-right:1px solid #1f2937;">—</td>
            <td style="padding:5px 3px; border-right:1px solid #1f2937; font-size:10px;">${(window as any).fmtN(totPeso)} Kg</td>
            <td style="padding:5px 3px; border-right:1px solid #1f2937; font-size:10px;">${(window as any).fmtN(totM2)}</td>
            <td style="padding:5px 3px; border-right:1px solid #1f2937;">—</td>
            <td style="padding:5px 3px; font-size:10px;">${(window as any).fmtN(totPallets)}</td>
          </tr>
        </tfoot>
      </table>

      ${cleanNotes ? `
      <div style="border:1px solid #1f2937; padding:5px 8px; margin-bottom:12px; font-size:9px; background:#fafafa;">
        <strong>OBSERVACIONES / INSTRUCCIONES:</strong> ${(window as any).esc(cleanNotes)}
      </div>` : ''}

      <!-- Firmas Conductor y Recibido -->
      <div style="margin-top:20px; border-top:1px dashed #4b5563; padding-top:14px;">
        <table style="width:100%; border-collapse:collapse; font-size:9.5px;">
          <tr>
            <td style="width:45%; text-align:center; vertical-align:bottom;">
              <div style="border-bottom:1px solid #111; height:35px; width:80%; margin:0 auto 4px auto;"></div>
              <strong>FIRMA Y SELLO DEL CONDUCTOR</strong>
              <div style="color:#4b5563; font-size:8.5px; margin-top:2px;">C.C. ___________________ | PLACA: ${(window as any).esc(veh?.plate || '______')}</div>
            </td>
            <td style="width:10%;"></td>
            <td style="width:45%; text-align:center; vertical-align:bottom;">
              <div style="border-bottom:1px solid #111; height:35px; width:80%; margin:0 auto 4px auto;"></div>
              <strong>FIRMA DE RECIBIDO A SATISFACCIÓN</strong>
              <div style="color:#4b5563; font-size:8.5px; margin-top:2px;">NOMBRE / C.C. / FECHA Y HORA</div>
            </td>
          </tr>
        </table>
      </div>

    </div>

    <!-- Reglas CSS optimizadas para impresión en formato Carta (Letter) -->
    <style>
      @page {
        size: letter portrait;
        margin: 8mm 10mm;
      }
      @media print {
        body * {
          visibility: hidden !important;
        }
        #printable-dispatch-area, #printable-dispatch-area * {
          visibility: visible !important;
        }
        #printable-dispatch-area {
          position: absolute !important;
          left: 0 !important;
          top: 0 !important;
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          background: #fff !important;
          color: #000 !important;
          border: none !important;
          box-shadow: none !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      }
    </style>
  `;

  const footer = `
    <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
    <button class="btn btn-primary" onclick="window.print()"><i class="fas fa-print mr-1"></i> Imprimir Orden de Despacho (Carta)</button>
  `;

  (window as any).openModal(`Orden de Cargue y Despacho: ${d.number}`, previewHtml, footer, true);
};

// Facturar Entrega / Despacho directamente en Ventas
(window as any).invoiceDeliveryDirect = async function(deliveryId: string) {
  try {
    const del = await (window as any).pb.get('logistica_deliveries', deliveryId, { expand: 'client_id,sales_order_id' });
    if (!del) throw new Error('Despacho no encontrado.');

    (window as any).closeModal();
    (window as any).navigate('ventas');
    setTimeout(() => {
      if (typeof (window as any).openSalesForm === 'function') {
        (window as any).openSalesForm(null, () => {
          (window as any).navigate('despachos');
        }, del.sales_order_id || null, null, null, deliveryId);
      }
    }, 250);
  } catch (err: any) {
    (window as any).showToast('Error al preparar facturación de despacho: ' + err.message, 'error');
  }
};

// Ver Factura Vinculada a la Entrega
(window as any).viewSalesInvoiceFromDelivery = function(invoiceId: string) {
  (window as any).closeModal();
  (window as any).navigate('ventas');
  setTimeout(() => {
    if (typeof (window as any).viewSalesInvoiceDetail === 'function') {
      (window as any).viewSalesInvoiceDetail(invoiceId);
    }
  }, 250);
};

// Menú flotante de acciones para Despachos
(window as any).openDeliveryActionMenu = function(e: MouseEvent, delData: any) {
  e.stopPropagation();
  const oldMenu = document.getElementById('del-row-action-floating-menu');
  if (oldMenu) oldMenu.remove();

  const btn = (e.currentTarget || e.target) as HTMLElement;
  const targetBtn = btn.closest('button') || btn;
  const rect = targetBtn.getBoundingClientRect();

  const menu = document.createElement('div');
  menu.id = 'del-row-action-floating-menu';
  menu.className = 'fixed z-50 bg-white rounded-2xl shadow-xl border border-gray-200/90 py-1.5 min-w-[220px] text-xs animate-in fade-in zoom-in-95 duration-100';

  let itemsHtml = `
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-blue-700 hover:bg-blue-50 hover:text-blue-900 flex items-center gap-2.5 transition-colors font-semibold" onclick="document.getElementById('del-row-action-floating-menu')?.remove(); window.openDocumentTrackingModal('delivery', '${delData.id}')">
      <i class="fas fa-route text-blue-600 w-4"></i>
      <span>Expediente de Seguimiento</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('del-row-action-floating-menu')?.remove(); window._editDelivery('${delData.id}')">
      <i class="fas fa-eye text-gray-500 w-4"></i>
      <span>Ver y Editar Despacho</span>
    </button>
    <div class="my-1 border-t border-gray-100"></div>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('del-row-action-floating-menu')?.remove(); window._printHojaRuta('${delData.id}')">
      <i class="fas fa-print text-gray-500 w-4"></i>
      <span>Imprimir Hoja de Ruta</span>
    </button>
  `;

  if (!delData.invoice_id) {
    itemsHtml += `
      <div class="my-1 border-t border-gray-100"></div>
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-emerald-800 hover:bg-emerald-50 flex items-center gap-2.5 transition-colors font-semibold" onclick="document.getElementById('del-row-action-floating-menu')?.remove(); window.invoiceDeliveryDirect('${delData.id}')">
        <i class="fas fa-file-invoice-dollar text-emerald-600 w-4"></i>
        <span>Facturar esta Entrega</span>
      </button>
    `;
  } else {
    itemsHtml += `
      <div class="my-1 border-t border-gray-100"></div>
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-emerald-700 hover:bg-emerald-50 flex items-center gap-2.5 transition-colors font-semibold" onclick="document.getElementById('del-row-action-floating-menu')?.remove(); window.viewSalesInvoiceFromDelivery('${delData.invoice_id}')">
        <i class="fas fa-file-invoice text-emerald-600 w-4"></i>
        <span>Ver Factura Vinculada</span>
      </button>
    `;
  }

  itemsHtml += `
    <div class="my-1 border-t border-gray-100"></div>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-rose-700 hover:bg-rose-50 flex items-center gap-2.5 transition-colors font-medium" onclick="document.getElementById('del-row-action-floating-menu')?.remove(); window._deleteDelivery('${delData.id}', '${delData.number}')">
      <i class="fas fa-trash text-rose-600 w-4"></i>
      <span>Eliminar Despacho</span>
    </button>
  `;

  menu.innerHTML = itemsHtml;
  document.body.appendChild(menu);

  const menuWidth = 220;
  const menuHeight = menu.offsetHeight || 220;
  let top = rect.bottom + 4;
  let left = rect.right - menuWidth;

  if (left < 10) left = 10;
  if (top + menuHeight > window.innerHeight - 10) {
    top = Math.max(10, rect.top - menuHeight - 4);
  }

  menu.style.top = `${top}px`;
  menu.style.left = `${left}px`;

  const onDocClick = (ev: MouseEvent) => {
    if (!menu.contains(ev.target as Node) && ev.target !== targetBtn && !targetBtn.contains(ev.target as Node)) {
      menu.remove();
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    }
  };
  const onScroll = () => {
    menu.remove();
    document.removeEventListener('click', onDocClick);
    window.removeEventListener('scroll', onScroll, true);
    window.removeEventListener('resize', onScroll);
  };

  setTimeout(() => {
    document.addEventListener('click', onDocClick);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
  }, 20);
};

// Registrar globalmente
(window as any).renderDespachos = renderDespachos;

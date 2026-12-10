/**
 * GRAVY v2.0 - configuracion.js
 */
'use strict';

const CONFIG_FIELDS = [
  { key: 'company_name', label: 'Razón social', placeholder: 'Nombre de la empresa' },
  { key: 'company_nit', label: 'NIT', placeholder: '900.123.456-7' },
  { key: 'company_address', label: 'Dirección', placeholder: 'Dirección principal' },
  { key: 'company_phone', label: 'Teléfono', placeholder: '601-555-0100' },
  { key: 'company_email', label: 'Correo', placeholder: 'info@empresa.com', type: 'email' },
  { key: 'smv_year', label: 'SMV del año', placeholder: '2026', type: 'number' },
];

const SIGNATURE_SETTINGS = {
  legalName: ['representante_legal_name', 'legal_representative_name', 'rep_legal_name'],
  legalTitle: ['representante_legal_title', 'legal_representative_title', 'rep_legal_title'],
  accountantName: ['contador_name', 'accountant_name'],
  accountantTitle: ['contador_title', 'accountant_title'],
  accountantLicense: ['contador_license', 'accountant_license'],
  reviewerName: ['revisor_fiscal_name', 'fiscal_reviewer_name'],
  reviewerTitle: ['revisor_fiscal_title', 'fiscal_reviewer_title'],
  reviewerLicense: ['revisor_fiscal_license', 'fiscal_reviewer_license'],
  defaultEnabled: ['trial_show_signatures_default', 'show_signatures_default'],
};

async function getSettingFirst(keys, fallback = '') {
  for (const key of keys) {
    const value = await API.getSetting(key);
    if (value) return value;
  }
  return fallback;
}

async function loadSignatureSettings() {
  const [
    legalName,
    legalTitle,
    accountantName,
    accountantTitle,
    accountantLicense,
    reviewerName,
    reviewerTitle,
    reviewerLicense,
    defaultEnabled,
  ] = await Promise.all([
    getSettingFirst(SIGNATURE_SETTINGS.legalName, ''),
    getSettingFirst(SIGNATURE_SETTINGS.legalTitle, 'Representante Legal'),
    getSettingFirst(SIGNATURE_SETTINGS.accountantName, ''),
    getSettingFirst(SIGNATURE_SETTINGS.accountantTitle, 'Contador'),
    getSettingFirst(SIGNATURE_SETTINGS.accountantLicense, ''),
    getSettingFirst(SIGNATURE_SETTINGS.reviewerName, ''),
    getSettingFirst(SIGNATURE_SETTINGS.reviewerTitle, 'Revisor Fiscal'),
    getSettingFirst(SIGNATURE_SETTINGS.reviewerLicense, ''),
    getSettingFirst(SIGNATURE_SETTINGS.defaultEnabled, '0'),
  ]);
  return {
    legalName,
    legalTitle,
    accountantName,
    accountantTitle,
    accountantLicense,
    reviewerName,
    reviewerTitle,
    reviewerLicense,
    defaultEnabled: String(defaultEnabled).trim() === '1' || String(defaultEnabled).toLowerCase() === 'true',
  };
}

async function saveSignatureSettingsFromForm() {
  if (!can('canWrite')) return showToast('Sin permisos para actualizar firmas', 'error');
  try {
    const payload = [
      [SIGNATURE_SETTINGS.legalName[0], getInputVal('sig-legal-name').trim()],
      [SIGNATURE_SETTINGS.legalTitle[0], getInputVal('sig-legal-title').trim() || 'Representante Legal'],
      [SIGNATURE_SETTINGS.accountantName[0], getInputVal('sig-acc-name').trim()],
      [SIGNATURE_SETTINGS.accountantTitle[0], getInputVal('sig-acc-title').trim() || 'Contador'],
      [SIGNATURE_SETTINGS.accountantLicense[0], getInputVal('sig-acc-license').trim()],
      [SIGNATURE_SETTINGS.reviewerName[0], getInputVal('sig-rev-name').trim()],
      [SIGNATURE_SETTINGS.reviewerTitle[0], getInputVal('sig-rev-title').trim() || 'Revisor Fiscal'],
      [SIGNATURE_SETTINGS.reviewerLicense[0], getInputVal('sig-rev-license').trim()],
      [SIGNATURE_SETTINGS.defaultEnabled[0], getCheckVal('sig-default-enabled') ? '1' : '0'],
    ];
    await Promise.all(payload.map(([k, v]) => API.setSetting(k, v)));
    showToast('Firmas actualizadas correctamente', 'success');
  } catch (err) {
    showToast(err.message || 'No se pudieron guardar las firmas', 'error');
  }
}

async function renderConfiguracion(c) {
  c.innerHTML = `<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando configuración...</div>`;
  try {
    const [settings, signatureValues, terceros, branches, warehouses, users] = await Promise.all([
      pb.listAll('settings', { sort: 'key' }),
      loadSignatureSettings(),
      pb.listAll('third_parties', { sort: 'name' }),
      pb.listAll('branches', { sort: 'code', ignoreBranch: true }),
      pb.listAll('warehouses', { sort: 'name' }),
      pb.listAll('users', { sort: 'name' }),
    ]);
    const byKey = Object.fromEntries(settings.map((row) => [String(row.key || ''), row]));
    const canEdit = can('canWrite');

    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="text-lg font-bold" style="color:#0D2137">Configuración General</h3>
          ${((window as any).gravyInfoTip || (() => ''))({
            title: 'Configuración General',
            whatIs: 'Parámetros globales de la empresa almacenados en settings.',
            purpose: 'Definir datos del emisor DIAN, precisión decimal, logos y comportamiento base del sistema.',
          })}
        </div>
        ${canEdit ? '<button class="btn btn-primary" id="btn-save-config"><i class="fas fa-floppy-disk"></i> Guardar cambios</button>' : ''}
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        <div class="xl:col-span-2 bg-white rounded-2xl border p-5" style="border-color:#F0F0F0">
          <h4 class="font-bold mb-4" style="color:#0D2137">Datos generales</h4>
          
          <div class="form-group mb-4">
            <label class="form-label font-semibold" style="color:#7C3AED"><i class="fas fa-link mr-1"></i> Vincular a un Tercero de la Base de Datos</label>
            <div id="cfg-third-search-wrap" class="relative">
              <input
                id="cfg-third-search"
                class="form-input font-semibold"
                autocomplete="off"
                placeholder="Buscar por NIT o Nombre para rellenar datos..."
                ${canEdit ? '' : 'disabled'}>
              <input id="cfg-third" type="hidden" value="${esc(byKey['company_third_party_id']?.value || '')}">
              <div id="cfg-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
            </div>
            <p class="text-xs mt-1" style="color:#9CA3AF">Si selecciona un tercero, la DIAN leerá los datos del emisor de esta ficha. Los campos de texto a continuación se autocompletarán.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${CONFIG_FIELDS.map((field) => `
              <div class="form-group ${field.key === 'company_address' ? 'md:col-span-2' : ''}">
                <label class="form-label">${esc(field.label)}</label>
                <input
                  id="cfg-${esc(field.key)}"
                  type="${esc(field.type || 'text')}"
                  class="form-input"
                  placeholder="${esc(field.placeholder)}"
                  value="${esc(byKey[field.key]?.value || '')}"
                  ${canEdit ? '' : 'readonly'}>
              </div>`).join('')}
            <div class="form-group md:col-span-2">
              <label class="form-label font-semibold" style="color:#0D2137"><i class="fas fa-calculator mr-1" style="color:#7C3AED"></i> Cantidad de Decimales</label>
              <select id="cfg-decimal_places" class="form-input" ${canEdit ? '' : 'disabled'}>
                <option value="0" ${String(byKey['decimal_places']?.value || '2') === '0' ? 'selected' : ''}>0 decimales (ej: $ 1.000)</option>
                <option value="1" ${String(byKey['decimal_places']?.value || '2') === '1' ? 'selected' : ''}>1 decimal (ej: $ 1.000,5)</option>
                <option value="2" ${String(byKey['decimal_places']?.value || '2') === '2' ? 'selected' : ''}>2 decimales (ej: $ 1.000,50)</option>
                <option value="3" ${String(byKey['decimal_places']?.value || '2') === '3' ? 'selected' : ''}>3 decimales (ej: $ 1.000,500)</option>
                <option value="4" ${String(byKey['decimal_places']?.value || '2') === '4' ? 'selected' : ''}>4 decimales (ej: $ 1.000,5000)</option>
              </select>
              <p class="text-xs mt-1" style="color:#9CA3AF">Determina la precisión decimal para la visualización y reportes en todos los módulos.</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-2xl border p-5" style="border-color:#F0F0F0">
          <h4 class="font-bold mb-3" style="color:#0D2137">Logo de la Empresa</h4>
          <div class="space-y-3 text-sm">
            <div id="cfg-logo-preview-wrap" class="flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-4 gap-2 mb-2 text-center" style="border-color:#E5E7EB; min-height:140px; background:#FAFAFA">
              ${byKey['company_logo']?.value 
                ? `<img id="cfg-logo-preview" src="data:image/png;base64,${byKey['company_logo'].value}" style="max-height:90px; max-width:180px; object-fit:contain" />` 
                : `<i class="fas fa-image text-3xl text-gray-300"></i><span class="text-xs text-gray-400">Sin logotipo comercial</span>`}
            </div>
            ${canEdit ? `
              <div class="flex flex-col gap-2">
                <input id="cfg-logo-file" type="file" accept="image/png, image/jpeg, image/jpg" class="hidden">
                <button type="button" class="btn btn-outline btn-sm w-full" onclick="document.getElementById('cfg-logo-file').click()"><i class="fas fa-upload mr-1"></i> Seleccionar Imagen</button>
                <button type="button" class="btn btn-danger btn-sm w-full ${byKey['company_logo']?.value ? '' : 'hidden'}" id="btn-delete-logo"><i class="fas fa-trash-can mr-1"></i> Eliminar Logo</button>
              </div>
            ` : ''}
            <p class="text-[11px] leading-relaxed" style="color:#9CA3AF">Se recomienda una imagen PNG transparente (escala 3:1) no mayor a 200KB.</p>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl border p-5 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div class="flex items-center gap-1.5">
            <h4 class="font-bold" style="color:#0D2137">Firmas para Reportes</h4>
            ${((window as any).gravyInfoTip || (() => ''))({
              title: 'Firmas en Estados Financieros',
              normative: 'Ley 43 de 1990 · Art. 37-38 Ley 222/95',
              whatIs: 'Configuración de Representante Legal, Contador y Revisor Fiscal para reportes financieros.',
              purpose: 'Imprimir automáticamente las firmas y tarjetas profesionales en Balances y Estados de Resultados.',
            })}
          </div>
          ${canEdit ? '<button class="btn btn-secondary btn-sm" id="btn-save-signatures"><i class="fas fa-signature"></i> Guardar firmas</button>' : ''}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="form-group md:col-span-2">
            <label class="inline-flex items-center gap-2 text-sm" style="color:#374151">
              <input id="sig-default-enabled" type="checkbox" ${signatureValues.defaultEnabled ? 'checked' : ''} ${canEdit ? '' : 'disabled'}>
              Activar "Mostrar firmas" por defecto en Balance de Prueba
            </label>
          </div>
          <div class="form-group md:col-span-2">
            <label class="form-label">Representante legal - Nombre</label>
            <input id="sig-legal-name" class="form-input" value="${esc(signatureValues.legalName || '')}" placeholder="Nombre completo" ${canEdit ? '' : 'readonly'}>
          </div>
          <div class="form-group md:col-span-2">
            <label class="form-label">Representante legal - Cargo</label>
            <input id="sig-legal-title" class="form-input" value="${esc(signatureValues.legalTitle || 'Representante Legal')}" placeholder="Representante Legal" ${canEdit ? '' : 'readonly'}>
          </div>

          <div class="form-group">
            <label class="form-label">Contador - Nombre</label>
            <input id="sig-acc-name" class="form-input" value="${esc(signatureValues.accountantName || '')}" placeholder="Nombre completo" ${canEdit ? '' : 'readonly'}>
          </div>
          <div class="form-group">
            <label class="form-label">Contador - Cargo</label>
            <input id="sig-acc-title" class="form-input" value="${esc(signatureValues.accountantTitle || 'Contador')}" placeholder="Contador" ${canEdit ? '' : 'readonly'}>
          </div>
          <div class="form-group md:col-span-2">
            <label class="form-label">Contador - Matrícula profesional (opcional)</label>
            <input id="sig-acc-license" class="form-input" value="${esc(signatureValues.accountantLicense || '')}" placeholder="TP 123456-T" ${canEdit ? '' : 'readonly'}>
          </div>

          <div class="form-group">
            <label class="form-label">Revisor fiscal - Nombre</label>
            <input id="sig-rev-name" class="form-input" value="${esc(signatureValues.reviewerName || '')}" placeholder="Nombre completo" ${canEdit ? '' : 'readonly'}>
          </div>
          <div class="form-group">
            <label class="form-label">Revisor fiscal - Cargo</label>
            <input id="sig-rev-title" class="form-input" value="${esc(signatureValues.reviewerTitle || 'Revisor Fiscal')}" placeholder="Revisor Fiscal" ${canEdit ? '' : 'readonly'}>
          </div>
          <div class="form-group md:col-span-2">
            <label class="form-label">Revisor fiscal - Matrícula profesional (opcional)</label>
            <input id="sig-rev-license" class="form-input" value="${esc(signatureValues.reviewerLicense || '')}" placeholder="TP 654321-T" ${canEdit ? '' : 'readonly'}>
          </div>
        </div>
      </div>

      <!-- SECCIÓN DIAN / FACTURACIÓN ELECTRÓNICA -->
      <div class="bg-white rounded-2xl border p-5 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div class="flex items-center gap-1.5">
            <h4 class="font-bold" style="color:#0D2137">Facturación Electrónica</h4>
            ${((window as any).gravyInfoTip || (() => ''))({
              title: 'Integración DIAN (UBL 2.1)',
              normative: 'Res. DIAN 000165/2023 · UBL 2.1',
              whatIs: 'Selección del método de transmisión electrónica hacia la DIAN.',
              purpose: 'Conectar Gravy con el servicio Cloud DIAN o software propio.',
            })}
          </div>
          ${canEdit ? '<button class="btn btn-secondary btn-sm" id="btn-save-dian"><i class="fas fa-server mr-1"></i> Guardar configuración Facturación</button>' : ''}
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="form-group md:col-span-2">
            <label class="form-label">Método de Integración</label>
            <select id="einvoice-method" class="form-input" ${canEdit ? '' : 'disabled'}>
              <option value="matias" ${byKey['einvoice_method']?.value === 'matias' || (!byKey['einvoice_method']?.value && byKey['einvoice_method']?.value !== 'facturatech' && byKey['einvoice_method']?.value !== 'dian') ? 'selected' : ''}>Servicio Cloud DIAN (UBL 2.1)</option>
              <option value="facturatech" style="display:none" ${byKey['einvoice_method']?.value === 'facturatech' ? 'selected' : ''}>Proveedor Tecnológico Integrado (Legado)</option>
              <option value="dian" ${byKey['einvoice_method']?.value === 'dian' ? 'selected' : ''}>Directo DIAN (Software Propio / En desarrollo)</option>
            </select>
          </div>

          <!-- CONTENEDOR MATIAS API -->
          <div class="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-3" id="matias-fields-container" style="${(byKey['einvoice_method']?.value === 'matias' || (!byKey['einvoice_method']?.value && byKey['einvoice_method']?.value !== 'facturatech' && byKey['einvoice_method']?.value !== 'dian')) ? '' : 'display:none'}">
            <div class="form-group">
              <label class="form-label">Ambiente de Emisión Electrónica DIAN</label>
              <select id="matias-environment" class="form-input" ${canEdit ? '' : 'disabled'}>
                <option value="sandbox" ${byKey['matias_environment']?.value === 'sandbox' || !byKey['matias_environment']?.value ? 'selected' : ''}>Ambiente de Pruebas (Sandbox Gratuito)</option>
                <option value="production" ${byKey['matias_environment']?.value === 'production' ? 'selected' : ''}>Ambiente de Producción DIAN</option>
              </select>
              <p class="text-xs mt-1" style="color:#6B7280">En Sandbox puede realizar pruebas de habilitación y emisión UBL 2.1 sin validez fiscal.</p>
            </div>

            <div class="form-group">
              <label class="form-label">Client UUID (Casas de Software / Multi-tenant)</label>
              <input id="matias-client-uuid" class="form-input" value="${esc(byKey['matias_client_uuid']?.value || '')}" placeholder="Opcional: UUID de la empresa si opera como software house" ${canEdit ? '' : 'readonly'}>
              <p class="text-xs mt-1" style="color:#9CA3AF">Dejar en blanco si el token corresponde directamente a la empresa emisora.</p>
            </div>

            <div class="form-group md:col-span-2">
              <div class="flex justify-between items-center mb-1">
                <label class="form-label mb-0">Token de Autenticación (Bearer Token)</label>
                <button type="button" id="btn-toggle-matias-token" class="text-xs text-blue-600 hover:underline">
                  <i class="fas fa-eye mr-1"></i>Ver / Ocultar
                </button>
              </div>
              <input id="matias-api-token" type="password" class="form-input font-mono text-xs" value="${esc(byKey['matias_api_token']?.value || '')}" placeholder="Pegue aquí el Bearer Token de integración DIAN" ${canEdit ? '' : 'readonly'}>
              <div class="flex flex-wrap items-center justify-between gap-2 mt-2">
                <p class="text-xs" style="color:#9CA3AF">Token generado para emisión de facturas y eventos RADIAN UBL 2.1.</p>
                <div class="flex flex-wrap gap-2">
                  <button type="button" class="btn btn-outline btn-sm text-xs" id="btn-test-matias">
                    <i class="fas fa-plug mr-1"></i> Probar Conexión DIAN
                  </button>
                  <button type="button" class="btn btn-primary btn-sm text-xs" id="btn-sync-resolutions-matias" title="Descarga prefijos y números de resolución configurados ante la DIAN">
                    <i class="fas fa-sync-alt mr-1"></i> Sincronizar Resoluciones DIAN
                  </button>
                </div>
              </div>
              <div id="matias-test-result" class="mt-2 text-xs hidden"></div>
            </div>
          </div>

          <!-- RESPONSABLE DE RECEPCIÓN DIAN / EVENTOS RADIAN -->
          <div class="md:col-span-2 p-4 rounded-xl border border-violet-200 bg-violet-50/50 space-y-3" id="radian-responsible-container">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center text-violet-700">
                  <i class="fas fa-user-shield text-sm"></i>
                </div>
                <div>
                  <h5 class="font-bold text-slate-800 text-sm">Responsable de Recepción DIAN / Eventos RADIAN</h5>
                  <p class="text-xs text-slate-500">Persona natural autorizada por la empresa para certificar acuses de recibo y recibo de bienes (Res. DIAN 000085 de 2022).</p>
                </div>
              </div>
              <button type="button" id="btn-autofill-radian-resp" class="btn btn-outline btn-sm text-xs border-violet-300 text-violet-700 hover:bg-violet-100">
                <i class="fas fa-wand-magic-sparkles mr-1"></i> Usar datos de la empresa
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div class="form-group">
                <label class="form-label text-xs">Cédula de Ciudadanía (DNI) *</label>
                <input id="radian-resp-dni" class="form-input text-xs" value="${esc(byKey['radian_responsible_dni']?.value || '')}" placeholder="Ej: 1130636393" ${canEdit ? '' : 'readonly'}>
              </div>
              <div class="form-group">
                <label class="form-label text-xs">Nombres *</label>
                <input id="radian-resp-first-name" class="form-input text-xs" value="${esc(byKey['radian_responsible_first_name']?.value || '')}" placeholder="Ej: Julian" ${canEdit ? '' : 'readonly'}>
              </div>
              <div class="form-group">
                <label class="form-label text-xs">Apellidos *</label>
                <input id="radian-resp-last-name" class="form-input text-xs" value="${esc(byKey['radian_responsible_last_name']?.value || '')}" placeholder="Ej: Espinosa Arrubla" ${canEdit ? '' : 'readonly'}>
              </div>
              <div class="form-group">
                <label class="form-label text-xs">Cargo u Ocupación</label>
                <input id="radian-resp-job-title" class="form-input text-xs" value="${esc(byKey['radian_responsible_job_title']?.value || 'Representante Legal / Contador')}" placeholder="Ej: Contador General / Compras" ${canEdit ? '' : 'readonly'}>
              </div>
              <div class="form-group">
                <label class="form-label text-xs">Área o Departamento</label>
                <input id="radian-resp-department" class="form-input text-xs" value="${esc(byKey['radian_responsible_department']?.value || 'Contabilidad')}" placeholder="Ej: Contabilidad / Tesorería" ${canEdit ? '' : 'readonly'}>
              </div>
              <div class="form-group">
                <label class="form-label text-xs">Correo Electrónico</label>
                <input id="radian-resp-email" type="email" class="form-input text-xs" value="${esc(byKey['radian_responsible_email']?.value || '')}" placeholder="Ej: julian_piano@hotmail.com" ${canEdit ? '' : 'readonly'}>
              </div>
            </div>
          </div>

          <!-- CONTENEDOR DIRECTO DIAN -->
          <div class="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-3" id="dian-fields-container" style="${byKey['einvoice_method']?.value === 'dian' ? '' : 'display:none'}">
            <div class="form-group">
              <label class="form-label">Ambiente de Destino</label>
              <select id="dian-environment" class="form-input" ${canEdit ? '' : 'disabled'}>
                <option value="2" ${byKey['dian_environment']?.value === '2' ? 'selected' : ''}>Ambiente de Pruebas / Habilitación</option>
                <option value="1" ${byKey['dian_environment']?.value === '1' ? 'selected' : ''}>Ambiente de Producción</option>
              </select>
            </div>
            
            <div class="form-group">
              <label class="form-label">NIT del Facturador (sin dígito de verificación)</label>
              <input id="dian-nit" class="form-input" value="${esc(byKey['dian_nit']?.value || '')}" placeholder="Ej: 900123456" ${canEdit ? '' : 'readonly'}>
            </div>
            
            <div class="form-group md:col-span-2">
              <label class="form-label">Clave Técnica (DIAN)</label>
              <input id="dian-cltec" class="form-input" value="${esc(byKey['dian_cltec']?.value || '')}" placeholder="Ingrese la clave técnica entregada por la DIAN" ${canEdit ? '' : 'readonly'}>
            </div>
            
            <div class="form-group">
              <label class="form-label">ID del Software Autorizado (Software ID)</label>
              <input id="dian-software-id" class="form-input" value="${esc(byKey['dian_software_id']?.value || '')}" placeholder="UUID del software en el portal DIAN" ${canEdit ? '' : 'readonly'}>
            </div>
            
            <div class="form-group">
              <label class="form-label">PIN del Software</label>
              <input id="dian-software-pin" class="form-input" value="${esc(byKey['dian_software_pin']?.value || '')}" placeholder="Ej: 12345" ${canEdit ? '' : 'readonly'}>
            </div>
            
            <div class="form-group">
              <div class="flex justify-between items-center mb-1">
                <label class="form-label mb-0">Certificado Digital (.p12 / .pfx)</label>
                <span id="dian-cert-status-indicator">
                  ${byKey['dian_certificate_base64']?.value 
                    ? '<span class="text-xs font-semibold px-2 py-0.5 rounded bg-green-100 text-green-700"><i class="fas fa-check-circle mr-1"></i>Certificado Cargado</span>' 
                    : '<span class="text-xs font-semibold px-2 py-0.5 rounded bg-yellow-100 text-yellow-700"><i class="fas fa-circle-exclamation mr-1"></i>Modo Simulado</span>'}
                </span>
              </div>
              <input id="dian-cert-file" type="file" accept=".p12,.pfx" class="form-input" ${canEdit ? '' : 'disabled'}>
              <p class="text-xs mt-1" style="color:#9CA3AF">Cargue su archivo de firma digital (.p12/.pfx). Si no se carga ninguno, operará en modo simulación.</p>
            </div>
            
            <div class="form-group">
              <label class="form-label">Contraseña del Certificado</label>
              <input id="dian-cert-pass" type="password" class="form-input" value="${esc(byKey['dian_certificate_password']?.value || '')}" placeholder="Contraseña de la firma digital" ${canEdit ? '' : 'readonly'}>
            </div>
          </div>

          <!-- CONTENEDOR FACTURATECH -->
          <div class="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-3" id="ftech-fields-container" style="${byKey['einvoice_method']?.value === 'facturatech' ? '' : 'display:none'}">
            <div class="form-group">
              <label class="form-label">Ambiente de Integración (Legado)</label>
              <select id="ftech-environment" class="form-input" ${canEdit ? '' : 'disabled'}>
                <option value="2" ${byKey['ftech_environment']?.value === '2' ? 'selected' : ''}>Ambiente de Pruebas / Habilitación</option>
                <option value="1" ${byKey['ftech_environment']?.value === '1' ? 'selected' : ''}>Ambiente de Producción</option>
              </select>
            </div>
            
            <div class="form-group">
              <label class="form-label">Usuario Web Service (NIT del Facturador)</label>
              <input id="ftech-username" class="form-input" value="${esc(byKey['ftech_username']?.value || '')}" placeholder="NIT del Facturador" ${canEdit ? '' : 'readonly'}>
            </div>
            
            <div class="form-group md:col-span-2">
              <label class="form-label">Contraseña Web Service</label>
              <input id="ftech-password" type="password" class="form-input" value="${esc(byKey['ftech_password']?.value || '')}" placeholder="Contraseña Web Service provista por soporte técnico" ${canEdit ? '' : 'readonly'}>
              <p class="text-xs mt-1" style="color:#9CA3AF">Ingrese la contraseña exclusiva para consumo de webservice. Si se deja vacía, funcionará en modo simulación.</p>
            </div>
          </div>

          <!-- PERSONALIZACIÓN DE FACTURA PDF -->
          <div class="md:col-span-2 grid grid-cols-1 gap-3 mt-3 border-t pt-3" style="border-color:#F0F0F0">
            <h5 class="font-bold text-sm" style="color:#0D2137">Personalización de Factura PDF (Carta Estándar)</h5>
            
            <div class="form-group">
              <label class="form-label">Texto de Encabezado (Obligaciones Fiscales - use \n para saltos de línea)</label>
              <textarea id="invoice-header-text" class="form-input h-20" ${canEdit ? '' : 'readonly'} placeholder="Ej: Actividad Económica Principal 6201\nNo somos Gran Contribuyente">${esc(byKey['invoice_header_text']?.value || '')}</textarea>
            </div>

            <div class="form-group">
              <label class="form-label">Texto de Pie de Página (Normativas legales, resoluciones, observaciones)</label>
              <textarea id="invoice-footer-text" class="form-input h-20" ${canEdit ? '' : 'readonly'} placeholder="Ej: Este documento es la representación gráfica de una Factura Electrónica...">${esc(byKey['invoice_footer_text']?.value || '')}</textarea>
            </div>
          </div>
        </div>
      </div>

      <!-- SECCIÓN SMTP -->
      <div class="bg-white rounded-2xl border p-5 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h4 class="font-bold" style="color:#0D2137"><i class="fas fa-envelope mr-2" style="color:#7C3AED"></i>Servidor de Correo (SMTP)</h4>
            <p class="text-sm" style="color:#6B7280">Configura las credenciales de correo de la empresa para el envío de notificaciones y facturación.</p>
          </div>
          ${canEdit ? '<button class="btn btn-secondary btn-sm" id="btn-save-smtp"><i class="fas fa-floppy-disk mr-1"></i> Guardar configuración SMTP</button>' : ''}
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="form-group md:col-span-2">
            <label class="inline-flex items-center gap-2 text-sm" style="color:#374151">
              <input id="smtp-enabled" type="checkbox" ${byKey['smtp_enabled']?.value === '1' ? 'checked' : ''} ${canEdit ? '' : 'disabled'}>
              Activar envío de correos por servidor SMTP propio
            </label>
          </div>
          
          <div class="form-group">
            <label class="form-label">Servidor SMTP (Host)</label>
            <input id="smtp-host" class="form-input" value="${esc(byKey['smtp_host']?.value || '')}" placeholder="Ej: smtp.gmail.com" ${canEdit ? '' : 'readonly'}>
          </div>
          
          <div class="form-group">
            <label class="form-label">Puerto</label>
            <input id="smtp-port" type="number" class="form-input" value="${esc(byKey['smtp_port']?.value || '465')}" placeholder="Ej: 465 o 587" ${canEdit ? '' : 'readonly'}>
          </div>
          
          <div class="form-group">
            <label class="form-label">Usuario SMTP / Correo Remitente</label>
            <input id="smtp-username" type="email" class="form-input" value="${esc(byKey['smtp_username']?.value || '')}" placeholder="Ej: tu_correo@gmail.com" ${canEdit ? '' : 'readonly'}>
          </div>
          
          <div class="form-group">
            <label class="form-label">Contraseña SMTP / Clave de Aplicación</label>
            <input id="smtp-password" type="password" class="form-input" value="${esc(byKey['smtp_password']?.value || '')}" placeholder="Contraseña o clave de aplicación" ${canEdit ? '' : 'readonly'}>
          </div>

          <div class="form-group">
            <label class="form-label">Nombre del Remitente</label>
            <input id="smtp-sender-name" class="form-input" value="${esc(byKey['smtp_sender_name']?.value || '')}" placeholder="Ej: C.R LOS GERANIOS 2" ${canEdit ? '' : 'readonly'}>
          </div>

          <div class="form-group">
            <label class="form-label">Dirección del Remitente (Opcional)</label>
            <input id="smtp-sender-address" type="email" class="form-input" value="${esc(byKey['smtp_sender_address']?.value || '')}" placeholder="Ej: remitente@empresa.com" ${canEdit ? '' : 'readonly'}>
          </div>

          <!-- SUBPANEL IMAP BUZÓN TRIBUTARIO (RECEPCIÓN DE FACTURAS) -->
          <div class="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 border-t pt-4" style="border-color:#F0F0F0">
            <div class="md:col-span-2 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h5 class="font-bold text-sm" style="color:#0D2137"><i class="fas fa-inbox mr-1.5" style="color:#7C3AED"></i> Buzón de Recepción de Facturas (IMAP - RADIAN)</h5>
                <p class="text-xs" style="color:#6B7280">Configura la lectura del correo registrado en el RUT para sincronizar automáticamente facturas de proveedores.</p>
              </div>
              <button type="button" class="btn btn-outline btn-sm text-xs" id="btn-copy-smtp-to-imap" title="Copia el host, usuario y clave desde la configuración SMTP si son el mismo correo">
                <i class="fas fa-copy mr-1"></i> Copiar desde SMTP
              </button>
            </div>

            <div class="form-group md:col-span-2">
              <label class="inline-flex items-center gap-2 text-sm" style="color:#374151">
                <input id="imap-enabled" type="checkbox" ${byKey['imap_enabled']?.value === '1' ? 'checked' : ''} ${canEdit ? '' : 'disabled'}>
                Activar lectura automática del buzón de facturación electrónica
              </label>
            </div>

            <div class="form-group">
              <label class="form-label">Servidor IMAP (Host)</label>
              <input id="imap-host" class="form-input" value="${esc(byKey['imap_host']?.value || '')}" placeholder="Ej: imap.gmail.com o mail.miempresa.com" ${canEdit ? '' : 'readonly'}>
            </div>

            <div class="form-group">
              <label class="form-label">Puerto IMAP</label>
              <input id="imap-port" type="number" class="form-input" value="${esc(byKey['imap_port']?.value || '993')}" placeholder="Ej: 993 (SSL)" ${canEdit ? '' : 'readonly'}>
            </div>

            <div class="form-group">
              <label class="form-label">Usuario / Correo del Buzón</label>
              <input id="imap-username" type="email" class="form-input" value="${esc(byKey['imap_username']?.value || '')}" placeholder="Ej: facturacion@miempresa.com" ${canEdit ? '' : 'readonly'}>
            </div>

            <div class="form-group">
              <label class="form-label">Contraseña IMAP / Clave de Aplicación</label>
              <input id="imap-password" type="password" class="form-input" value="${esc(byKey['imap_password']?.value || '')}" placeholder="Contraseña o clave de aplicación" ${canEdit ? '' : 'readonly'}>
            </div>

            <div class="form-group md:col-span-2 flex flex-wrap items-center justify-between gap-2">
              <label class="inline-flex items-center gap-2 text-xs" style="color:#4B5563">
                <input id="imap-tls" type="checkbox" ${byKey['imap_tls']?.value !== '0' ? 'checked' : ''} ${canEdit ? '' : 'disabled'}>
                Conexión segura SSL/TLS (Recomendado activado)
              </label>
              <button type="button" class="btn btn-outline btn-sm text-xs" id="btn-test-imap">
                <i class="fas fa-envelope-circle-check mr-1"></i> Probar Conexión al Buzón IMAP
              </button>
            </div>
            <div id="imap-test-result" class="md:col-span-2 text-xs hidden"></div>
          </div>
        </div>
      </div>

      <!-- SECCIÓN TIENDA VIRTUAL (E-COMMERCE & CATÁLOGO MAKAO) -->
      <div class="bg-white rounded-2xl border p-5 mb-4 shadow-sm" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4 border-b pb-3" style="border-color:#F3F4F6">
          <div>
            <div class="flex items-center gap-2">
              <span class="w-8 h-8 rounded-lg flex items-center justify-center text-white" style="background:linear-gradient(135deg, #3D68A8, #07BCEB)">
                <i class="fas fa-store"></i>
              </span>
              <h4 class="font-bold text-base" style="color:#0D2137">Tienda Virtual & Catálogo Makao</h4>
            </div>
            <p class="text-xs text-gray-500 mt-1">Configura la identidad gráfica de alta gama (estilo Makao), el motor de colores reactivo, existencias de bodega y sincronización con facturación.</p>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <button type="button" class="btn btn-outline btn-sm" id="btn-open-store-tab" title="Abrir tienda en nueva pestaña">
              <i class="fas fa-arrow-up-right-from-square mr-1" style="color:#07BCEB"></i> Abrir Catálogo
            </button>
            ${canEdit ? `
              <button type="button" class="btn btn-outline btn-sm" id="btn-sync-billing-to-store" style="border-color:#3D68A8; color:#3D68A8;" title="Copia Nombre, Teléfono y Logo desde los datos de facturación">
                <i class="fas fa-wand-magic-sparkles mr-1"></i> Sincronizar desde Facturación
              </button>
              <button class="btn btn-primary btn-sm" id="btn-save-ecommerce">
                <i class="fas fa-floppy-disk mr-1"></i> Guardar ajustes tienda
              </button>
            ` : ''}
          </div>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 text-sm">
          <!-- SUBPANEL 1: IDENTIDAD VISUAL Y ESTILOS GRÁFICOS (MAKAO DESIGN SYSTEM) -->
          <div class="p-4 rounded-xl border bg-slate-50/50 space-y-3" style="border-color:#E2E8F0">
            <div class="flex items-center justify-between border-b pb-2" style="border-color:#E2E8F0">
              <h5 class="font-bold text-xs uppercase tracking-wider flex items-center gap-2" style="color:#1E3A8A">
                <i class="fas fa-palette" style="color:#3D68A8"></i> Identidad Gráfica & Estilo
              </h5>
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">Diseño Makao</span>
            </div>

            <!-- Selector de Color de Acento -->
            <div class="form-group">
              <label class="form-label font-semibold text-xs text-gray-700">Color de Marca / Acento Primario</label>
              <div class="flex items-center gap-3">
                <input type="color" id="cfg-ecommerce-accent-color" value="${esc(byKey['ecommerce_accent_color']?.value || '#3D68A8')}" class="w-10 h-10 p-1 rounded-lg border cursor-pointer bg-white" style="border-color:#CBD5E1">
                <input id="cfg-ecommerce-accent-hex" class="form-input w-28 font-mono text-xs font-bold uppercase" value="${esc(byKey['ecommerce_accent_color']?.value || '#3D68A8')}" placeholder="#3D68A8" ${canEdit ? '' : 'readonly'}>
                <div id="cfg-accent-badge-preview" class="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-white font-bold text-xs shadow-sm transition-all" style="background:${esc(byKey['ecommerce_accent_color']?.value || '#3D68A8')}">
                  <i class="fas fa-eye"></i> Vista Previa Botones
                </div>
              </div>
              <p class="text-[11px] text-gray-500 mt-1">El sistema calculará automáticamente las tonalidades claras, hover, sombras y fondos de botones.</p>
            </div>

            <!-- Título Hero y Subtítulo -->
            <div class="form-group">
              <label class="form-label font-semibold text-xs text-gray-700">Mensaje de Bienvenida (Hero Banner)</label>
              <input id="cfg-ecommerce-welcome-msg" class="form-input text-xs" value="${esc(byKey['ecommerce_welcome_msg']?.value || 'Revisa nuestro catálogo y haz tu pedido de forma fácil y rápida.')}" placeholder="Ej: Bienvenidos a nuestro catálogo online" ${canEdit ? '' : 'readonly'}>
            </div>

            <div class="form-group">
              <label class="form-label font-semibold text-xs text-gray-700">Subtítulo / Descripción Comercial</label>
              <input id="cfg-ecommerce-description" class="form-input text-xs" value="${esc(byKey['ecommerce_description']?.value || 'Catálogo interactivo de productos y pedidos.')}" placeholder="Ej: Envíos a todo el país y precios de fábrica" ${canEdit ? '' : 'readonly'}>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div class="form-group">
                <label class="form-label font-semibold text-xs text-gray-700">Prefijo de Pedido</label>
                <input id="cfg-ecommerce-order-prefix" class="form-input text-xs font-mono font-bold" value="${esc(byKey['ecommerce_order_prefix']?.value || 'PED-')}" placeholder="Ej: PED- o MK-" ${canEdit ? '' : 'readonly'}>
              </div>
              <div class="form-group">
                <label class="form-label font-semibold text-xs text-gray-700">Monto Mínimo de Pedido ($)</label>
                <input id="cfg-ecommerce-min-order" type="number" min="0" step="1000" class="form-input text-xs font-bold" value="${esc(byKey['ecommerce_min_order']?.value || '0')}" placeholder="0 = Sin mínimo" ${canEdit ? '' : 'readonly'}>
              </div>
            </div>
          </div>

          <!-- SUBPANEL 2: OPERACIONES, INVENTARIO Y FACTURACIÓN -->
          <div class="p-4 rounded-xl border bg-slate-50/50 space-y-3" style="border-color:#E2E8F0">
            <div class="flex items-center justify-between border-b pb-2" style="border-color:#E2E8F0">
              <h5 class="font-bold text-xs uppercase tracking-wider flex items-center gap-2" style="color:#065F46">
                <i class="fas fa-boxes-stacked" style="color:#10B981"></i> Operación, Despacho e Inventario
              </h5>
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">Control ERP</span>
            </div>

            <div class="form-group">
              <label class="form-label font-semibold text-xs text-gray-700">Nombre Comercial en Tienda</label>
              <input id="cfg-ecommerce-store-name" class="form-input text-xs font-bold" value="${esc(byKey['ecommerce_store_name']?.value || byKey['company_name']?.value || 'GRAVY')}" placeholder="Ej: DISTRIBUCIONES GRAVY SAS" ${canEdit ? '' : 'readonly'}>
            </div>

            <div class="form-group">
              <label class="form-label font-semibold text-xs text-gray-700">Número de WhatsApp (Receptor de Pedidos)</label>
              <input id="cfg-ecommerce-whatsapp" class="form-input text-xs font-mono" value="${esc(byKey['ecommerce_whatsapp_number']?.value || byKey['company_phone']?.value || '573000000000')}" placeholder="Ej: 573001234567" ${canEdit ? '' : 'readonly'}>
              <p class="text-[11px] text-gray-500 mt-1">Con código de país (57 para Colombia), sin '+' ni espacios.</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="form-group">
                <label class="form-label font-semibold text-xs text-gray-700">Bodega de Stock</label>
                <select id="cfg-ecommerce-warehouse" class="form-input text-xs" ${canEdit ? '' : 'disabled'} style="color-scheme: light;">
                  <option value="">Consolidado Global (Todas)</option>
                  ${warehouses.map((w: any) => `<option value="${esc(w.id)}" ${byKey['ecommerce_default_warehouse_id']?.value === w.id ? 'selected' : ''}>${esc(w.name)}</option>`).join('')}
                </select>
              </div>

              <div class="form-group">
                <label class="form-label font-semibold text-xs text-gray-700">Lista de Precios</label>
                <select id="cfg-ecommerce-price-list" class="form-input text-xs" ${canEdit ? '' : 'disabled'} style="color-scheme: light;">
                  <option value="base_price" ${byKey['ecommerce_price_list']?.value === 'base_price' || !byKey['ecommerce_price_list']?.value ? 'selected' : ''}>Precio Base (General)</option>
                  <option value="precio_venta_2" ${byKey['ecommerce_price_list']?.value === 'precio_venta_2' ? 'selected' : ''}>Precio 2 (Mayorista / Alternativo)</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="form-group">
                <label class="form-label font-semibold text-xs text-gray-700">Vendedor / Usuario Responsable</label>
                <select id="cfg-ecommerce-user" class="form-input text-xs" ${canEdit ? '' : 'disabled'} style="color-scheme: light;">
                  ${users.map((u: any) => `<option value="${esc(u.id)}" ${byKey['ecommerce_default_user_id']?.value === u.id ? 'selected' : ''}>${esc(u.name || u.email)} (${esc(u.role)})</option>`).join('')}
                </select>
              </div>

              <div class="form-group">
                <label class="form-label font-semibold text-xs text-gray-700">Venta sin Existencias</label>
                <select id="cfg-ecommerce-block-out-of-stock" class="form-input text-xs" ${canEdit ? '' : 'disabled'} style="color-scheme: light;">
                  <option value="0" ${byKey['ecommerce_block_out_of_stock']?.value !== '1' ? 'selected' : ''}>Permitir pedidos sin existencias</option>
                  <option value="1" ${byKey['ecommerce_block_out_of_stock']?.value === '1' ? 'selected' : ''}>Bloquear compra si stock = 0</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label font-semibold text-xs text-gray-700">Momento de Deducción de Inventario (Kárdex)</label>
              <select id="cfg-logistics-inventory-deduct-mode" class="form-input text-xs" ${canEdit ? '' : 'disabled'} style="color-scheme: light;">
                <option value="al_facturar" ${byKey['logistics_inventory_deduct_mode']?.value !== 'al_despachar' ? 'selected' : ''}>Al Facturar (Flujo estándar DIAN - Reserva preventiva en despacho)</option>
                <option value="al_despachar" ${byKey['logistics_inventory_deduct_mode']?.value === 'al_despachar' ? 'selected' : ''}>Al Despachar / Entregar (Flujo logístico físico previo a facturación)</option>
              </select>
              <p class="text-[11px] text-gray-500 mt-1">Habilita la creación y edición de despachos sobre pedidos pendientes sin facturar.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- SECCIÓN CONECTIVIDAD MÓVIL UNIFICADA (CLOUD / LAN QR) -->
      <div class="bg-white rounded-2xl border p-5 mb-4 shadow-2xs" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="space-y-1 max-w-2xl">
            <h4 class="font-bold flex items-center gap-2" style="color:#0D2137">
              <i class="fas fa-mobile-screen-button text-violet-600 text-lg"></i>
              <span>Vinculación de Apps Móviles por Código QR (Cloud y Red Local)</span>
            </h4>
            <p class="text-sm text-gray-500">
              Conecta vendedores en ruta, conductores, cajeros POS y copropietarios PH apuntando la cámara al código QR, sin digitar direcciones IP ni mantener desarrollos separados.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="badge ${window.location.protocol === 'https:' ? 'badge-green' : 'badge-blue'} text-xs font-semibold px-2.5 py-1">
              <i class="fas ${window.location.protocol === 'https:' ? 'fa-cloud' : 'fa-network-wired'} mr-1"></i>
              ${window.location.protocol === 'https:' ? 'Sesión actual: Nube HTTPS' : 'Sesión actual: Red Local / HTTP'}
            </span>
            <button type="button" id="btn-cfg-mobile-qr" class="btn btn-primary btn-sm flex items-center gap-1.5">
              <i class="fas fa-qrcode"></i>
              <span>Abrir Código QR Móvil</span>
            </button>
          </div>
        </div>
      </div>

      <!-- SECCIÓN WHATSAPP BOT GATEWAY (OPENWA) -->
      <div class="bg-white rounded-2xl border p-5 mb-4 shadow-2xs" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h4 class="font-bold flex items-center gap-2" style="color:#0D2137">
              <i class="fab fa-whatsapp text-emerald-600 text-lg"></i>
              <span>Integración WhatsApp Bot (Envío Automático de PDF)</span>
            </h4>
            <p class="text-sm text-gray-500">Permite enviar cotizaciones, pedidos y facturas electrónicas en PDF directamente desde el servidor sin abrir WhatsApp Web.</p>
          </div>
          <div class="flex items-center gap-2">
            <span id="cfg-wa-status-badge" class="badge badge-gray text-xs font-bold px-2.5 py-1">
              <i class="fas fa-spinner fa-spin mr-1"></i> Consultando estado...
            </span>
            <button type="button" class="btn btn-outline btn-sm text-xs" id="btn-cfg-wa-refresh" title="Refrescar estado">
              <i class="fas fa-rotate"></i>
            </button>
          </div>
        </div>

        <div class="p-4 rounded-xl border bg-slate-50 flex flex-wrap items-center justify-between gap-4" style="border-color:#E2E8F0">
          <div class="space-y-1">
            <div class="text-xs font-bold text-slate-700">Estado del Microservicio WhatsApp:</div>
            <div id="cfg-wa-status-desc" class="text-xs text-slate-500">Verificando conexión con el servicio OpenWA...</div>
            <div id="cfg-wa-account-info" class="text-xs font-mono text-emerald-700 font-bold hidden"></div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="btn-cfg-wa-link" class="btn btn-primary btn-sm flex items-center gap-1.5" style="background:#059669;border-color:#047857">
              <i class="fas fa-qrcode"></i>
              <span>Vincular con Código QR</span>
            </button>
            <button type="button" id="btn-cfg-wa-logout" class="btn btn-outline btn-sm text-rose-600 border-rose-300 hover:bg-rose-50 flex items-center gap-1.5 hidden">
              <i class="fas fa-right-from-bracket"></i>
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>

        <!-- INSTRUCCIONES Y GUÍA OPERATIVA WHATSAPP -->
        <div class="mt-4 p-4 rounded-xl border border-emerald-100 bg-emerald-50/50 space-y-2">
          <div class="font-bold text-xs text-emerald-950 flex items-center gap-1.5">
            <i class="fas fa-circle-question text-emerald-600"></i>
            <span>¿Cómo funciona el proceso de mensajería y configuración vía WhatsApp?</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px] text-emerald-900">
            <div class="p-2.5 bg-white/80 rounded-lg border border-emerald-100">
              <strong class="block mb-1 text-emerald-950">1. Vinculación del Dispositivo:</strong>
              Haz clic en <em>"Vincular con Código QR"</em>. Abre WhatsApp en el celular del negocio, entra a <em>Dispositivos vinculados</em> y escanea la pantalla. El bot mantendrá la sesión activa en el servidor local.
            </div>
            <div class="p-2.5 bg-white/80 rounded-lg border border-emerald-100">
              <strong class="block mb-1 text-emerald-950">2. Revisión y Envío Humano:</strong>
              Al pulsar el botón <i class="fab fa-whatsapp text-emerald-600"></i> en Cotizaciones, Pedidos o Facturas, se abre una ventana donde podrás verificar o cambiar el teléfono destino, editar el texto, agregar notas y previsualizar el PDF antes de enviar.
            </div>
            <div class="p-2.5 bg-white/80 rounded-lg border border-emerald-100">
              <strong class="block mb-1 text-emerald-950">3. Plantillas con Variables:</strong>
              Personaliza abajo los mensajes predeterminados usando etiquetas automáticas: <code>{cliente}</code>, <code>{numero}</code>, <code>{total}</code> y <code>{empresa}</code>.
            </div>
          </div>
        </div>

        <!-- PLANTILLAS DE MENSAJES PREDETERMINADOS -->
        <div class="mt-4 pt-4 border-t border-slate-200">
          <div class="flex items-center justify-between mb-3">
            <div>
              <h5 class="font-bold text-xs text-slate-800">Plantillas de Mensajes Predeterminados</h5>
              <p class="text-[11px] text-slate-500">Estos textos aparecerán pre-llenados en la ventana de envío para cada tipo de documento.</p>
            </div>
            ${canEdit ? '<button type="button" class="btn btn-primary btn-xs" id="btn-save-wa-templates" style="background:#059669;border-color:#047857"><i class="fas fa-floppy-disk mr-1"></i> Guardar Plantillas</button>' : ''}
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold text-slate-700 flex items-center justify-between">
                <span>Cotizaciones Comerciales</span>
                <span class="badge badge-blue text-[9px]">COT</span>
              </label>
              <textarea id="cfg-wa-tpl-quote" class="form-input text-xs" rows="5" ${canEdit ? '' : 'readonly'}>${esc(byKey['whatsapp_template_quote']?.value || 'Hola *{cliente}*, te compartimos tu *Cotización Comercial {numero}* emitida por *{empresa}* por un valor total de *{total}*.\n\nQuedamos atentos a tus comentarios y a tu disposición para concretar tu pedido.')}</textarea>
            </div>

            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold text-slate-700 flex items-center justify-between">
                <span>Pedidos de Venta</span>
                <span class="badge badge-purple text-[9px]">PED</span>
              </label>
              <textarea id="cfg-wa-tpl-order" class="form-input text-xs" rows="5" ${canEdit ? '' : 'readonly'}>${esc(byKey['whatsapp_template_order']?.value || 'Hola *{cliente}*, confirmamos la recepción y registro de tu *Pedido de Venta {numero}* en *{empresa}* por un valor total de *{total}*.\n\nAdjuntamos el documento detallado para tu control y seguimiento.')}</textarea>
            </div>

            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold text-slate-700 flex items-center justify-between">
                <span>Facturas de Venta</span>
                <span class="badge badge-green text-[9px]">FE</span>
              </label>
              <textarea id="cfg-wa-tpl-invoice" class="form-input text-xs" rows="5" ${canEdit ? '' : 'readonly'}>${esc(byKey['whatsapp_template_invoice']?.value || 'Hola *{cliente}*, te adjuntamos tu *Factura Electrónica de Venta {numero}* emitida por *{empresa}* por un valor total de *{total}*.\n\n¡Agradecemos tu preferencia y confianza en nuestros servicios!')}</textarea>
            </div>
          </div>
        </div>
      </div>

      <!-- SECCIÓN MARCO LEGAL & CUMPLIMIENTO (HABEAS DATA / JURISDICCIÓN) -->
      <div class="bg-white rounded-2xl border p-5 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h4 class="font-bold" style="color:#0D2137"><i class="fas fa-scale-balanced mr-2" style="color:#7C3AED"></i>Cumplimiento Legal y Tratamiento de Datos (Ley 1581)</h4>
            <p class="text-sm" style="color:#6B7280">Canales oficiales para peticiones ARCO, domicilio contractual y régimen de despliegue.</p>
          </div>
          <div class="flex gap-2">
            <button type="button" class="btn btn-outline btn-sm" onclick="if(window.navigate) window.navigate('centro-legal');">
              <i class="fas fa-book-open mr-1"></i> Ver Centro Legal
            </button>
    $('#btn-save-wa-templates')?.addEventListener('click', async () => {
      if (!canEdit) return showToast('Sin permisos para actualizar plantillas de WhatsApp', 'error');
      try {
        const payload = [
          ['whatsapp_template_quote', getInputVal('cfg-wa-tpl-quote').trim()],
          ['whatsapp_template_order', getInputVal('cfg-wa-tpl-order').trim()],
          ['whatsapp_template_invoice', getInputVal('cfg-wa-tpl-invoice').trim()],
        ];
        await Promise.all(payload.map(([k, v]) => API.setSetting(k, v)));
        showToast('Plantillas de mensajes de WhatsApp guardadas con éxito', 'success');
      } catch (err: any) {
        showToast(err.message || 'No se pudieron guardar las plantillas de WhatsApp', 'error');
      }
    });

            ${canEdit ? '<button class="btn btn-secondary btn-sm" id="btn-save-legal-cfg"><i class="fas fa-floppy-disk mr-1"></i> Guardar Ajustes Legales</button>' : ''}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="form-group">
            <label class="form-label">Correo Notificaciones & Habeas Data (ARCO)</label>
            <input id="cfg-legal-email" type="email" class="form-input" value="${esc(byKey['legal_contact_email']?.value || 'gravy.legal@gmail.com')}" placeholder="gravy.legal@gmail.com" ${canEdit ? '' : 'readonly'}>
            <p class="text-[11px] mt-1" style="color:#9CA3AF">Buzón para requerimientos de la SIC y titulares de datos.</p>
          </div>
          <div class="form-group">
            <label class="form-label">Ciudad de Jurisdicción Contractual</label>
            <input id="cfg-legal-city" class="form-input" value="${esc(byKey['legal_jurisdiction_city']?.value || 'Cali / Valle del Cauca, Colombia')}" placeholder="Ej: Cali / Valle del Cauca, Colombia" ${canEdit ? '' : 'readonly'}>
            <p class="text-[11px] mt-1" style="color:#9CA3AF">Sede judicial fijada para los términos y controversias.</p>
          </div>
          <div class="form-group">
            <label class="form-label">Régimen de Despliegue de Servidor</label>
            <select id="cfg-deployment-mode" class="form-input" ${canEdit ? '' : 'disabled'}>
              <option value="local" ${(byKey['service_deployment_mode']?.value || 'local') === 'local' ? 'selected' : ''}>Servidor Local (Local-First On-Premise)</option>
              <option value="cloud" ${byKey['service_deployment_mode']?.value === 'cloud' ? 'selected' : ''}>Cloud SaaS Multi-Empresa (AWS Nube)</option>
            </select>
            <p class="text-[11px] mt-1" style="color:#9CA3AF">Determina las cláusulas de responsabilidad aplicables.</p>
          </div>
        </div>
      </div>

      <!-- SECCIÓN SUCURSALES -->
      <div class="bg-white rounded-2xl border p-5 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h4 class="font-bold" style="color:#0D2137"><i class="fas fa-building-user mr-2" style="color:#7C3AED"></i>Sucursales y Centros de Costo</h4>
            <p class="text-sm" style="color:#6B7280">Administra las sucursales del sistema para segmentación de contabilidad e inventarios.</p>
          </div>
          ${canEdit ? '<button type="button" class="btn btn-primary btn-sm" id="btn-cfg-new-branch"><i class="fas fa-plus mr-1"></i> Nueva Sucursal</button>' : ''}
        </div>
        <div class="overflow-x-auto rounded-xl border" style="border-color:#F3F4F6">
          <table class="data-table" id="cfg-branches-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Estado</th>
                ${canEdit ? '<th style="width: 110px">Acciones</th>' : ''}
              </tr>
            </thead>
            <tbody id="cfg-branches-tbody">
              <!-- Cargado dinámicamente -->
            </tbody>
          </table>
        </div>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden mt-4" style="border-color:#F0F0F0">
        <div class="p-4 border-b flex items-center justify-between" style="border-color:#F3F4F6">
          <h4 class="font-bold" style="color:#0D2137">Settings detectados</h4>
          <span class="text-xs" style="color:#9CA3AF">${settings.length} registro(s)</span>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table">
            <thead><tr><th>Clave</th><th>Valor</th></tr></thead>
            <tbody>
              ${settings.length ? settings.map((row) => `
                <tr>
                  <td class="font-mono text-xs">${esc(row.key || '')}</td>
                  <td>${esc(String(row.value || ''))}</td>
                </tr>`).join('') : '<tr><td colspan="2" class="text-center py-10" style="color:#9CA3AF">No hay settings registrados.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;

    // Poblar tabla de sucursales
    const bTbody = document.getElementById('cfg-branches-tbody');
    if (bTbody) {
      bTbody.innerHTML = branches.length ? branches.map(b => `
        <tr>
          <td><span class="font-mono font-semibold" style="color:#7C3AED">${esc(b.code)}</span></td>
          <td class="font-medium">${esc(b.name)}</td>
          <td>${b.active ? '<span class="badge badge-green">Activo</span>' : '<span class="badge badge-gray">Inactivo</span>'}</td>
          ${canEdit ? `
            <td>
              <div class="flex gap-2">
                <button type="button" class="btn btn-outline btn-sm" onclick="window.cfgEditBranch('${esc(b.id)}')"><i class="fas fa-pen"></i></button>
                <button type="button" class="btn btn-danger btn-sm" onclick="window.cfgToggleBranch('${esc(b.id)}', ${b.active ? 'false' : 'true'})"><i class="fas ${b.active ? 'fa-ban' : 'fa-rotate-left'}"></i></button>
              </div>
            </td>` : ''}
        </tr>`).join('') : '<tr><td colspan="4" class="text-center py-6 text-gray-400">No hay sucursales registradas.</td></tr>';
    }

    // Eventos de sucursales
    document.getElementById('btn-cfg-new-branch')?.addEventListener('click', () => {
      (window as any).cfgOpenBranchForm();
    });

    (window as any).cfgOpenBranchForm = function(row = null) {
      if (!canEdit) return showToast('No tienes permisos para gestionar sucursales', 'error');
      openModal(
        row ? 'Editar Sucursal' : 'Nueva Sucursal',
        `<div class="space-y-4 text-sm" style="color:#374151">
          <div class="form-group">
            <label class="form-label">Código de la sucursal <span style="color:#EF4444">*</span></label>
            <input id="bf-code" class="form-input" placeholder="Ej: 01" value="${esc(row?.code || '')}" ${row ? 'readonly style="background-color:#F3F4F6"' : ''}>
          </div>
          <div class="form-group">
            <label class="form-label">Nombre de la sucursal <span style="color:#EF4444">*</span></label>
            <input id="bf-name" class="form-input" placeholder="Ej: Norte / Principal" value="${esc(row?.name || '')}">
          </div>
          <div class="form-group">
            <label class="form-label">Estado</label>
            <select id="bf-active" class="form-input">
              <option value="1" ${row?.active !== false ? 'selected' : ''}>Activa</option>
              <option value="0" ${row?.active === false ? 'selected' : ''}>Inactiva</option>
            </select>
          </div>
        </div>`,
        `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
         <button class="btn btn-primary" id="btn-save-branch"><i class="fas fa-floppy-disk mr-1"></i> Guardar</button>`
      );

      document.getElementById('btn-save-branch')?.addEventListener('click', async () => {
        const code = getInputVal('bf-code').trim();
        const name = getInputVal('bf-name').trim();
        const active = getSelectVal('bf-active') === '1';

        if (!code || !name) {
          return showToast('Código y nombre son obligatorios', 'warning');
        }

        const btn = document.getElementById('btn-save-branch') as HTMLButtonElement;
        if (btn) {
          btn.disabled = true;
          btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Guardando...';
        }

        try {
          if (row?.id) {
            await pb.update('branches', row.id, { name, active });
            showToast('Sucursal actualizada correctamente', 'success');
          } else {
            // Validar duplicado
            const existing = await pb.listAll('branches', { filter: `code="${pb.escapeFilterValue(code)}"`, ignoreBranch: true });
            if (existing.length > 0) {
              throw new Error(`Ya existe una sucursal con el código ${code}`);
            }
            await pb.create('branches', { code, name, active });
            showToast('Sucursal creada correctamente', 'success');
          }
          closeModal();
          // Actualizar la pantalla
          renderConfiguracion(c);
          // Actualizar el selector global
          if (typeof (window as any).initGlobalBranchSelector === 'function') {
            await (window as any).initGlobalBranchSelector();
          }
        } catch (err: any) {
          showToast(err.message || 'No se pudo guardar la sucursal', 'error');
        } finally {
          if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-floppy-disk mr-1"></i> Guardar';
          }
        }
      });
    };

    (window as any).cfgEditBranch = async function(id: string) {
      try {
        const branch = await pb.get('branches', id);
        (window as any).cfgOpenBranchForm(branch);
      } catch (err: any) {
        showToast(err.message || 'No se pudo cargar la sucursal', 'error');
      }
    };

    (window as any).cfgToggleBranch = function(id: string, active: boolean) {
      if (!canEdit) return showToast('Sin permisos para actualizar sucursal', 'error');
      confirmDialog(
        active ? 'Reactivar sucursal' : 'Inactivar sucursal',
        active ? '¿Confirmas reactivar esta sucursal?' : '¿Confirmas inactivar esta sucursal?',
        async () => {
          try {
            await pb.update('branches', id, { active });
            showToast('Estado de sucursal actualizado', 'success');
            renderConfiguracion(c);
            if (typeof (window as any).initGlobalBranchSelector === 'function') {
              await (window as any).initGlobalBranchSelector();
            }
          } catch (err: any) {
            showToast(err.message || 'Error al cambiar estado de sucursal', 'error');
          }
        }
      );
    };

    $('#einvoice-method')?.addEventListener('change', (e) => {
      const val = (e.target as HTMLSelectElement).value;
      const matiasCont = $('#matias-fields-container');
      const dianCont = $('#dian-fields-container');
      const ftechCont = $('#ftech-fields-container');
      if (matiasCont) (matiasCont as HTMLElement).style.display = val === 'matias' ? 'grid' : 'none';
      if (dianCont) (dianCont as HTMLElement).style.display = val === 'dian' ? 'grid' : 'none';
      if (ftechCont) (ftechCont as HTMLElement).style.display = val === 'facturatech' ? 'grid' : 'none';
    });

    $('#btn-toggle-matias-token')?.addEventListener('click', () => {
      const input = $('#matias-api-token') as HTMLInputElement | null;
      if (input) {
        input.type = input.type === 'password' ? 'text' : 'password';
      }
    });

    $('#btn-test-matias')?.addEventListener('click', async () => {
      const token = (getInputVal('matias-api-token') || '').trim();
      const env = (getInputVal('matias-environment') || 'sandbox').trim();
      const clientUuid = (getInputVal('matias-client-uuid') || '').trim();
      const resDiv = $('#matias-test-result');
      if (!token) return showToast('Ingrese el token de emisión DIAN antes de probar la conexión', 'error');

      if (resDiv) {
        resDiv.classList.remove('hidden');
        resDiv.innerHTML = '<span class="text-blue-600"><i class="fas fa-spinner fa-spin mr-1"></i>Conectando con el Servicio Cloud DIAN...</span>';
      }

      try {
        const baseUrl = env === 'production' 
          ? 'https://api-v2.matias-api.com/api/ubl2.1' 
          : 'https://sandbox-api.matias-api.com/api/ubl2.1';
        
        const url = `${baseUrl}/company${clientUuid ? '?client_uuid=' + encodeURIComponent(clientUuid) : ''}`;
        const resp = await fetch(url, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        });

        if (resp.ok) {
          const data = await resp.json().catch(() => ({}));
          const companyName = data?.data?.name || data?.name || data?.company?.name || 'Empresa conectada';
          if (resDiv) {
            resDiv.innerHTML = `<span class="text-green-600 font-semibold"><i class="fas fa-check-circle mr-1"></i>¡Conexión Exitosa con el Servicio DIAN (${env.toUpperCase()})! ${companyName}</span>`;
          }
          showToast('Conexión con el Servicio DIAN exitosa', 'success');
        } else {
          const errData = await resp.json().catch(() => ({}));
          const errMsg = errData?.message || errData?.error || `Error HTTP ${resp.status}`;
          if (resDiv) {
            resDiv.innerHTML = `<span class="text-red-600 font-semibold"><i class="fas fa-circle-xmark mr-1"></i>Error de conexión: ${errMsg}</span>`;
          }
          showToast(`Error al validar token: ${errMsg}`, 'error');
        }
      } catch (e: any) {
        if (resDiv) {
          resDiv.innerHTML = `<span class="text-red-600 font-semibold"><i class="fas fa-circle-xmark mr-1"></i>Error de red: ${e.message}</span>`;
        }
        showToast(`Fallo al contactar el Servicio DIAN: ${e.message}`, 'error');
      }
    });

    $('#btn-sync-resolutions-matias')?.addEventListener('click', async () => {
      const btn = $('#btn-sync-resolutions-matias') as HTMLButtonElement | null;
      const token = (getInputVal('matias-api-token') || '').trim();
      const env = (getInputVal('matias-environment') || 'sandbox').trim();
      const clientUuid = (getInputVal('matias-client-uuid') || '').trim();

      if (!token) {
        showToast('Debes ingresar el token de emisión DIAN antes de sincronizar', 'warning');
        return;
      }

      if (btn) btn.disabled = true;
      showToast('Sincronizando resoluciones desde el Servicio DIAN...', 'info');
      try {
        const res = await pb.send('/api/dian/sync-matias-resolutions', {
          method: 'POST',
          body: {
            token: token,
            environment: env,
            client_uuid: clientUuid
          }
        });
        if (res && res.success) {
          showToast(res.message || `¡Sincronizadas ${res.count} resoluciones correctamente!`, 'success');
          const resDiv = $('#matias-test-result');
          if (resDiv) {
            resDiv.classList.remove('hidden');

            let breakdownHtml = '';
            if (res.synced && Array.isArray(res.synced) && res.synced.length > 0) {
              breakdownHtml = `
                <div class="mt-2.5 p-2 bg-white rounded-lg border border-emerald-200 shadow-2xs">
                  <div class="text-3xs font-extrabold uppercase text-emerald-800 mb-1.5 flex items-center gap-1.5">
                    <i class="fas fa-file-signature text-emerald-600"></i>
                    Resoluciones Habilitadas en DIAN:
                  </div>
                  <div class="space-y-1">
                    ${res.synced.map((s: any) => `
                      <div class="flex items-center justify-between text-2xs py-0.5 border-b border-slate-100 last:border-b-0">
                        <span class="font-bold text-slate-800">${esc(s.type)} <span class="font-mono text-blue-600 font-bold">(${esc(s.prefix)})</span></span>
                        <span class="font-mono text-slate-600">Res. ${esc(s.resolution)}</span>
                        <span class="px-1.5 py-0.2 bg-emerald-50 text-emerald-700 font-semibold rounded">${s.from} - ${s.to}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `;
            }

            resDiv.innerHTML = `
              <div class="space-y-1.5">
                <span class="text-green-600 font-semibold block">
                  <i class="fas fa-check-double mr-1"></i>Sincronización completada (${res.count} resoluciones cargadas a GRAVY).
                </span>
                ${breakdownHtml}
              </div>
            `;
          }
        } else {
          showToast(res.message || 'No se pudieron sincronizar las resoluciones', 'error');
        }
      } catch (err: any) {
        showToast(err.message || 'Error al sincronizar resoluciones', 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    });

    $('#btn-copy-smtp-to-imap')?.addEventListener('click', () => {
      const smtpHost = getInputVal('smtp-host').trim();
      const smtpUser = getInputVal('smtp-username').trim();
      const smtpPass = getInputVal('smtp-password').trim();

      let imapHost = smtpHost.replace(/^smtp\./i, 'imap.');
      if (smtpHost.includes('gmail.com')) imapHost = 'imap.gmail.com';
      else if (smtpHost.includes('outlook.com') || smtpHost.includes('office365.com')) imapHost = 'outlook.office365.com';

      setInputVal('imap-host', imapHost);
      setInputVal('imap-port', '993');
      setInputVal('imap-username', smtpUser);
      setInputVal('imap-password', smtpPass);
      const imapTlsEl = document.getElementById('imap-tls') as HTMLInputElement | null;
      if (imapTlsEl) imapTlsEl.checked = true;
      const imapEnabledEl = document.getElementById('imap-enabled') as HTMLInputElement | null;
      if (imapEnabledEl) imapEnabledEl.checked = true;

      showToast('Credenciales copiadas desde SMTP al Buzón IMAP', 'info');
    });

    $('#btn-test-imap')?.addEventListener('click', async () => {
      const host = getInputVal('imap-host').trim();
      const port = getInputVal('imap-port').trim() || '993';
      const user = getInputVal('imap-username').trim();
      const pass = getInputVal('imap-password').trim();
      const tls = (document.getElementById('imap-tls') as HTMLInputElement)?.checked ? '1' : '0';
      const resDiv = $('#imap-test-result');

      if (!host || !user || !pass) {
        return showToast('Complete Host, Usuario y Contraseña para probar el buzón IMAP', 'error');
      }

      if (resDiv) {
        resDiv.classList.remove('hidden');
        resDiv.innerHTML = '<span class="text-blue-600"><i class="fas fa-spinner fa-spin mr-1"></i>Probando conexión con el servidor IMAP...</span>';
      }

      try {
        const resp = await pb.send('/api/radian/test-imap', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ host, port, user, pass, tls })
        });
        if (resp?.success) {
          if (resDiv) {
            resDiv.innerHTML = `<span class="text-green-600 font-semibold"><i class="fas fa-check-circle mr-1"></i>¡Buzón IMAP conectado con éxito! Correos detectados: ${resp.messagesCount || 0}</span>`;
          }
          showToast('Conexión IMAP establecida correctamente', 'success');
        } else {
          throw new Error(resp?.error || 'No se pudo conectar al buzón');
        }
      } catch (e: any) {
        const errorMsg = e?.data?.error || e?.data?.message || e?.message || 'Error desconocido';
        if (resDiv) {
          resDiv.innerHTML = `<span class="text-red-600 font-semibold"><i class="fas fa-circle-xmark mr-1"></i>Error IMAP: ${errorMsg}</span>`;
        }
        showToast(`Error al conectar con el buzón: ${errorMsg}`, 'error');
      }
    });

    // Initialize Autocomplete for company third party
    const wrap = $('#cfg-third-search-wrap');
    const hidden = $('#cfg-third') as HTMLInputElement;
    const input = $('#cfg-third-search') as HTMLInputElement;
    const results = $('#cfg-third-results');
    if (wrap && hidden && input && results) {
      const paint = (query = '') => {
        const found = terceros.filter((t: any) => {
          const hay = `${t.doc_number || ''} ${t.name || ''}`.toLowerCase();
          return hay.includes(query.toLowerCase());
        }).slice(0, 30);
        
        if (!found.length) {
          results.innerHTML = '<div class="px-3 py-2 text-xs text-gray-400">Sin resultados</div>';
          return;
        }
        results.innerHTML = found.map((t: any) => `
          <button type="button" data-third-id="${esc(t.id)}" class="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 transition-colors" style="border:none;background:#fff;color:#0D2137;cursor:pointer">
            <div style="font-weight:600">${esc(t.doc_number || 'SIN DOC')}</div>
            <div style="font-size:12px;color:#6B7280">${esc(t.name || '')}</div>
          </button>
        `).join('');
      };
      
      const show = () => { paint(input.value); results.style.display = 'block'; };
      const hide = () => { results.style.display = 'none'; };
      
      const currentThird = terceros.find((t: any) => t.id === hidden.value);
      if (currentThird) {
        input.value = `${currentThird.doc_number || ''} - ${currentThird.name || ''}`;
      }
      
      input.addEventListener('focus', show);
      input.addEventListener('input', () => {
        hidden.value = '';
        paint(input.value);
        results.style.display = 'block';
      });
      
      results.addEventListener('click', (ev) => {
        const btn = (ev.target as HTMLElement).closest('[data-third-id]');
        if (!btn) return;
        const id = btn.getAttribute('data-third-id') || '';
        hidden.value = id;
        const third = terceros.find((t: any) => t.id === id);
        if (third) {
          input.value = `${third.doc_number || ''} - ${third.name || ''}`;
          
          // Auto-fill fields below
          setInputVal('cfg-company_name', third.name || '');
          setInputVal('cfg-company_nit', (third.doc_number || '') + (third.dv ? '-' + third.dv : ''));
          setInputVal('cfg-company_address', third.address || '');
          setInputVal('cfg-company_phone', third.phone || '');
          setInputVal('cfg-company_email', third.email || '');
        } else {
          input.value = '';
        }
        hide();
      });
      
      document.addEventListener('click', (ev) => {
        if (!wrap.contains(ev.target as Node)) hide();
      });
    }

    let uploadedCertBase64: string | null = null;
    const certFileInput = $('#dian-cert-file') as HTMLInputElement | null;
    certFileInput?.addEventListener('change', (e: Event) => {
      const target = e.target as HTMLInputElement;
      const file = target.files?.[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = function (evt) {
        const result = evt.target?.result as string;
        const commaIndex = result.indexOf(',');
        if (commaIndex !== -1) {
          uploadedCertBase64 = result.substring(commaIndex + 1);
          showToast('Certificado leído en memoria. Presione "Guardar configuración DIAN" para registrar.', 'info');
          const indicator = $('#dian-cert-status-indicator');
          if (indicator) {
            indicator.innerHTML = '<span class="text-xs font-semibold px-2 py-0.5 rounded bg-blue-100 text-blue-700"><i class="fas fa-spinner fa-spin mr-1"></i>Listo para guardar</span>';
          }
        }
      };
      reader.readAsDataURL(file);
    });

    // Lógica para carga de Logo Comercial de la Empresa
    let uploadedLogoBase64: string | null = null;
    let logoDeleted = false;
    const logoFileInput = $('#cfg-logo-file') as HTMLInputElement | null;
    logoFileInput?.addEventListener('change', (e: Event) => {
      const target = e.target as HTMLInputElement;
      const file = target.files?.[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = function (evt) {
        const result = evt.target?.result as string;
        const commaIndex = result.indexOf(',');
        if (commaIndex !== -1) {
          uploadedLogoBase64 = result.substring(commaIndex + 1);
          logoDeleted = false;
          
          const previewWrap = $('#cfg-logo-preview-wrap');
          if (previewWrap) {
            previewWrap.innerHTML = `<img id="cfg-logo-preview" src="${result}" style="max-height:90px; max-width:180px; object-fit:contain" />`;
          }
          
          const delBtn = $('#btn-delete-logo');
          if (delBtn) delBtn.classList.remove('hidden');
        }
      };
      reader.readAsDataURL(file);
    });

    $('#btn-delete-logo')?.addEventListener('click', () => {
      logoDeleted = true;
      uploadedLogoBase64 = null;
      
      const previewWrap = $('#cfg-logo-preview-wrap');
      if (previewWrap) {
        previewWrap.innerHTML = `<i class="fas fa-image text-3xl text-gray-300"></i><span class="text-xs text-gray-400">Sin logotipo comercial</span>`;
      }
      
      $('#btn-delete-logo')?.classList.add('hidden');
      if (logoFileInput) logoFileInput.value = '';
    });

    $('#btn-autofill-radian-resp')?.addEventListener('click', () => {
      const nit = (getInputVal('company-nit') || '').split('-')[0].trim();
      const name = (getInputVal('company-name') || '').trim();
      const email = (getInputVal('company-email') || '').trim();
      const repLegal = (getInputVal('representante-legal-name') || '').trim() || name;

      const dniInput = $('#radian-resp-dni') as HTMLInputElement | null;
      const fnInput = $('#radian-resp-first-name') as HTMLInputElement | null;
      const lnInput = $('#radian-resp-last-name') as HTMLInputElement | null;
      const emInput = $('#radian-resp-email') as HTMLInputElement | null;

      if (dniInput && !dniInput.value && nit) dniInput.value = nit;
      if (fnInput && !fnInput.value && repLegal) {
        const parts = repLegal.split(' ');
        fnInput.value = parts.slice(0, Math.ceil(parts.length / 2)).join(' ');
        if (lnInput && !lnInput.value) lnInput.value = parts.slice(Math.ceil(parts.length / 2)).join(' ') || repLegal;
      }
      if (emInput && !emInput.value && email) emInput.value = email;
      showToast('Datos de la empresa precargados en el responsable RADIAN', 'info');
    });

    $('#btn-save-dian')?.addEventListener('click', async () => {
      if (!canEdit) return showToast('Sin permisos para actualizar configuración', 'error');
      
      try {
        const payload = [
          ['einvoice_method', getInputVal('einvoice-method').trim()],
          ['matias_environment', getInputVal('matias-environment').trim() || 'sandbox'],
          ['matias_api_token', getInputVal('matias-api-token').trim()],
          ['matias_client_uuid', getInputVal('matias-client-uuid').trim()],
          ['dian_environment', getInputVal('dian-environment').trim()],
          ['dian_nit', getInputVal('dian-nit').trim()],
          ['dian_cltec', getInputVal('dian-cltec').trim()],
          ['dian_software_id', getInputVal('dian-software-id').trim()],
          ['dian_software_pin', getInputVal('dian-software-pin').trim()],
          ['dian_certificate_password', getInputVal('dian-cert-pass').trim()],
          ['ftech_environment', getInputVal('ftech-environment').trim()],
          ['ftech_username', getInputVal('ftech-username').trim()],
          ['ftech_password', getInputVal('ftech-password').trim()],
          ['invoice_header_text', getInputVal('invoice-header-text')],
          ['invoice_footer_text', getInputVal('invoice-footer-text')],
          ['radian_responsible_dni', getInputVal('radian-resp-dni').trim()],
          ['radian_responsible_first_name', getInputVal('radian-resp-first-name').trim()],
          ['radian_responsible_last_name', getInputVal('radian-resp-last-name').trim()],
          ['radian_responsible_job_title', getInputVal('radian-resp-job-title').trim()],
          ['radian_responsible_department', getInputVal('radian-resp-department').trim()],
          ['radian_responsible_email', getInputVal('radian-resp-email').trim()],
        ];
        
        if (uploadedCertBase64) {
          payload.push(['dian_certificate_base64', uploadedCertBase64]);
        }
        
        await Promise.all(payload.map(([key, value]) => API.setSetting(key, value)));
        showToast('Configuración de Facturación Electrónica guardada con éxito', 'success');
        renderConfiguracion(c);
      } catch (err: any) {
        showToast(err.message || 'No se pudo guardar la configuración de facturación', 'error');
      }
    });

    $('#btn-save-smtp')?.addEventListener('click', async () => {
      if (!canEdit) return showToast('Sin permisos para actualizar configuración', 'error');
      try {
        const payload = [
          ['smtp_enabled', (document.getElementById('smtp-enabled') as HTMLInputElement)?.checked ? '1' : '0'],
          ['smtp_host', getInputVal('smtp-host').trim()],
          ['smtp_port', getInputVal('smtp-port').trim()],
          ['smtp_username', getInputVal('smtp-username').trim()],
          ['smtp_password', getInputVal('smtp-password').trim()],
          ['smtp_sender_name', getInputVal('smtp-sender-name').trim()],
          ['smtp_sender_address', getInputVal('smtp-sender-address').trim()],
          ['imap_enabled', (document.getElementById('imap-enabled') as HTMLInputElement)?.checked ? '1' : '0'],
          ['imap_host', getInputVal('imap-host').trim()],
          ['imap_port', getInputVal('imap-port').trim()],
          ['imap_username', getInputVal('imap-username').trim()],
          ['imap_password', getInputVal('imap-password').trim()],
          ['imap_tls', (document.getElementById('imap-tls') as HTMLInputElement)?.checked ? '1' : '0'],
        ];
        await Promise.all(payload.map(([key, value]) => API.setSetting(key, value)));
        showToast('Configuración SMTP guardada con éxito', 'success');
        renderConfiguracion(c);
      } catch (err: any) {
        showToast(err.message || 'No se pudo guardar la configuración SMTP', 'error');
      }
    });

    // Sincronización en vivo del Color Picker con el Input HEX y la previsualización
    const accentPicker = document.getElementById('cfg-ecommerce-accent-color') as HTMLInputElement | null;
    const accentHex = document.getElementById('cfg-ecommerce-accent-hex') as HTMLInputElement | null;
    const badgePreview = document.getElementById('cfg-accent-badge-preview');

    const updateAccentPreview = (hex: string) => {
      if (!hex) return;
      if (!hex.startsWith('#')) hex = '#' + hex;
      if (badgePreview) {
        badgePreview.style.backgroundColor = hex;
      }
    };

    accentPicker?.addEventListener('input', (e) => {
      const val = (e.target as HTMLInputElement).value;
      if (accentHex) accentHex.value = val.toUpperCase();
      updateAccentPreview(val);
    });

    accentHex?.addEventListener('input', (e) => {
      let val = (e.target as HTMLInputElement).value.trim();
      if (!val.startsWith('#') && val.length > 0) val = '#' + val;
      if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
        if (accentPicker) accentPicker.value = val;
        updateAccentPreview(val);
      }
    });

    // Abrir la tienda virtual en una pestaña nueva
    $('#btn-open-store-tab')?.addEventListener('click', () => {
      window.open('/store.html', '_blank');
    });

    // Botón Inteligente: Sincronizar desde Facturación
    $('#btn-sync-billing-to-store')?.addEventListener('click', () => {
      const companyName = getInputVal('cfg-company_name').trim() || byKey['company_name']?.value || '';
      const companyPhone = getInputVal('cfg-company_phone').trim() || byKey['company_phone']?.value || '';
      
      if (companyName) {
        const storeNameInput = document.getElementById('cfg-ecommerce-store-name') as HTMLInputElement | null;
        if (storeNameInput) storeNameInput.value = companyName;
      }

      if (companyPhone) {
        // Limpiar caracteres no numéricos y asegurar código de país
        let cleanPhone = companyPhone.replace(/\D/g, '');
        if (cleanPhone.length === 10 && !cleanPhone.startsWith('57')) {
          cleanPhone = '57' + cleanPhone;
        }
        const waInput = document.getElementById('cfg-ecommerce-whatsapp') as HTMLInputElement | null;
        if (waInput && cleanPhone) waInput.value = cleanPhone;
      }

      showToast('Parámetros de facturación sincronizados en la tienda. Recuerda hacer clic en "Guardar ajustes tienda".', 'success');
    });

    $('#btn-save-ecommerce')?.addEventListener('click', async () => {
      if (!canEdit) return showToast('Sin permisos para actualizar configuración', 'error');
      try {
        let accentVal = getInputVal('cfg-ecommerce-accent-hex').trim() || getInputVal('cfg-ecommerce-accent-color').trim() || '#3D68A8';
        if (!accentVal.startsWith('#')) accentVal = '#' + accentVal;

        const payload = [
          ['ecommerce_default_warehouse_id', getInputVal('cfg-ecommerce-warehouse').trim()],
          ['ecommerce_price_list', getInputVal('cfg-ecommerce-price-list').trim()],
          ['ecommerce_default_user_id', getInputVal('cfg-ecommerce-user').trim()],
          ['ecommerce_store_name', getInputVal('cfg-ecommerce-store-name').trim()],
          ['ecommerce_whatsapp_number', getInputVal('cfg-ecommerce-whatsapp').trim()],
          ['ecommerce_accent_color', accentVal],
          ['ecommerce_welcome_msg', getInputVal('cfg-ecommerce-welcome-msg').trim()],
          ['ecommerce_description', getInputVal('cfg-ecommerce-description').trim()],
          ['ecommerce_order_prefix', getInputVal('cfg-ecommerce-order-prefix').trim() || 'PED-'],
          ['ecommerce_min_order', getInputVal('cfg-ecommerce-min-order').trim() || '0'],
          ['ecommerce_block_out_of_stock', getInputVal('cfg-ecommerce-block-out-of-stock').trim() || '0'],
          ['logistics_inventory_deduct_mode', getInputVal('cfg-logistics-inventory-deduct-mode').trim() || 'al_facturar'],
        ];
        await Promise.all(payload.map(([key, value]) => API.setSetting(key, value)));
        showToast('Configuración gráfica y operativa de la Tienda Virtual guardada con éxito', 'success');
        renderConfiguracion(c);
      } catch (err: any) {
        showToast(err.message || 'No se pudo guardar la configuración de e-commerce', 'error');
      }
    });

    $('#btn-save-config')?.addEventListener('click', async () => {
      try {
        const payload = CONFIG_FIELDS.map((field) => [field.key, getInputVal(`cfg-${field.key}`).trim()]);
        payload.push(['company_third_party_id', getInputVal('cfg-third').trim()]);
        const decVal = getSelectVal('cfg-decimal_places') || '2';
        payload.push(['decimal_places', decVal]);
        await Promise.all(payload.map(([key, value]) => API.setSetting(key, value)));
        if (typeof (window as any).setDecimalPlaces === 'function') {
          (window as any).setDecimalPlaces(decVal);
        }
        
        // Guardar o eliminar el logo de la empresa
        if (logoDeleted) {
          await API.setSetting('company_logo', '');
        } else if (uploadedLogoBase64) {
          await API.setSetting('company_logo', uploadedLogoBase64);
        }

        const newName = getInputVal('cfg-company_name').trim();
        const newNit = getInputVal('cfg-company_nit').trim();
        const newDv = getInputVal('cfg-company_dv').trim();
        const newAddr = [
          getInputVal('cfg-company_address').trim(),
          getInputVal('cfg-company_city').trim(),
          getInputVal('cfg-company_country').trim(),
        ].filter(Boolean).join(' · ');
        const formattedNit = newNit && newDv && !newNit.includes('-') ? `${newNit}-${newDv}` : newNit;

        // 1. Actualizar topbar en pantalla
        $('#topbar-company').textContent = newName;

        // 2. Actualizar localStorage y caché de sesión activa
        const activeCompany = JSON.parse(localStorage.getItem('gravy_active_company') || '{}');
        if (activeCompany) {
          activeCompany.company_name = newName;
          if (formattedNit) activeCompany.company_nit = formattedNit;
          if (newAddr) activeCompany.company_address = newAddr;
          localStorage.setItem('gravy_active_company', JSON.stringify(activeCompany));
        }
        if (typeof (window as any).syncActiveCompanyCache === 'function') {
          (window as any).syncActiveCompanyCache({
            companyName: newName,
            companyNit: formattedNit,
            companyAddress: newAddr,
          });
        }

        // 3. Sincronizar cambios de datos de empresa al HUB
        const hubUrl = (window as any).HUB_URL || `${window.location.protocol}//${window.location.hostname}:8089`;
        if (activeCompany && activeCompany.company_id) {
          try {
            await fetch(`${hubUrl}/api/hub/sync-tenant-company`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                company_id: activeCompany.company_id,
                name: newName,
                nit: newNit
              })
            });
          } catch (hubErr) {
            console.warn('[GRAVY] Error al sincronizar el nombre de empresa con el HUB:', hubErr);
          }
        }

        showToast('Configuración actualizada correctamente', 'success');
        renderConfiguracion(c);
      } catch (err) {
        showToast(err.message || 'No se pudo guardar la configuración', 'error');
      }
    });

    $('#btn-save-signatures')?.addEventListener('click', saveSignatureSettingsFromForm);

    // ── GESTIÓN WHATSAPP BOT (OPENWA) ──
    const checkWaStatus = async () => {
      const badge = document.getElementById('cfg-wa-status-badge');
      const desc = document.getElementById('cfg-wa-status-desc');
      const accInfo = document.getElementById('cfg-wa-account-info');
      const btnLink = document.getElementById('btn-cfg-wa-link') as HTMLButtonElement;
      const btnLogout = document.getElementById('btn-cfg-wa-logout') as HTMLButtonElement;

      if (!badge || !desc) return;
      try {
        const res = await (window as any).API.getWhatsAppStatus();
        if (res && res.connected) {
          badge.className = 'badge badge-green text-xs font-bold px-2.5 py-1';
          badge.innerHTML = '<i class="fas fa-circle-check mr-1 text-emerald-600"></i> Bot Conectado';
          desc.textContent = 'El servicio está activo y listo para despachar documentos PDF en segundo plano.';
          if (accInfo) {
            accInfo.textContent = `Sesión vinculada: ${res.sessionInfo?.pushname || 'GRAVY'} (${res.sessionInfo?.hostNumber || 'Online'})`;
            accInfo.classList.remove('hidden');
          }
          if (btnLink) btnLink.classList.add('hidden');
          if (btnLogout) btnLogout.classList.remove('hidden');
        } else if (res && res.status === 'SCAN_QR') {
          badge.className = 'badge badge-orange text-xs font-bold px-2.5 py-1';
          badge.innerHTML = '<i class="fas fa-qrcode mr-1 text-amber-600"></i> Esperando Escaneo QR';
          desc.textContent = 'Código QR generado. Abre el modal para vincular la sesión desde tu WhatsApp móvil.';
          if (btnLink) btnLink.classList.remove('hidden');
          if (btnLogout) btnLogout.classList.add('hidden');
        } else if (res && res.status === 'STARTING') {
          badge.className = 'badge badge-blue text-xs font-bold px-2.5 py-1';
          badge.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Iniciando sesión...';
          desc.textContent = 'El navegador headless se está iniciando en el servidor...';
          if (btnLink) btnLink.classList.remove('hidden');
          if (btnLogout) btnLogout.classList.add('hidden');
        } else {
          badge.className = 'badge badge-red text-xs font-bold px-2.5 py-1';
          badge.innerHTML = '<i class="fas fa-circle-xmark mr-1 text-rose-600"></i> Desconectado';
          desc.textContent = res?.lastError ? `Desconectado: ${res.lastError}` : 'No hay sesión de WhatsApp activa. Presiona "Vincular con Código QR" para iniciar.';
          if (accInfo) accInfo.classList.add('hidden');
          if (btnLink) btnLink.classList.remove('hidden');
          if (btnLogout) btnLogout.classList.add('hidden');
        }
      } catch (e: any) {
        badge.className = 'badge badge-red text-xs font-bold px-2.5 py-1';
        badge.innerHTML = '<i class="fas fa-triangle-exclamation mr-1"></i> Servicio Offline';
        desc.textContent = 'El microservicio WhatsApp en el hub no está respondiendo.';
      }
    };

    setTimeout(checkWaStatus, 300);
    document.getElementById('btn-cfg-wa-refresh')?.addEventListener('click', checkWaStatus);

    document.getElementById('btn-cfg-mobile-qr')?.addEventListener('click', () => {
      if (typeof (window as any).openMobileLinkModal === 'function') {
        (window as any).openMobileLinkModal();
      }
    });

    document.getElementById('btn-cfg-wa-link')?.addEventListener('click', () => {
      if (typeof (window as any).openWhatsAppQrModal === 'function') {
        (window as any).openWhatsAppQrModal(checkWaStatus);
      }
    });

    document.getElementById('btn-cfg-wa-logout')?.addEventListener('click', async () => {
      if (!confirm('¿Deseas cerrar la sesión del bot de WhatsApp en este servidor?')) return;
      try {
        await (window as any).API.logoutWhatsApp();
        (window as any).showToast('Sesión de WhatsApp cerrada exitosamente', 'info');
        checkWaStatus();
      } catch (err: any) {
        (window as any).showToast('Error al cerrar sesión: ' + err.message, 'error');
      }
    });

    $('#btn-save-legal-cfg')?.addEventListener('click', async () => {
      if (!canEdit) return showToast('Sin permisos para actualizar configuración legal', 'error');
      try {
        const payload = [
          ['legal_contact_email', getInputVal('cfg-legal-email').trim()],
          ['legal_jurisdiction_city', getInputVal('cfg-legal-city').trim()],
          ['service_deployment_mode', getSelectVal('cfg-deployment-mode') || 'local'],
        ];
        await Promise.all(payload.map(([k, v]) => API.setSetting(k, v)));
        showToast('Parámetros legales y de cumplimiento guardados con éxito', 'success');
      } catch (err: any) {
        showToast(err.message || 'Error al guardar parámetros legales', 'error');
      }
    });
  } catch (err) {
    c.innerHTML = `<div class="bg-white rounded-2xl border p-8 text-center" style="border-color:#F0F0F0"><i class="fas fa-circle-exclamation text-3xl mb-3" style="color:#EF4444"></i><p class="font-semibold" style="color:#374151">No fue posible cargar la configuración</p><p class="text-sm mt-2" style="color:#6B7280">${esc(err.message)}</p></div>`;
  }
}
// --- VITE MIGRATION GLOBALS ---
(window as any).loadSignatureSettings = loadSignatureSettings;
(window as any).SIGNATURE_SETTINGS = SIGNATURE_SETTINGS;
(window as any).saveSignatureSettingsFromForm = saveSignatureSettingsFromForm;
(window as any).renderConfiguracion = renderConfiguracion;
(window as any).CONFIG_FIELDS = CONFIG_FIELDS;
(window as any).getSettingFirst = getSettingFirst;

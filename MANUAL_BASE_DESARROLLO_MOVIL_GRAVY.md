# 📱 MANUAL MAESTRO DE ARQUITECTURA, LÓGICA DE NEGOCIO Y BASE DE DATOS PARA DESARROLLO MÓVIL — ERP GRAVY v2.0
> **Documento Base Oficial de Ingeniería de Software para Equipos Móviles (Flutter / React Native / Kotlin / Swift)**  
> **Versión del Documento:** 2.2 (Actualizado con Cartelera/Documentos PH, Onboarding Móvil de Propietarios, Trazabilidad Logística Multi-Pedido, Reglas de Acceso Móvil y SSO Multi-Empresa)  
> **Sistema ERP:** GRAVY v2.0 | **Backend:** PocketBase v0.22+ (SQLite WAL Mode) + Hub Orchestrator (Node.js/Express)  
> **Total de Colecciones Oficiales en Base de Datos:** **132 Colecciones Activas**  
> **Ámbito de Aplicación:** Operaciones Móviles en Ruta, Punto de Venta (POS Móvil), Logística/Despachos, Control de Asistencia en Campo, Cobranza de Cartera, Propiedad Horizontal (Cartelera, Documentos, Cartera por Torres y Votaciones), Inmobiliaria y Servicios Especializados bajo Normativa Tributaria y Contable de Colombia (DIAN / NIIF / Ley 675).

---

## 👥 PRESENTACIÓN DEL EQUIPO MULTIDISCIPLINARIO AL LÍDER DEL PROYECTO

Estimado Líder de Proyecto:

En respuesta a las recientes modificaciones arquitectónicas y de lógica de negocio implementadas en los módulos de escritorio y backend de **GRAVY** (gestión documental y cartelera digital PH, onboarding y contexto móvil de propietarios, trazabilidad logística multi-pedido entre pedidos/despachos/facturas, permisos de escritura para roles móviles en ruta, desglose contable por torres y ciclo de vida extendido de activos fijos), nuestro equipo ha reauditado la totalidad de las colecciones, reglas de acceso (`API Rules`) y endpoints en `pb_hooks/`.

El número total de colecciones relacionales verificadas en el motor SQLite asciende a **132 colecciones activas** (incorporando `ph_announcements`, `ph_documents` y `ph_notice_reads`).

A continuación, entregamos la especificación técnica actualizada (v2.2) que servirá de guía oficial para conectar y operar las aplicaciones móviles contra PocketBase de forma segura y consistente.

---

### 📑 TABLA DE CONTENIDO MAESTRO

1. **[RESUMEN EJECUTIVO DE CAMBIOS Y SU IMPACTO EN LA APP MÓVIL](#1-resumen-ejecutivo-de-cambios-y-su-impacto-en-la-app-móvil)**
2. **[VISIÓN ESTRATÉGICA Y CASOS DE USO MÓVIL (Product Owner & Business Analyst)](#2-visión-estratégica-y-casos-de-uso-móvil-product-owner--business-analyst)**
3. **[MARCO NORMATIVO Y CONTABLE COLOMBIANO OBLIGATORIO (Equipo Contable y Fiscal)](#3-marco-normativo-y-contable-colombiano-obligatorio-equipo-contable-y-fiscal)**
4. **[ARQUITECTURA DE SOFTWARE, CONECTIVIDAD Y OFFLINE-FIRST (Arquitecto Senior)](#4-arquitectura-de-software-conectividad-y-offline-first-arquitecto-senior)**
5. **[CATÁLOGO TÉCNICO DE APIS, ENDPOINTS Y HOOKS (Desarrollador Full Stack)](#5-catálogo-técnico-de-apis-endpoints-y-hooks-desarrollador-full-stack)**
6. **[DICCIONARIO COMPLETO Y MODELO RELACIONAL DE DATOS (132 COLECCIONES)](#6-diccionario-completo-y-modelo-relacional-de-datos-132-colecciones)**
7. **[SISTEMA DE ASISTENCIA Y MARCACIÓN BIOMÉTRICA/GPS EN CAMPO](#7-sistema-de-asistencia-y-marcación-biométricagps-en-campo)**
8. **[SISTEMA DE ASAMBLEAS Y VOTACIÓN PONDERADA PH (LEY 675)](#8-sistema-de-asambleas-y-votación-ponderada-ph-ley-675)**
9. **[GUÍA DE DISEÑO ERGONÓMICO Y EXPERIENCIA MÓVIL (Diseñador UX/UI Senior)](#9-guía-de-diseño-ergonómico-y-experiencia-móvil-diseñador-uxui-senior)**
10. **[INFRAESTRUCTURA DE DESPLIEGUE Y DEVOPS (Ingeniero DevOps)](#10-infraestructura-de-despliegue-y-devops-ingeniero-devops)**
11. **[ESTRATEGIA Y MATRIZ DE CALIDAD (QA Engineer / Tester)](#11-estrategia-y-matriz-de-calidad-qa-engineer--tester)**

---

## 1. RESUMEN EJECUTIVO DE CAMBIOS Y SU IMPACTO EN LA APP MÓVIL

> [!WARNING]
> **ATENCIÓN DESARROLLADORES MÓVILES:** Las modificaciones recientes en el backend y frontend de escritorio alteran directamente cómo la app móvil debe consultar datos y estructurar transacciones. El incumplimiento de estas nuevas directrices generará inconsistencias en la base de datos o rechazos en el backend.

### 1.1. Segmentación de Empleados por Roles Operativos (`employee_roles`)
* **Colección impactada:** `third_parties`.
* **Nuevos campos:**
  * `employee_roles`: Select múltiple con valores `['VENDEDOR', 'CAJERO', 'CONDUCTOR', 'ESTILISTA', 'OPERATIVO', 'ADMINISTRATIVO']`.
  * `job_title`: Texto con el cargo oficial.
  * `payroll_group`: ID del grupo de nómina y mapeo PUC.
* **Impacto en la App Móvil:**
  * **PROHIBICIÓN:** Ya **NO** se debe consultar vendedores con el filtro genérico `type="EMPLEADO"`. Esto causaría que aparezcan conductores, administrativos o cajeros como asesores de ventas.
  * **NUEVO FILTRO OBLIGATORIO:**
    ```text
    // Para Vendedores en Pedidos, Cotizaciones, Visitas y Comisiones:
    type = "EMPLEADO" && active = true && employee_roles ~ "VENDEDOR"
    
    // Para Choferes en Logística y Despachos:
    type = "EMPLEADO" && active = true && employee_roles ~ "CONDUCTOR"
    
    // Para Cajeros en Turnos POS:
    type = "EMPLEADO" && active = true && employee_roles ~ "CAJERO"
    
    // Para Estilistas en Agendamiento de Spa:
    type = "EMPLEADO" && active = true && employee_roles ~ "ESTILISTA"
    ```

### 1.2. Nuevo Motor Unificado de Comisiones Multi-Método y Anti-Doble-Pago
* **Nuevas Colecciones en Base de Datos:**
  * `commission_schemes`: Esquemas basados en venta facturada, recaudo proporcional o recaudo escalonado por mora.
  * `commission_rules`: Reglas priorizadas por esquema, categoría, producto o vendedor.
  * `commission_settlements`: Cortes oficiales de liquidación vinculados a nómina o contabilidad.
  * `commission_settlement_items`: Trazabilidad ítem por ítem con `item_hash` criptográfico (previene doble pago sobre una misma factura o recibo de caja).
* **Campos en `invoices`:** `seller_id` (relación a `third_parties`), `commission_rate` (número), `commission_amount` (número).
* **Nuevos Endpoints Backend:**
  * `POST /api/gravy/commissions/preview`: Simulación de liquidación para el asesor en ruta.
  * `POST /api/gravy/commissions/settle`: Generación inmutable de liquidación.
  * `POST /api/gravy/commissions/void`: Anulación controlada.

### 1.3. POS Electrónico y DIAN API Asíncrona (`dian.pb.js` y `pos.ts`)
* **Diferenciación de Tipo Contable:** Si una factura POS (`pos_shift_id`) se emite como electrónica (`is_electronic = true`), su tipo de transacción contable en `transactions` es **`FV`** (Factura de Venta), no `POS`.
* **Manejo de Descuentos Netos de Línea:** La emisión DIAN ahora respeta el subtotal neto de cada renglón con descuentos promocionales (`hasNetSub`, `effectiveUnitPrice`). La app no debe enviar descuentos duplicados.
* **Respuestas Asíncronas DIAN:**
  * La DIAN puede responder con estado `en_validacion` (`pendingValidation: true`, código HTTP `202`, o con `ZipKey` mediante `SendTestSetAsync`).
  * La app móvil **no debe marcar la factura como fallida** ante un HTTP 202. Debe registrar `status = 'en_validacion'` y permitir consultar el estado en segundo plano (`POST /api/dian/check-status`).
* **Saneamiento Automático de Teléfonos:** Si el cliente en ruta no tiene un teléfono celular válido (entre 7 y 15 dígitos numéricos), el backend asigna automáticamente el teléfono del emisor como respaldo para evitar rechazos del validador DIAN.
* **Supresión de Correos:** No se dispara correo automático si el cliente es Consumidor Final (`222222222` / `222222222222`) o posee un correo sintético (`cliente@dian.com`).

### 1.4. Regla Unificada de Descuento Contable (`api.ts`)
* Al causar asientos de ventas:
  $$\text{effectiveDiscount} = (\text{headerDiscount} \ge 0.50 \ ? \ \text{headerDiscount} : 0) + (\text{totalLineDiscount} \ge 1.0 \ ? \ \text{totalLineDiscount} : 0)$$
  La app móvil debe aplicar esta misma fórmula aritmética para evitar descuadres de centavos frente al balance contable.

### 1.5. Gestión Documental, Cartelera Digital y Onboarding de Propietarios PH (`migrate_ph_docs.pb.js` y `public_owner_registration.pb.js`)
* **Nuevas Colecciones PH:**
  * `ph_announcements`: Cartelera de comunicados y avisos (`ANUNCIO`, `AVISO`, `SOLICITUD`, `URGENTE`) con segmentación (`ALL`, `TOWER`, `SPECIFIC_UNITS`), adjuntos y vigencia.
  * `ph_documents`: Biblioteca documental oficial (`ACTA_ASAMBLEA`, `ESTADO_FINANCIERO`, `PRESUPUESTO`, `REGLAMENTO`, `RESULTADO_VOTACION`, `OTRO`).
  * `ph_notice_reads`: Registro único de acuses de lectura por usuario y unidad (`record_type`, `record_id`, `user_id`, `property_id`, `read_at`) para trazabilidad legal (Ley 675 Art. 47).
* **Nuevos Campos en `ph_properties`:** `matricula_inmobiliaria` (texto) y `assigned_parking` (parqueadero asignado).
* **Onboarding Seguro de Propietarios:** Como `users.createRule` está restringida a `superadmin`, la app móvil de propietarios **no** debe intentar crear registros directamente en `/api/collections/users/records`. Debe utilizar el flujo oficial:
  1. `POST /api/public/owner-registration-check` (valida cédula/NIT activo con unidades asignadas).
  2. `POST /api/public/owner-register` (crea la cuenta con `role = 'propietario'` y `owner_id` vinculado).
  3. `POST /api/collections/users/auth-with-password` + `GET /api/public/owner-context` (obtiene propietario y unidades resueltas).

### 1.6. Orquestación Logística Multi-Pedido y Permisos Móviles (`migrate_workflow_fields.pb.js` y `patch_collection_rules.pb.js`)
* **Trazabilidad Pedidos $\rightarrow$ Despachos $\rightarrow$ Facturas:**
  * `logistica_deliveries`: Nuevos campos `billing_status` (`PENDIENTE_FACTURAR`, `FACTURADO`, `NO_APLICA`), `delivery_type` (`DIRECTO`, `DESDE_PEDIDO`, `DESDE_IMPORTACION`) y `sales_order_ids` (relación múltiple a pedidos).
  * `logistica_delivery_lines`: Nuevos campos `sales_order_id` y `sales_order_line_id`.
  * `sales_orders`: Nuevo campo `delivery_id` y estados `fulfillment_status` ampliados (`SIN_GESTION`, `RESERVADO_IMPORTACION`, `PENDIENTE_ENTREGA`, `PARCIAL_DESPACHO`, `EN_DESPACHO`, `PARCIAL_ENTREGADO`, `ENTREGADO`, `FACTURADO`).
  * `invoices`: Nuevo campo `delivery_id`.
  * **Protección server-side:** `sales_workflow_orchestrator.pb.js` impide eliminar despachos en estado `ENTREGADO`, `FACTURADO` o vinculados a una factura `posted`.
* **Reglas de Acceso Actualizadas para Móvil (`patch_collection_rules.pb.js` y `migrate_users_owner.pb.js`):**
  * `users.role` incluye explícitamente `'conductor'` y `'administrador'`, además de `'vendedor'`, `'cajero'`, `'auxiliar'` y `'propietario'`.
  * El rol `'vendedor'` tiene permisos de escritura (`createRule` / `updateRule`) en `third_parties`, `quotations`, `quotation_lines`, `sales_orders`, `sales_order_lines`, `invoices`, `invoice_lines`.
  * Los roles `'conductor'` y `'vendedor'` tienen permisos de escritura en `logistica_deliveries` y `logistica_delivery_lines` para registrar entregas, firmas y evidencias en ruta.

---

## 2. VISIÓN ESTRATÉGICA Y CASOS DE USO MÓVIL (Product Owner & Business Analyst)

### 2.1. Matriz de Perfiles y Roles Operativos en la App Móvil

| Perfil en App Móvil | Rol PocketBase Requerido (`employee_roles` / `role`) | Casos de Uso Principales | Nivel Offline Requerido |
| :--- | :--- | :--- | :---: |
| **Vendedor / Asesor en Ruta** | `employee_roles ~ 'VENDEDOR'` / `role: 'vendedor'` | Visitas geolocalizadas, toma de pedidos, cotizaciones, consulta de cartera, recaudo CxC, consulta de comisiones ganadas. | **100% Offline-First (Crítico)** |
| **Conductor / Despachador** | `employee_roles ~ 'CONDUCTOR'` / `role: 'auxiliar'` | Hoja de ruta de entregas, captura de firma táctil del cliente, fotos de remisión, devoluciones de mercancía en campo. | **100% Offline-First (Crítico)** |
| **Cajero POS Móvil** | `employee_roles ~ 'CAJERO'` / `role: 'cajero'` | Apertura y cierre de turnos POS, venta directa, emisión de tiquete térmico Bluetooth ESC/POS, timbrado DIAN. | **Alta Disponibilidad / Híbrido** |
| **Estilista / Especialista Spa** | `employee_roles ~ 'ESTILISTA'` / `role: 'auxiliar'` | Agenda de citas de estética/veterinaria, check-in de servicio, consumo de insumos, comisiones por servicio. | **Medio** |
| **Empleado (Cualquier área)** | `type = 'EMPLEADO'` | Marcación de asistencia biométrica/GPS (ingreso, almuerzo, salida), consulta de desprendibles de nómina. | **Híbrido (Cache local + GPS)** |
| **Copropietario PH** | `type = 'PROPIETARIO'` / `role: 'propietario'` | Estado de cuenta de administración, votación en tiempo real en asambleas virtuales, reserva de zonas comunes, PQRS. | **En línea (Requiere internet)** |
| **Gerente / Auditor** | `role: 'admin'` / `'contador'` / `'superadmin'` | Dashboard financiero con KPIs en vivo, aprobación de cotizaciones con descuento especial, flujos de caja. | **En línea** |

---

### 2.2. Flujos Transaccionales Detallados

#### Flujo A: Preventa y Pedidos en Ruta con Control de Comisiones
```mermaid
sequenceDiagram
    autonumber
    actor V as Vendedor Móvil
    participant APP as App Móvil (SQLite)
    participant Q as sync_queue
    participant API as PocketBase Server
    participant ORCH as sales_workflow_orchestrator.pb.js

    V->>APP: Iniciar visita al cliente (GPS Check-in en vendor_visits)
    V->>APP: Seleccionar productos del catálogo local
    APP->>APP: Calcular subtotal, IVA, descuento neto y comisión estimada
    V->>APP: Confirmar pedido comercial
    APP->>APP: Guardar en local sales_orders y sales_order_lines
    APP->>Q: Encolar operación de sincronización (Outbox)
    
    Note over APP,API: Conexión a Internet Restablecida
    Q->>API: POST /api/collections/sales_orders/records
    API->>ORCH: Disparar hook de orquestación
    ORCH->>API: Validar disponibilidad de inventario
    API-->>APP: Pedido confirmado con ID oficial de servidor
```

#### Flujo B: Marcación de Asistencia con Geocerca y Foto
1. El empleado abre la app e interactúa con el módulo de Asistencia (`attendance_logs`).
2. La app captura coordenadas GPS en alta precisión y solicita una selfie instantánea.
3. Se valida si el punto está dentro del radio permitido de la sucursal (`branches`).
4. Se registra el evento: `punch_type`: `ENTRY` | `LUNCH_OUT` | `LUNCH_IN` | `EXIT`.
5. Si no hay señal celular, se encola en `sync_queue` con la foto comprimida en Base64 o archivo local.

#### Flujo C: Votación Ponderada en Asamblea PH (Ley 675)
1. El copropietario ingresa a la asamblea activa (`ph_assemblies`).
2. Se registra su asistencia en `ph_assembly_attendees` para el cómputo automático del quórum.
3. El administrador abre una votación (`ph_polls`).
4. La app móvil muestra las opciones y emite el voto en `ph_votes`, asignando automáticamente el peso del coeficiente de la unidad (`coef_weight`).
5. Se genera un `vote_hash` SHA-256 inmutable para garantizar la transparencia del sufragio.

---

## 3. MARCO NORMATIVO Y CONTABLE COLOMBIANO OBLIGATORIO (Equipo Contable y Fiscal)

### 3.1. Algoritmo del Dígito de Verificación DIAN (Módulo 11)
El motor de validación en la app móvil debe impedir el registro de documentos de identidad con DV incorrecto.

```dart
// Implementación oficial en Dart (Flutter)
int calcularDigitoVerificacion(String nit) {
  final cleanNit = nit.replaceAll(RegExp(r'\D'), '');
  if (cleanNit.isEmpty) return 0;

  const pesos = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
  int suma = 0;
  final length = cleanNit.length;

  for (int i = 0; i < length; i++) {
    final digito = int.parse(cleanNit[length - 1 - i]);
    suma += digito * pesos[i];
  }

  final residuo = suma % 11;
  if (residuo == 0 || residuo == 1) return residuo;
  return 11 - residuo;
}
```

---

### 3.2. Catálogo PUC y Regla de Partida Doble
* **Cuentas Troncales en `accounts`:**
  * `1105`: Caja General y Menor.
  * `1110`: Bancos y Cuentas de Ahorros.
  * `1305`: Clientes Nacionales (Cartera CxC).
  * `1355`: Anticipos de Impuestos (ReteFuente 135515, ReteIVA 135517, ReteICA 135518).
  * `1435`: Mercancías no fabricadas por la empresa (Inventarios).
  * `2205`: Proveedores Nacionales (Cuentas por Pagar CxP).
  * `2365`: Retención en la Fuente por Pagar.
  * `2408`: Impuesto sobre las Ventas por Pagar (IVA).
  * `4135`: Comercio al por mayor y al por menor (Ingresos Operacionales).
  * `5105` / `5205`: Gastos de Personal y Comisiones.
  * `6135`: Costo de Ventas.

* **Ecuación Contable Inviolable:**
  $$\sum \text{tx\_lines.debit} = \sum \text{tx\_lines.credit}$$

---

### 3.3. Documento Soporte Electrónico (No Obligados a Facturar) y CUDS
Cuando la empresa realiza compras o pagos por servicios a personas naturales del régimen simplificado o no obligados a facturar, se genera un registro en `support_documents` y `support_document_lines`.
* Generación del **CUDS** (Código Único de Documento Soporte).
* Transmisión al endpoint DIAN correspondiente mediante Matías API.
* Retención en la fuente aplicable obligatoria (practicada por el adquirente).

---

## 4. ARQUITECTURA DE SOFTWARE, CONECTIVIDAD Y OFFLINE-FIRST (Arquitecto Senior)

### 4.1. Conmutación Inteligente LAN vs. WAN (Cloudflare Tunnel) y Arquitectura Multi-Empresa

```text
               ┌────────────────────────────────────────────────────────┐
               │               App Móvil (Flutter / Native)              │
               │   NetworkManager: Ping liviano a /api/health (800ms)   │
               └───────────────────────────┬────────────────────────────┘
                                           │
                    ┌──────────────────────┴──────────────────────┐
            [LAN Accesible?]                              [Sin LAN / Calle]
                    │                                             │
                    ▼                                             ▼
       ┌────────────────────────┐                    ┌────────────────────────┐
       │   Wi-Fi Local Bodega   │                    │    Internet Móvil 4G   │
       │ http://192.168.1.X:809X│                    │ https://app.gravy-ms.com│
       └────────────┬───────────┘                    └────────────┬───────────┘
                    │                                             │
                    │                                             ▼
                    │                                ┌────────────────────────┐
                    │                                │ Cloudflare Zero Trust  │
                    │                                │ (Túnel Seguro TLS 1.3) │
                    │                                └────────────┬───────────┘
                    │                                             │
                    └──────────────────────┬──────────────────────┘
                                           │
                                           ▼
                       ┌───────────────────────────────────────┐
                       │  HUB (8089) / Tenant PocketBase (809X) │
                       │       Puerto Principal: 8090 / 8091+   │
                       └───────────────────────────────────────┘
```

#### Protocolo de Conexión y Autenticación Multi-Empresa
1. **Conexión Directa al Tenant (Recomendada para App de Propietarios PH o Mono-Empresa):**
   * Apuntar el SDK de PocketBase a la URL base de la empresa (ej. `http://<IP_SERVIDOR>:8091` o su dominio HTTPS).
   * Autenticar con `POST /api/collections/users/auth-with-password` (`identity`, `password`).
   * Enviar siempre el encabezado `Authorization: Bearer <token>` en cada petición autenticada.
2. **Conexión Vía SSO del HUB (Multi-Empresa para Vendedores / Gerentes):**
   * Autenticar primero contra el servidor HUB (puerto `8089`) para obtener el `hub_token`.
   * Intercambiar el token en la instancia PocketBase de la empresa destino mediante `POST /api/tenant/auth-via-hub` enviando `{ "hub_token": "...", "company_port": "8091" }`.
   * El tenant valida el acceso contra `127.0.0.1:8089/api/hub/verify-access`, crea/sincroniza el usuario local y devuelve `{ "token": "<tenant_jwt>", "record": { ... }, "session_id": "..." }`.
3. **Control de Sesión Única y Heartbeat (`session_heartbeat.pb.js`):**
   * Cada inicio de sesión vía HUB rota el `tokenKey` del usuario e invalida JWTs anteriores (`active_session_id`).
   * Si la app móvil recibe HTTP `401` inesperado o un cambio de `active_session_id`, debe cerrar la sesión local y solicitar reingreso.
   * Mantener la sesión activa reportando periódicamente `POST /api/session/heartbeat`.
4. **Visibilidad por Sucursal (`allowed_branches`):**
   * Las colecciones `transactions`, `tx_lines`, `invoices`, `purchase_invoices`, `inventory_movements`, `payroll_periods`, `pos_registers`, `pos_shifts` y `sales_orders` aplican filtrado automático por sede en PocketBase (`@request.auth.allowed_branches.id ?= branch_id`). Si el usuario móvil tiene sedes asignadas, solo recibirá los registros de sus sedes autorizadas o registros transversales (`branch_id = ''`).

---

### 4.2. Estructura de la Base de Datos Local SQLite (Móvil)

```sql
-- Cola transaccional de subida (Outbox Pattern)
CREATE TABLE sync_queue (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    queue_uuid TEXT UNIQUE NOT NULL,
    collection_name TEXT NOT NULL,
    operation TEXT NOT NULL,            -- 'CREATE', 'UPDATE', 'DELETE'
    temp_id TEXT NOT NULL,
    payload_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    status TEXT DEFAULT 'PENDING',        -- 'PENDING', 'SYNCING', 'FAILED', 'COMPLETED'
    retry_count INTEGER DEFAULT 0,
    last_error TEXT
);

-- Mapeo de IDs temporales generados offline a IDs de PocketBase
CREATE TABLE id_mapping (
    temp_id TEXT PRIMARY KEY,
    server_id TEXT NOT NULL,
    collection_name TEXT NOT NULL,
    created_at TEXT NOT NULL
);

-- Estado de sincronización delta
CREATE TABLE sync_delta_tracker (
    collection_name TEXT PRIMARY KEY,
    last_sync_timestamp TEXT NOT NULL
);
```

---

## 5. CATÁLOGO TÉCNICO DE APIS, ENDPOINTS Y HOOKS (Desarrollador Full Stack)

### 5.1. Endpoints de Comisiones (`commissions_engine.pb.js`)
* **`POST /api/gravy/commissions/preview`**
  * Simula la liquidación de comisiones para un asesor comercial en un rango de fechas.
  * Payload:
    ```json
    {
      "seller_id": "usr_vendedor123",
      "period_from": "2026-11-01",
      "period_to": "2026-11-30"
    }
    ```
  * Respuesta:
    ```json
    {
      "success": true,
      "seller": { "id": "usr_vendedor123", "name": "Carlos Vendedor" },
      "scheme": { "id": "sch_recaudo01", "name": "Esquema por Recaudo" },
      "gross_commission": 850000.00,
      "retefuente_amount": 85000.00,
      "net_payable": 765000.00,
      "items_count": 14,
      "items": [...]
    }
    ```
* **`POST /api/gravy/commissions/settle`**
  * Asienta oficialmente el corte de comisiones, inserta registros en `commission_settlements` y genera los hashes anti-duplicación en `commission_settlement_items`.
* **`POST /api/gravy/commissions/void`**
  * Anula una liquidación previa liberando los ítems asociados.

---

### 5.2. Endpoints de Emisión DIAN y POS (`dian.pb.js`)
* **`POST /api/dian/emit`**
  * Transmite una factura de venta, nota crédito o documento soporte a la DIAN.
  * Si la respuesta es asíncrona (HTTP 202):
    ```json
    {
      "success": false,
      "pendingValidation": true,
      "status": "en_validacion",
      "code": "DOCUMENT_IN_VALIDATION",
      "dianResponse": "Documento en proceso de validación ante la DIAN."
    }
    ```
* **`POST /api/dian/check-status`**
  * Consulta el estado de procesamiento del documento para actualizar `status` a `'aceptada'` o `'rechazada'`.

---

### 5.3. Endpoints de Autenticación SSO, Registro Móvil y Contexto PH (`auth_via_hub.pb.js`, `public_owner_registration.pb.js`)
* **`POST /api/tenant/auth-via-hub`** *(Público con `hub_token`)*
  * Intercambia un token del HUB (`8089`) por un JWT válido en el tenant (`8090` / `8091+`).
  * Payload: `{ "hub_token": "<jwt_hub>", "company_port": "8091" }`.
* **`POST /api/session/heartbeat`** *(Autenticado)*
  * Actualiza `last_activity_at` del usuario en sesión activa.
* **`POST /api/public/owner-registration-check`** *(Público)*
  * Verifica si una cédula/NIT corresponde a un propietario activo con unidades en `ph_properties` y si ya tiene usuario móvil asociado.
  * Payload: `{ "documentNumber": "1020304050" }`.
  * Respuestas: `200 { eligible: true, owner }`, `404` (no encontrado/sin unidades), `409 { code: "OWNER_ALREADY_LINKED", linkedUser }`.
* **`POST /api/public/owner-register`** *(Público)*
  * Registra de forma segura a un propietario verificado en `users` con `role = "propietario"` y `owner_id` vinculado.
  * Payload: `{ "documentNumber": "1020304050", "email": "propietario@correo.com", "password": "********", "passwordConfirm": "********", "fullName": "Opcional" }`.
  * Respuesta `201`: `{ "ok": true, "user": { "id", "email", "role": "propietario", "owner_id", "full_name" }, "owner": { ... } }`.
* **`GET /api/public/owner-context`** *(Autenticado)*
  * Resuelve el propietario (`owner`) y sus unidades activas (`properties` con `matricula_inmobiliaria` y `assigned_parking`) para la sesión actual, aplicando fallback automático si `owner_id` no viene pre-expandido.

---

### 5.4. Endpoints de Asistencia Móvil, Asambleas PH y Reportes (`attendance_engine.pb.js`, `ph_voting_engine.pb.js`, `reports_optimized.pb.js`)
* **`POST /api/attendance/punch`** *(Autenticado)*
  * Registra marcación biométrica/GPS (`source: "MOBILE_APP"`). Valida habilitación móvil (`allow_mobile_punch`), geocerca Haversine (`geo_fence_lat`, `geo_fence_lng`, `geo_fence_radius_meters`) y prevención de duplicados dentro de una ventana de 3 minutos.
  * Payload: `{ "source": "MOBILE_APP", "employee_id": "...", "punch_type": "AUTO", "geo_lat": 4.65, "geo_lng": -74.05, "photo_data": "data:image/jpeg;base64,...", "device_name": "Samsung A54" }`.
* **`GET /api/ph/assemblies/{id}/summary`** *(Autenticado)*
  * Retorna quórum en tiempo real (coeficiente presente vs requerido) y escrutinio ponderado de votaciones activas/cerradas de la asamblea.
* **`GET /api/gravy/report-balances`** *(Autenticado)*
  * Parámetros: `startDate`, `endDate`, `includeProperty=true` (opcional para copropiedades).
  * Cuando `includeProperty=true`, retorna `{ saldos: Record<accountId, number>, towers: Record<accountId, Record<towerName, number>> }` con desglose por torres (`Torre A`, `Torre B`, ..., `Sin Torre / General`).

---

## 6. DICCIONARIO COMPLETO Y MODELO RELACIONAL DE DATOS (132 COLECCIONES)

A continuación se presenta el mapa relacional exhaustivo de las **132 colecciones** activas en la base de datos de PocketBase:

### 6.1. Seguridad, Usuarios y Licencias (6 Colecciones)
1. **`users` (Auth):** Usuarios y operadores del sistema (`id`, `email`, `role`, `full_name`, `active`, `owner_id` $\rightarrow$ `third_parties`, `default_branch_id` $\rightarrow$ `branches`, `allowed_branches`, `default_warehouse_id` $\rightarrow$ `warehouses`, `allowed_warehouses`, `active_session_id`).
2. **`_superusers` (Auth):** Administradores de infraestructura PocketBase.
3. **`licenses`:** Licencias de módulos por empresa (`module_key`, `enabled`, `expires_at`, `plan`, `notes`).
4. **`settings`:** Parámetros globales y serializaciones JSON del sistema (`key`, `value`).
5. **`branches`:** Sedes y sucursales (`code`, `name`, `active`).
6. **`cost_centers`:** Centros de costo (`code`, `name`, `parent_id` $\rightarrow$ `cost_centers`, `active`).

### 6.2. Terceros, Rutas y CRM (7 Colecciones)
7. **`third_parties`:** Clientes, proveedores, empleados y copropietarios (`type`, `doc_type`, `doc_number`, `dv`, `name`, `first_name`, `last_name`, `phone`, `email`, `address`, `city`, `department`, `tax_regime`, `credit_limit`, `payment_days`, `employee_roles`, `job_title`, `payroll_group`, `commission_scheme_id`, `commission_retefuente_rate`, `active`).
8. **`third_party_branches`:** Sedes y puntos de entrega de terceros (`third_party_id`, `name`, `address`, `city`, `phone`).
9. **`clientes`:** Vista/extensión simplificada de clientes.
10. **`vendor_visits`:** Visitas comerciales con GPS (`seller_id`, `client_id`, `visit_date`, `status`, `objective`, `checkin_time`, `checkout_time`, `geo_lat`, `geo_lng`, `sales_order_id`, `notes`).
11. **`seller_live_locations`:** Telemetría en tiempo real del asesor (`seller_id`, `lat`, `lng`, `accuracy`, `speed`, `battery_level`, `status`, `last_ping`).
12. **`seller_tracking_logs`:** Histórico de posiciones GPS para auditoría y viáticos.
13. **`crm_deals`:** Oportunidades del embudo de ventas (`title`, `customer_id`, `stage`, `expected_amount`, `closing_date`).
14. **`crm_interactions`:** Bitácora de contactos y llamadas comerciales.

### 6.3. División Geográfica DIVIPOLA (3 Colecciones)
15. **`geo_countries`:** Países (Código ISO).
16. **`geo_departments`:** Departamentos de Colombia (Código DANE).
17. **`geo_municipalities`:** Municipios de Colombia (Código DANE, tarifas ReteICA).

### 6.4. Catálogo de Productos e Inventarios (11 Colecciones)
18. **`products`:** Catálogo de artículos y servicios (`code`, `barcode`, `name`, `description`, `category`, `unit_measure`, `base_price`, `cost_price`, `iva_rate`, `inc_rate`, `is_service`, `image`, `active`).
19. **`product_components`:** Recetas y combos de productos.
20. **`listas_precios`:** Listas de precios comerciales (`code`, `name`, `currency`, `active`).
21. **`precios_producto`:** Precios por producto y lista (`price_list_id`, `product_id`, `price`).
22. **`warehouses`:** Bodegas físicas y móviles (`code`, `name`, `branch_id`, `is_mobile`, `active`).
23. **`inventory_stock`:** Existencias por bodega (`warehouse_id`, `product_id`, `stock`, `reserved_stock`).
24. **`inventory_movements`:** Encabezado de movimientos de kárdex (`movement_type`, `source_warehouse_id`, `target_warehouse_id`, `date`, `concept_id`).
25. **`inventory_movement_lines`:** Renglones de kárdex (`movement_id`, `product_id`, `qty`, `unit_cost`, `lot_id`).
26. **`inventory_concepts`:** Conceptos de entrada/salida de inventario.
27. **`inventory_lots`:** Control de lotes y vencimientos.
28. **`inventory_pallets`:** Paletizado y almacenamiento en estibas.

### 6.5. Consignaciones y Liquidaciones (2 Colecciones)
29. **`consignment_settlements`:** Liquidaciones de mercancía en consignación.
30. **`consignment_settlement_lines`:** Detalle de liquidación de consignaciones.

### 6.6. Cotizaciones y Preventa (2 Colecciones)
31. **`quotations`:** Ofertas y cotizaciones comerciales (`number`, `customer_id`, `date`, `due_date`, `validity_days`, `status`, `subtotal`, `iva_total`, `total`, `seller_id`, `warehouse_id`).
32. **`quotation_lines`:** Renglones de cotización (`quotation_id`, `product_id`, `qty`, `unit_price`, `iva_rate`, `discount_pct`, `total`).

### 6.7. Pedidos y Reservas de Ventas (4 Colecciones)
33. **`sales_orders`:** Pedidos de venta (`number`, `customer_id`, `seller_id`, `warehouse_id`, `date`, `due_date`, `payment_form`, `subtotal`, `iva_total`, `total`, `status`, `fulfillment_status`, `delivery_id` $\rightarrow$ `logistica_deliveries`).
34. **`sales_order_lines`:** Renglones de pedidos (`sales_order_id`, `product_id`, `qty`, `unit_price`, `discount_amount`, `iva_amount`, `total`).
35. **`sales_reservations`:** Reservas de inventario para despachos futuros.
36. **`sales_reservation_lines`:** Detalle de productos reservados.

### 6.8. Ventas, Facturación y POS (6 Colecciones)
37. **`invoices`:** Facturas de venta y tiquetes POS (`number`, `resolution_id`, `customer_id`, `seller_id`, `delivery_id` $\rightarrow$ `logistica_deliveries`, `date`, `due_date`, `payment_form`, `payment_method`, `subtotal`, `discount_amount`, `iva_total`, `payable_total`, `status`, `cufe`, `qr_code`, `is_electronic`, `pos_shift_id`, `commission_rate`, `commission_amount`).
38. **`invoice_lines`:** Detalle de factura (`invoice_id`, `product_id`, `qty`, `unit_price`, `subtotal`, `iva_rate`, `iva_amount`, `total`).
39. **`pos_registers`:** Cajas registradoras y terminales POS (`name`, `code`, `terminal_key`, `branch_id`, `active`).
40. **`pos_shifts`:** Turnos de caja (`register_id`, `user_id`, `opened_at`, `closed_at`, `opening_balance`, `cash_sales`, `card_sales`, `closing_balance`).
41. **`merchandise_returns`:** Devoluciones de mercancía (`number`, `return_type`, `third_party_id`, `warehouse_id`, `reason_code`, `total`, `status`, `invoice_id`).
42. **`merchandise_return_lines`:** Detalle de ítems devueltos (`return_id`, `product_id`, `qty_returned`, `unit_price`, `subtotal`, `total`).

### 6.9. Sistema de Comisiones Multi-Método (4 Colecciones)
43. **`commission_schemes`:** Esquemas de comisión (`name`, `basis`, `time_reference`, `time_brackets`, `tax_treatment`, `include_withholdings_as_collected`, `active`).
44. **`commission_rules`:** Reglas priorizadas (`name`, `type`, `rate`, `seller_id`, `product_id`, `category_name`, `scheme_id`, `priority`, `active`).
45. **`commission_settlements`:** Liquidaciones oficiales (`code`, `seller_id`, `seller_type`, `period_from`, `period_to`, `gross_commission`, `retefuente_amount`, `net_payable`, `status`, `payroll_novelty_id`, `transaction_id`).
46. **`commission_settlement_items`:** Renglones liquidados con `item_hash` deduplicado (`settlement_id`, `invoice_id`, `receipt_tx_id`, `base_amount`, `collected_amount`, `applied_rate`, `commission_amount`, `item_hash`).

### 6.10. Compras y Órdenes de Abastecimiento (4 Colecciones)
47. **`purchase_orders`:** Órdenes de compra a proveedores.
48. **`purchase_order_lines`:** Detalle de ítems solicitados.
49. **`purchase_invoices`:** Facturas de compras causadas.
50. **`purchase_invoice_lines`:** Detalle de mercancía ingresada.

### 6.11. Documento Soporte Electrónico (2 Colecciones)
51. **`support_documents`:** Documento Soporte para no obligados a facturar (`number`, `supplier_id`, `date`, `subtotal`, `total`, `cuds`, `status`, `status_dian`).
52. **`support_document_lines`:** Renglones de adquisiciones con retenciones calculadas.

### 6.12. Contabilidad Financiera, PUC y DIAN (7 Colecciones)
53. **`accounts`:** Plan Único de Cuentas PUC (`code`, `name`, `level`, `parent_id`, `nature`, `is_detail`, `active`).
54. **`account_types`:** Clasificación de cuentas PUC.
55. **`transaction_types`:** Tipos de comprobante contable (`code`: `FV`, `POS`, `RC`, `CE`, `NC`, `ND`, `name`).
56. **`transactions`:** Comprobantes de contabilidad (`number`, `date`, `tx_type_id`, `concept`, `status`, `book_type`).
57. **`tx_lines`:** Asientos contables con partida doble (`tx_id`, `account_id`, `third_party_id`, `cost_center_id`, `debit`, `credit`, `cross_doc_ref`).
58. **`financial_notes`:** Notas contables y bancarias.
59. **`homologation_rules`:** Reglas de homologación para reportes externos.

### 6.13. Información Exógena DIAN (1 Colección)
60. **`exogena_concepts`:** Mapeo de conceptos a formatos DIAN (1001, 1003, etc.).

### 6.14. Facturación Electrónica y Buzón RADIAN (5 Colecciones)
61. **`dian_resolutions`:** Resoluciones de facturación DIAN autorizadas (`prefix`, `resolution_number`, `from_number`, `to_number`, `current_number`, `technical_key`).
62. **`electronic_documents`:** XMLs emitidos y timbrados ante la DIAN.
63. **`electronic_document_items`:** Renglones de documentos electrónicos.
64. **`electronic_document_taxes`:** Discriminación tributaria de XML.
65. **`einvoice_docs`:** Facturas recibidas de proveedores para emisión de eventos RADIAN (030, 031, 032, 033, 034).

### 6.15. Tesorería, Bancos y Cartera (7 Colecciones)
66. **`bank_accounts`:** Cuentas corrientes, de ahorro y cajas (`account_number`, `bank_name`, `gl_account_id`, `current_balance`).
67. **`bank_movements`:** Extractos y transacciones bancarias.
68. **`bank_reconciliations`:** Conciliaciones bancarias periódicas.
69. **`agenda_vencimientos`:** Cartera viva CxC y CxP (`type`, `document_number`, `third_party_id`, `issue_date`, `due_date`, `total_amount`, `paid_amount`, `balance`, `status`).
70. **`payments`:** Recaudos y pagos efectuados (`invoice_id`, `amount`, `payment_method`, `bank_account_id`, `date`).
71. **`cash_concepts`:** Conceptos de caja y tesorería.
72. **`treasury_settings`:** Configuración de tesorería y topes de caja.

### 6.16. Nómina Electrónica y Recursos Humanos (5 Colecciones)
73. **`payroll_periods`:** Periodos de liquidación quincenal/mensual.
74. **`payroll_documents`:** Desprendibles oficiales de nómina por trabajador.
75. **`payroll_lines`:** Renglones de devengados y deducciones.
76. **`payroll_novelties`:** Novedades de nómina (incapacidades, horas extras, licencias, comisiones liquidadas).
77. **`electronic_payrolls`:** Transmisión del CUNE a la DIAN.
78. **`payroll_settlements`:** Liquidaciones definitivas de prestaciones y contratos.

### 6.17. Control de Asistencia y Turnos (4 Colecciones)
79. **`attendance_logs`:** Marcaciones biométricas/GPS en campo (`employee_id`, `timestamp`, `punch_type`, `source`, `photo_data`, `geo_lat`, `geo_lng`, `geo_address`, `device_name`, `status`).
80. **`attendance_shifts`:** Turnos laborales programados (`name`, `code`, `schedule_json`, `tolerance_entry_minutes`).
81. **`attendance_daily_summaries`:** Consolidado diario de horas laboradas y atrasos por trabajador.
82. **`employee_shifts`:** Asignación de turnos por empleado.

### 6.18. Activos Fijos y Normas NIIF (7 Colecciones)
83. **`niif_assets`:** Activos fijos (`name`, `code`, `category_id`, `purchase_date`, `cost_value`, `salvage_value`, `useful_life_months`).
84. **`niif_asset_categories`:** Categorías de activos.
85. **`niif_asset_events`:** Depreciaciones mensuales y bajas.
86. **`niif_asset_inventories`:** Conteos físicos de placas de activos.
87. **`niif_leases`:** Contratos de arrendamiento bajo NIIF 16.
88. **`niif_policies`:** Políticas contables NIIF.
89. **`niif_settings`:** Parámetros de depreciación.

### 6.19. Comercio Exterior e Importaciones (8 Colecciones)
90. **`imports`:** Documentos de Operación (D.O.) y carpetas de importación.
91. **`import_invoices`:** Facturas del exterior (proveedores, agentes aduaneros).
92. **`import_lines`:** Mercancía nacionalizada con prorrateo de aranceles y fletes.
93. **`import_pallet_configs`:** Configuración de contenedores.
94. **`import_lot_configs`:** Lotes de importación.
95. **`import_simulations`:** Simulaciones previas de costeo de importación.
96. **`import_simulation_lines`:** Detalle de simulaciones de costeo.

### 6.20. Logística, Flota y Despachos (3 Colecciones)
97. **`logistica_vehicles`:** Vehículos de flota (`plate`, `brand`, `driver_id` $\rightarrow$ `third_parties`, `capacity_kg`).
98. **`logistica_deliveries`:** Manifiestos de despacho en ruta (`delivery_number`, `vehicle_id`, `driver_id`, `delivery_type`, `billing_status`, `sales_order_ids` $\rightarrow$ `sales_orders[]`, `invoice_id`, `status`, `signature_file`, `photo_evidence`).
99. **`logistica_delivery_lines`:** Facturas y pedidos en la ruta de entrega (`delivery_id`, `sales_order_id`, `sales_order_line_id`, `product_id`, `qty_dispatched`, `qty_delivered`).

### 6.21. Vertical Propiedad Horizontal (PH), Documentos y Asambleas (17 Colecciones)
100. **`ph_properties`:** Unidades residenciales (casas, aptos, locales, parqueaderos) con su `coef_participacion` (suma 100%), `tower`, `matricula_inmobiliaria`, `assigned_parking` y `owner_id`.
101. **`ph_budgets`:** Presupuesto anual de ingresos y gastos.
102. **`ph_budget_lines`:** Renglones del presupuesto.
103. **`ph_billing_concepts`:** Conceptos de cobro (administración, mora, parqueadero).
104. **`ph_invoices`:** Cuentas de cobro de administración mensual.
105. **`ph_invoice_lines`:** Renglones de cobro por unidad.
106. **`ph_individual_charges`:** Cargos extraordinarios o multas individuales.
107. **`ph_common_areas`:** Zonas comunes reservables (salón comunal, BBQ, canchas).
108. **`ph_reservations`:** Reservas de áreas comunes.
109. **`ph_pqrs`:** Peticiones, Quejas, Reclamos y Solicitudes de copropietarios.
110. **`ph_assemblies`:** Asambleas generales ordinarias y extraordinarias (`code`, `title`, `assembly_type`, `scheduled_at`, `quorum_required_pct`).
111. **`ph_assembly_attendees`:** Registro de quórum presencial/virtual.
112. **`ph_polls`:** Preguntas y votaciones sometidas a la asamblea.
113. **`ph_votes`:** Votos individuales ponderados por coeficiente (`poll_id`, `property_id`, `selected_option`, `coef_weight`, `vote_hash`).
114. **`ph_proxies`:** Poderes de representación registrados y validados.
115. **`ph_announcements`:** Cartelera digital de comunicados y avisos (`code`, `title`, `summary`, `body`, `category`, `audience_type`, `audience_target`, `attachments`, `is_pinned`, `published_at`, `expires_at`, `status`).
116. **`ph_documents`:** Biblioteca documental oficial de la copropiedad (`code`, `title`, `description`, `category`, `fiscal_year`, `period`, `file`, `source_type`, `source_id`, `published_at`, `status`).
117. **`ph_notice_reads`:** Acuses de lectura trazables desde la app móvil (`record_type`, `record_id`, `user_id`, `property_id`, `read_at`, índice único por usuario/registro).

### 6.22. Vertical Inmobiliaria (7 Colecciones)
118. **`inmo_properties`:** Inmuebles en administración y corretaje.
119. **`inmo_contracts`:** Contratos de arrendamiento entre propietario y arrendador.
120. **`inmo_invoices`:** Cánones de arrendamiento facturados.
121. **`inmo_invoice_lines`:** Detalle de cánones y comisiones de corretaje.
122. **`inmo_property_history`:** Bitácora de cambios de arrendatarios y precios.
123. **`inmo_documents`:** Gestión documental digital de escrituras y contratos.
124. **`inmo_maintenance`:** Reportes y órdenes de mantenimiento de inmuebles.

### 6.23. Vertical Spa, Estética y Mascotas (3 Colecciones)
125. **`spa_clients`:** Ficha de clientes de estética y servicios.
126. **`appointments`:** Citas agendadas por especialista y cliente (`stylist_id`, `service_id`, `start_time`, `end_time`, `status`).
127. **`pets`:** Expediente clínico de mascotas (en modalidad veterinaria).

### 6.24. Auditoría y Sistema Interno PocketBase (5 Colecciones)
128. **`audit_log`:** Trazabilidad inmutable de eventos de usuario.
129. **`_authOrigins`:** Orígenes web autorizados para autenticación.
130. **`_externalAuths`:** Vinculación OAuth.
131. **`_mfas`:** Doble factor de autenticación (MFA).
132. **`_otps`:** Códigos de un solo uso para validación segura.

---

## 7. SISTEMA DE ASISTENCIA Y MARCACIÓN BIOMÉTRICA/GPS EN CAMPO

Para dotar a la aplicación móvil con la capacidad de reloj de control de ingreso/salida para personal en campo:
1. **Colección Destino:** `attendance_logs`.
2. **Campos Requeridos en el Registro:**
   * `employee_id`: ID del tercero con rol operativo asignado.
   * `timestamp`: Fecha y hora en formato ISO 8601 (`YYYY-MM-DD HH:mm:ss`).
   * `punch_type`: `ENTRY` (Entrada), `LUNCH_OUT` (Salida a refrigerio), `LUNCH_IN` (Regreso de refrigerio), `EXIT` (Salida de jornada).
   * `source`: `'MOBILE_APP'`.
   * `geo_lat` y `geo_lng`: Coordenadas de geolocalización satelital.
   * `geo_address`: Dirección aproximada por Geocodificación inversa.
   * `photo_data`: Fotografía tipo selfie capturada al instante (Base64 comprimido o subida como archivo).
   * `device_name`: Identificador único del teléfono inteligente.
   * `status`: `'VALID'` si está dentro de la geocerca permitida, o `'ALERT'` si marcó fuera de radio.

---

## 8. SISTEMA DE ASAMBLEAS Y VOTACIÓN PONDERADA PH (LEY 675)

La vertical de copropiedades permite que la app móvil funcione como terminal de votación digital para residentes:
1. **Cálculo de Quórum:** Al ingresar a la pantalla de la asamblea, se inserta la asistencia en `ph_assembly_attendees`. El backend suma los coeficientes presentes:
   $$\text{Quórum Total} = \sum_{i=1}^{N} \text{coeficiente}_i$$
   Si el total supera `quorum_required_pct` (usualmente 50.0001%), la asamblea queda válidamente constituida.
2. **Emisión del Sufragio:**
   * Se crea un registro en `ph_votes`.
   * Se asigna `coef_weight` igual al coeficiente de copropiedad de la unidad inmobiliaria.
   * Se calcula el `vote_hash`:
     $$\text{vote\_hash} = \text{SHA-256}(\text{poll\_id} + \text{property\_id} + \text{selected\_option} + \text{cast\_at})$$
   * La votación no puede ser alterada una vez enviada.

---

## 9. GUÍA DE DISEÑO ERGONÓMICO Y EXPERIENCIA MÓVIL (Diseñador UX/UI Senior)

* **Zonas Táctiles Seguras (Thumb Zone):** Disposición de acciones críticas (Guardar Pedido, Marcar Entrada, Registrar Pago) ancladas al tercio inferior de la pantalla.
* **Tamaño Mínimo de Botones:** $48 \times 48 \text{ dp}$ para facilitar la interacción con guantes o en vehículos en movimiento.
* **Semáforo Visual de Sincronización:**
  * 🟢 **Verde Sólido:** En línea con servidor PocketBase sincronizado.
  * 🟡 **Amarillo Parpadeante:** Sincronizando registros en cola.
  * 🔴 **Rojo con Contador `[N]`:** Desconectado. Hay $[N]$ operaciones guardadas de forma segura en SQLite local esperando internet.

---

## 10. INFRAESTRUCTURA DE DESPLIEGUE Y DEVOPS (Ingeniero DevOps)

* **Conexión Cero Riesgo vía Cloudflare:** El servidor opera tras el túnel `cloudflared`. No se requieren puertos abiertos en el router de la empresa ni IP fija pública.
* **Políticas de Reintento con Jitter:**
  $$T_{\text{espera}} = 2^{\text{intento}} \times 1000\text{ ms} + \text{Random}(0, 500\text{ ms})$$
  Esto previene la saturación del backend cuando un grupo de vendedores recupera señal simultáneamente.
* **Procesamiento en Segundo Plano:** En Android utilizar `WorkManager` con `Constraints(networkType = NetworkType.CONNECTED)` para vaciar la cola `sync_queue` de manera transparente.

---

## 11. ESTRATEGIA Y MATRIZ DE CALIDAD (QA Engineer / Tester)

| ID Caso | Escenario de Prueba | Resultado Esperado | Criterio de Éxito |
| :---: | :--- | :--- | :--- |
| **TC-MOB-01** | Búsqueda de asesores comerciales para un pedido. | La app solo lista terceros que tengan `employee_roles` conteniendo `'VENDEDOR'`. | Ningún conductor o administrativo aparece en la lista. |
| **TC-MOB-02** | Toma de pedido con descuento en cabecera y en líneas. | Se aplica la fórmula unificada de `api.ts` sin duplicación de descuentos. | Totales coinciden al centavo con el servidor. |
| **TC-MOB-03** | Emisión de tiquete POS a la DIAN con respuesta HTTP 202 (`pendingValidation`). | La app no muestra error; actualiza estado a `en_validacion` y permite consultar luego. | Tiquete impreso con leyenda "En validación DIAN". |
| **TC-MOB-04** | Registro de asistencia sin conexión de datos. | Marcación con foto y GPS guardada en SQLite local; subida automática al recuperar señal. | Registro visible en `attendance_logs` en backend. |
| **TC-MOB-05** | Voto en asamblea PH por parte de copropietario. | Voto ponderado por coeficiente exacto con hash inmutable generado. | Quórum y porcentajes calculados a 4 decimales. |
| **TC-MOB-06** | Liquidación de comisiones con factura ya pagada previamente. | El backend rechaza doble liquidación gracias al `item_hash` deduplicado. | Error HTTP 409 o aviso de ítem ya liquidado. |
| **TC-MOB-07** | Registro móvil de propietario PH por cédula. | `owner-registration-check` valida unidad activa y `owner-register` crea usuario con `role = 'propietario'` y `owner_id`. | Login posterior exitoso y `GET /api/public/owner-context` retorna sus unidades. |
| **TC-MOB-08** | Lectura de comunicado o acta en Cartelera PH. | La app consulta `ph_announcements` / `ph_documents` (`status = 'published'`) y registra el acuse en `ph_notice_reads`. | Acuse único creado sin duplicados (`idx_ph_read_unique`). |
| **TC-MOB-09** | Actualización de despacho en ruta por conductor. | Usuario con `role = 'conductor'` actualiza `logistica_deliveries` (estado, firma y foto) vinculada a `sales_order_ids`. | Registro guardado sin HTTP 403 y `sales_orders.fulfillment_status` actualizado. |
| **TC-MOB-10** | Conexión Multi-Empresa vía SSO HUB. | App intercambia `hub_token` en `POST /api/tenant/auth-via-hub` con `company_port` destino. | JWT válido del tenant recibido y sesión única registrada en `active_session_id`. |

---

## 12. CONTROL DE VERSIONES Y HOMOLOGACIÓN

| Versión | Fecha | Resumen de Cambios Principales |
| :---: | :---: | :--- |
| **v1.0** | Noviembre 2026 | Arquitectura inicial de datos para preventa y cobranza en ruta. |
| **v2.0** | 23-Nov-2026 | Integración de 102 colecciones, DIAN UBL 2.1, RADIAN y Propiedad Horizontal. |
| **v2.1** | 25-Nov-2026 | Segmentación `employee_roles`, 129 colecciones activas, motor de comisiones anti-doble-pago, POS electrónico con validación asíncrona (HTTP 202), control biométrico de asistencia y asambleas PH con votación ponderada. |
| **v2.2** | **30-Nov-2026** | **Actualización integral de conectividad y esquema (132 colecciones):** Cartelera y Gestión Documental PH (`ph_announcements`, `ph_documents`, `ph_notice_reads`), flujo completo de onboarding móvil de propietarios (`owner-registration-check`, `owner-register`, `owner-context`), trazabilidad logística multi-pedido, permisos móviles para `vendedor` y `conductor`, protocolo SSO HUB (`auth-via-hub`) y reportes PH con `includeProperty=true`. |

---
**Elaborado y Aprobado por el Equipo Multidisciplinario de Ingeniería de GRAVY:**
- *Product Owner & Business Analyst Team*
- *Senior Software Architecture Division*
- *Colombian Accounting & Fiscal Compliance Specialists*
- *Full Stack Systems Engineering*
- *Mobile UX/UI Design Labs*
- *DevOps & Cloud Infrastructure Operations*
- *Quality Assurance & Test Automation Guild*

*Para el Líder de Proyecto — 30 de Noviembre de 2026.*

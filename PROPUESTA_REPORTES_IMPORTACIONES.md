# Propuesta de Nuevos Reportes Consolidados — Módulo de Importaciones

**Objetivo:** Dotar a la gerencia, el área comercial/compras, contabilidad y logística de un **Centro de Analítica y Reportes Consolidados de Importaciones** (con filtros por **año fiscal** o **rango de fechas personalizado**, exportación a Excel/PDF) que permita evaluar el desempeño histórico de las importaciones y fundamentar decisiones de futuras compras en el exterior.

---

## 1. Reportes Administrativos y Financieros

### 1.1 Consolidado Anual / Rango de Fechas de Costo Landed y Desviación Cambiaria
- **Propósito:** Evaluar cuánto costó realmente importar en un periodo y qué porcentaje del costo total correspondió a mercancía FOB vs. logística internacional, tributos y gastos locales.
- **Filtros:** Rango de fechas (`date_created` o `dian_levante_date`), estado (`recibido`, `nacionalizacion`, `transito`), proveedor, divisa.
- **Métricas / Columnas clave:**
  - Total FOB (divisa y COP), Total Flete + Seguro (CIF), Total Arancel, Total Gastos Locales, **Gran Total Landed Cost (COP)**.
  - **Factor de Nacionalización promedio** ($\text{Landed Cost COP} / \text{FOB COP}$): ej. `1.38x` (indica que traer la mercancía costó un 38% adicional sobre el FOB).
  - **Comparativo TRM Comercial vs. TRM DIAN (`dian_trm`) vs. TRM Real de Pago:** permite detectar sobrecostos cambiarios por demora en giros o fluctuación del dólar.

### 1.2 Estado de Cartera y Ejecución de Pagos por Tercero (Exterior y Local)
- **Propósito:** Controlar obligaciones pendientes, vencimientos de facturas comerciales (`import_invoices.payment_due_date`) y flujo de caja comprometido para futuras compras.
- **Fuentes:** `imports`, `import_invoices`, `stage_expenses`, `linkedTxLines` y `payments`.
- **Métricas clave:** Total Causado vs. Total Desembolsado vs. Saldo Pendiente por proveedor exterior, naviera, agencia de aduanas (SIA), transportador local y operador portuario.

### 1.3 Consolidado Tributario de Importaciones (Arancel e IVA)
- **Propósito:** Conciliación mensual/bimestral para declaraciones tributarias (IVA descontable `240810`) y auditoría DIAN.
- **Métricas clave:** Declaraciones Formulario 500 (`dian_declaracion_num`), fechas de aceptación/levante, base gravable, arancel pagado y partidas arancelarias más frecuentes.

---

## 2. Reportes Comerciales y de Planeación de Futuras Compras

### 2.1 Evolución de Costo Unitario Landed por SKU y Proveedor (Histórico de Recompra)
- **Propósito:** Responder *"¿A qué proveedor nos conviene comprarle este producto en el próximo pedido y cuál ha sido la tendencia de su costo puesto en bodega?"*
- **Fuentes:** `import_lines` + `imports` + `products`.
- **Métricas clave:**
  - Histórico de `fob_price`, `prorated_cost` unitario y `unit_cost_cop` por producto a lo largo del año.
  - Variación `%` del costo unitario entre la última importación y el promedio anual.
  - Comparación de `unit_cost_cop` vs. precio de venta vigente en `products` (**Margen Bruto Real post-importación**).

### 2.2 Cobertura de Demanda, Mercancía en Tránsito y Reservas Comerciales
- **Propósito:** Evitar quiebres de stock o sobre-abastecimiento antes de aprobar una nueva orden al exterior.
- **Fuentes:** Stock actual en bodegas + unidades en importaciones con estado `planeacion`/`transito`/`nacionalizacion` + `sales_reservation_lines` + rotación de ventas del periodo.
- **Métricas clave:** Meses de inventario disponible, unidades ya comprometidas en reservas de clientes y sugerencia de cantidad a reordenar.

### 2.3 Ranking y Desempeño de Proveedores Internacionales
- **Propósito:** Evaluar concentración de compras y cumplimiento por proveedor extranjero.
- **Métricas clave:** Volumen FOB anual por proveedor, número de embarques, participación `%` sobre compras totales y tasa de incidencia/reaperturas.

---

## 3. Reportes de Logística y Comercio Exterior

### 3.1 Consolidado de Contenedores (TEUs), Ocupación Volumétrica y Costo por Contenedor
- **Propósito:** Optimizar el llenado de contenedores y negociar tarifas de flete con navieras/forwarders.
- **Fuentes:** `imports.containers_detail`, `imports.containers_total`, `import_lines.cubic_meters_total`, `stage_expenses.freight`.
- **Métricas clave:**
  - Total de contenedores por tipo (`20GP`, `40GP`, `40HC`, `40REEF`, `LCL`) y **Total TEUs** movilizados por año o trimestre.
  - **% de Ocupación promedio** (CBM real cargado vs. capacidad nominal del contenedor) para detectar contenedores subutilizados (`< 75%`).
  - **Costo promedio de flete por contenedor / por TEU / por $m^3$** entre diferentes navieras o temporadas.

### 3.2 Lead Time Logístico y Eficiencia Aduanera (DIAN)
- **Propósito:** Medir los tiempos reales de cada etapa para proyectar con precisión las fechas de llegada (ETA) prometidas a ventas.
- **Métricas clave:**
  - Días promedio: `date_created` → `estimated_arrival` (Tránsito) → `dian_declaracion_date` → `dian_levante_date` (Nacionalización) → `Recibido` (Ingreso a bodega).
  - Distribución de **Canales de Inspección DIAN** (`AUTOMATICO`, `DOCUMENTAL`, `FISICO`, `NO_INTRUSIVO`) y su impacto en días adicionales de bodegaje/puerto (`local_other`).

---

## 4. Diseño de Interfaz Sugerido (`web-design-system`)

- **Acceso:** Botón **"Analítica y Reportes"** junto a *Preliquidación & Viabilidad* en la barra superior de Importaciones.
- **Estructura:**
  - Barra de filtros global persistente: **Selector Rápido (Año actual / Último trimestre / Personalizado)**, **Rango de fechas**, **Proveedor**, **Estado**.
  - **3 Pestañas:** `1. Administrativo y Financiero` · `2. Comercial y Compras` · `3. Logística y Contenedores`.
  - Tarjetas KPI superiores (`.imp-kpi-card`) + gráficos comparativos (Chart.js, ya disponible en `package.json`) + tabla analítica exportable a `.xlsx` (XLSX ya disponible en `package.json`).

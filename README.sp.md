[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Free Residential Construction Estimating Excel Template: Home Building Cost Calculator, Material Takeoff (BOQ) & Job Costing Spreadsheet

<img width="1047" height="790" alt="Vista previa de la plantilla de Excel para estimar costos de construcción residencial" src="https://github.com/user-attachments/assets/bbbf18ff-9749-4d98-a021-5d347d8280c1" />

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
[![Editions](https://img.shields.io/badge/Editions-Free%20Core%20(%240)%20%2B%20Pro%20Contractor-brightgreen.svg)](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating)
[![Platform](https://img.shields.io/badge/Platform-Web%20Browser%20%2B%20Excel%20365%20%2F%202021%2B-informational.svg)](#)
[![Standard](https://img.shields.io/badge/Structure-16%20CSI%20Divisions-orange.svg)](#)
[![Skill Level](https://img.shields.io/badge/Skill%20Level-Beginner%20Friendly%20%2F%20Zero%20Formulas-success.svg)](#)

Una **plantilla de Excel gratuita para estimar costos de construcción residencial** y una **calculadora interactiva basada en el navegador para costos de construcción de viviendas**, diseñadas para **contratistas generales pequeños, autoconstructores primerizos, reformistas de viviendas y inversores que rehabilitan y revenden propiedades** que quieren cifras listas para el banco sin pagar `$500+/month` por software ERP de construcción inflado.

Estructurada en torno a las **16 divisiones de CSI MasterFormat** estándar de la industria, esta **lista de cantidades (BOQ) y costeo de obra** lista para usar convierte automáticamente las mediciones de sus planos, los precios unitarios, los factores de desperdicio de corte y el impuesto sobre ventas local en un **presupuesto preciso por pie cuadrado (`$/sq ft`)**, una **comparación de ofertas de subcontratistas** y un **registro de presupuesto frente a costo real**—sin escribir ninguna fórmula y sin necesidad de macros VBA.

> **Dos versiones claras en una sola página (Core gratuito para siempre + mejora Pro opcional):**
> - **Edición Free Core (`$0`):** Un libro de Excel de 7 hojas, totalmente desbloqueado y actualizado continuamente, que gestiona todo su presupuesto interno de construcción—cómputos de cantidades, desperdicio, impuesto sobre ventas, consolidación de las 16 divisiones, equiparación de ofertas de subcontratistas y seguimiento en vivo de presupuesto frente a real. Sin límites de prueba ni marcas de agua.
> - **Edición Pro Contractor (mejora de pago único):** Construida sobre exactamente el mismo motor de 7 hojas, añade **5 módulos comerciales de protección de márgenes** (motor de precios de gastos generales y margen, propuesta PDF al cliente con 1 clic, registro de órdenes de cambio y formulario de firma, cronograma de desembolsos del prestamista y alertas de flujo de caja, simulador de ingeniería de valor Bueno/Mejor/Mejor aún y convertidores de cómputo para 8 oficios + catálogo de precios reutilizable).

### Acceso rápido: probar en línea, ver vista previa o descargar

- 🌐 [**Iniciar la calculadora gratuita de costos de construcción de viviendas en línea (herramienta instantánea en el navegador — sin registro)**](https://hyvoid.github.io/residential-boq-template/)
  *Pruebe cómputos de cantidades en vivo, ajuste las reglas de desperdicio e impuestos y vea el panel ejecutivo de KPI de construcción directamente en su navegador.*
- 📥 [**Obtener la edición Free Core (`$0`) o mejorar a Pro en Theseus Workshop (`.xlsx`)**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating)
  *Elija **Free Core Edition (`$0`)** para estimar costos internos de inmediato, o **Pro Contractor Edition** para propuestas listas para el cliente, órdenes de cambio y cronogramas de desembolsos.*
- 👀 [**Ver la vista previa del diseño de la hoja en Google Sheets**](https://docs.google.com/spreadsheets/d/1tdW6S108rLNGHM1scdiwruNoZ08HrQ2U/edit?usp=sharing&ouid=108770714531989318327&rtpof=true&sd=true)
  *(Nota de compatibilidad: Google Sheets puede mostrar ocasionalmente advertencias de vista previa `#NAME?` debido a diferencias en las fórmulas de matrices dinámicas de Microsoft Excel 365. Abra el archivo `.xlsx` descargado en Microsoft Excel 365 o Excel 2021+ para obtener el comportamiento automatizado completo.)*

---

## Estimación de construcción 101: Los 4 puntos ciegos de la industria que destruyen presupuestos de principiantes (y cómo esta hoja los resuelve)

La mayoría de autoconstructores, reformistas primerizos y contratistas pequeños no pierden dinero porque sean malos sumando. Lo pierden porque la construcción residencial sigue **cuatro leyes financieras estructurales** que nadie le enseña hasta que las paga de su propio bolsillo.

No necesita un título en medición de cantidades para dominar estas reglas—esta plantilla las integra las cuatro directamente en su arquitectura para que obtenga control profesional de costos desde el primer día:

### 1. El punto ciego «Plano versus registro de caja» (La fuga oculta de material del 13,4 %)
- **El error del principiante:** Medir `1,000 sq ft` de pavimento en un plano de planta, multiplicar por `$4.00/sq ft` y presupuestar `$4,000`.
- **La ley de la industria:** En la construcción física, los materiales se asierran, se recortan y se rompen (`5%–15%` de desperdicio de corte), y el proveedor cobra el impuesto sobre ventas local (`6%–10%`) sobre *toda la cantidad de material comprado*—no sobre el área neta del plano. Mientras tanto, la mano de obra de la cuadrilla suele tributar de forma distinta (o estar exenta) según la jurisdicción.
- **El impacto real:** Con un factor de desperdicio estándar de `5%` y un impuesto sobre ventas de `8%`, su factura real del proveedor es de `$4,536` (`1,000 * 1.05 * $4.00 * 1.08`), no `$4,000`. **Esto es una fuga invisible del 13,4 % antes de que se levantara un solo martillo.** En `$100,000` de materiales, olvidar el cálculo combinado de desperdicio e impuestos borra silenciosamente `$13,400` de ganancia o ahorros personales.
- **Cómo esta hoja lo protege:** Ingrese solo su cantidad bruta del plano (`Base Qty`) y los precios de estantería. `02_BOQ_Takeoff` aplica automáticamente factores de desperdicio globales o por partida, grava **solo los materiales** y mantiene las tarifas de mano de obra y equipo limpiamente separadas.

### 2. La trampa del «Presupuesto global a ciegas» (Pagar de más en temporada alta frente a carnada de orden de cambio barata)
- **El error del principiante:** Recoger tres cotizaciones globales de subcontratistas (`$38,000`, `$48,500`, `$52,000`) y elegir a ciegas la más barata—o elegir la intermedia y esperar lo mejor.
- **La ley de la industria:** Sin su propia línea base interna ascendente, no puede saber si el postor más barato es una ganga o una trampa (omite válvulas de instalación, artefactos o tarifas de retirada para cobrarle `$12,000` en órdenes de cambio obligatorias a mitad de la obra)—ni si las tres cotizaciones están infladas un `20%` durante la temporada de construcción ocupada.
- **Cómo esta hoja lo protege:** Como su cómputo construye una línea base independiente y totalmente gravada por oficio (digamos `$42,000`), pegar `Sub A`, `Sub B` y `Sub C` en `04_Subcontractor_Comparison` revela la verdad de inmediato: `$38,000` está `-9.5%` por debajo de la línea base (*bandera roja: ¡audite el alcance faltante!*), mientras que `$48,500` lleva una prima de `+$6,500 (+15.5%)`. Negocia con cifras sólidas en lugar de suposiciones.

### 3. La ley de «Concentración 80/20 de oficios» (Negociar las partidas equivocadas)
- **El error del principiante:** Tratar todas las partidas por igual—pasar días buscando un descuento de `$300` en grifos de baño o pintura mientras se pasa por alto las tarifas unitarias estructurales.
- **La ley de la industria:** En casi toda obra residencial, **solo 3 de las 16 divisiones CSI (normalmente estructura de madera, hormigón/cimentación y MEP—mecánica, eléctrica, plomería) consumen entre el 50 % y el 65 % del costo total «duro».** Un pequeño error de estimación del `5%` en la estructura de madera destruye más liquidez que reducir a la mitad su presupuesto de iluminación.
- **Cómo esta hoja lo protege:** `06_Dashboard` clasifica automáticamente sus **3 divisiones principales generadoras de costos** por participación en dólares y por **`$/sq ft`**. En menos de 60 segundos, ve exactamente qué tres oficios determinan si su proyecto sigue siendo rentable—así concentra su energía de negociación donde está el dinero real.

### 4. El punto ciego «Autopsia de recibos en una caja de zapatos» (Descubrir excedentes demasiado tarde)
- **El error del principiante:** Hacer una estimación en una hoja y luego tirar los recibos de proveedores y las facturas de contratistas en una carpeta o en el extracto bancario para contabilizarlos después de terminar el trabajo.
- **La ley de la industria:** El gasto de construcción es secuencial. Si la excavación y la cimentación se pasan del presupuesto en `$8,000` en el mes 1 y no se da cuenta hasta el mes 6, ese dinero se ha ido para siempre. Si lo detecta en el mes 1, todavía tiene cinco meses para ajustar los acabados posteriores (gabinetes, azulejos, paisajismo) y terminar dentro del presupuesto.
- **Cómo esta hoja lo protege:** `05_Budget_Cost_Control` mantiene la **Línea base estimada, el Presupuesto aprobado y las Facturas reales** lado a lado por oficio en el mismo libro. En cuanto cualquier oficio supera su asignación aprobada en `$1`, una alerta automática `⚠️ OVER BUDGET` lo marca de inmediato.

---

### Vea la lógica de la industria en acción: ejemplo resuelto en 1 minuto

Suponga que está estimando una obra residencial de **`2,000 sq ft`** con un desperdicio predeterminado del `5%`, una contingencia del `10%` y un impuesto sobre ventas del `8%` configurados una sola vez en `00_Parameters`.

Ingresa una sola partida de pavimento en `02_BOQ_Takeoff`:
- **Cantidad base:** `1,000 sq ft` | **Desperdicio de partida:** *(dejado en blanco -> hereda 5%)* | **Tarifa de material:** `$4.00` | **Tarifa de mano de obra:** `$2.50` | **Tarifa de equipo/subcontratista:** `$0.50`

El libro ejecuta automáticamente la acumulación comercial completa:

```text
1. Adjusted Purchase Qty : 1,000 * (1 + 5%)             = 1,050 sq ft
2. Taxed Material Cost   : 1,050 * $4.00 * (1 + 8%)     = $4,536
3. Labour Cost (no tax)  : 1,050 * $2.50                = $2,625
4. Equip / Sub Cost      : 1,050 * $0.50                = $525
---------------------------------------------------------------------
   Total Line-Item Cost  : $4,536 + $2,625 + $525       = $7,686
```

En las 16 divisiones, suponga que sus costos duros base totalizan **`$300,000`**:
- **Reserva para contingencias (`10%`):** `$30,000`
- **Estimación total de la obra:** `$330,000`
- **Referencia del proyecto (`$/sq ft`):** `$330,000 / 2,000 sq ft = $165 / sq ft`

En lugar de mirar fijamente una suma global misteriosa, ve de inmediato **qué oficios generan los `$165/sq ft`**, el desglose exacto **material frente a mano de obra frente a equipo**, cómo **se comparan las ofertas de subcontratistas con su línea base** y si **el gasto en campo sigue siendo seguro**.

---

## Elija su edición: Core gratuito (`$0`) frente a Edición Pro Contractor

Nunca limitamos nuestras herramientas gratuitas. **La edición Free Core resuelve por completo el control interno de costos.** Cuando esté listo para convertir ese presupuesto interno en propuestas ganadoras, órdenes de cambio firmadas y cronogramas de desembolsos aceptados por el prestamista, la **edición Pro Contractor** amplía exactamente el mismo libro con 5 módulos comerciales de alto rendimiento:

| Etapa del flujo comercial | Free Core Edition (`$0` para siempre — 7 hojas) | Pro Contractor Edition (mejora de pago único — 14 hojas) |
| :--- | :--- | :--- |
| **Estimación interna de costos y BOQ** (`00`–`03`)<br>*16 divisiones CSI, desperdicio e impuesto sobre ventas automáticos, desglose `$/sq ft`* | ✅ **Incluido (completo y desbloqueado)** | ✅ **Incluido** |
| **Equiparación de ofertas de subcontratistas** (`04`)<br>*Compare `Sub A / B / C` con su línea base interna* | ✅ **Incluido (completo y desbloqueado)** | ✅ **Incluido** |
| **Control presupuesto vs. costo real y panel KPI** (`05`–`06`)<br>*Alertas `⚠️ OVER BUDGET` en vivo y 3 principales generadores de costos* | ✅ **Incluido (completo y desbloqueado)** | ✅ **Incluido** |
| **Módulo 1: Motor de ganancia y propuesta PDF al cliente** (`07`–`08`)<br>*Asignación de gastos generales, convertidor de margen sobre precio y cotización al cliente con 1 clic que oculta costos internos* | — | ✅ **Exclusivo Pro** |
| **Módulo 2: Registro de órdenes de cambio y formulario de firma** (`09`)<br>*Registre mejoras durante la obra, imprima hojas CO firmables de una página y sincronice presupuestos revisados automáticamente* | — | ✅ **Exclusivo Pro** |
| **Módulo 3: Cronograma de desembolsos por hitos y flujo de caja** (`10`)<br>*Asocie 16 oficios a los desembolsos del préstamo bancario y active alertas `⚠️ CASH FLOW NEGATIVE` antes de agotar los fondos* | — | ✅ **Exclusivo Pro** |
| **Módulo 4: Simulador Bueno / Mejor / Mejor aún y VE** (`11`)<br>*Opciones de tres niveles lado a lado, espacio de pruebas de recorte presupuestario con casillas y prueba de estrés por inflación de materiales* | — | ✅ **Exclusivo Pro** |
| **Módulo 5: Convertidores de cómputo para 8 oficios y catálogo de precios inteligente** (`12`–`13`)<br>*Convierta las dimensiones de las habitaciones en pedidos de hormigón/pladurd/estudios/pintura + biblioteca de precios unitarios `XLOOKUP` reutilizable* | — | ✅ **Exclusivo Pro** |

> 👉 [**Descargue la edición Free Core (`$0`) o adquiera la edición Pro Contractor en Gumroad**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating) — *Ambas versiones están en la misma página de producto. Empiece gratis para probar el flujo, o desbloquee las 14 hojas hoy por menos del costo de un almuerzo.*

---

## Por qué las hojas en blanco fallan frente a lo que automatiza esta plantilla

Muchos principiantes empiezan con una hoja de Excel vacía o una tabla simple de tres columnas—y pierden miles cuando un rango `=SUM()` estático omite las filas recién insertadas o el impuesto sobre ventas se aplica de manera desigual:

| Desafío de presupuestación de construcción | Riesgo típico del DIY / hoja en blanco | Esta plantilla de Excel automatizada de 16 divisiones |
| :--- | :--- | :--- |
| **Cómputo de cantidades (QTO) y cálculo de desperdicio** | Codificar `=1000*1.05` dentro de las celdas hace imposible auditar o actualizar globalmente los pedidos al almacén de maderas. | Ingrese solo las cantidades netas del plano (`Base Qty`). Las celdas de desperdicio en blanco heredan automáticamente su valor global de `00_Parameters`, permitiendo sobrescribir limpiamente oficios específicos (`10%–15%`). |
| **Separación impuesto sobre ventas frente a costo de mano de obra** | Olvidar el impuesto sobre ventas local (pérdida `6%–10%`) o gravar por error la mano de obra y el alquiler de equipo. | Separa automáticamente el **costo de materiales gravados**, el **costo de mano de obra** y el **costo de equipo/subcontratista** en cada fila del BOQ. |
| **Consolidación de las 16 divisiones CSI MasterFormat** | Insertar filas nuevas rompe rangos estáticos `=SUM(D2:D50)` y hace caer silenciosamente partidas del total de su oferta. | La arquitectura dinámica de derrame `SUMIFS` consolida automáticamente partidas ilimitadas en **16 oficios residenciales estándar** y calcula **`$/sq ft` por oficio**—nunca más arrastrar ni reparar una fórmula. |
| **Equiparación de ofertas de subcontratistas** | Los PDF de proveedores quedan en hilos de correo sin comparación homogenizada con su línea base. | `04_Subcontractor_Comparison` compara `Sub A`, `Sub B` y `Sub C` con su estimación interna por división y marca automáticamente **el postor más bajo, el precio ganador y la variación `$` / `%`**. |
| **Seguimiento del costo real frente al presupuesto** | Los recibos están en un cuaderno separado o una app bancaria, desconectados de los presupuestos originales por oficio. | `05_Budget_Cost_Control` alinea la **línea base estimada, el presupuesto aprobado y el gasto real** por oficio, disparando señales instantáneas `⚠️ OVER BUDGET` o `✅ OK`. |
| **Presentaciones al prestamista, inversor y cliente** | Entregar una tabla desordenada de 400 filas a un oficial de crédito bancario o a un propietario ralentiza aprobaciones y mata la confianza. | `06_Dashboard` reúne todo en una única vista ejecutiva clara—y **Pro** añade una hoja de propuesta PDF limpia, lista para el cliente, que oculta por completo sus costos internos. |

---

## Para quién está diseñado (y escenarios reales)

No necesita software de construcción empresarial (como Procore o Buildertrend) ni antecedentes contables para manejar cifras ajustadas y parecer un profesional experimentado ante bancos, clientes y subcontratistas:

- **Autoconstructores primerizos y propietarios que construyen por su cuenta:** Prepare un **presupuesto de construcción de vivienda de 16 divisiones** listo para el prestamista, con referencias `$/sq ft` realistas y reservas para contingencias, antes de comprar el terreno o sentarse con el oficial de crédito a la construcción.
- **Contratistas generales pequeños (GC) y constructores de viviendas a medida:** Estandarice ofertas para viviendas de `1,500–3,500+ sq ft`, proteja los gastos generales y los márgenes brutos durante la temporada pico de licitación y envíe propuestas creíbles en menos de una hora.
- **Reformistas de viviendas y negocios de mantenimiento:** Estime proyectos de cocinas, baños, sótanos y ampliaciones donde el mayor desperdicio de demolición (`10%–15%`), las mejoras del cliente (órdenes de cambio) y las asignaciones de acabados exigen control estricto—sin suscripciones SaaS mensuales.
- **Inversores en rehabilitación y reventa (BRRRR / Fix-and-Flip):** Suscriba con precisión el alcance de los trabajos de rehabilitación (SOW) antes de hacer una oferta, asegurándose de que su oferta máxima permitida (MAO) tenga en cuenta los costos reales de materiales gravados, las tarifas de mano de obra y los hitos de desembolso.
- **Subcontratistas especializados y estimadores junior (estructura de madera, hormigón, cubiertas, pladurd, MEP):** Calcule con precisión las cantidades a pedir al proveedor, los costos de mano de obra de la cuadrilla y las cargas de equipo de forma coherente en cada revisión de oferta.

> **Nota honesta sobre el alcance:** Este libro es una herramienta dedicada a la **estimación previa a la construcción, el cómputo de cantidades (BOQ), la equiparación de ofertas y el costeo de obra por división** (más propuestas, órdenes de cambio y cronogramas de desembolsos en Pro). Es deliberadamente ligero y **no** sustituye al software de contabilidad por partida doble (como QuickBooks) ni a las complejas suites de programación Gantt de ruta crítica.

---

## Flujo de trabajo llave en mano en 5 pasos (sin fórmulas de Excel)

Cada motor de cálculo, cada consolidación `SUMIFS` entre hojas, cada multiplicador de impuestos y cada bandera de exceso presupuestario ya están construidos para usted. Nunca escriba una fórmula ni arrastre una celda por una columna—simplemente ingrese sus cifras en las celdas designadas:

1. **Configure las reglas de su proyecto una sola vez (`00_Parameters`):** Ingrese tres números globales: **tasa de desperdicio predeterminada** (p. ej. `5%`), **colchón para contingencias** (p. ej. `10%`) y **impuesto sobre ventas local** (p. ej. `8%`).
2. **Defina el tamaño del proyecto (`01_Project_Setup`):** Ingrese el nombre de su proyecto y el **área bruta de piso (`sq ft`)** para que cada oficio y cada tarjeta KPI calcule **`$/sq ft`** automáticamente.
3. **Ingrese las mediciones del plano y las tarifas unitarias (`02_BOQ_Takeoff`):** Elija un oficio del **desplegable de 16 divisiones CSI**, ingrese su `Base Qty` neta y capture las **tarifas unitarias de material, mano de obra y equipo**. El desperdicio, el impuesto y los totales por partida se completan automáticamente. *(En Pro, tome las mediciones directamente de `12_Takeoff_Converters` y llene las tarifas unitarias automáticamente desde `13_Master_Pricebook`.)*
4. **Compare ofertas y siga el gasto en vivo (`03` -> `05`):**
   - Revise los totales por oficio en `03_Division_Summary`.
   - Pegue hasta 3 ofertas de proveedores (`Sub A / B / C`) en `04_Subcontractor_Comparison` para detectar ofertas carnada o precios inflados.
   - Registre recibos reales de proveedores y desembolsos en `05_Budget_Cost_Control` para monitorear en tiempo real el estado `✅ OK` frente a `⚠️ OVER BUDGET`.
5. **Revise su panel ejecutivo (`06_Dashboard`) — y pase a atender clientes en Pro (`07`–`11`):** Revise su **estimación base, reserva para contingencias, total general, `$/Sq Ft` general y las 3 divisiones principales generadoras de costos**. En la edición Pro, continúe directamente a `07_Pricing_Markup` y `08_Client_Proposal` para imprimir con un clic una oferta PDF con su marca.

👉 [**Pruebe el motor central en vivo en su navegador**](https://hyvoid.github.io/residential-boq-template/) o [**descargue Free Core (`$0`) / Edición Pro Contractor en Gumroad**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=residential-boq-estimating).

---

## Bajo el capó: arquitectura transparente del libro y pista de auditoría

Las buenas herramientas financieras no deberían ser cajas negras. Ya sea que sea un principiante que quiere la tranquilidad de que los cálculos no se romperán, o un estimador experimentado que audita la lógica antes de adoptarla, aquí está exactamente cómo funciona el motor Core de 7 hojas (y cómo Pro lo amplía limpiamente sin VBA).

### Flujo de datos Core de 7 hojas (`Input -> Calculation -> Aggregation -> Comparison -> Decision`)

| Capa | Hoja | Rol | Entrada / Automatización |
| :--- | :--- | :--- | :--- |
| **Parámetros** | `00_Parameters` | Desperdicio global, contingencia, reglas de impuestos y lista maestra de las 16 divisiones CSI | Configuración manual |
| **Configuración del proyecto** | `01_Project_Setup` | Identidad del proyecto y área bruta de piso (`sq ft`) | Entrada manual |
| **Datos maestros** | `02_BOQ_Takeoff` | Fuente única de verdad para cantidades BOQ, tarifas unitarias y acumulación del costo por partida | Entrada manual + fórmulas dinámicas de derrame |
| **Análisis** | `03_Division_Summary` | Consolidación automática por las 16 divisiones CSI (`%` de participación y `$/sq ft`) | 100 % generado por fórmulas |
| **Comparación** | `04_Subcontractor_Comparison` | Línea base interna frente a equiparación de `Sub A / B / C` | Ofertas manuales + variación automática |
| **Control** | `05_Budget_Cost_Control` | Estimado frente a Presupuesto aprobado frente a Gasto real y alertas | Reales manuales + banderas automáticas |
| **Decisión** | `06_Dashboard` | KPI ejecutivos, estructura de costos y 3 principales generadores de costos | 100 % generado por fórmulas + gráficos |

```text
00_Parameters (Waste %, Contingency %, Sales Tax %, 16 CSI Divisions)
      |
      v
01_Project_Setup (Gross Floor Area) ----------------+
      |                                             |
      v                                             |
02_BOQ_Takeoff (Single Source of Truth)             |
      |-- Adjusted Qty & Taxed Material Cost        |
      |-- Labour Cost                               |
      |-- Equip/Sub Cost                            |
      +-- Total Item Cost                           |
      |                                             |
      v                                             v
03_Division_Summary                         05_Budget_Cost_Control
      |                                     (Approved vs. Actual Alerts)
      +----------------> 04_Subcontractor_Comparison
      |                  (Sub A / B / C Bid Leveling)
      v
06_Dashboard (Grand Total, $/Sq Ft, Top 3 Cost Drivers)
      |
      +--- [Pro Edition Extensions: 07_Pricing_Markup -> 08_Client_Proposal,
            09_Change_Order_Log (syncs back to 05), 10_Draw_Schedule_CashFlow,
            11_Scenario_VE_Simulator, 12_Takeoff_Converters & 13_Master_Pricebook]
```

### Límites entre entrada protegida y fórmulas

`02_BOQ_Takeoff` separa estrictamente las columnas de entrada manual de las columnas de fórmulas de matrices dinámicas (ancladas en la fila 5) para que la entrada rutinaria de datos no pueda romper los cálculos posteriores:
- **Columnas de entrada manual:** `A:H` (división, detalles de partida, cantidad base, unidad, sobrescritura opcional de desperdicio), `J` (tarifa de material), `L` (tarifa de mano de obra), `N` (tarifa de equipo/subcontratista).
- **Columnas de fórmulas automatizadas (No sobrescribir):** `I` (cantidad ajustada), `K` (costo de material), `M` (costo de mano de obra), `O:P` (costo de equipo/subcontratista y costo total de partida).

<details>
<summary><strong>Haga clic para expandir: Referencia completa de fórmulas de matrices dinámicas de Excel 365 (motor Core)</strong></summary>

#### Parámetros globales (`00_Parameters` & `01_Project_Setup`)
- `00_Parameters!C4` = Tasa de desperdicio predeterminada | `C5` = Tasa de contingencia | `C6` = Tasa de impuesto sobre ventas | `C7` = Símbolo de moneda | `E4:E19` = Lista maestra de divisiones
- `01_Project_Setup!C6` = Área bruta de piso (denominador principal para `$/sq ft`)

#### Motor de partidas BOQ (`02_BOQ_Takeoff`, anclado en la fila 5)

**Cantidad ajustada — `I5`**
```excel
=IF(F5:F1000="","",
   F5:F1000*(1+IF(ISNUMBER(H5:H1000),
                  H5:H1000,
                  '00_Parameters'!$C$4)))
```

**Costo de material (gravado) — `K5`**
```excel
=IF(F5:F1000="","",
   I5:I1000*J5:J1000*(1+'00_Parameters'!$C$6))
```

**Costo de mano de obra — `M5`**
```excel
=IF(F5:F1000="","",
   I5:I1000*L5:L1000)
```

**Costo de equipo/subcontratista — `O5`**
```excel
=IF(F5:F1000="","",
   I5:I1000*N5:N1000)
```

**Costo total de la partida — `P5`**
```excel
=IF(F5:F1000="","",
   K5:K1000+M5:M1000+O5:O1000)
```

#### Consolidación por división (`03_Division_Summary`)

**Lista de divisiones — `A4`**
```excel
='00_Parameters'!E4:E19
```

**Material, mano de obra, equipo/subcontratista y costo total — `B4`**
```excel
=BYROW(A4#,LAMBDA(d,
    HSTACK(
        SUMIFS('02_BOQ_Takeoff'!K5:K1000,'02_BOQ_Takeoff'!A5:A1000,d),
        SUMIFS('02_BOQ_Takeoff'!M5:M1000,'02_BOQ_Takeoff'!A5:A1000,d),
        SUMIFS('02_BOQ_Takeoff'!O5:O1000,'02_BOQ_Takeoff'!A5:A1000,d),
        SUMIFS('02_BOQ_Takeoff'!P5:P1000,'02_BOQ_Takeoff'!A5:A1000,d)
    )
))
```

**Participación del costo y costo / pie cuadrado — `F4`**
```excel
=HSTACK(
    INDEX(B4#,,4)/SUM(INDEX(B4#,,4)),
    INDEX(B4#,,4)/'01_Project_Setup'!$C$6
)
```

#### Equiparación de ofertas y control de costos (`04_Subcontractor_Comparison` & `05_Budget_Cost_Control`)

**Estimación interna (`04!B4`):** `='03_Division_Summary'!E4#`

**Oferta más baja y proveedor ganador (`04!F4`)**
```excel
=BYROW(C4:E19,LAMBDA(row,
    LET(
        minVal,MIN(row),
        vendor,XLOOKUP(minVal,row,$C$3:$E$3,"N/A"),
        HSTACK(minVal,vendor)
    )
))
```

**Variación frente a la línea base y variación % (`04!H4`)**
```excel
=HSTACK(F4#-B4#, (F4#-B4#)/B4#)
```

**Variación presupuestaria y alerta de exceso (`05!E4`)**
```excel
=HSTACK(
    D4:D19-C4:C19,
    IF(D4:D19>C4:C19,"⚠️ OVER BUDGET","✅ OK")
)
```

#### Panel ejecutivo (`06_Dashboard`)
- **Estimación base total:** `=SUM('03_Division_Summary'!E4#)`
- **Reserva para contingencias:** `=B4*'00_Parameters'!$C$5`
- **Estimación general total:** `=B4+B5`
- **Costo del proyecto / pie cuadrado:** `=B6/'01_Project_Setup'!$C$6`
- **3 divisiones principales generadoras de costos:**
```excel
=CHOOSEROWS(SORT('03_Division_Summary'!A4:E19,5,-1),1,2,3)
```

</details>

<details>
<summary><strong>Haga clic para expandir: Reglas de validación de datos y trazabilidad entre hojas</strong></summary>

| Campo | Regla de validación | Por qué importa |
| :--- | :--- | :--- |
| `00_Parameters!C4:C6` | Valores porcentuales (`Waste`, `Contingency`, `Sales Tax`) | Impulsa cantidades ajustadas, impuesto a materiales y reserva total |
| `00_Parameters!E4:E19` | Lista maestra controlada de divisiones | Garantiza coincidencia exacta para consolidaciones `SUMIFS` |
| `01_Project_Setup!C6` | Área bruta de piso numérica positiva | Denominador requerido para métricas `$/sq ft` válidas |
| `02_BOQ_Takeoff!A:A` | Seleccionar del desplegable maestro de divisiones | Evita partidas huérfanas ausentes en `03_Division_Summary` |
| `02_BOQ_Takeoff!F:F` & `G:G` | `Base Qty` numérica separada de `Unit` de texto | Evita entradas como `"1500 sq ft"` que rompen el cálculo |
| `02_BOQ_Takeoff!H:H` | En blanco o porcentaje numérico | Las celdas en blanco heredan limpiamente la tasa global de desperdicio |
| `02_BOQ_Takeoff!J, L, N` | Tarifas unitarias numéricas (`Material`, `Labour`, `Equip/Sub`) | Requeridas para una acumulación de costos precisa |
| `04!C:E` & `05!C:D` | Ofertas, presupuestos aprobados y gasto real numéricos | Garantiza detección precisa del menor postor y alertas de variación |
| Rangos de derrame dinámico | Mantener despejadas las celdas debajo de la fila 5 en columnas de fórmulas | Evita errores `#SPILL!` |

#### Trazabilidad de parámetros entre hojas
```text
00_Parameters!C4      -> 02_BOQ_Takeoff!I5        (Default Waste Rate -> Adjusted Qty)
00_Parameters!C5      -> 06_Dashboard!B5          (Contingency Rate   -> Contingency Reserve)
00_Parameters!C6      -> 02_BOQ_Takeoff!K5        (Sales Tax Rate     -> Taxed Material Cost)
00_Parameters!E4:E19  -> 03_Division_Summary!A4   (Master Divisions   -> Division Aggregation)
01_Project_Setup!C6   -> 03_Division_Summary!G4   (Gross Area         -> Trade $/sq ft)
01_Project_Setup!C6   -> 06_Dashboard!B7          (Gross Area         -> Project $/sq ft)
```

</details>

### Notas operativas y de compatibilidad
- **Entorno recomendado:** Microsoft 365 o Excel 2021+ (Windows o Mac) con Dynamic Arrays y cálculo `Automatic` habilitados. *(Nota: las casillas de verificación de Excel 365 en el Módulo 4 de Pro requieren Microsoft 365, con compatibilidad de respaldo limpia `TRUE/FALSE` en Excel 2021+.)*
- **Sin VBA / sin macros:** Fórmulas nativas de Excel al 100 %—sin advertencias de seguridad ni dolores de cabeza por bloqueo de macros.
- **Capacidad:** Rendimiento fluido hasta **10,000 filas BOQ** (los proyectos residenciales típicos usan `200–1,000` filas).
- **Solución rápida (`#SPILL!`):** Simplemente borre cualquier texto o espacio suelto que bloquee las columnas de salida automatizadas debajo de la fila 5.

---

## Sobre Theseus Workshop y amplíe su flujo de decisión en construcción

En **Theseus Workshop** creamos herramientas de decisión de Excel ligeras y de alto valor para pequeñas empresas, constructores y operadores independientes que necesitan nitidez comercial—sin pagar miles de dólares al año por funcionalidades de software empresarial infladas que nunca usarán.

Comience con nuestra **Free Core Edition (`$0`)** para probar el flujo en su próxima obra, mejore a la **Pro Contractor Edition** cuando necesite propuestas listas para el cliente y cronogramas de desembolsos, y explore el resto de nuestra **biblioteca de flujos de trabajo de construcción llave en mano** a medida que sus proyectos crecen:

### 🏗️ Conjunto de flujos comerciales de construcción (Próximos pasos para proyectos en crecimiento)

- **Preconstrucción y cómputos detallados**
  - [**construction-estimating**](https://github.com/HyVoid/construction-estimating) — *¿Cuánto costará el alcance de esta licitación bajo las suposiciones actuales?* Estandarice la estimación de licitaciones de construcción y convierta las ofertas terminadas en una biblioteca de costos históricos reutilizable.
  - [**Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit**](https://github.com/HyVoid/Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit) — *¿Cuánto hormigón, encofrado, movimiento de tierras y armado requiere realmente la cimentación?* Rastree cada oferta comercial de cimentación directamente hasta las dimensiones estructurales medidas y las tablas de doblado de barras (BBS) automatizadas.
  - [**tunnel-cost-estimator-boq-excel**](https://github.com/HyVoid/tunnel-cost-estimator-boq-excel) — *¿Cuánto costaría un túnel perforado y volado con un ciclo de excavación dado?* Modele perforación, voladura, sostenimiento, equipo y mano de obra en un BOQ civil completo.
- **Ejecución activa en obra, facturación y control de flujo de caja**
  - [**aia-construction-cost-tracker-excel**](https://github.com/HyVoid/aia-construction-cost-tracker-excel) — *¿Cómo se alinean las estimaciones y los costos registrados durante la ejecución del proyecto?* Registre presupuestos de construcción frente al gasto real usando formatos de facturación e informes estándar AIA.
  - [**construction-project-management-excel**](https://github.com/HyVoid/construction-project-management-excel) — *¿Cuál es mi posición de tesorería real tras órdenes de cambio y desembolsos de avance?* Unifique presupuestos, órdenes de cambio aprobadas, facturación de avances y flujo de caja en un solo marco de control de construcción.

<details>
<summary><strong>Otras herramientas de ingeniería e industria en la colección Theseus Workshop</strong></summary>

- [**DIN-743-Shaft-Calculations**](https://github.com/HyVoid/DIN-743-Shaft-Calculations) — Aplique las normas de cálculo de ejes DIN 743 directamente a las verificaciones de diseño mecánico.
- [**industrial-energy-tco-calculator**](https://github.com/HyVoid/industrial-energy-tco-calculator) — Compare opciones de energía industrial sobre una base real de Costo Total de Propiedad (TCO) de energía útil a través de combustible, eficiencia e inversión en infraestructura.

</details>

### 🔗 Comience hoy mismo
- 📥 [**Obtenga la edición Free Core (`$0`) o mejore a la edición Pro Contractor en Gumroad**](https://www.theseusworkshop.com/l/rxxzven?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20about%20footer&utm_content=residential-boq-estimating)
- 🏪 [**Explore toda la tienda del kit de herramientas Excel de Theseus Workshop**](https://www.theseusworkshop.com/?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20about%20footer&utm_content=residential-boq-estimating)

---

## Preguntas, comentarios y actualizaciones continuas

Este libro se mantiene activamente como parte de la colección **Theseus Workshop**. Si encuentra una laguna en el flujo de trabajo, tiene una pregunta sobre cómo aplicarlo a su proyecto o desea sugerir una mejora para una futura actualización:

- **Preguntas de uso y ayuda con estimaciones:** [Abrir una discusión](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- **Ideas de funciones y solicitudes de flujo:** [Compartir una idea](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Notas de versión y actualizaciones del libro:** [Seguir actualizaciones del producto](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)
- **Informes de errores:** Use la plantilla de issue [**Report a bug**](https://github.com/HyVoid/residential-boq-template/issues/new?template=bug-report.yml) en este repositorio (incluya por favor la versión del libro, la edición, el nombre de la hoja, el resultado esperado frente al real y los pasos para reproducirlo).

### Aviso de privacidad y manejo de datos

Al abrir issues o discusiones públicas en GitHub, **no suba direcciones reales de clientes, planos arquitectónicos, documentos de licitación vigentes, facturas de proveedores ni precios confidenciales de subcontratistas**. Use únicamente cifras sintéticas o desidentificadas. Para la calculadora basada en el navegador, no infiera el comportamiento de retención de datos solo de la interfaz—use cifras sintéticas cuando tenga dudas.

## Licencia

La documentación de la edición Core de código abierto y la calculadora del navegador en este repositorio se publican bajo la **Apache License 2.0**. Consulte el archivo [`LICENSE`](LICENSE) para el texto completo de la licencia.

# e-biz INTERCAP · Catálogo Técnico de Motos y Repuestos (Argentina)

Aplicación web local y autocontenida en la carpeta independiente `app-motos/` (no requiere instalar Node, Python ni servidores).

## Cómo abrirla
Hacé doble clic en **`app-motos\index.html`** para abrirla en Chrome, Edge o Firefox.

## Qué incluye
- **Diseño moderno inspirado en `e-biz INTERCAP`:**
  - Paleta corporativa oficial: **Índigo `#2E267A`**, **Verde Lima `#A2C617`**, **Celeste `#5B9BD5`** y fondo claro limpio `#F4F6F9`.
  - Tipografía moderna: **`Plus Jakarta Sans`**, **`Inter`** y **`JetBrains Mono`** (para códigos SKU, `ID Moto` y años ERP).
  - Sidebar de **`FILTROS APLICADOS`** con tags removibles, pestañas **Segmentos / Marcas**, filtros adicionales, **Vista Grilla / Vista Tabla**, paginador `« ‹ › »` (`24 / 48 / 96`) y modal amplio de **Ficha Técnica Individual**.
- **Catálogo completo + Repuestos ERP reales (`data/catalogo_motos.js` + `data/repuestos_erp.js`):**
  - **3.785 modelos** extraídos de `MODELOS Y AÑOS DE MOTOS.xlsx`.
  - **668 motos con SKUs ERP reales** vinculados directamente desde:
    - `004 - PARTES RUEDA.xlsx` (2.470 aplicaciones en 594 motos: Pastillas de freno con largo×ancho×espesor en mm y equivalencias **ORA, Litton, Fras-le, Bosch, HYD, EBC**; Zapatas, Llantas, Aros, Portacoronas, Mazas, Seguros y Estiracadenas).
    - `TITULOS2.xlsx`, `TITULOS4.xlsx`, `cubiertas 24-12/TITULOS4.xlsx` y `titulos carga de marcas.xlsx` (Cubiertas Kenda y Eurogrip + años ERP).
    - `llantas/llantas_codigos.xlsx` (Llantas REINF) y los **33 Faros GIGA** (`006080001`–`006080018` / `005080001`–`005080015`).
- **Fichas técnicas individuales con códigos de catálogos argentinos (`data/fichas_tecnicas.js` + `data/fichas_especificas.js`):**
  - Medidas exactas de rodado/llantas, diámetro×carrera y perno de cilindro, frenos, relaciones de transmisión (**Riffel**), encendido/regulador/estator (**Pietcard**), bujías (**NGK / Iridium**), baterías (**Yuasa**) y filtros de aceite (**Hiflofiltro `HFxxx`**).
  - Años vigentes en formato exacto ERP separados por `-` (`2003-2004-...-2026`) con copia en 1 clic y cortes por pieza.

## Cómo re-sincronizar si actualizás los Excel del ERP
Ejecutá en PowerShell desde la raíz del proyecto:
```powershell
powershell -ExecutionPolicy Bypass -File ".\app-motos\scripts\sync_excel.ps1"
```

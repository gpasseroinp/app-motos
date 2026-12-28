# e-biz INTERCAP · Fichas Técnicas de Motos AR (v2)

Aplicación web local y autocontenida en `app-motos/` (se abre con doble clic en `index.html`, sin instalar Node ni Python).

## Novedades v2
- **Sin SKUs ERP (temporal):** controlados por `MOSTRAR_SKUS_ERP: false` en `config.js` hasta conectar con el ERP. Se conservan las medidas técnicas y los años corregidos.
- **Interfaz compacta por pestañas:** cabecera con ID, estado y años en formato ERP (`-`) copiables en 1 clic, más 7 pestañas de un solo bloque (`Resumen` con 5 datos clave, `Rodado`, `Motor`, `Frenos`, `Transmisión`, `Ópticas`, `Eléctricos`) y bloque plegable `Ver detalle` (notas, cortes por pieza y equivalentes).
- **Fuente única JSON (`data/motos.json`):** los 3.789 modelos unificados con esquema validado (`data/schema.json`) y bundle local generado automáticamente (`data/motos.bundle.js`).
- **Importar y Exportar Excel (`.xlsx`) y JSON desde el navegador (SheetJS local en `vendor/xlsx.full.min.js`):**
  - **Exportar:** Excel de fichas (`.xlsx`, todo en formato Texto `@` preservando ceros iniciales), Excel de años para ERP (`.xlsx`, listo para `TITULOS2.xlsx`) o respaldo `motos.json`.
  - **Importar:** acepta `.xlsx` o `.json`, valida IDs de 5 dígitos, duplicados, rango de años (`1970–2027`) y guiones sueltos antes de aplicar.

## Comandos desde PowerShell (sin navegador)
```powershell
# Regenerar motos.bundle.js después de editar data/motos.json
powershell -ExecutionPolicy Bypass -File ".\app-motos\scripts\sync_excel.ps1" -RebuildBundle

# Importar un motos.json descargado de la app y regenerar bundle
powershell -ExecutionPolicy Bypass -File ".\app-motos\scripts\sync_excel.ps1" -Importar "C:\ruta\motos.json"

# Exportar a CSV desde consola
powershell -ExecutionPolicy Bypass -File ".\app-motos\scripts\sync_excel.ps1" -Exportar ".\motos_export.csv"
```

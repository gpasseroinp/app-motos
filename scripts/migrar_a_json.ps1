<#
.SYNOPSIS
  Unifica las 5 capas JS anteriores (catalogo_motos.js, fichas_tecnicas.js, fichas_especificas.js,
  clasificador_motos.js) en un único archivo fuente data/motos.json + data/motos.bundle.js.
  También limpia menciones de SKUs de 9 dígitos para Fase 1 (MOSTRAR_SKUS_ERP = false).
#>
param(
  [string]$AppDir = (Split-Path $PSScriptRoot -Parent)
)

$ErrorActionPreference = "Stop"
$dataDir = Join-Path $AppDir "data"
$edge = @("C:\Program Files\Google\Chrome\Application\chrome.exe","C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw "No se encontró Chrome ni Edge para ejecutar la migración JS." }

$tmpHtml = Join-Path $dataDir "_tmp_migrar_motos.html"
$s1 = Get-Content (Join-Path $dataDir "catalogo_motos.js") -Raw -Encoding UTF8
$s2 = Get-Content (Join-Path $dataDir "fichas_tecnicas.js") -Raw -Encoding UTF8
$s3 = Get-Content (Join-Path $dataDir "fichas_especificas.js") -Raw -Encoding UTF8
$s4 = Get-Content (Join-Path $dataDir "clasificador_motos.js") -Raw -Encoding UTF8

$jsBody = @'
(function(){
  // Limpia cualquier código SKU de 9 dígitos (ej. 005080001, 006080001/2/7, 001200102) de los textos
  function stripSkus(val) {
    if (!val) return "";
    let s = String(val);
    // Quitar paréntesis o frases con SKUs ERP
    s = s.replace(/\s*\((?:SKUs?\s*ERP|SKU\s*ERP|confirmado\s*ERP[^)]*|reemplazo\s*comercial\s*aprobado\s*ERP[^)]*)?[^)]*\b0\d{8}\b[^)]*\)/gi, "");
    s = s.replace(/\bSKUs?\s*ERP\s*:?\s*0\d{8}(?:[\s\/,\-y]+(?:0\d{8}|\d))*/gi, "");
    s = s.replace(/\b0\d{8}(?:\/\d+)*\b/g, "");
    s = s.replace(/\(\s*[,\-\/·]*\s*\)/g, "");
    s = s.replace(/\s{2,}/g, " ").replace(/\s+([.,;:])/g, "$1").trim();
    return s;
  }

  function cleanObj(obj) {
    const out = {};
    for (const [k, v] of Object.entries(obj || {})) {
      out[k] = stripSkus(v);
    }
    return out;
  }

  const excelMotos = window.CATALOGO_MOTOS_EXCEL || [];
  const fichasPorId = window.FICHAS_POR_ID || {};
  const plataformas = window.PLATAFORMAS_BASE || {};
  const venideras = window.MOTOS_VENIDERAS_DEFAULT || [];
  const corrAnios = window.CORRECCIONES_ANIOS_POR_ID || {};

  const byId = new Map();
  for (const m of excelMotos) byId.set(m.id, { ...m, _origen: "excel" });
  for (const m of venideras) if (!byId.has(m.id)) byId.set(m.id, { ...m, _origen: "venidera" });

  const motos = [];
  for (const raw of byId.values()) {
    const baseFicha = fichasPorId[raw.id] || null;
    const corr = corrAnios[raw.id] || null;
    const specRule = (!baseFicha && typeof window.buscarFichaEspecifica === "function")
      ? window.buscarFichaEspecifica(raw)
      : null;
    const autoClass = (!baseFicha && !specRule && typeof window.clasificarMoto === "function")
      ? window.clasificarMoto(raw)
      : null;

    const platKey = (baseFicha && baseFicha.plataforma) || raw.plataforma || (autoClass && autoClass.plataforma) || "";
    const plat = platKey ? plataformas[platKey] : null;
    const baseSpecs = specRule ? specRule.specs : plat;
    const ov = baseFicha?.overrides || autoClass?.overrides || {};

    const specs = {
      rodado: cleanObj(Object.assign({}, baseSpecs?.rodado, ov.rodado)),
      motor: cleanObj(Object.assign({}, baseSpecs?.motor, ov.motor)),
      frenos: cleanObj(Object.assign({}, baseSpecs?.frenos, ov.frenos)),
      transmision: cleanObj(Object.assign({}, baseSpecs?.transmision, ov.transmision)),
      opticas: cleanObj(Object.assign({}, baseSpecs?.opticas, ov.opticas)),
      electricos: cleanObj(Object.assign({}, baseSpecs?.electricos, ov.electricos)),
      filtros: cleanObj(Object.assign({}, baseSpecs?.filtros_cables, ov.filtros_cables))
    };

    if (raw.cubiertas_erp && !baseFicha && !specRule) {
      specs.rodado.cubierta_del = raw.cubiertas_erp + " (medida de referencia)";
    }

    const desde = corr ? corr.desde : ((baseFicha && baseFicha.desde) || (specRule && specRule.desde) || raw.desde || null);
    const hasta = corr ? corr.hasta : ((baseFicha && baseFicha.hasta) || (specRule && specRule.hasta) || raw.hasta || null);
    let estado = (corr && corr.estado) || (baseFicha && baseFicha.estado) || (specRule && specRule.estado) || raw.estado || "";
    if (!estado && hasta) {
      if (desde >= 2024) estado = "lanzamiento";
      else if (hasta >= 2024) estado = "vigente";
      else estado = "discontinuada";
    }

    const isAuditada = Boolean(baseFicha || specRule || corr || raw._origen === "venidera");
    const cortes = (baseFicha?.cortes_pieza || []).map(c => ({
      pieza: stripSkus(c.pieza),
      desde: c.desde,
      hasta: c.hasta,
      certeza: c.certeza || ""
    }));

    const baseNotas = stripSkus(baseFicha?.notas || raw.notas || "");
    const notaAnio = stripSkus(corr?.nota_anio || "");
    const notas = (notaAnio && !baseNotas.includes(notaAnio))
      ? (baseNotas ? baseNotas + " · " + notaAnio : notaAnio)
      : baseNotas;

    const fuente = baseFicha
      ? "base_conocimiento/02_FICHAS_MODELOS_ARGENTINA.md"
      : (specRule
        ? "Catálogos técnicos AR (Riffel / Pietcard / NGK / Hiflofiltro)"
        : (corr ? "Corrección auditada AR" : "MODELOS Y AÑOS DE MOTOS.xlsx"));

    motos.push({
      id: raw.id,
      marca: (raw.marca || "").toUpperCase(),
      modelo: (raw.modelo || "").toUpperCase(),
      version: raw.version || "-",
      cc: Number(raw.cc) || 0,
      motor: raw.motor || "4T",
      segmento: specRule ? specRule.segmento : (plat ? plat.segmento : "Sin clasificar"),
      anios: { desde, hasta, cortes },
      estado,
      nivel: isAuditada ? "auditada" : "referencia",
      certeza: corr?.certeza || baseFicha?.certeza || specRule?.certeza || "",
      fuente,
      equivalentes: baseFicha?.equivalentes || [],
      specs,
      notas
    });
  }

  motos.sort((a, b) => {
    if (a.nivel !== b.nivel) return a.nivel === "auditada" ? -1 : 1;
    if (a.marca !== b.marca) return a.marca.localeCompare(b.marca);
    if (a.modelo !== b.modelo) return a.modelo.localeCompare(b.modelo);
    return a.id.localeCompare(b.id);
  });

  const payload = {
    version: "2.0.0",
    actualizado: new Date().toISOString().slice(0, 10),
    motos
  };
  document.getElementById("out").textContent = JSON.stringify(payload);
})();
'@

$html = "<!DOCTYPE html><html><head><meta charset=`"utf-8`"></head><body><pre id=`"out`"></pre><script>`n$s1`n$s2`n$s3`n$s4`n$jsBody`n</script></body></html>"

[System.IO.File]::WriteAllText($tmpHtml, $html, [System.Text.UTF8Encoding]::new($false))

Write-Host "Ejecutando migración con navegador headless ($edge)..."
$tmpOut = Join-Path $dataDir "_tmp_migrar_out.txt"
$tmpErr = Join-Path $dataDir "_tmp_migrar_err.txt"
$url = "file:///" + ($tmpHtml -replace '\\','/')
$proc = Start-Process -FilePath $edge -ArgumentList @("--headless=new","--disable-gpu","--dump-dom",$url) -RedirectStandardOutput $tmpOut -RedirectStandardError $tmpErr -NoNewWindow -Wait -PassThru
$fullStr = if (Test-Path $tmpOut) { [System.IO.File]::ReadAllText($tmpOut, [System.Text.Encoding]::UTF8) } else { "" }
Remove-Item $tmpHtml, $tmpOut, $tmpErr -ErrorAction SilentlyContinue

$idxStart = $fullStr.IndexOf('<pre id="out">')
$idxEnd = $fullStr.LastIndexOf('</pre>')
if ($idxStart -ge 0 -and $idxEnd -gt $idxStart) {
  $inner = $fullStr.Substring($idxStart + 14, $idxEnd - ($idxStart + 14))
  $jsonText = [System.Net.WebUtility]::HtmlDecode($inner).Trim()
} else {
  throw "No se pudo extraer el JSON generado desde el DOM. Length=$($fullStr.Length) Exit=$($proc.ExitCode)"
}

# Validar JSON
$parsed = $jsonText | ConvertFrom-Json
$total = $parsed.motos.Count
$auditadas = ($parsed.motos | Where-Object { $_.nivel -eq "auditada" }).Count
$ids = [System.Collections.Generic.HashSet[string]]::new()
$dups = 0
foreach ($m in $parsed.motos) { if (-not $ids.Add($m.id)) { $dups++ } }
$skuMatches = ([regex]::Matches($jsonText, '\b0\d{8}\b')).Count

$jsonPath = Join-Path $dataDir "motos.json"
$bundlePath = Join-Path $dataDir "motos.bundle.js"

[System.IO.File]::WriteAllText($jsonPath, $jsonText, [System.Text.UTF8Encoding]::new($false))
$bundleContent = "// Generado automáticamente desde data/motos.json — NO editar a mano`nwindow.MOTOS_DATA = $jsonText;`n"
[System.IO.File]::WriteAllText($bundlePath, $bundleContent, [System.Text.UTF8Encoding]::new($false))

Write-Host "OK: data/motos.json y data/motos.bundle.js generados."
Write-Host "  Total motos: $total | Auditadas: $auditadas | Duplicados: $dups | SKUs 9-dígitos restantes: $skuMatches"

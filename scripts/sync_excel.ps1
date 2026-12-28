<#
.SYNOPSIS
  Herramienta de consola para data/motos.json (Intercap app-motos v2):
  -RebuildBundle           : Regenera data/motos.bundle.js a partir de data/motos.json
  -Exportar [ruta.csv]     : Exporta data/motos.json a CSV compatible con Excel (UTF-8 BOM, ;)
  -Importar <ruta.json>    : Valida e importa un motos.json externo y regenera data/motos.bundle.js
#>
param(
  [switch]$RebuildBundle,
  [string]$Exportar = "",
  [string]$Importar = "",
  [string]$AppDir = (Split-Path $PSScriptRoot -Parent)
)

$ErrorActionPreference = "Stop"
$dataDir = Join-Path $AppDir "data"
$jsonPath = Join-Path $dataDir "motos.json"
$bundlePath = Join-Path $dataDir "motos.bundle.js"

function Build-Bundle($srcJsonPath) {
  $raw = [System.IO.File]::ReadAllText($srcJsonPath, [System.Text.Encoding]::UTF8).Trim()
  $parsed = $raw | ConvertFrom-Json
  if (-not $parsed.motos) { throw "JSON inválido: falta el arreglo 'motos'." }

  $seen = [System.Collections.Generic.HashSet[string]]::new()
  foreach ($m in $parsed.motos) {
    if (-not $seen.Add($m.id)) { throw "ID duplicado encontrado: $($m.id)" }
    if ($m.anios.desde -and $m.anios.hasta -and ([int]$m.anios.desde -gt [int]$m.anios.hasta)) {
      throw "Rango de años inválido en $($m.id): $($m.anios.desde) > $($m.anios.hasta)"
    }
  }

  $content = "// Generado automáticamente desde data/motos.json — NO editar a mano`nwindow.MOTOS_DATA = $raw;`n"
  [System.IO.File]::WriteAllText($bundlePath, $content, [System.Text.UTF8Encoding]::new($false))
  Write-Host "OK: motos.bundle.js regenerado ($($parsed.motos.Count) motos, 0 duplicados)."
}

if ($Importar) {
  if (-not (Test-Path $Importar)) { throw "No se encontró el archivo a importar: $Importar" }
  $rawIn = [System.IO.File]::ReadAllText($Importar, [System.Text.Encoding]::UTF8).Trim()
  $null = $rawIn | ConvertFrom-Json
  [System.IO.File]::WriteAllText($jsonPath, $rawIn, [System.Text.UTF8Encoding]::new($false))
  Build-Bundle $jsonPath
  exit 0
}

if ($Exportar) {
  $data = ([System.IO.File]::ReadAllText($jsonPath, [System.Text.Encoding]::UTF8)) | ConvertFrom-Json
  $lines = [System.Collections.Generic.List[string]]::new()
  $lines.Add('"ID Moto";"Marca";"Modelo";"Versión";"CC";"Motor";"Segmento";"Año Desde";"Año Hasta";"Estado";"Nivel";"Cubierta Delantera";"Cubierta Trasera";"Cilindro";"Freno Delantero";"Transmisión"')
  foreach ($m in $data.motos) {
    $vals = @(
      $m.id, $m.marca, $m.modelo, $m.version, $m.cc, $m.motor, $m.segmento,
      $m.anios.desde, $m.anios.hasta, $m.estado, $m.nivel,
      $m.specs.rodado.cubierta_del, $m.specs.rodado.cubierta_tras,
      $m.specs.motor.cilindro_diametro, $m.specs.frenos.delantero, $m.specs.transmision.relacion
    ) | ForEach-Object { '"' + (([string]$_) -replace '"','""') + '"' }
    $lines.Add(($vals -join ';'))
  }
  [System.IO.File]::WriteAllText($Exportar, ($lines -join "`r`n"), [System.Text.UTF8Encoding]::new($true))
  Write-Host "OK: Exportadas $($data.motos.Count) motos a $Exportar"
  exit 0
}

# Por defecto o con -RebuildBundle
Build-Bundle $jsonPath

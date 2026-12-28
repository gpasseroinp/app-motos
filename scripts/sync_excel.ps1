<#
.SYNOPSIS
  Sincroniza todas las fuentes Excel del workspace Intercap hacia app-motos/data/:
  1) MODELOS Y AÑOS DE MOTOS.xlsx -> catalogo_motos.js (3.785 modelos)
  2) 004 - PARTES RUEDA.xlsx (Atributos + Aplicaciones) -> repuestos_erp.js (Pastillas, Zapatas, Llantas, Aros, Portacoronas, Mazas, Seguros, Estiracadenas con medidas mm y equivalencias ORA/Litton/Fras-le/Bosch/HYD/EBC)
  3) TITULOS2.xlsx, TITULOS4.xlsx, cubiertas 24-12/TITULOS4.xlsx, titulos carga de marcas.xlsx -> Cubiertas ERP (SKU + medida + años)
  4) llantas/llantas_codigos.xlsx -> Llantas completas REINF (SKUs 013180001..013180015)
#>
param(
  [string]$RootDir = (Split-Path $PSScriptRoot -Parent | Split-Path -Parent),
  [string]$DataDir = (Join-Path (Split-Path $PSScriptRoot -Parent) "data")
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression.FileSystem

function Read-SharedStrings($zip) {
  $strings = [System.Collections.Generic.List[string]]::new()
  $ssEntry = $zip.GetEntry("xl/sharedStrings.xml")
  if ($null -eq $ssEntry) { return $strings }
  $sr = New-Object System.IO.StreamReader($ssEntry.Open(), [System.Text.Encoding]::UTF8)
  [xml]$ssXml = $sr.ReadToEnd(); $sr.Close()
  foreach ($si in $ssXml.sst.si) {
    if ($null -ne $si.t) {
      if ($si.t -is [string]) { $strings.Add($si.t) } else { $strings.Add($si.t.InnerText) }
    } elseif ($null -ne $si.r) {
      $sb = New-Object System.Text.StringBuilder
      foreach ($r in $si.r) {
        if ($r.t -is [string]) { [void]$sb.Append($r.t) } elseif ($null -ne $r.t) { [void]$sb.Append($r.t.InnerText) }
      }
      $strings.Add($sb.ToString())
    } else {
      $strings.Add("")
    }
  }
  return $strings
}

function Get-CellVal($cell, $strings) {
  if ($null -eq $cell) { return "" }
  $v = $cell.v
  if ($null -eq $v) {
    if ($null -ne $cell.is -and $null -ne $cell.is.t) { return [string]$cell.is.t }
    return ""
  }
  if ($cell.t -eq "s") { return $strings[[int]$v] }
  return [string]$v
}

function Get-Col($ref) { return ($ref -replace '[0-9]', '') }

# Contenedor maestro de repuestos reales ERP indexado por ID Moto (5 dígitos)
$repuestosPorMoto = @{}
function Add-RepuestoMoto($idPad, $item) {
  if (-not $repuestosPorMoto.ContainsKey($idPad)) {
    $repuestosPorMoto[$idPad] = [System.Collections.Generic.List[object]]::new()
  }
  # Evitar duplicados por SKU + rubro
  foreach ($ex in $repuestosPorMoto[$idPad]) {
    if ($ex.sku -eq $item.sku -and $ex.rubro -eq $item.rubro) { return }
  }
  $repuestosPorMoto[$idPad].Add($item)
}

# ==============================================================================
# 1. EXTRAER 004 - PARTES RUEDA.xlsx (Atributos + Aplicaciones por ID Moto)
# ==============================================================================
$ruedaPath = Join-Path $RootDir "004 - PARTES RUEDA.xlsx"
if (Test-Path $ruedaPath) {
  Write-Host "Extrayendo 004 - PARTES RUEDA.xlsx..."
  $z = [System.IO.Compression.ZipFile]::OpenRead($ruedaPath)
  try {
    $strs = Read-SharedStrings $z

    # 1A. Atributos (sheet1) indexados por CODIGO (col B)
    $attrBySku = @{}
    $e1 = $z.GetEntry("xl/worksheets/sheet1.xml")
    $sr = New-Object System.IO.StreamReader($e1.Open(), [System.Text.Encoding]::UTF8)
    [xml]$sh1 = $sr.ReadToEnd(); $sr.Close()

    $rowIdx = 0
    foreach ($row in $sh1.worksheet.sheetData.row) {
      $rowIdx++
      if ($rowIdx -eq 1) { continue }
      $cols = @{}
      foreach ($c in $row.c) {
        $cols[(Get-Col $c.r)] = ((Get-CellVal $c $strs) -replace '\u00A0', ' ').Trim()
      }
      $sku = $cols["B"]
      if (-not $sku) { continue }

      $medidas = @()
      if ($cols["F"] -and $cols["G"]) { $medidas += "$($cols['F'])x$($cols['G']) mm" }
      if ($cols["J"] -and $cols["K"]) {
        $esp = if ($cols["L"]) { "x$($cols['L'])" } else { "" }
        $medidas += "$($cols['J'])x$($cols['K'])$esp mm"
      }
      if ($cols["M"] -and $cols["N"]) {
        $medidas += "Int:$($cols['M'])x$($cols['N'])"
      }

      $equivs = @()
      if ($cols["S"]) { $equivs += "ORA:$($cols['S'])" }
      if ($cols["T"]) { $equivs += "Litton:$($cols['T'])" }
      if ($cols["U"]) { $equivs += "Fras-le:$($cols['U'])" }
      if ($cols["V"]) { $equivs += "HYD:$($cols['V'])" }
      if ($cols["W"]) { $equivs += "Bosch:$($cols['W'])" }
      if ($cols["X"]) { $equivs += "EBC:$($cols['X'])" }

      $attrBySku[$sku] = [PSCustomObject]@{
        tipo    = $cols["A"]
        sku     = $sku
        desc    = $cols["C"]
        prod    = $cols["D"]
        marca   = $cols["E"]
        medida  = ($medidas -join " | ")
        equivs  = ($equivs -join " · ")
      }
    }
    Write-Host "  Atributos leídos: $($attrBySku.Count)"

    # 1B. Aplicaciones (sheet2)
    $e2 = $z.GetEntry("xl/worksheets/sheet2.xml")
    $sr = New-Object System.IO.StreamReader($e2.Open(), [System.Text.Encoding]::UTF8)
    [xml]$sh2 = $sr.ReadToEnd(); $sr.Close()

    $appCount = 0
    $rowIdx = 0
    foreach ($row in $sh2.worksheet.sheetData.row) {
      $rowIdx++
      if ($rowIdx -eq 1) { continue }
      $sku = ""; $desc = ""; $sub = ""; $marca = ""; $idMoto = ""
      foreach ($c in $row.c) {
        $col = Get-Col $c.r
        if ($col -in @("A","B","C","D","E")) {
          $val = ((Get-CellVal $c $strs) -replace '\u00A0', ' ').Trim()
          if ($col -eq "A") { $sku = $val }
          elseif ($col -eq "B") { $desc = $val }
          elseif ($col -eq "C") { $sub = $val }
          elseif ($col -eq "D") { $marca = $val }
          elseif ($col -eq "E") { $idMoto = $val }
        }
      }
      if ($idMoto -match '^\d{1,5}$' -and $idMoto -ne "00000" -and $sku) {
        $idPad = $idMoto.PadLeft(5, '0')
        $at = $attrBySku[$sku]
        $item = [ordered]@{
          sku    = $sku
          rubro  = if ($sub) { $sub } elseif ($at) { $at.prod } else { "PARTE RUEDA" }
          marca  = if ($marca) { $marca } elseif ($at) { $at.marca } else { "" }
          desc   = if ($desc) { $desc } elseif ($at) { $at.desc } else { "" }
          medida = if ($at) { $at.medida } else { "" }
          equivs = if ($at) { $at.equivs } else { "" }
          fuente = "ERP 004"
        }
        Add-RepuestoMoto $idPad ([PSCustomObject]$item)
        $appCount++
      }
    }
    Write-Host "  Aplicaciones 004 vinculadas: $appCount en $($repuestosPorMoto.Count) motos"
  } finally { $z.Dispose() }
}

# ==============================================================================
# 2. EXTRAER CUBIERTAS Y AÑOS ERP (TITULOS2, TITULOS4, cubiertas 24-12, titulos carga de marcas)
# ==============================================================================
$erpYearsById = @{}
$erpTiresById = @{}

$erpFiles = @(
  @{ path = (Join-Path $RootDir "TITULOS2.xlsx"); colId = "C"; colSku = "B"; colDesc = "D"; colYears = "F"; colTipo = "A"; label = "ERP TITULOS2" },
  @{ path = (Join-Path $RootDir "TITULOS4.xlsx"); colId = "C"; colSku = "B"; colDesc = "D"; colYears = "F"; colTipo = "A"; label = "ERP TITULOS4" },
  @{ path = (Join-Path $RootDir "cubiertas 24-12\TITULOS4.xlsx"); colId = "C"; colSku = "B"; colDesc = "D"; colYears = "F"; colTipo = "A"; label = "ERP Eurogrip" },
  @{ path = (Join-Path $RootDir "titulos carga de marcas.xlsx"); colId = "C"; colSku = "B"; colDesc = "A"; colYears = "E"; colTipo = ""; label = "ERP Carga Marcas" }
)

foreach ($ef in $erpFiles) {
  if (-not (Test-Path $ef.path)) { continue }
  Write-Host "Leyendo $($ef.label): $(Split-Path $ef.path -Leaf)"
  $z = [System.IO.Compression.ZipFile]::OpenRead($ef.path)
  try {
    $strs = Read-SharedStrings $z
    $e1 = $z.GetEntry("xl/worksheets/sheet1.xml")
    if ($null -eq $e1) { continue }
    $sr = New-Object System.IO.StreamReader($e1.Open(), [System.Text.Encoding]::UTF8)
    [xml]$sh = $sr.ReadToEnd(); $sr.Close()

    $lastDesc = ""
    foreach ($row in $sh.worksheet.sheetData.row) {
      $tipo = ""; $sku = ""; $id = ""; $desc = ""; $years = ""
      foreach ($c in $row.c) {
        $col = Get-Col $c.r
        $val = ((Get-CellVal $c $strs) -replace '\u00A0', ' ').Trim()
        if ($ef.colTipo -and $col -eq $ef.colTipo) { $tipo = $val }
        elseif ($col -eq $ef.colSku) { $sku = $val }
        elseif ($col -eq $ef.colId) { $id = $val }
        elseif ($col -eq $ef.colDesc) { $desc = $val }
        elseif ($col -eq $ef.colYears) { $years = $val }
      }
      if ($desc) { $lastDesc = $desc }
      $effDesc = if ($desc) { $desc } else { $lastDesc }

      if ($id -match '^\d{1,5}$' -and $id -ne "00000") {
        $idPad = $id.PadLeft(5, '0')
        if ($years -match '^\d{4}') {
          $nums = $years -split '-' | Where-Object { $_ -match '^\d{4}$' } | ForEach-Object { [int]$_ }
          if ($nums.Count -gt 0) {
            $mn = ($nums | Measure-Object -Minimum).Minimum
            $mx = ($nums | Measure-Object -Maximum).Maximum
            if (-not $erpYearsById.ContainsKey($idPad)) { $erpYearsById[$idPad] = @($mn, $mx) }
            else {
              $prev = $erpYearsById[$idPad]
              $erpYearsById[$idPad] = @([Math]::Min($prev[0], $mn), [Math]::Max($prev[1], $mx))
            }
          }
        }
        # Extraer medida de cubierta o faro
        $med = ""
        if ($effDesc -match '(\d{2,3}[/ ]\d{2,3}[ -]?R?\d{2}|\d\.\d{2}[ -]\d{2})') {
          $med = $Matches[1] -replace '\s+', '/'
          if (-not $erpTiresById.ContainsKey($idPad)) { $erpTiresById[$idPad] = [System.Collections.Generic.HashSet[string]]::new() }
          [void]$erpTiresById[$idPad].Add($med)
        }
        if ($sku -and $sku -match '^\d{6,10}$') {
          $rubro = if ($tipo -eq "029" -or $effDesc -match 'FARO') { "FARO / OPTICA" } else { "CUBIERTA" }
          $marcaProd = if ($effDesc -match 'EUROGRIP') { "EUROGRIP" } elseif ($effDesc -match 'KENDA') { "KENDA" } elseif ($effDesc -match 'GIGA') { "GIGA" } else { "" }
          Add-RepuestoMoto $idPad ([PSCustomObject]@{
            sku    = $sku
            rubro  = $rubro
            marca  = $marcaProd
            desc   = $effDesc
            medida = $med
            equivs = ""
            fuente = $ef.label
          })
        }
      }
    }
  } finally { $z.Dispose() }
}

# ==============================================================================
# 3. EXTRAER llantas/llantas_codigos.xlsx (catálogo de referencia de llantas REINF)
# ==============================================================================
$llantasCat = [System.Collections.Generic.List[object]]::new()
$llantasPath = Join-Path $RootDir "llantas\llantas_codigos.xlsx"
if (Test-Path $llantasPath) {
  Write-Host "Leyendo llantas_codigos.xlsx..."
  $z = [System.IO.Compression.ZipFile]::OpenRead($llantasPath)
  try {
    $strs = Read-SharedStrings $z
    $e1 = $z.GetEntry("xl/worksheets/sheet1.xml")
    $sr = New-Object System.IO.StreamReader($e1.Open(), [System.Text.Encoding]::UTF8)
    [xml]$sh = $sr.ReadToEnd(); $sr.Close()
    $rIdx = 0
    foreach ($row in $sh.worksheet.sheetData.row) {
      $rIdx++
      if ($rIdx -eq 1) { continue }
      $cols = @{}
      foreach ($c in $row.c) { $cols[(Get-Col $c.r)] = ((Get-CellVal $c $strs) -replace '\u00A0', ' ').Trim() }
      if ($cols["C"]) {
        $llantasCat.Add([PSCustomObject]@{
          sku    = $cols["C"]
          desc   = $cols["D"]
          marca  = $cols["F"]
          medida = $cols["G"]
        })
      }
    }
  } finally { $z.Dispose() }
}

# ==============================================================================
# 4. EXTRAER MODELOS Y AÑOS DE MOTOS.xlsx (3.785 modelos)
# ==============================================================================
$ExcelPath = Join-Path $RootDir "MODELOS Y AÑOS DE MOTOS.xlsx"
Write-Host "Leyendo Excel maestro: $ExcelPath"
$zip = [System.IO.Compression.ZipFile]::OpenRead($ExcelPath)

try {
  $strings = Read-SharedStrings $zip

  $yearsByKey = @{}
  $e5 = $zip.GetEntry("xl/worksheets/sheet5.xml")
  if ($null -ne $e5) {
    $sr = New-Object System.IO.StreamReader($e5.Open(), [System.Text.Encoding]::UTF8)
    [xml]$sh5 = $sr.ReadToEnd(); $sr.Close()
    foreach ($row in $sh5.worksheet.sheetData.row) {
      $cText = ""; $eYears = ""
      foreach ($c in $row.c) {
        $col = Get-Col $c.r
        if ($col -eq "C") { $cText = (Get-CellVal $c $strings) -replace '\u00A0', ' ' }
        elseif ($col -eq "E") { $eYears = (Get-CellVal $c $strings).Trim() }
      }
      if ($cText -and $eYears -match '^\d{4}') {
        $normKey = ($cText.ToUpper() -replace '\s+', ' ').Trim()
        if (-not $yearsByKey.ContainsKey($normKey)) { $yearsByKey[$normKey] = $eYears }
      }
    }
  }

  $e4 = $zip.GetEntry("xl/worksheets/sheet4.xml")
  $sr = New-Object System.IO.StreamReader($e4.Open(), [System.Text.Encoding]::UTF8)
  [xml]$sh4 = $sr.ReadToEnd(); $sr.Close()

  $tvYears = @{}
  foreach ($row in $sh4.worksheet.sheetData.row) {
    $rIdx = [int]$row.r
    if ($rIdx -lt 3) { continue }
    $cols = @{}
    foreach ($c in $row.c) { $cols[(Get-Col $c.r)] = ((Get-CellVal $c $strings) -replace '\u00A0', ' ').Trim() }
    if ($cols["K"] -and $cols["L"] -and $cols["P"] -and $cols["Q"]) {
      $kKey = ("$($cols['K'])|$($cols['L'])|$($cols['M'])|$($cols['N'])").ToUpper() -replace '\s+', ' '
      if (-not $tvYears.ContainsKey($kKey)) { $tvYears[$kKey] = @($cols["P"], $cols["Q"]) }
    }
  }

  $motos = [System.Collections.Generic.List[object]]::new()
  foreach ($row in $sh4.worksheet.sheetData.row) {
    $rIdx = [int]$row.r
    if ($rIdx -lt 4) { continue }
    $cols = @{}
    foreach ($c in $row.c) { $cols[(Get-Col $c.r)] = ((Get-CellVal $c $strings) -replace '\u00A0', ' ').Trim() }

    $id = $cols["A"]; $marca = $cols["B"]; $modelo = $cols["C"]
    if (-not $id -or $id -eq "00000" -or (-not $marca -and -not $modelo)) { continue }

    $idPadded = $id.PadLeft(5, '0')
    $version = if ($cols["D"]) { $cols["D"] } else { "-" }
    $ccRaw = $cols["E"]
    $cc = 0
    [void][int]::TryParse(($ccRaw -replace '[^0-9]', ''), [ref]$cc)
    $motor = if ($cols["F"]) { $cols["F"] } else { "4T" }

    $yFrom = $null; $yTo = $null; $tmp = 0
    if ($cols["G"] -and [int]::TryParse($cols["G"], [ref]$tmp) -and $tmp -ge 1950 -and $tmp -le 2035) { $yFrom = $tmp }
    if ($cols["H"] -and [int]::TryParse($cols["H"], [ref]$tmp) -and $tmp -ge 1950 -and $tmp -le 2035) { $yTo = $tmp }

    $erpConfirmado = $false
    if ($erpYearsById.ContainsKey($idPadded)) {
      $pair = $erpYearsById[$idPadded]
      if (-not $yFrom) { $yFrom = $pair[0] }
      if (-not $yTo) { $yTo = $pair[1] }
      $erpConfirmado = $true
    }
    if (-not $yFrom -or -not $yTo) {
      $pipeKey = ("$marca | $modelo | $version | $ccRaw | $motor").ToUpper() -replace '\s+', ' '
      if ($yearsByKey.ContainsKey($pipeKey)) {
        $parts = $yearsByKey[$pipeKey] -split '-' | Where-Object { $_ -match '^\d{4}$' } | ForEach-Object { [int]$_ }
        if ($parts.Count -gt 0) {
          if (-not $yFrom) { $yFrom = ($parts | Measure-Object -Minimum).Minimum }
          if (-not $yTo) { $yTo = ($parts | Measure-Object -Maximum).Maximum }
        }
      }
    }
    if (-not $yFrom -or -not $yTo) {
      $tvKey = ("$marca|$modelo|$version|$ccRaw").ToUpper() -replace '\s+', ' '
      if ($tvYears.ContainsKey($tvKey)) {
        $pair = $tvYears[$tvKey]
        if ([int]::TryParse($pair[0], [ref]$tmp)) { $yFrom = $tmp }
        if ([int]::TryParse($pair[1], [ref]$tmp)) { $yTo = $tmp }
      }
    }

    $cubErp = if ($erpTiresById.ContainsKey($idPadded)) { ($erpTiresById[$idPadded] | Sort-Object) -join ", " } else { $null }
    $hasRep = $repuestosPorMoto.ContainsKey($idPadded)

    $obj = [ordered]@{
      id      = $idPadded
      marca   = $marca
      modelo  = $modelo
      version = $version
      cc      = $cc
      motor   = $motor
      desde   = $yFrom
      hasta   = $yTo
    }
    if ($cubErp) { $obj.cubiertas_erp = $cubErp }
    if ($erpConfirmado -or $hasRep) { $obj.erp = $true }
    $motos.Add([PSCustomObject]$obj)
  }

  if (-not (Test-Path $DataDir)) { New-Item -ItemType Directory -Path $DataDir -Force | Out-Null }

  # Escribir catalogo_motos.js
  $catPath = Join-Path $DataDir "catalogo_motos.js"
  $jsonCat = $motos | ConvertTo-Json -Depth 4 -Compress
  $contentCat = "// Generado desde MODELOS Y AÑOS DE MOTOS.xlsx + ERP ($(Get-Date -Format 'yyyy-MM-dd HH:mm'))`n" +
                "// Total: $($motos.Count) motos`n" +
                "window.CATALOGO_MOTOS_EXCEL = $jsonCat;`n"
  [System.IO.File]::WriteAllText($catPath, $contentCat, [System.Text.UTF8Encoding]::new($false))

  # Escribir repuestos_erp.js
  $repPath = Join-Path $DataDir "repuestos_erp.js"
  $jsonRep = $repuestosPorMoto | ConvertTo-Json -Depth 5 -Compress
  $jsonLlantas = $llantasCat | ConvertTo-Json -Depth 4 -Compress
  $contentRep = "// Repuestos reales ERP Intercap indexados por ID Moto ($(Get-Date -Format 'yyyy-MM-dd HH:mm'))`n" +
                "// Motos con SKUs ERP reales: $($repuestosPorMoto.Count)`n" +
                "window.REPUESTOS_ERP_POR_MOTO = $jsonRep;`n" +
                "window.CATALOGO_LLANTAS_REINF = $jsonLlantas;`n"
  [System.IO.File]::WriteAllText($repPath, $contentRep, [System.Text.UTF8Encoding]::new($false))

  Write-Host "OK: $($motos.Count) motos -> catalogo_motos.js | $($repuestosPorMoto.Count) motos con SKUs ERP reales -> repuestos_erp.js"
}
finally {
  $zip.Dispose()
}

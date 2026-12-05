# Exporta um mapa do Tiled (maps\Map<Id>.tmj) + seus tilesets (.tsj) para o formato
# runtime do VisuStella TiledMZ (maps\Map<Id>.json + maps\<Tileset>.json) e gera o
# parallax de alinhamento 1:1 no editor do RPG Maker MZ (img\parallaxes\!map<Id>.png).
#
# Uso:
#   powershell -ExecutionPolicy Bypass -File Tiled\tools\export_to_rmmz.ps1 -MapId 1
#   powershell -ExecutionPolicy Bypass -File Tiled\tools\export_to_rmmz.ps1 -MapId 2 -Source maps\Map2.tmj
param(
  [Parameter(Mandatory = $true)]
  [int]$MapId,
  [string]$Source = ""
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$root = (Resolve-Path "$PSScriptRoot\..\..").Path
$mapsDir = Join-Path $root "maps"
$parallaxesDir = Join-Path $root "img\parallaxes"
$tilesetsImgDir = Join-Path $root "img\tilesets"
$rasterizer = "C:\Program Files\Tiled\tmxrasterizer.exe"

if (-not (Test-Path $parallaxesDir)) { New-Item -ItemType Directory -Path $parallaxesDir | Out-Null }

if ([string]::IsNullOrWhiteSpace($Source)) {
  $srcPath = Join-Path $mapsDir "Map$MapId.tmj"
} else {
  $srcPath = if ([System.IO.Path]::IsPathRooted($Source)) { $Source } else { Join-Path $root $Source }
}

if (-not (Test-Path $srcPath)) {
  throw "Mapa fonte Tiled nao encontrado: $srcPath. Crie o mapa no Tiled em maps\Map$MapId.tmj primeiro."
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$mapObj = (Get-Content -Path $srcPath -Raw -Encoding UTF8) | ConvertFrom-Json

# 1. Validacoes estruturais obrigatorias (48x48 e 4 Group Layers)
if ($mapObj.tilewidth -ne 48 -or $mapObj.tileheight -ne 48) {
  throw "Escala invalida ($($mapObj.tilewidth)x$($mapObj.tileheight)). Todo mapa deve usar 48x48 px."
}

$topLayerNames = @($mapObj.layers | ForEach-Object { $_.name })
$missingGroups = @(@("Below", "Same", "Above", "System") | Where-Object { $topLayerNames -notcontains $_ })
if ($missingGroups.Count -gt 0) {
  Write-Warning "Grupos padrao ausentes no topo do mapa: $($missingGroups -join ', '). Padrao VisuStella esperado: Below, Same, Above, System."
}

# 2. Exportar tilesets externos (.tsj -> .json) e normalizar caminhos para VisuStella (paths.shift)
$exportedTilesets = @()
foreach ($tsRef in $mapObj.tilesets) {
  if ($null -eq $tsRef.source) { continue }

  $srcTsRel = $tsRef.source
  $srcTsPath = Join-Path (Split-Path $srcPath -Parent) $srcTsRel
  if (-not (Test-Path $srcTsPath)) {
    throw "Tileset referenciado nao encontrado: $srcTsPath (referencia '$srcTsRel')"
  }

  $tsBaseName = [System.IO.Path]::GetFileNameWithoutExtension($srcTsPath)
  $tsObj = (Get-Content -Path $srcTsPath -Raw -Encoding UTF8) | ConvertFrom-Json

  if ($null -ne $tsObj.image -and $tsObj.image -ne "") {
    $imgFileName = [System.IO.Path]::GetFileName($tsObj.image)
    $expectedImgPath = Join-Path $tilesetsImgDir $imgFileName
    if (-not (Test-Path $expectedImgPath)) {
      throw "Imagem do tileset nao encontrada em img\tilesets\: $expectedImgPath"
    }

    $img = [System.Drawing.Image]::FromFile($expectedImgPath)
    try {
      if ($img.Width -gt 1024 -or $img.Height -gt 1024) {
        throw "Imagem '$imgFileName' tem $($img.Width)x$($img.Height)px (excede limite WebGL 1024x1024 do RMMZ)."
      }
      $tsObj.imagewidth = $img.Width
      $tsObj.imageheight = $img.Height
    } finally {
      $img.Dispose()
    }

    # Regra critica VisuStella paths.shift(): sempre "../img/tilesets/<Arquivo>.png"
    $tsObj.image = "../img/tilesets/$imgFileName"
  }

  $outTsName = "$tsBaseName.json"
  $outTsPath = Join-Path $mapsDir $outTsName
  $tsJson = $tsObj | ConvertTo-Json -Depth 20
  [System.IO.File]::WriteAllText($outTsPath, $tsJson, $utf8NoBom)

  $tsRef.source = $outTsName
  $exportedTilesets += "maps/$outTsName"
}

# 3. Gravar mapa runtime no padrao exato do VisuMZ_5_TiledMZ.js: maps/Map<Id>.json
$outMapPath = Join-Path $mapsDir "Map$MapId.json"
$mapJson = $mapObj | ConvertTo-Json -Depth 30
[System.IO.File]::WriteAllText($outMapPath, $mapJson, $utf8NoBom)

# 4. Exportar parallax 1:1 para o editor do RPG Maker MZ (img/parallaxes/!map<Id>.png)
$parallaxName = "!map$MapId"
$outParallaxPath = Join-Path $parallaxesDir "$parallaxName.png"
if (-not (Test-Path $rasterizer)) {
  throw "tmxrasterizer.exe nao encontrado em: $rasterizer"
}

$prevQt = $env:QT_QPA_PLATFORM
$env:QT_QPA_PLATFORM = "windows"
try {
  & $rasterizer --scale 1 $outMapPath $outParallaxPath
  if ($LASTEXITCODE -ne 0) {
    throw "tmxrasterizer falhou com exit code $LASTEXITCODE"
  }
} finally {
  if ($null -eq $prevQt) { Remove-Item Env:QT_QPA_PLATFORM -ErrorAction SilentlyContinue } else { $env:QT_QPA_PLATFORM = $prevQt }
}

if (-not (Test-Path $outParallaxPath)) {
  throw "Parallax nao foi gerado em: $outParallaxPath"
}

$expectedPxW = [int]$mapObj.width * 48
$expectedPxH = [int]$mapObj.height * 48
$pImg = [System.Drawing.Image]::FromFile($outParallaxPath)
try {
  $actualPxW = $pImg.Width
  $actualPxH = $pImg.Height
} finally {
  $pImg.Dispose()
}

if ($actualPxW -ne $expectedPxW -or $actualPxH -ne $expectedPxH) {
  throw "Dimensao do parallax divergente: gerado ${actualPxW}x${actualPxH}px, esperado ${expectedPxW}x${expectedPxH}px."
}

$summary = [ordered]@{
  ok               = $true
  mapId            = $MapId
  sourceTmj        = "maps/Map$MapId.tmj"
  runtimeJson      = "maps/Map$MapId.json"
  exportedTilesets = $exportedTilesets
  width            = [int]$mapObj.width
  height           = [int]$mapObj.height
  parallaxName     = $parallaxName
  parallaxFile     = "img/parallaxes/$parallaxName.png"
  parallaxPixels   = "${actualPxW}x${actualPxH}"
  missingGroups    = $missingGroups
}

$summary | ConvertTo-Json -Depth 5

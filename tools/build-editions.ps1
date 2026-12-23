param(
    [ValidateSet("all", "full", "steam")]
    [string]$Edition = "all",

    [string]$OutDir = "C:\Users\Ivan\Projects\Builds",

    [string]$NwjsDir = "C:\Program Files (x86)\Steam\steamapps\common\RPG Maker MZ\nwjs-win",

    [switch]$NoZip
)

$ErrorActionPreference = "Stop"
$scriptPath = Join-Path $PSScriptRoot "build_editions.js"

$nodeArgs = @($scriptPath, "--edition", $Edition, "--out", $OutDir, "--nwjs", $NwjsDir)
if ($NoZip) {
    $nodeArgs += "--no-zip"
}

& node @nodeArgs
exit $LASTEXITCODE

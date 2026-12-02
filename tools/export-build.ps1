$ErrorActionPreference = 'Stop'
$Root = Resolve-Path (Join-Path $PSScriptRoot '..')
Push-Location $Root
try {
  npm run build:export
  if ($LASTEXITCODE -ne 0) { throw "Release export failed: $LASTEXITCODE" }
} finally {
  Pop-Location
}

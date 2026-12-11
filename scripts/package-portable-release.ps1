<#
.SYNOPSIS
  Dong goi ban Mipec ShanFlow Portable (khong kem user-data hay backup) de tai len GitHub Releases.
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\scripts\package-portable-release.ps1
#>
param(
  [string]$OutZip = ""
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$RuntimeDir = Join-Path $Root "runtime"
if (-not (Test-Path (Join-Path $RuntimeDir "ShanFlow.exe"))) {
  throw "Khong tim thay $RuntimeDir\ShanFlow.exe"
}

$DistDir = Join-Path $Root "dist"
New-Item -ItemType Directory -Force -Path $DistDir | Out-Null
if (-not $OutZip) {
  $OutZip = Join-Path $DistDir "Mipec-ShanFlow-Portable-win64.zip"
}

$StageDir = Join-Path $env:TEMP ("mipec-shanflow-stage-" + [Guid]::NewGuid().ToString("N").Substring(0, 8))
New-Item -ItemType Directory -Force -Path $StageDir | Out-Null

try {
  $StageRuntime = Join-Path $StageDir "runtime"
  New-Item -ItemType Directory -Force -Path $StageRuntime | Out-Null

  # Copy runtime sach, loai bo cac file tam/backup
  $rcArgs = @(
    $RuntimeDir,
    $StageRuntime,
    "/E", "/COPY:DAT", "/R:2", "/W:1", "/NFL", "/NDL", "/NP",
    "/XF", "*.bak", "*.fixed", "*.new", "*.tmp", "*.log"
  )
  & robocopy @rcArgs | Out-Null
  if ($LASTEXITCODE -ge 8) {
    throw "Robocopy that bai voi ma loi $LASTEXITCODE"
  }

  # Tao thu muc user-data rong cho che do Portable
  New-Item -ItemType Directory -Force -Path (Join-Path $StageDir "user-data") | Out-Null

  # Kem script khoi chay & README & assets (icon/logo)
  $StageScripts = Join-Path $StageDir "scripts"
  New-Item -ItemType Directory -Force -Path $StageScripts | Out-Null
  Copy-Item -Force (Join-Path $Root "scripts\launch-mipec-shanflow.cmd") $StageScripts
  Copy-Item -Force (Join-Path $Root "scripts\switch-shortcuts-to-E.cmd") $StageScripts
  if (Test-Path (Join-Path $Root "Mipec ShanFlow.cmd")) {
    Copy-Item -Force (Join-Path $Root "Mipec ShanFlow.cmd") $StageDir
  }
  if (Test-Path (Join-Path $Root "assets")) {
    $StageAssets = Join-Path $StageDir "assets"
    New-Item -ItemType Directory -Force -Path $StageAssets | Out-Null
    Copy-Item -Force (Join-Path $Root "assets\*") $StageAssets -ErrorAction SilentlyContinue
  }
  if (Test-Path (Join-Path $Root "README.md")) {
    Copy-Item -Force (Join-Path $Root "README.md") $StageDir
  }

  if (Test-Path $OutZip) { Remove-Item -Force $OutZip }
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  [System.IO.Compression.ZipFile]::CreateFromDirectory($StageDir, $OutZip, [System.IO.Compression.CompressionLevel]::Optimal, $false)

  $Hash = (Get-FileHash -Path $OutZip -Algorithm SHA256).Hash
  $SizeMB = [math]::Round((Get-Item $OutZip).Length / 1MB, 2)
  Write-Output "OK: $OutZip ($SizeMB MB)"
  Write-Output "SHA256: $Hash"
} finally {
  if (Test-Path $StageDir) {
    Remove-Item -Recurse -Force $StageDir -ErrorAction SilentlyContinue
  }
}

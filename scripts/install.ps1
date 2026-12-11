<#
.SYNOPSIS
  Cai dat Mipec ShanFlow Portable tren Windows bang 1 lenh tu GitHub Releases hoac file ZIP noi bo.
.EXAMPLE
  # Cai tu GitHub Releases:
  powershell -NoProfile -ExecutionPolicy Bypass -Command "& ([scriptblock]::Create((irm 'https://raw.githubusercontent.com/<OWNER>/<REPO>/main/scripts/install.ps1'))) -Repo '<OWNER>/<REPO>'"
.EXAMPLE
  # Cai tu file ZIP noi bo:
  .\scripts\install.ps1 -FromLocalZip .\dist\Mipec-ShanFlow-Portable-win64.zip -InstallDir "E:\Mipec ShanFlow"
#>
param(
  [string]$Repo = "",
  [string]$Tag = "latest",
  [string]$AssetName = "Mipec-ShanFlow-Portable-win64.zip",
  [string]$InstallDir = (Join-Path $env:LOCALAPPDATA "Mipec ShanFlow"),
  [string]$FromLocalZip = "",
  [string]$ExpectedSha256 = "",
  [switch]$NoShortcut,
  [switch]$Launch
)

$ErrorActionPreference = "Stop"

function New-AppShortcut {
  param([string]$ShortcutPath, [string]$TargetExe, [string]$WorkDir, [string]$IconPath = "")
  $wsh = New-Object -ComObject WScript.Shell
  $sc = $wsh.CreateShortcut($ShortcutPath)
  $sc.TargetPath = $TargetExe
  $sc.WorkingDirectory = $WorkDir
  if ($IconPath -and (Test-Path $IconPath)) {
    $sc.IconLocation = "$IconPath,0"
  }
  $sc.Save()
}

$TempZip = $null
try {
  if ($FromLocalZip) {
    if (-not (Test-Path $FromLocalZip)) {
      throw "Khong tim thay file ZIP: $FromLocalZip"
    }
    $ZipPath = (Resolve-Path $FromLocalZip).Path
  } else {
    if (-not $Repo) {
      throw "Can truyen tham so -Repo '<OWNER>/<REPO>' (vi du: -Repo 'myuser/mipec-shanflow') hoac -FromLocalZip."
    }
    $ApiUrl = if ($Tag -eq "latest") {
      "https://api.github.com/repos/$Repo/releases/latest"
    } else {
      "https://api.github.com/repos/$Repo/releases/tags/$Tag"
    }
    Write-Output "[1/4] Dang lay thong tin ban phat hanh tu $ApiUrl..."
    $Release = Invoke-RestMethod -Uri $ApiUrl -Headers @{ "User-Agent" = "Mipec-ShanFlow-Installer" }
    $Asset = $Release.assets | Where-Object { $_.name -eq $AssetName } | Select-Object -First 1
    if (-not $Asset) {
      throw "Khong tim thay asset '$AssetName' trong release $($Release.tag_name)."
    }

    $TempZip = Join-Path $env:TEMP ("mipec-shanflow-" + [Guid]::NewGuid().ToString("N").Substring(0, 8) + ".zip")
    Write-Output "[2/4] Dang tai $($Asset.name) ($([math]::Round($Asset.size / 1MB, 1)) MB)..."
    Invoke-WebRequest -Uri $Asset.browser_download_url -OutFile $TempZip -UseBasicParsing
    $ZipPath = $TempZip
  }

  if ($ExpectedSha256) {
    $Actual = (Get-FileHash -Path $ZipPath -Algorithm SHA256).Hash
    if ($Actual.ToLowerInvariant() -ne $ExpectedSha256.Trim().ToLowerInvariant()) {
      throw "SHA-256 khong khop! Expected=$ExpectedSha256 Actual=$Actual"
    }
    Write-Output "SHA-256 verified: $Actual"
  }

  # Dung app neu dang chay tai $InstallDir
  $TargetExe = Join-Path $InstallDir "runtime\ShanFlow.exe"
  Get-CimInstance Win32_Process -Filter "Name='ShanFlow.exe'" -ErrorAction SilentlyContinue | ForEach-Object {
    if ($_.ExecutablePath -and $_.ExecutablePath.Equals($TargetExe, [System.StringComparison]::OrdinalIgnoreCase)) {
      Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue
    }
  }

  Write-Output "[3/4] Dang giai nen vao '$InstallDir'..."
  New-Item -ItemType Directory -Force -Path $InstallDir | Out-Null
  Expand-Archive -LiteralPath $ZipPath -DestinationPath $InstallDir -Force
  New-Item -ItemType Directory -Force -Path (Join-Path $InstallDir "user-data") | Out-Null

  if (-not (Test-Path $TargetExe)) {
    throw "Giai nen xong nhung khong tim thay $TargetExe"
  }

  if (-not $NoShortcut) {
    Write-Output "[4/4] Dang tao shortcut Desktop & Start Menu..."
    $WorkDir = Join-Path $InstallDir "runtime"
    $IconPath = Join-Path $InstallDir "assets\mipec-shanflow-icon.ico"
    $DesktopLnk = Join-Path ([Environment]::GetFolderPath("Desktop")) "Mipec ShanFlow.lnk"
    $StartMenuLnk = Join-Path $env:APPDATA "Microsoft\Windows\Start Menu\Programs\Mipec ShanFlow.lnk"
    New-AppShortcut -ShortcutPath $DesktopLnk -TargetExe $TargetExe -WorkDir $WorkDir -IconPath $IconPath
    New-AppShortcut -ShortcutPath $StartMenuLnk -TargetExe $TargetExe -WorkDir $WorkDir -IconPath $IconPath
  }

  Write-Output "Hoan tat cai dat Mipec ShanFlow Portable tai: $InstallDir"
  if ($Launch) {
    Start-Process -FilePath $TargetExe -WorkingDirectory (Join-Path $InstallDir "runtime")
  }
} finally {
  if ($TempZip -and (Test-Path $TempZip)) {
    Remove-Item -Force $TempZip -ErrorAction SilentlyContinue
  }
}

<#
.SYNOPSIS
  Dong goi ban Portable, tao repo GitHub, push toan bo ma nguon va tao GitHub Release tu dong.
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\scripts\publish-to-github.ps1 -RepoName "mipec-shanflow" -Visibility public
#>
param(
  [string]$RepoName = "mipec-shanflow",
  [string]$Visibility = "private",
  [string]$Tag = "v2.1.14-mipec"
)

$ErrorActionPreference = "Stop"
$Visibility = $Visibility.Trim().TrimEnd('.').ToLowerInvariant()
if ($Visibility -notin @("public", "private")) {
  throw "Visibility phai la 'public' hoac 'private' (nhan duoc: '$Visibility')."
}
$Root = Split-Path -Parent $PSScriptRoot
[System.Environment]::CurrentDirectory = $Root
Set-Location $Root

function Add-ToolPaths {
  foreach ($extra in @(
    "C:\Program Files\Git\cmd",
    "$env:LOCALAPPDATA\Programs\Git\cmd",
    "C:\Program Files\GitHub CLI",
    "C:\Program Files\GitHub CLI\bin",
    "$env:LOCALAPPDATA\Programs\GitHub CLI",
    "$env:LOCALAPPDATA\Programs\GitHub CLI\bin",
    "$env:LOCALAPPDATA\Microsoft\WinGet\Links",
    "$env:LOCALAPPDATA\MipecTools\gh\bin"
  )) {
    if ((Test-Path $extra) -and ($env:PATH -notlike "*$extra*")) {
      $env:PATH = "$extra;$env:PATH"
    }
  }
  $ghNested = Get-ChildItem "$env:LOCALAPPDATA\MipecTools\gh\gh_*_windows_amd64\bin" -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($ghNested -and ($env:PATH -notlike "*$($ghNested.FullName)*")) {
    $env:PATH = "$($ghNested.FullName);$env:PATH"
  }
}

function Refresh-EnvPath {
  $m = [Environment]::GetEnvironmentVariable("Path", "Machine")
  $u = [Environment]::GetEnvironmentVariable("Path", "User")
  $env:PATH = "$m;$u;$env:PATH"
  Add-ToolPaths
}

Add-ToolPaths

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  if (Get-Command winget -ErrorAction SilentlyContinue) {
    Write-Output "[0/5] Dang cai dat Git (Git.Git) qua winget..."
    winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
    Refresh-EnvPath
  }
  if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw "Chua co 'git' tren may. Hay cai Git (https://git-scm.com/download/win) roi chay lai."
  }
}

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  if (Get-Command winget -ErrorAction SilentlyContinue) {
    Write-Output "[0/5] Dang cai dat GitHub CLI (GitHub.cli) qua winget..."
    winget install --id GitHub.cli -e --source winget --accept-package-agreements --accept-source-agreements
    Refresh-EnvPath
  }
  if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    Write-Output "[0/5] Dang tai GitHub CLI Portable truc tiep tu GitHub..."
    $ghDir = "$env:LOCALAPPDATA\MipecTools\gh"
    New-Item -ItemType Directory -Force -Path $ghDir | Out-Null
    $rel = Invoke-RestMethod -Uri "https://api.github.com/repos/cli/cli/releases/latest" -Headers @{ "User-Agent" = "Mipec-ShanFlow-Publisher" }
    $asset = $rel.assets | Where-Object { $_.name -match 'windows_amd64\.zip$' } | Select-Object -First 1
    if (-not $asset) { throw "Khong tim thay goi GitHub CLI windows_amd64.zip." }
    $ghZip = Join-Path $env:TEMP "gh_cli_portable.zip"
    Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $ghZip -UseBasicParsing
    Expand-Archive -LiteralPath $ghZip -DestinationPath $ghDir -Force
    Remove-Item -Force $ghZip -ErrorAction SilentlyContinue
    Add-ToolPaths
  }
  if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    throw "Khong the nap GitHub CLI ('gh')."
  }
}

Write-Output "[1/5] Kiem tra dang nhap GitHub CLI..."
$ErrorActionPreference = "Continue"
gh auth status 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Output "Chua dang nhap GitHub. Dang mo trinh duyet dang nhap..."
  gh auth login --web --git-protocol https
  if ($LASTEXITCODE -ne 0) { throw "Dang nhap GitHub that bai." }
}
$ErrorActionPreference = "Stop"

Write-Output "[2/5] Dang dong goi ban Portable ZIP..."
& (Join-Path $PSScriptRoot "package-portable-release.ps1")
$ZipPath = Join-Path $Root "dist\Mipec-ShanFlow-Portable-win64.zip"
if (-not (Test-Path $ZipPath)) { throw "Khong tim thay $ZipPath" }
$ZipHash = (Get-FileHash -Path $ZipPath -Algorithm SHA256).Hash

Write-Output "[3/5] Khoi tao Git va commit ma nguon..."
$ErrorActionPreference = "Continue"
if (-not (Test-Path (Join-Path $Root ".git"))) {
  git init -b main
  if ($LASTEXITCODE -ne 0) { throw "git init that bai." }
}
$gitName = git config user.name 2>$null
$gitEmail = git config user.email 2>$null
if (-not $gitName) { git config user.name "Mipec ShanFlow" }
if (-not $gitEmail) { git config user.email "noreply@shanflow.local" }

git add .
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
  git commit -m "Mipec ShanFlow v2.1.14 portable source & multi-account patches"
  if ($LASTEXITCODE -ne 0) { throw "git commit that bai." }
}
$ErrorActionPreference = "Stop"

Write-Output "[4/5] Day len GitHub ($RepoName, $Visibility)..."
$Owner = (gh api user --jq ".login").Trim()
if (-not $Owner) { throw "Khong lay duoc GitHub username." }
$FullRepo = "$Owner/$RepoName"

$ErrorActionPreference = "Continue"
gh repo view $FullRepo 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) {
  $visFlag = if ($Visibility -eq "public") { "--public" } else { "--private" }
  gh repo create $FullRepo $visFlag --source="." --remote=origin --push
  if ($LASTEXITCODE -ne 0) { throw "Tao/push repo that bai." }
} else {
  $hasOrigin = git remote get-url origin 2>$null
  if (-not $hasOrigin) {
    git remote add origin "https://github.com/$FullRepo.git"
  }
  git push -u origin main
  if ($LASTEXITCODE -ne 0) { throw "Push len $FullRepo that bai." }
}

Write-Output "[5/5] Dang tao/cap nhat GitHub Release $Tag..."
gh release view $Tag --repo $FullRepo 2>&1 | Out-Null
if ($LASTEXITCODE -eq 0) {
  gh release upload $Tag $ZipPath --repo $FullRepo --clobber
} else {
  gh release create $Tag $ZipPath --repo $FullRepo --title "Mipec ShanFlow v2.1.14 Portable" --notes "Portable build (no user-data). SHA256: $ZipHash"
}
if ($LASTEXITCODE -ne 0) { throw "Tao GitHub Release that bai." }
$ErrorActionPreference = "Stop"

Write-Output ""
Write-Output "=== HOAN TAT PHAT HANH ==="
Write-Output "Repo: https://github.com/$FullRepo"
Write-Output "ZIP SHA256: $ZipHash"
if ($Visibility -eq "public") {
  Write-Output "Lenh cai tren may khac (1 dong PowerShell):"
  Write-Output "powershell -NoProfile -ExecutionPolicy Bypass -Command `"& ([scriptblock]::Create((irm 'https://raw.githubusercontent.com/$FullRepo/main/scripts/install.ps1'))) -Repo '$FullRepo' -ExpectedSha256 '$ZipHash' -Launch`""
} else {
  Write-Output "Repo dang de PRIVATE. De cai tren may khac bang lenh, can dang nhap 'gh auth login' roi chay:"
  Write-Output "gh release download $Tag -R $FullRepo -p 'Mipec-ShanFlow-Portable-win64.zip' ; gh api repos/$FullRepo/contents/scripts/install.ps1 -H 'Accept: application/vnd.github.raw' > install.ps1 ; .\install.ps1 -FromLocalZip .\Mipec-ShanFlow-Portable-win64.zip -ExpectedSha256 '$ZipHash' -Launch"
}

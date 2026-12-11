<#
.SYNOPSIS
  Chuyen doi anh icon & logo Mipec ShanFlow sang PNG trong suot (bo goc squircle) va multi-size .ICO,
  gan vao app-src, shortcut Desktop/Start Menu, roi dong goi & chay lai app.
#>
param(
  [string]$SourceIconJpg = "C:\Users\MIPEC PC\.gemini\antigravity\brain\fe33d17a-548a-4d48-9773-8ec4788046ce\mipec_shanflow_icon_final_1796973087690.jpg",
  [string]$SourceLogoJpg = "C:\Users\MIPEC PC\.gemini\antigravity\brain\fe33d17a-548a-4d48-9773-8ec4788046ce\mipec_shanflow_horizontal_logo_1796973155056.jpg",
  [switch]$NoBuild
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$AssetsDir = Join-Path $Root "assets"
$RendererDir = Join-Path $Root "app-src\out\renderer"
New-Item -ItemType Directory -Force -Path $AssetsDir | Out-Null

$DstIconJpg = Join-Path $AssetsDir "mipec-shanflow-icon.jpg"
$DstLogoJpg = Join-Path $AssetsDir "mipec-shanflow-logo.jpg"
if ((Test-Path $SourceIconJpg) -and ($SourceIconJpg -ne $DstIconJpg)) {
  Copy-Item -Force $SourceIconJpg $DstIconJpg
}
if ((Test-Path $SourceLogoJpg) -and ($SourceLogoJpg -ne $DstLogoJpg)) {
  Copy-Item -Force $SourceLogoJpg $DstLogoJpg
}
if (-not (Test-Path $DstIconJpg)) { throw "Khong tim thay anh icon: $DstIconJpg" }

Add-Type -AssemblyName System.Drawing

function New-SquircleIconBitmap {
  param([System.Drawing.Image]$Src, [int]$Size)
  $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear([System.Drawing.Color]::Transparent)

  # Crop phan squircle ben trong anh JPG (loai bo vien den ben ngoai ~8.2%)
  $cropMarginX = [int]([math]::Round($Src.Width * 0.082))
  $cropMarginY = [int]([math]::Round($Src.Height * 0.082))
  $cropRect = New-Object System.Drawing.Rectangle($cropMarginX, $cropMarginY, ($Src.Width - 2 * $cropMarginX), ($Src.Height - 2 * $cropMarginY))

  # Bo goc mem (~21% kich thuoc)
  $r = [math]::Max(2, [int]([math]::Round($Size * 0.21)))
  $d = $r * 2
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddArc(0, 0, $d, $d, 180, 90)
  $path.AddArc($Size - $d, 0, $d, $d, 270, 90)
  $path.AddArc($Size - $d, $Size - $d, $d, $d, 0, 90)
  $path.AddArc(0, $Size - $d, $d, $d, 90, 90)
  $path.CloseFigure()

  $g.SetClip($path)
  $destRect = New-Object System.Drawing.Rectangle(0, 0, $Size, $Size)
  $g.DrawImage($Src, $destRect, $cropRect, [System.Drawing.GraphicsUnit]::Pixel)
  $g.ResetClip()

  $path.Dispose()
  $g.Dispose()
  return $bmp
}

function Write-MultiResIco {
  param([System.Drawing.Image]$Src, [string]$OutIcoPath)
  $sizes = @(16, 24, 32, 48, 256)
  $pngStreams = @()
  foreach ($sz in $sizes) {
    $bmp = New-SquircleIconBitmap -Src $Src -Size $sz
    $ms = New-Object System.IO.MemoryStream
    $bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    $pngStreams += ,([PSCustomObject]@{ Size = $sz; Data = $ms.ToArray() })
    $ms.Dispose()
  }

  $fs = [System.IO.File]::Open($OutIcoPath, [System.IO.FileMode]::Create, [System.IO.FileAccess]::Write)
  $bw = New-Object System.IO.BinaryWriter($fs)
  # ICONDIR header: reserved(2)=0, type(2)=1, count(2)
  $bw.Write([UInt16]0)
  $bw.Write([UInt16]1)
  $bw.Write([UInt16]$pngStreams.Count)

  $offset = 6 + (16 * $pngStreams.Count)
  foreach ($entry in $pngStreams) {
    $dimByte = if ($entry.Size -ge 256) { [byte]0 } else { [byte]$entry.Size }
    $bw.Write($dimByte)                 # width
    $bw.Write($dimByte)                 # height
    $bw.Write([byte]0)                  # color count
    $bw.Write([byte]0)                  # reserved
    $bw.Write([UInt16]1)                # planes
    $bw.Write([UInt16]32)               # bpp
    $bw.Write([UInt32]$entry.Data.Length)
    $bw.Write([UInt32]$offset)
    $offset += $entry.Data.Length
  }
  foreach ($entry in $pngStreams) {
    $bw.Write($entry.Data)
  }
  $bw.Flush()
  $bw.Close()
  $fs.Close()
}

$srcImg = [System.Drawing.Image]::FromFile($DstIconJpg)
try {
  $iconPngAssets = Join-Path $AssetsDir "mipec-shanflow-icon.png"
  $iconPngRenderer = Join-Path $RendererDir "icon.png"
  $iconIcoAssets = Join-Path $AssetsDir "mipec-shanflow-icon.ico"

  $bmp256 = New-SquircleIconBitmap -Src $srcImg -Size 256
  $bmp256.Save($iconPngAssets, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp256.Save($iconPngRenderer, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp256.Dispose()

  Write-MultiResIco -Src $srcImg -OutIcoPath $iconIcoAssets
  Write-Output "Created icon PNG & multi-size ICO: $iconIcoAssets"
} finally {
  $srcImg.Dispose()
}

if (Test-Path $DstLogoJpg) {
  $logoImg = [System.Drawing.Image]::FromFile($DstLogoJpg)
  try {
    $logoPng = Join-Path $AssetsDir "mipec-shanflow-logo.png"
    $logoImg.Save($logoPng, [System.Drawing.Imaging.ImageFormat]::Png)
    Write-Output "Created brand logo PNG: $logoPng"
  } finally {
    $logoImg.Dispose()
  }
}

# Cap nhat icon cho shortcut Desktop & Start Menu
$wsh = New-Object -ComObject WScript.Shell
$iconIcoPath = Join-Path $AssetsDir "mipec-shanflow-icon.ico"
foreach ($lnk in @(
  (Join-Path ([Environment]::GetFolderPath("Desktop")) "Mipec ShanFlow.lnk"),
  (Join-Path $env:APPDATA "Microsoft\Windows\Start Menu\Programs\Mipec ShanFlow.lnk")
)) {
  if (Test-Path $lnk) {
    $sc = $wsh.CreateShortcut($lnk)
    $sc.IconLocation = "$iconIcoPath,0"
    $sc.Save()
    Write-Output "Updated shortcut icon: $lnk"
  }
}

# Lam moi icon cache Explorer
try { Start-Process "ie4uinit.exe" -ArgumentList "-show" -WindowStyle Hidden -ErrorAction SilentlyContinue } catch {}

if (-not $NoBuild) {
  & (Join-Path $PSScriptRoot "build-and-deploy.cmd")
}

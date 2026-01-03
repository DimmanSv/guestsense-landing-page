Param(
  [string]$Source = "C:\Hustle Projects\guestsense-landing-page\public\brand-logo.png",
  [string]$Out16 = "C:\Hustle Projects\guestsense-landing-page\public\favicon-16x16.png",
  [string]$Out32 = "C:\Hustle Projects\guestsense-landing-page\public\favicon-32x32.png"
)

Add-Type -AssemblyName System.Drawing

if (-not (Test-Path $Source)) {
  Write-Error "Source PNG not found: $Source"; exit 1
}

$bmp = [System.Drawing.Bitmap]::new($Source)

# Find content bounds by alpha channel
$minX = $bmp.Width; $minY = $bmp.Height; $maxX = 0; $maxY = 0
for ($y=0; $y -lt $bmp.Height; $y++) {
  for ($x=0; $x -lt $bmp.Width; $x++) {
    $pixel = $bmp.GetPixel($x,$y)
    if ($pixel.A -gt 0) {
      if ($x -lt $minX) { $minX = $x }
      if ($y -lt $minY) { $minY = $y }
      if ($x -gt $maxX) { $maxX = $x }
      if ($y -gt $maxY) { $maxY = $y }
    }
  }
}

if ($maxX -le 0 -or $maxY -le 0) { Write-Error "Image appears fully transparent"; exit 1 }

$width = $maxX - $minX + 1
$height = $maxY - $minY + 1
$rect = New-Object System.Drawing.Rectangle($minX, $minY, $width, $height)
$cropped = $bmp.Clone($rect, $bmp.PixelFormat)

function Resize-And-Save([System.Drawing.Bitmap]$srcBmp, [int]$size, [string]$outPath) {
  $target = New-Object System.Drawing.Bitmap($size, $size)
  $g = [System.Drawing.Graphics]::FromImage($target)
  $g.Clear([System.Drawing.Color]::FromArgb(0,0,0,0))
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

  # Scale to fill canvas with small 1px padding
  $pad = 1
  $scaleX = ($size - 2*$pad) / $srcBmp.Width
  $scaleY = ($size - 2*$pad) / $srcBmp.Height
  $scale = [Math]::Min($scaleX, $scaleY)
  $newW = [int]([Math]::Round($srcBmp.Width * $scale))
  $newH = [int]([Math]::Round($srcBmp.Height * $scale))
  $offsetX = [int](($size - $newW) / 2)
  $offsetY = [int](($size - $newH) / 2)

  $destRect = New-Object System.Drawing.Rectangle($offsetX, $offsetY, $newW, $newH)
  $g.DrawImage($srcBmp, $destRect)
  $g.Dispose()

  $target.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $target.Dispose()
}

Resize-And-Save -srcBmp $cropped -size 16 -outPath $Out16
Resize-And-Save -srcBmp $cropped -size 32 -outPath $Out32

$cropped.Dispose(); $bmp.Dispose()
Write-Host "Generated tight favicons:" -ForegroundColor Green
Write-Host "  $Out16"
Write-Host "  $Out32"

Param(
  [string]$Source = "C:\Hustle Projects\guestsense-landing-page\public\brand-logo.png",
  [string]$Out16 = "C:\Hustle Projects\guestsense-landing-page\public\favicon-16x16.png",
  [string]$Out32 = "C:\Hustle Projects\guestsense-landing-page\public\favicon-32x32.png",
  [string]$Out48 = "C:\Hustle Projects\guestsense-landing-page\public\favicon-48x48.png"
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
Resize-And-Save -srcBmp $cropped -size 48 -outPath $Out48

# Additional requested sizes
$Out64 =  "C:\Hustle Projects\guestsense-landing-page\public\favicon-64x64.png"
$Out96 =  "C:\Hustle Projects\guestsense-landing-page\public\favicon-96x96.png"
$Out192 = "C:\Hustle Projects\guestsense-landing-page\public\favicon-192x192.png"
$Out512 = "C:\Hustle Projects\guestsense-landing-page\public\favicon-512x512.png"

Resize-And-Save -srcBmp $cropped -size 64  -outPath $Out64
Resize-And-Save -srcBmp $cropped -size 96  -outPath $Out96
Resize-And-Save -srcBmp $cropped -size 192 -outPath $Out192
Resize-And-Save -srcBmp $cropped -size 512 -outPath $Out512

$cropped.Dispose(); $bmp.Dispose()
Write-Host "Generated tight favicons:" -ForegroundColor Green
Write-Host "  $Out16"
Write-Host "  $Out32"
Write-Host "  $Out48"
Write-Host "  $Out64"
Write-Host "  $Out96"
Write-Host "  $Out192"
Write-Host "  $Out512"

# Build a multi-size ICO from the generated PNGs (16/32/48)
function New-IcoFromPngs([string[]]$pngPaths, [string]$outIco) {
  $fs = [System.IO.File]::Create($outIco)
  $bw = New-Object System.IO.BinaryWriter($fs)
  try {
    $count = $pngPaths.Count
    # ICONDIR
    $bw.Write([UInt16]0)      # Reserved
    $bw.Write([UInt16]1)      # Type: 1 = icon
    $bw.Write([UInt16]$count) # Image count

    # Preload PNG bytes
    $imgBytes = @()
    foreach ($p in $pngPaths) { $imgBytes += ,([System.IO.File]::ReadAllBytes($p)) }

    # Calculate offsets: header (6) + dir entries (16 * count)
    $offset = 6 + (16 * $count)

    for ($i=0; $i -lt $count; $i++) {
      $bytes = $imgBytes[$i]
      # Load image to get width/height
      $ms = [System.IO.MemoryStream]::new([byte[]]$bytes)
      $img = [System.Drawing.Image]::FromStream($ms)
      $width = [byte]([Math]::Min(255, [int]$img.Width))
      $height = [byte]([Math]::Min(255, [int]$img.Height))
      $ms.Dispose(); $img.Dispose()

      $bw.Write([byte]$width)     # bWidth
      $bw.Write([byte]$height)    # bHeight
      $bw.Write([byte]0)          # bColorCount
      $bw.Write([byte]0)          # bReserved
      $bw.Write([UInt16]0)        # wPlanes (unused for PNG)
      $bw.Write([UInt16]32)       # wBitCount (hint)
      $bw.Write([UInt32]$bytes.Length) # dwBytesInRes
      $bw.Write([UInt32]$offset)  # dwImageOffset

      $offset += $bytes.Length
    }

    # Write image blobs
    foreach ($bytes in $imgBytes) {
      $bw.Write($bytes)
    }
  }
  finally {
    $bw.Flush(); $bw.Dispose(); $fs.Dispose()
  }
}

$icoPath = "C:\\Hustle Projects\\guestsense-landing-page\\public\\favicon.ico"
New-IcoFromPngs -pngPaths @($Out16,$Out32,$Out48) -outIco $icoPath
Write-Host "  $icoPath"

# Also emit an alternate-named ICO to bust stubborn Chrome favicon caches
$altIcoPath = "C:\\Hustle Projects\\guestsense-landing-page\\public\\tab-icon.ico"
New-IcoFromPngs -pngPaths @($Out16,$Out32,$Out48) -outIco $altIcoPath
Write-Host "  $altIcoPath"

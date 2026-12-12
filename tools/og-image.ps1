# Draws the 1200x630 link-preview card (assets/og.jpg) from assets/me.jpg.
# Run from anywhere:  powershell -ExecutionPolicy Bypass -File tools\og-image.ps1
# Windows only (uses the built-in System.Drawing).
param(
  [string]$Name = 'Abdul Mughal',
  [string]$Tagline = 'Personal portfolio',
  [string]$Site = 'abdul-mughal.com'
)
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$W = 1200; $H = 630
$bmp = New-Object System.Drawing.Bitmap $W, $H
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = 'AntiAlias'; $g.InterpolationMode = 'HighQualityBicubic'
$g.PixelOffsetMode = 'HighQuality'; $g.TextRenderingHint = 'AntiAliasGridFit'

# background: deep blue top and bottom, brighter band through the middle (same mix as the site)
$rect = New-Object System.Drawing.Rectangle 0, 0, $W, $H
$lg = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, ([System.Drawing.Color]::Black), ([System.Drawing.Color]::Black), 90
$cb = New-Object System.Drawing.Drawing2D.ColorBlend 3
$cb.Colors = @([System.Drawing.Color]::FromArgb(7,40,94), [System.Drawing.Color]::FromArgb(37,100,187), [System.Drawing.Color]::FromArgb(6,30,72))
$cb.Positions = @(0.0, 0.58, 1.0)
$lg.InterpolationColors = $cb
$g.FillRectangle($lg, $rect)

# soft light bloom behind the photo
$bp = New-Object System.Drawing.Drawing2D.GraphicsPath
$bp.AddEllipse(-260, 40, 1200, 640)
$pgb = New-Object System.Drawing.Drawing2D.PathGradientBrush $bp
$pgb.CenterColor = [System.Drawing.Color]::FromArgb(55, 140, 195, 255)
$pgb.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 140, 195, 255))
$g.FillPath($pgb, $bp)

# wave ribbons (same recipe as js/wave.js)
$ribbons = @(
  @{a=0.060; f=1.6; p=0.0; wd=0.050; al=0.10},
  @{a=0.045; f=2.3; p=1.7; wd=0.030; al=0.12},
  @{a=0.075; f=1.1; p=3.1; wd=0.070; al=0.07},
  @{a=0.035; f=3.0; p=4.4; wd=0.018; al=0.16},
  @{a=0.055; f=1.9; p=5.2; wd=0.010; al=0.22}
)
$A = [Math]::Min($H, $W * 0.9); $base = $H * 0.64
foreach ($r in $ribbons) {
  $top = New-Object System.Collections.Generic.List[System.Drawing.PointF]
  $bot = New-Object System.Collections.Generic.List[System.Drawing.PointF]
  for ($x = 0; $x -le $W + 8; $x += 8) {
    $u = $x / $W
    $s1 = $A * $r.a * [Math]::Sin($u * [Math]::PI * $r.f + $r.p) + $A * $r.a * 0.45 * [Math]::Sin($u * [Math]::PI * $r.f * 2.1 + $r.p * 0.5)
    $s2 = $A * $r.a * [Math]::Sin($u * [Math]::PI * $r.f + $r.p + 0.15) + $A * $r.a * 0.45 * [Math]::Sin($u * [Math]::PI * $r.f * 2.1 + $r.p * 0.5 + 0.2)
    $top.Add((New-Object System.Drawing.PointF $x, ($base - $A * $r.wd / 2 + $s1)))
    $bot.Insert(0, (New-Object System.Drawing.PointF $x, ($base + $A * $r.wd / 2 + $s2)))
  }
  $poly = @($top) + @($bot)
  $fill = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb([int](255 * $r.al * 1.1), 255, 255, 255))
  $g.FillPolygon($fill, [System.Drawing.PointF[]]$poly)
  $edge = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb([int](255 * [Math]::Min(0.5, $r.al * 2.2)), 255, 255, 255)), 1.5
  $g.DrawLines($edge, [System.Drawing.PointF[]]@($top))
}

# photo in a circle with a soft shadow and white ring
$cx = 300; $cy = 315; $rad = 215; $d = 2 * $rad
for ($i = 6; $i -ge 1; $i--) {
  $sh = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(14, 0, 0, 0))
  $g.FillEllipse($sh, $cx - $rad - $i * 3, $cy - $rad - $i * 3 + 10, $d + $i * 6, $d + $i * 6)
}
$src = [System.Drawing.Image]::FromFile((Join-Path $root 'assets\me.jpg'))
$scaled = New-Object System.Drawing.Bitmap $d, $d
$sg = [System.Drawing.Graphics]::FromImage($scaled); $sg.InterpolationMode = 'HighQualityBicubic'
$sg.DrawImage($src, 0, 0, $d, $d); $sg.Dispose(); $src.Dispose()
$tb = New-Object System.Drawing.TextureBrush $scaled
$tb.TranslateTransform($cx - $rad, $cy - $rad)
$g.FillEllipse($tb, $cx - $rad, $cy - $rad, $d, $d)
$ring = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(235, 255, 255, 255)), 6
$g.DrawEllipse($ring, $cx - $rad, $cy - $rad, $d, $d)

# text, with a faint shadow for contrast over the waves
$tx = 580
function Write-CardText($text, $family, $size, $alpha, $y) {
  $font = New-Object System.Drawing.Font $family, $size, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)
  $shadow = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(70, 0, 0, 0))
  $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb($alpha, 255, 255, 255))
  $g.DrawString($text, $font, $shadow, ($tx + 2), ($y + 3))
  $g.DrawString($text, $font, $brush, $tx, $y)
  return [int]$g.MeasureString($text, $font).Width
}
$w1 = Write-CardText $Name 'Segoe UI Semibold' 76 255 198
$null = Write-CardText $Tagline 'Segoe UI' 40 230 300
$null = Write-CardText $Site 'Segoe UI' 27 175 368

$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 88L
$out = Join-Path $root 'assets\og.jpg'
$bmp.Save($out, $enc, $ep)
$g.Dispose(); $bmp.Dispose(); $scaled.Dispose()
"Wrote $out (name ends at $($tx + $w1)px of $W)"

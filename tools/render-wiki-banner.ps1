Add-Type -AssemblyName System.Drawing
$bitmap = [System.Drawing.Bitmap]::new(1200, 630)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$graphics.Clear([System.Drawing.ColorTranslator]::FromHtml("#0c0d0e"))
$white = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::White)
$dark = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml("#0c0d0e"))
$blue = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml("#82aaff"))
$pen = [System.Drawing.Pen]::new([System.Drawing.ColorTranslator]::FromHtml("#343740"), 2)
$font = [System.Drawing.Font]::new("Segoe UI", 46, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$small = [System.Drawing.Font]::new("Consolas", 23, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
function Draw-RoundedShape($x, $y, $w, $h, $radius, $brush, $outline) {
    $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
    $d = 2 * $radius
    $path.AddArc($x, $y, $d, $d, 180, 90)
    $path.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
    $path.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
    $path.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
    $path.CloseFigure()
    if ($brush) { $graphics.FillPath($brush, $path) }
    if ($outline) { $graphics.DrawPath($outline, $path) }
    $path.Dispose()
}
$wordWidth = [int]$graphics.MeasureString("Motion Labs", $font).Width
$left = [int]((1200 - (66 + 22 + $wordWidth + 14 + 94)) / 2)
$graphics.FillEllipse($white, $left, 282, 66, 66)
Draw-RoundedShape ($left + 20) 304 9 22 4 $dark $null
Draw-RoundedShape ($left + 37) 304 9 22 4 $dark $null
$graphics.DrawString("Motion Labs", $font, $white, ($left + 88), 282)
$badgeX = $left + 88 + $wordWidth + 14
Draw-RoundedShape $badgeX 294 94 42 21 $null $pen
$graphics.DrawString("Wiki", $small, $blue, ($badgeX + 18), 300)
$output = Join-Path $PSScriptRoot "../docs/assets/wiki-banner.png"
$bitmap.Save($output, [System.Drawing.Imaging.ImageFormat]::Png)
$small.Dispose(); $font.Dispose(); $pen.Dispose(); $blue.Dispose(); $dark.Dispose(); $white.Dispose()
$graphics.Dispose(); $bitmap.Dispose()

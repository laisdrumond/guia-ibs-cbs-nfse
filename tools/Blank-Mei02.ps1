# Apaga o CNPJ e o nome em "Meus dados" do print mei02.png (dado pessoal de terceiro)
param([string]$Img = "$PSScriptRoot\..\site\img\mei02.png")
Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Bitmap]::FromFile($Img)
$bmp = New-Object System.Drawing.Bitmap $src; $src.Dispose()
$g = [System.Drawing.Graphics]::FromImage($bmp)
$fx = $bmp.Width / 675.0; $fy = $bmp.Height / 485.0
$col = $bmp.GetPixel([int](300 * $fx), [int](310 * $fy))
$g.FillRectangle((New-Object System.Drawing.SolidBrush $col), [int](28 * $fx), [int](352 * $fy), [int](296 * $fx), [int](44 * $fy))
$g.Dispose()
$bmp.Save($Img, [System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
"ok $Img"

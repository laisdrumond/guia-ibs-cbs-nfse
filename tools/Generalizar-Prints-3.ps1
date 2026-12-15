# Troca o exemplo "Psicologia" das capturas por textos genéricos ("o seu serviço"), mantendo o visual do portal.
# Uso: .\tools\Generalizar-Prints.ps1   (lê e grava em site/img)
Add-Type -AssemblyName System.Drawing
$dir = Join-Path $PSScriptRoot '..\site\img'
$valor = [System.Drawing.Color]::FromArgb(73, 80, 87)
$busca = [System.Drawing.Color]::FromArgb(51, 51, 51)
function Edit-Print([string]$nome, [scriptblock]$ops) {
  $f = Join-Path $dir "$nome.png"
  $src = [System.Drawing.Bitmap]::FromFile($f)
  $bm = New-Object System.Drawing.Bitmap $src; $src.Dispose()
  $g = [System.Drawing.Graphics]::FromImage($bm)
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
  & $ops $bm $g
  $g.Dispose(); $bm.Save($f, [System.Drawing.Imaging.ImageFormat]::Png); $bm.Dispose()
  "ok $nome"
}
# apaga um retângulo com a cor de fundo amostrada em (sx,sy) e escreve texto
function Set-Texto($bm, $g, $x, $y, $w, $h, $sx, $sy, $texto, $tam, $cor) {
  $bg = $bm.GetPixel($sx, $sy)
  $g.FillRectangle((New-Object System.Drawing.SolidBrush $bg), $x, $y, $w, $h)
  $font = New-Object System.Drawing.Font('Segoe UI', [single]$tam, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $g.DrawString($texto, $font, (New-Object System.Drawing.SolidBrush $cor), [single]$x + 6, [single]$y + ($h - $tam) / 2 - 1)
}
# terceira rodada: CST em branco na captura da lista de cClassTrib
Edit-Print 'p_cclass_lista' { param($bm, $g)
  Set-Texto $bm $g 30 42 900 28 900 56 '' 17 $valor
}

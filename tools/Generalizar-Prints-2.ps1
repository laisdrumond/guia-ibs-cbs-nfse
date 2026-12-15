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
# segunda rodada: campos de CST, cClassTrib e indicador em branco (o manual sugere o código certo em cada caso)
Edit-Print 'p_ibscbs_ok' { param($bm, $g)
  Set-Texto $bm $g 30 128 900 28 600 142 '' 17 $valor
  Set-Texto $bm $g 30 217 1000 28 900 231 '' 17 $valor
  Set-Texto $bm $g 30 306 1300 30 1000 310 '' 17 $valor
  Set-Texto $bm $g 30 395 900 28 600 408 '' 17 $valor
}
Edit-Print 'p_ibscbs' { param($bm, $g)
  Set-Texto $bm $g 30 80 900 28 900 94 '' 17 $valor
  Set-Texto $bm $g 30 168 1000 28 900 182 '' 17 $valor
}
Edit-Print 'p_indop' { param($bm, $g)
  Set-Texto $bm $g 30 95 700 24 600 105 'código ou nome do indicador' 15 $busca
  Set-Texto $bm $g 20 142 1340 27 1300 155 'XXXXXX - Indicador da operação do seu serviço' 15 $busca
}

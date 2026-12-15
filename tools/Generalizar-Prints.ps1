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
Edit-Print 'p_ctn_busca' { param($bm, $g)
  Set-Texto $bm $g 30 290 700 26 600 300 'nome ou código do seu serviço' 15 $busca
  Set-Texto $bm $g 20 331 900 25 900 343 'XX.XX.XX - O seu serviço' 15 $busca
}
Edit-Print 'p_ctn' { param($bm, $g)
  Set-Texto $bm $g 30 78 600 30 600 92 'XX.XX.XX - O seu serviço' 17 $valor
}
Edit-Print 'p_ctn_compl' { param($bm, $g)
  Set-Texto $bm $g 30 78 600 30 600 92 'XX.XX.XX - O seu serviço' 17 $valor
  Set-Texto $bm $g 30 168 700 30 600 182 'XX.XX.XX.XXX - Complementar do seu serviço (se houver)' 17 $valor
}
Edit-Print 'p_nbs' { param($bm, $g)
  Set-Texto $bm $g 30 42 700 28 600 56 'XXXXXXXXX - Item NBS do seu serviço' 17 $valor
}
Edit-Print 'p_nbs_busca' { param($bm, $g)
  Set-Texto $bm $g 30 95 700 24 600 105 'nome ou código do item NBS' 15 $busca
  Set-Texto $bm $g 20 142 1100 27 1200 155 'XXXXXXXXX - Item NBS do seu serviço' 15 $busca
  Set-Texto $bm $g 20 181 1100 27 1200 194 'XXXXXXXXX - Outro item NBS possível para o seu serviço' 15 $busca
}
Edit-Print 'p_ibscbs_ok' { param($bm, $g)
  Set-Texto $bm $g 30 42 700 28 600 56 'XXXXXXXXX - Item NBS do seu serviço' 17 $valor
}
Edit-Print 'p_descricao' { param($bm, $g)
  Set-Texto $bm $g 30 40 900 30 600 100 'Descreva aqui o serviço prestado nesta nota.' 17 $valor
}

# Copia as capturas do Emissor Nacional (feitas pelo Chrome) para site/img com nomes fixos
# e emenda as duas partes da tributação municipal. Uso: .\tools\Import-Prints.ps1 -Src <pasta tool-results>
param([string]$Src, [string]$Out = "$PSScriptRoot\..\site\img")
Add-Type -AssemblyName System.Drawing
$map = @{
  'p_home' = '1796087079606-4h16h3'; 'p_header' = '1796087135874-0lbpq7'; 'p_ibs' = '1796087135876-hoyec0'; 'p_data' = '1796087135876-pcpoyv';
  'p_emitente' = '1796087147267-1e7akh'; 'p_regime' = '1796087147268-8u7ba6'; 'p_compras' = '1796087159786-x5acli'; 'p_destinatario' = '1796087159787-q0v2i4';
  'p_tomador' = '1796087171732-5xp39o'; 'p_intermediario' = '1796087186401-xlu1pw'; 'p_etapas' = '1796087237429-ffqprp'; 'p_local' = '1796087237433-zkkezb';
  'p_ctn_busca' = '1796087237434-fna5c0'; 'p_ctn' = '1796087237434-v4uqcm'; 'p_exportacao' = '1796087277161-17d9wx'; 'p_nbs_lista' = '1796087277161-wro04l';
  'p_nbs_busca' = '1796087277161-gi3yb3'; 'p_nbs' = '1796087277162-okd3tp'; 'p_indop_lista' = '1796087277162-ts9u5w'; 'p_indop' = '1796087277163-rjv8de';
  'p_descricao' = '1796087302858-o3ydu1'; 'p_infocompl' = '1796087302861-nydch8'; 'p_valores' = '1796087321664-ghnhhx';
  'p_municipal_a' = '1796087339550-bc6uj0'; 'p_municipal_b' = '1796087339557-r79oy0';
  'p_retencao_lista' = '1796087384807-2r6zxm'; 'p_federal' = '1796087384808-x11c47'; 'p_ibscbs' = '1796087384808-q280fr'; 'p_cst_lista' = '1796087384810-urwaty';
  'p_cclass_lista' = '1796087384811-6u4im8'; 'p_ibscbs_ok' = '1796087384811-9w96rr'; 'p_aprox_simples' = '1796087423184-kmigc2'; 'p_aprox_lp' = '1796087423185-7b6uaf';
  'p_resumo' = '1796087423186-q68cts'; 'p_emitir' = '1796087423187-nebboe'; 'p_menu_notas' = '1796087455950-m5q5mz'; 'p_lista' = '1796087455952-4xwv8w';
  'p_cancelar_menu' = '1796087455952-aq54ys'; 'p_cancel_modal' = '1796087455953-3wvgng'
}
foreach ($k in $map.Keys) {
  $f = Join-Path $Src ("mcp-claude-in-chrome-blob-" + $map[$k] + ".png")
  if (-not (Test-Path $f)) { "FALTA $k $f"; continue }
  Copy-Item $f (Join-Path $Out "$k.png") -Force
}
# emenda tributação municipal (parte A + parte B)
$a = [System.Drawing.Bitmap]::FromFile((Join-Path $Out 'p_municipal_a.png'))
$b = [System.Drawing.Bitmap]::FromFile((Join-Path $Out 'p_municipal_b.png'))
$m = New-Object System.Drawing.Bitmap $a.Width, ($a.Height + $b.Height)
$g = [System.Drawing.Graphics]::FromImage($m)
$g.DrawImage($a, 0, 0, $a.Width, $a.Height); $g.DrawImage($b, 0, $a.Height, $b.Width, $b.Height); $g.Dispose()
$a.Dispose(); $b.Dispose()
$m.Save((Join-Path $Out 'p_municipal.png'), [System.Drawing.Imaging.ImageFormat]::Png); $m.Dispose()
Remove-Item (Join-Path $Out 'p_municipal_a.png'), (Join-Path $Out 'p_municipal_b.png')
# corta o cursor do mouse da busca do CTN (fica na metade direita; mantém 60% da largura)
$c = [System.Drawing.Bitmap]::FromFile((Join-Path $Out 'p_ctn_busca.png'))
$crop = New-Object System.Drawing.Bitmap $c; $c.Dispose()
$g = [System.Drawing.Graphics]::FromImage($crop); $col = $crop.GetPixel(700, 60)
$g.FillRectangle((New-Object System.Drawing.SolidBrush $col), 600, 75, 40, 40); $g.Dispose()
$crop.Save((Join-Path $Out 'p_ctn_busca.png'), [System.Drawing.Imaging.ImageFormat]::Png); $crop.Dispose()
(Get-ChildItem $Out -Filter 'p_*.png' | ForEach-Object { $bm = [System.Drawing.Bitmap]::FromFile($_.FullName); $s = "{0} {1}x{2}" -f $_.Name, $bm.Width, $bm.Height; $bm.Dispose(); $s })

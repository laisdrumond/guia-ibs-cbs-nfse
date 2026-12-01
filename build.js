// Gera a versão publicável do site (GitHub Pages) a partir de site/index.html.
// site/index.html é um fragmento (sem <html>/<head>/<body>) no formato dos artifacts do Claude;
// este script embrulha o fragmento em um documento HTML completo e copia img/ e data.json para docs/.
// Uso: node build.js
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, 'site'), out = path.join(__dirname, 'docs');
let frag = fs.readFileSync(path.join(src, 'index.html'), 'utf8');
const title = (frag.match(/<title>([^<]*)<\/title>/) || [])[1] || 'Guia IBS/CBS na NFS-e';
frag = frag.replace(/<title>[^<]*<\/title>\s*/, '').replace(/<meta name="claude:[^"]*"[^>]*>\s*/g, '');
const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="Consulte os códigos de IBS/CBS (NBS, indicador de operação, CST e cClassTrib) do seu serviço e o passo a passo de emissão da NFS-e no Emissor Nacional.">
<link rel="icon" type="image/svg+xml" href="img/elemento-branco.svg">
<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
${frag}
</body>
</html>
`;
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'img'), { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html, 'utf8');
fs.copyFileSync(path.join(src, 'data.json'), path.join(out, 'data.json'));
for (const f of fs.readdirSync(path.join(src, 'img'))) fs.copyFileSync(path.join(src, 'img', f), path.join(out, 'img', f));
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log('docs/ gerado:', fs.readdirSync(out).length, 'itens,', fs.readdirSync(path.join(out, 'img')).length, 'imagens');

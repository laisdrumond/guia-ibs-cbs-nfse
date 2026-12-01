// Servidor estático simples para pré-visualizar a pasta site/ (uso local)
// Extras de uso interno: /manual.pdf (manual da Custom), /extract.html (renderiza o PDF) e POST /save (grava o resultado)
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, 'site');
const MANUAL = 'C:/Users/Custom10/Documents/MANUAL DE NOTAS PORTAL NACIONAL.pdf';
const MANUAL_LP = 'C:/Users/Custom10/Downloads/MANUAL_DE_NOTAS_PORTAL_NACIONAL_revisado (6) (5).pdf';
const MANUAL_MEI = 'C:/Users/Custom10/Downloads/MANUAL DE NOTAS SERVIÇOS MEI (1).pdf';
const EXTRACT_DIR = 'C:/Users/Custom10/AppData/Local/Temp/claude/b4ae5cc3e6be17b4/994919a6-599b-4fbe-bffe-73e3120d7793/scratchpad/manual_extract';
const types = { '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.css': 'text/css', '.js': 'text/javascript', '.pdf': 'application/pdf' };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (req.method === 'POST' && p === '/save') {
    const u = new URL(req.url, 'http://x');
    const name = u.searchParams.get('name') || 'x.bin';
    const d = u.searchParams.get('dir');
    const dir = /^[a-z]+$/.test(d || '') ? EXTRACT_DIR + '_' + d : EXTRACT_DIR;
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, path.basename(name)), Buffer.concat(chunks)); res.writeHead(200); res.end('ok'); });
    return;
  }
  if (p === '/manual.pdf') { res.writeHead(200, { 'Content-Type': 'application/pdf' }); return res.end(fs.readFileSync(MANUAL)); }
  if (p === '/manual-lp.pdf') { res.writeHead(200, { 'Content-Type': 'application/pdf' }); return res.end(fs.readFileSync(MANUAL_LP)); }
  if (p === '/manual-mei.pdf') { res.writeHead(200, { 'Content-Type': 'application/pdf' }); return res.end(fs.readFileSync(MANUAL_MEI)); }
  if (p === '/extract.html') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(fs.readFileSync(path.join(EXTRACT_DIR, '..', 'extract.html'))); }
  if (p === '/') p = '/index.html';
  const f = path.normalize(path.join(root, p));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('404'); }
  let body = fs.readFileSync(f);
  if (f.endsWith('index.html')) body = Buffer.from('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style></head><body>' + body.toString('utf8') + '</body></html>');
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  res.end(body);
}).listen(8765, () => console.log('http://localhost:8765'));

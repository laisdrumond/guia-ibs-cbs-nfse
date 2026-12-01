// Substitui o bloco do manual em site/index.html pelo conteúdo de tools/manual_block.js
// Uso: node tools/splice_manual.js
const fs = require('fs'), path = require('path');
const htmlPath = path.join(__dirname, '..', 'site', 'index.html');
const blockPath = path.join(__dirname, 'manual_block.js');
let html = fs.readFileSync(htmlPath, 'utf8');
const block = fs.readFileSync(blockPath, 'utf8');
const ini = html.indexOf('  // ---------- manual de emiss');
const fim = html.indexOf('  function aplicarRegime() {');
if (ini < 0 || fim < 0 || fim < ini) { console.error('marcadores não encontrados', ini, fim); process.exit(1); }
html = html.slice(0, ini) + block + html.slice(fim);
fs.writeFileSync(htmlPath, html, 'utf8');
console.log('ok', ini, fim, block.length);

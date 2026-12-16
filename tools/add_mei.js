// Junta tools/mei_atividades.json (ocupações do MEI que pagam ISS, Anexo XI da Res. CGSN 140/2018)
// em site/data.json como DATA.mei = { fonte, porSubitem: { "06.01": ["CABELEIREIRO(A) INDEPENDENTE", ...] } }.
// Uso: node tools/add_mei.js
const fs = require('fs'), path = require('path');
const src = JSON.parse(fs.readFileSync(path.join(__dirname, 'mei_atividades.json'), 'utf8').replace(/^﻿/, ''));
const dataPath = path.join(__dirname, '..', 'site', 'data.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const subs = new Set(data.servicos.map(s => s.sub));
const porSubitem = {}; const semCodigo = [];
for (const a of src.atividades) {
  for (const sub of a.subitens || []) {
    if (!subs.has(sub)) { semCodigo.push(sub + ' ' + a.ocupacao); continue; }
    (porSubitem[sub] = porSubitem[sub] || []);
    if (!porSubitem[sub].includes(a.ocupacao)) porSubitem[sub].push(a.ocupacao);
  }
}
for (const k of Object.keys(porSubitem)) porSubitem[k].sort((x, y) => x.localeCompare(y, 'pt'));
data.mei = { fonte: src.fonte, fonteCorrelacao: src.fonteCorrelacao, porSubitem };
fs.writeFileSync(dataPath, JSON.stringify(data));
const nServ = data.servicos.filter(s => porSubitem[s.sub]).length;
console.log('subitens MEI:', Object.keys(porSubitem).length, '| códigos de tributação liberados:', nServ, 'de', data.servicos.length);
if (semCodigo.length) console.log('subitens sem código no site:', [...new Set(semCodigo)].slice(0, 40).join(' | '));

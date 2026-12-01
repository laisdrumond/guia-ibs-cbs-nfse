# Guia IBS/CBS na NFS-e

Site da Custom Contabilidade para os clientes consultarem, por serviço, os códigos novos da NFS-e no Emissor Nacional (nfse.gov.br): item da NBS, código indicador da operação, CST e cClassTrib de IBS/CBS. Traz também as telas dos campos novos, o manual de emissão por regime (Simples Nacional, MEI e Lucro Presumido), os prazos e as dúvidas frequentes.

## Pastas

- `site/` — fonte do site: `index.html` (fragmento no formato dos artifacts do Claude), `data.json` (tabelas oficiais tratadas) e `img/` (telas do portal e marca).
- `docs/` — versão publicada no GitHub Pages, gerada por `node build.js`. Não edite à mão.
- `serve.js` — servidor local para pré-visualizar a pasta `site/` (`node serve.js` e abra http://localhost:8765).

## Como atualizar

1. Edite `site/index.html` (ou `site/data.json`, `site/img/`).
2. Rode `node build.js` para regenerar `docs/`.
3. Faça commit e push: o GitHub Pages publica a pasta `docs/` da branch `main`.

## Fontes oficiais dos dados

- Tabela de cClassTrib: Portal DF-e (SVRS), IT 2025.002.
- NBS 2.0 (Anexo B) e Anexo VIII de correlação LC 116 × NBS × cClassTrib: gov.br/nfse.
- Anexo VII, indicadores de operação (art. 11 da LC 214/2025).
- Atos Conjuntos RFB/CGIBS 4/2026 e 7/2026 (prazos de obrigatoriedade).

  // ---------- manual de emissão: um fluxo por regime, baseado nos manuais oficiais da Custom ----------
  // As telas do portal são reproduzidas em HTML (nítidas em qualquer tamanho, sem dados de ninguém): TELAS + tela().
  // tela: nome em TELAS. img: imagem em site/img (sem .png). novo: campo da reforma. img2/cap2: segunda imagem.
  const CONSULTA = '<a class="link-consulta" href="#escolha-servico">escolha o seu serviço no início do manual</a>';
  const SVG = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/></svg>',
    nova: '<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z" fill="#fff" stroke="currentColor" stroke-width="1.6"/><path d="M14 2v5h5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="17" r="4.5" fill="#e0a21a"/><path d="M16 14.5v5M13.5 17h5" stroke="#fff" stroke-width="1.6"/></svg>',
    lista: '<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z" fill="#fff" stroke="currentColor" stroke-width="1.6"/><path d="M9 11h6M9 14h6M9 17h4" stroke="currentColor" stroke-width="1.5"/><path d="M19 3v5h-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z" fill="#fff" stroke="currentColor" stroke-width="1.6"/><path d="M9 11h6M9 14h6M9 17h4" stroke="currentColor" stroke-width="1.5"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M4 20h16M5 16l10-10 3 3-10 10H5z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="currentColor" stroke-width="1.6"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    lupa: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="m15 15 5 5" stroke="currentColor" stroke-width="2"/></svg>',
    grupo: '<svg viewBox="0 0 24 24"><circle cx="8" cy="9" r="3" fill="currentColor"/><circle cx="16" cy="9" r="3" fill="currentColor"/><path d="M2 20c.5-4 3-6 6-6s5.5 2 6 6zM10 20c.5-4 3-6 6-6s5.5 2 6 6z" fill="currentColor"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.6"/></svg>',
    ok: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#4f9d4f"/><path d="m7 12.5 3.2 3L17 9" fill="none" stroke="#fff" stroke-width="2.2"/></svg>',
    olho: '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
    troca: '<svg viewBox="0 0 24 24"><path d="M7 4v16m0 0-3-3m3 3 3-3M17 20V4m0 0-3 3m3-3 3 3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    x: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="currentColor"/><path d="m8.5 8.5 7 7m0-7-7 7" stroke="#fff" stroke-width="2"/></svg>',
    xml: '<svg viewBox="0 0 24 24"><path d="m8 6-5 6 5 6M16 6l5 6-5 6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    baixar: '<svg viewBox="0 0 24 24"><path d="M12 3v11m0 0-4-4m4 4 4-4M4 19h16" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    docx: '<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z" fill="#fff" stroke="#777" stroke-width="1.6"/><path d="M9 11h6M9 14h6" stroke="#777" stroke-width="1.5"/><circle cx="17" cy="18" r="4.5" fill="#d9534f"/><path d="m15 16 4 4m0-4-4 4" stroke="#fff" stroke-width="1.6"/></svg>',
    cifrao: '<svg viewBox="0 0 24 24"><path d="M12 3v18M16 7.5c0-1.5-1.8-2.5-4-2.5s-4 1-4 2.5S10 10 12 10s4 .8 4 2.5S14 15 12 15s-4-1-4-2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
  };
  const HDR = (marcar) => `<div class="hdr"><span class="logo"><b>NFS</b>e</span><span class="port">PORTAL CONTRIBUINTE</span><span class="icons">${['home', 'nova', 'lista', 'doc', 'edit', 'gear', 'star', 'user'].map(k => `<span class="ic${k === marcar ? ' mark' : ''}">${SVG[k]}${k === marcar ? `<em>${k === 'nova' ? 'Nova NFS-e' : 'NFS-e Emitidas'}</em>` : ''}</span>`).join('')}</span></div><div class="crumb">⌂ Home</div>`;
  const LISTA = (op) => `<div class="lista"><div class="tit">Notas emitidas</div><div class="bar"><span class="btn blue">+ Nova NFS-e</span><span class="btn">⟳</span><span class="ctl busca-ctl"><span class="ph">Pesquisar pessoa física ou jurídica</span><span class="ico">${SVG.lupa}</span></span></div>
    <div class="tab"><div class="th">Geração ⌄</div><div class="th">Emitida para</div><div class="th">Município</div><div class="th">Valor (R$)</div><div class="th">Situação</div><div class="th">Impostos</div><div class="th"></div>
    <div class="td">01/12/2026</div><div class="td"><span class="tbadge">T</span> EMPRESA EXEMPLO LTDA</div><div class="td">Belo Horizonte/MG</div><div class="td">1.000,00</div><div class="td sit${op.cancelada ? ' mark' : ''}">${op.cancelada ? SVG.docx : SVG.doc}</div><div class="td">${SVG.cifrao}</div><div class="td menu${op.menu ? ' mark' : ''}">⋮${op.menu ? `<div class="dd"><div>${SVG.olho} Visualizar</div><div>${SVG.troca} Substituir</div><div class="mark">${SVG.x} Cancelar NFS-e</div><div>${SVG.xml} Download XML</div></div>` : ''}</div></div>
    <div class="total">Total de 1 registro</div></div>`;
  const TELAS = {
    login: (op) => `<div class="login"><div class="top"><span class="logo big"><b>NFS</b>e</span><span class="ttl">Portal de Gestão NFS-e - Contribuinte</span></div><div class="row" style="--n:3">
      <div class="col"><div class="h">ACESSO COM USUÁRIO/SENHA</div><div class="ctl${op.senha ? ' mark' : ''}"><span class="ph">CPF/CNPJ</span></div><div class="ctl"><span class="ph">Senha</span></div><span class="btn blue${op.senha ? ' mark' : ''}">Entrar</span><div class="links">Fazer primeiro acesso<br>Esqueci a minha senha</div></div>
      <div class="col"><div class="h">ACESSO COM CERTIFICADO DIGITAL</div><p>Se você já possui certificado digital, clique na imagem abaixo</p><span class="cert${op.cert ? ' mark' : ''}">Certificado<br>Digital</span><div class="links">Saiba como obter o certificado digital</div></div>
      <div class="col"><div class="h">ACESSO VIA GOVBR</div><p>O GovBR é um serviço online de identificação e autenticação digital do cidadão em único meio, para acesso aos diversos serviços públicos digitais.</p><span class="gov">Entrar com <b>gov.br</b></span><div class="links">Saiba mais sobre GOV.BR</div></div></div></div>`,
    home: () => `${HDR()}<div class="row" style="--n:2"><div class="col"><div class="panel"><div class="ph2">${SVG.doc} Últimas NFS-e emitidas</div><p class="center"><i>Até o momento nenhuma NFS-e foi emitida.</i></p></div><div class="panel"><div class="ph2">⚡ Acesso Rápido</div><div class="quick"><span class="qk mark">${SVG.nova}<em>Nova NFS-e</em></span><span class="qk">${SVG.gear}</span><span class="qk">${SVG.star}</span></div></div></div><div class="col"><div class="panel"><div class="ph2">${SVG.user} Meus dados</div><div class="dados"><b>CNPJ:</b> <span class="tarja"></span><br><b>Nome:</b> <span class="tarja"></span><br><b>E-mail:</b> Não informado<br><b>Telefone:</b> Não informado</div></div></div></div>`,
    menuNotas: () => HDR('lista'),
    lista: () => LISTA({}),
    cancelarMenu: () => LISTA({ menu: true }),
    cancelada: () => LISTA({ cancelada: true }),
    resumo: () => `<div class="sucesso">${SVG.ok} A NFS-e foi gerada com sucesso</div><div class="resumo">${[['Chave de Acesso', '<span class="tarja"></span>'], ['Município Gerador da NFS-e', 'Belo Horizonte/MG'], ['Município de Incidência do ISSQN', 'Belo Horizonte/MG'], ['Data de Competência', '01/12/2026'], ['Data da geração', '01/12/2026'], ['Emitente', '<span class="tarja"></span>'], ['Tomador', '<span class="tarja"></span>'], ['Intermediário', 'Não informado'], ['Serviço prestado', 'Contabilidade, inclusive serviços técnicos e auxiliares.'], ['Valor da base de cálculo', 'R$ 1.000,00'], ['Alíquota aplicada', '5,00%'], ['Valor do ISSQN', 'R$ 50,00'], ['Valor líquido', 'R$ 1.000,00']].map(r => `<div class="k">${r[0]}:</div><div class="v"><i>${r[1]}</i></div>`).join('')}</div><div class="acoes"><span class="btn blue mark">${SVG.baixar} Baixar XML</span><span class="btn mark">${SVG.olho} Visualizar NFS-e</span><span class="btn">${SVG.lista} NFS-e emitidas</span></div>`,
    cancelModal: () => `<div class="modal"><div class="mh">Cancelamento de NFS-e <span>×</span></div><div class="lbl">Chave de acesso</div><div class="ctl dis">3106200000000000000000000000000000000000000000000</div><div class="link">» Exibir detalhes da NFS-e</div><div class="lbl">Motivo do cancelamento<span class="req">*</span></div><div class="ctl sel mark">Serviço não prestado</div><div class="lbl">Justificativa<span class="req">*</span></div><div class="ctl txt mark" style="min-height:70px"></div><div class="mf"><span class="btn blue mark">✕ Cancelar NFS-e</span><span class="btn">✕ Fechar</span></div></div>`,
    msgCancelada: () => `<div class="modal msg"><div class="mh">Mensagem do Sistema</div><p class="center">A NFS-e foi cancelada com sucesso</p><p class="center"><span class="btn blue">FECHAR</span></p></div>`,
    ibs: [{ sec: 'INFORMAÇÕES GERAIS' }, { lbl: 'Preencher as informações IBS/CBS?', req: 1 }, { radio: ['Sim', 'Não'], v: 0, mark: 0 }, { info: 'Para emissões com IBS/CBS destacado, a data de competência deve ser igual ou maior a 01/01/2026.' }],
    data: [{ lbl: 'Data de Competência', req: 1, help: 1 }, { inp: '', cal: 1, w: '360px', mark: 1 }, { chk: 'Informar série e número da DPS' }],
    emitenteSimples: [{ sec: 'EMITENTE DA NFS-E' }, { lbl: 'Você irá emitir esta NFS-e como?', req: 1, help: 1 }, { radio: ['Prestador', 'Tomador', 'Intermediário'], v: 0, mark: 0 }, { row: [{ lbl: 'Município', req: 1, sel: '', dis: 1, span: 2 }, { lbl: 'Inscrição Municipal', sel: '', dis: 1 }], n: 3 }, { row: [{ lbl: 'CNPJ', inp: '', dis: 1 }, { lbl: 'Razão Social', inp: '', dis: 1 }] }, { lbl: 'Opção no Simples Nacional', req: 1, help: 1 }, { sel: 'Optante - Microempresa ou Empresa de Pequeno Porte (ME/EPP)', dis: 1, mark: 1 }, { btn: 'Exibir detalhes do emitente' }],
    emitenteMei: [{ sec: 'EMITENTE DA NFS-E' }, { lbl: 'Você irá emitir esta NFS-e como?', req: 1, help: 1 }, { radio: ['Prestador', 'Tomador', 'Intermediário'], v: 0, mark: 0 }, { row: [{ lbl: 'Município', req: 1, sel: '', dis: 1, span: 2 }, { lbl: 'Inscrição Municipal', sel: '', dis: 1 }], n: 3 }, { row: [{ lbl: 'CNPJ', inp: '', dis: 1 }, { lbl: 'Razão Social', inp: '', dis: 1 }] }, { lbl: 'Opção no Simples Nacional', req: 1, help: 1 }, { sel: 'Optante - Microempreendedor Individual (MEI)', dis: 1, mark: 1 }, { btn: 'Exibir detalhes do emitente' }],
    emitenteLp: [{ sec: 'EMITENTE DA NFS-E' }, { lbl: 'Você irá emitir esta NFS-e como?', req: 1, help: 1 }, { radio: ['Prestador', 'Tomador', 'Intermediário'], v: 0, mark: 0 }, { row: [{ lbl: 'Município', req: 1, sel: '', dis: 1, span: 2 }, { lbl: 'Inscrição Municipal', sel: '', dis: 1 }], n: 3 }, { row: [{ lbl: 'CNPJ', inp: '', dis: 1 }, { lbl: 'Razão Social', inp: '', dis: 1 }] }, { btn: 'Exibir detalhes do emitente' }],
    regime: [{ lbl: 'Regime de Apuração dos Tributos no Simples Nacional', req: 1 }, { sel: 'Regime de apuração dos tributos federais e municipal pelo Simples Nacional', mark: 1 }, { btn: 'Exibir detalhes do emitente' }],
    compras: [{ sec: 'COMPRAS GOVERNAMENTAIS' }, { lbl: 'A operação se trata de uma compra governamental?', help: 1 }, { radio: ['Sim', 'Não'], v: 1, mark: 1 }],
    tomador: [{ sec: 'TOMADOR DO SERVIÇO' }, { lbl: 'Onde está localizado o estabelecimento/domicílio?', req: 1 }, { radio: ['Tomador não informado', 'Brasil', 'Exterior'], v: 1, mark: 1 }, { row: [{ lbl: 'CPF/CNPJ', req: 1, inp: '', busca: 1, span: 2, mark: 1 }, { lbl: 'Inscrição Municipal', inp: '' }], n: 3 }, { lbl: 'Nome/Razão Social', req: 1 }, { inp: '', dis: 1 }, { row: [{ lbl: 'Telefone', inp: '', mark: 1 }, { lbl: 'E-mail', inp: '', mark: 1 }] }, { chk: 'Informar endereço', mark: 1 }],
    destinatario: [{ sec: 'DESTINATÁRIO DO SERVIÇO' }, { lbl: 'Para fins de apuração do IBS/CBS, o destinatário é o próprio adquirente?', help: 1 }, { radio: ['Sim', 'Não'], v: 0, mark: 0 }],
    intermediario: [{ sec: 'INTERMEDIÁRIO DO SERVIÇO' }, { lbl: 'Onde está localizado o estabelecimento/domicílio?', req: 1 }, { radio: ['Intermediário não informado', 'Brasil', 'Exterior'], v: 0, mark: 0 }],
    local: [{ sec: 'LOCAL DA PRESTAÇÃO DO SERVIÇO' }, { row: [{ lbl: 'País', req: 1, sel: 'Brasil' }, { lbl: 'Município', req: 1, sel: 'Belo Horizonte/MG', span: 2, mark: 1 }], n: 3 }],
    ctnOdonto: [{ sec: 'SERVIÇO PRESTADO' }, { lbl: 'Código de Tributação Nacional', req: 1 }, { sel: '04.12.01 - Odontologia.', mark: 1 }, { lbl: 'Código Complementar Municipal', req: 1 }, { sel: '04.12.01.001 - Odontologia.' }],
    localCtnMedicina: [{ sec: 'LOCAL DA PRESTAÇÃO DO SERVIÇO' }, { row: [{ lbl: 'País', req: 1, sel: 'Brasil' }, { lbl: 'Município', req: 1, sel: 'Belo Horizonte/MG', span: 2 }], n: 3 }, { sec: 'SERVIÇO PRESTADO' }, { lbl: 'Código de Tributação Nacional', req: 1 }, { sel: '04.01.01 - Medicina.', mark: 1 }, { lbl: 'Código Complementar Municipal', req: 1 }, { sel: '04.01.01.001 - Medicina' }],
    localCtnMei: [{ sec: 'LOCAL DA PRESTAÇÃO DO SERVIÇO' }, { row: [{ lbl: 'País', req: 1, sel: 'Brasil' }, { lbl: 'Município', req: 1, sel: 'Belo Horizonte/MG', span: 2 }], n: 3 }, { sec: 'SERVIÇO PRESTADO' }, { lbl: 'Código de Tributação Nacional', req: 1 }, { sel: '08.02.01 - Instrução, treinamento, orientação pedagógica e educacional, avaliação de conhecimentos de qualquer natureza.', mark: 1 }],
    exportacao: [{ lbl: 'O serviço prestado é um caso de: imunidade, exportação de serviço ou não incidência do ISSQN?', req: 1 }, { radio: ['Não', 'Sim'], v: 0, mark: 0 }, { row: [{ lbl: 'Município de incidência do ISSQN', help: 1, inp: 'Belo Horizonte/MG', dis: 1, span: 3 }, { lbl: 'Data de Competência', inp: '01/12/2026', dis: 1 }], n: 4 }],
    nbs: [{ lbl: 'Item da NBS correspondente ao serviço prestado', help: 1 }, { sel: '', ph: 'Selecione...', mark: 1 }],
    nbsMedicina: [{ lbl: 'Item da NBS correspondente ao serviço prestado', help: 1 }, { sel: '123012200 - Serviços médicos especializados', mark: 1 }],
    nbsEducacao: [{ lbl: 'Item da NBS correspondente ao serviço prestado', help: 1 }, { sel: '122051900 - Outros serviços de educação, inclusive treinamento, não classificados em subposições anteriores', mark: 1 }],
    indop: [{ lbl: 'Código indicador da operação', help: 1, req: 1 }, { sel: '', ph: 'Selecione...', mark: 1 }],
    cst: [{ sec: 'IBS/CBS' }, { info: 'Selecione os códigos de Situação e Classificação Tributária apropriados para o IBS/CBS.' }, { lbl: 'Código de Situação Tributária', req: 1, help: 1 }, { sel: '', ph: 'Selecione...', mark: 1 }, { lbl: 'Código de Classificação Tributária', req: 1, help: 1 }, { sel: '', ph: 'Selecione...', mark: 1 }, { info: 'Documentos referenciados nos casos de reembolso, repasse e ressarcimento que serão considerados na base de cálculo do IBS/CBS. Podem ser informados os seguintes documentos: NFS-e, NF-e, CT-e, Outros Documentos Fiscais e Outros Documentos.' }, { btn: '+ Incluir Documento' }],
    descricao: [{ lbl: 'Descrição do Serviço', req: 1 }, { txt: '', h: 110, mark: 1 }],
    descricaoMei: [{ lbl: 'Descrição do Serviço', req: 1 }, { txt: 'DESCREVA AQUI O SERVIÇO PRESTADO, DADOS DE CONTRATO E DEMAIS DADOS QUE JULGAR NECESSÁRIO', h: 110, mark: 1 }],
    infoCompl: [{ sec: 'INFORMAÇÕES COMPLEMENTARES' }, { lbl: 'Número do documento de responsabilidade técnica' }, { inp: '' }, { lbl: 'Documento de referência' }, { txt: '', h: 50 }, { lbl: 'Informações complementares' }, { txt: '', h: 90 }],
    valores: [{ sec: 'VALORES DO SERVIÇO PRESTADO' }, { row: [{ lbl: 'Valor do serviço prestado', req: 1, help: 1, inp: '', pre: 'R$', mark: 1 }, { lbl: 'Valor recebido pelo intermediário', help: 1, inp: '', pre: 'R$', dis: 1 }, { lbl: 'Desconto incondicionado', help: 1, inp: '', pre: 'R$' }, { lbl: 'Desconto condicionado', help: 1, inp: '', pre: 'R$' }], n: 4 }],
    municipal: [{ sec: 'TRIBUTAÇÃO MUNICIPAL' }, { row: [{ lbl: 'Tributação do ISSQN sobre o serviço prestado', sel: 'Operação Tributável', dis: 1 }, { lbl: 'Regime Especial de Tributação', req: 1, help: 1, sel: 'Nenhum', dis: 1 }] }, { lbl: 'A exigibilidade do recolhimento do ISSQN devido nesta operação está suspensa?', req: 1 }, { radio: ['Não', 'Sim'], v: 0 }, { lbl: 'Há retenção do ISSQN pelo Tomador ou pelo Intermediário?', req: 1 }, { radio: ['Não', 'Sim'], v: 0, mark: 0 }, { lbl: 'Este serviço prestado está amparado por algum benefício municipal?', req: 1 }, { radio: ['Não', 'Sim'], v: 0 }, { lbl: 'Será aplicado algum tipo de Dedução/Redução à base de cálculo do ISSQN?', req: 1 }, { radio: ['Não', 'Sim'], v: 0 }, { row: [{ lbl: 'Alíquota', help: 1, inp: '', suf: '%', dis: 1 }, { lbl: 'BC ISSQN', help: 1, inp: '', pre: 'R$', dis: 1 }, { lbl: 'Valor ISSQN', help: 1, inp: '', pre: 'R$', dis: 1 }], n: 3 }],
    municipalMei: [{ sec: 'TRIBUTAÇÃO MUNICIPAL' }, { row: [{ lbl: 'Tributação do ISSQN sobre o serviço prestado', sel: 'Operação Tributável', dis: 1 }, { lbl: 'Regime Especial de Tributação', req: 1, help: 1, sel: 'Nenhum', dis: 1 }] }, { lbl: 'A exigibilidade do recolhimento do ISSQN devido nesta operação está suspensa?', req: 1 }, { radio: ['Não', 'Sim'], v: 0 }, { lbl: 'Há retenção do ISSQN pelo Tomador ou pelo Intermediário?', req: 1 }, { radio: ['Não', 'Sim'], v: 0 }, { lbl: 'Este serviço prestado está amparado por algum benefício municipal?', req: 1 }, { radio: ['Não', 'Sim'], v: 0 }, { lbl: 'Será aplicado algum tipo de Dedução/Redução à base de cálculo do ISSQN?', req: 1 }, { radio: ['Não', 'Sim'], v: 0 }, { row: [{ lbl: 'Alíquota', help: 1, inp: '', suf: '%', dis: 1 }, { lbl: 'BC ISSQN', help: 1, inp: '', pre: 'R$', dis: 1 }, { lbl: 'Valor ISSQN', help: 1, inp: '', pre: 'R$', dis: 1 }], n: 3 }, { info: 'As informações de Tributação Federal abaixo não podem ser alteradas pois os tributos relacionados serão apurados pelo Simples Nacional.' }],
    federalSimples: [{ sec: 'TRIBUTAÇÃO FEDERAL' }, { lbl: 'Situação Tributária do PIS/COFINS', req: 1 }, { sel: '00 - Nenhum', mark: 1 }, { lbl: 'Tipo de retenção do PIS/COFINS/CSLL', req: 1 }, { sel: 'PIS/COFINS/CSLL Não Retidos', mark: 1 }, { row: [{ lbl: 'IRRF', help: 1, inp: '', pre: 'R$' }, { lbl: 'Contribuições Sociais - Retidas', help: 1, inp: '', pre: 'R$', dis: 1 }, { lbl: 'Contribuição Previdenciária - Retida', help: 1, inp: '', pre: 'R$' }], n: 3 }],
    federalMei: [{ sec: 'OUTROS TRIBUTOS' }, { lbl: 'Situação Tributária do PIS/COFINS' }, { sel: '', ph: 'Selecione...', dis: 1 }, { row: [{ lbl: 'Valor Retido IRRF', help: 1, inp: '', pre: 'R$', dis: 1 }, { lbl: 'Valor Retido CSLL', help: 1, inp: '', pre: 'R$', dis: 1 }, { lbl: 'Valor Retido CP', help: 1, inp: '', pre: 'R$', dis: 1 }], n: 3 }],
    federalLp: [{ sec: 'TRIBUTAÇÃO FEDERAL' }, { lbl: 'Situação Tributária do PIS/COFINS' }, { sel: '01 - Operação Tributável com Alíquota Básica', mark: 1 }, { lbl: 'BC PIS/COFINS' }, { inp: '', pre: 'R$', w: '260px', mark: 1 }, { row: [{ lbl: 'PIS - Alíquota', inp: '0,65', suf: '%', mark: 1 }, { lbl: 'PIS - Débito Apuração Própria', help: 1, inp: '', pre: 'R$', dis: 1 }, { lbl: 'COFINS - Alíquota', inp: '3,00', suf: '%', mark: 1 }, { lbl: 'COFINS - Débito Apuração Própria', help: 1, inp: '', pre: 'R$', dis: 1 }], n: 4 }],
    retencaoLp: [{ lbl: 'Tipo de retenção do PIS/COFINS/CSLL' }, { sel: '0 - PIS/COFINS/CSLL Não Retidos', mark: 1, open: ['Selecione...', '0 - PIS/COFINS/CSLL Não Retidos', '3 - PIS/COFINS/CSLL Retidos', '4 - PIS/COFINS Retidos, CSLL Não Retido', '5 - PIS Retido, COFINS/CSLL Não Retido', '6 - COFINS Retido, PIS/CSLL Não Retido'] }],
    retidosLp: [{ row: [{ lbl: 'IRRF', help: 1, inp: '', pre: 'R$', mark: 1 }, { lbl: 'Contribuições Sociais - Retidas', help: 1, inp: '', pre: 'R$', dis: 1 }, { lbl: 'Contribuição Previdenciária - Retida', help: 1, inp: '', pre: 'R$', mark: 1 }], n: 3 }],
    aproxSimples: [{ sec: 'VALOR APROXIMADO DOS TRIBUTOS' }, { radio: ['Preencher os valores monetários em cada NFS-e emitida', 'Configurar os valores percentuais correspondentes', 'Informar alíquota do Simples Nacional'], v: 2, mark: 2 }, { lbl: 'Alíquota no Simples Nacional', req: 1, help: 1 }, { inp: '', suf: '%', w: '260px', mark: 1 }],
    aproxMei: [{ sec: 'VALOR APROXIMADO DOS TRIBUTOS' }, { info: 'As informações dos valores aproximados dos tributos podem ser pré-configuradas, agilizando a emissão. Para isto, acesse a opção "Configurações" no menu principal.' }, { radio: ['Preencher os valores monetários em cada NFS-e emitida', 'Configurar os valores percentuais correspondentes', 'Não informar nenhum valor estimado para os Tributos (Decreto 8.264/2014)'], v: 2, mark: 2 }],
    aproxLp: [{ sec: 'VALOR APROXIMADO DOS TRIBUTOS' }, { radio: ['Preencher os valores monetários em cada NFS-e emitida', 'Configurar os valores percentuais correspondentes'], v: 1, mark: 1 }, { row: [{ lbl: 'Federal', req: 1, help: 1, inp: '', suf: '%', mark: 1 }, { lbl: 'Estadual', req: 1, help: 1, inp: '0,00', suf: '%', dis: 1 }, { lbl: 'Municipal', req: 1, help: 1, inp: '', suf: '%', mark: 1 }], n: 3 }]
  };
  function telaCampo(f) {
    let h = '';
    if (f.lbl) h += `<div class="lbl">${esc(f.lbl)}${f.req ? '<span class="req">*</span>' : ''}${f.help ? '<span class="help">?</span>' : ''}</div>`;
    const mk = f.mark ? ' mark' : '';
    const st = f.w ? ` style="max-width:${f.w}"` : '';
    if ('sel' in f) h += `<div class="ctl sel${f.dis ? ' dis' : ''}${mk}"${st}>${f.sel ? esc(f.sel) : `<span class="ph">${esc(f.ph || '')}</span>`}</div>`;
    else if ('inp' in f) {
      const ctl = `<div class="ctl${f.dis ? ' dis' : ''}${f.busca ? '' : mk}"${st}>${f.pre ? `<span class="pre">${esc(f.pre)}</span>` : ''}${esc(f.inp)}${f.suf ? `<span class="suf">${esc(f.suf)}</span>` : ''}${f.cal ? `<span class="suf cal">${SVG.cal}</span>` : ''}</div>`;
      h += f.busca ? `<div class="busca${mk}">${ctl}<span class="ico">${SVG.lupa}</span><span class="ico">${SVG.grupo}</span></div>` : ctl;
    }
    else if ('txt' in f) h += `<div class="ctl txt${mk}" style="min-height:${f.h || 60}px">${esc(f.txt)}</div>`;
    if (f.open) h += `<div class="open">${f.open.map((o, i) => `<div class="${i === 0 ? 'hd' : ''}">${esc(o)}</div>`).join('')}</div>`;
    return h;
  }
  function tela(nome, op) {
    const t = TELAS[nome];
    if (!t) return '';
    if (typeof t === 'function') return t(op || {});
    return t.map(f => {
      if (f.sec) return `<div class="sec">${esc(f.sec)}</div>`;
      if (f.info) return `<div class="info">${esc(f.info)}</div>`;
      if (f.btn) return `<span class="btn${f.kind ? ' ' + f.kind : ''}${f.mark ? ' mark' : ''}">${esc(f.btn)}</span>`;
      if (f.radio) return f.radio.map((o, i) => `<div class="radio${i === f.v ? ' on' : ''}${i === f.mark ? ' mark' : ''}"><i></i>${esc(o)}</div>`).join('');
      if (f.chk) return `<div class="chk${f.mark ? ' mark' : ''}"><i></i>${esc(f.chk)}</div>`;
      if (f.row) return `<div class="row" style="--n:${f.n || f.row.length}">${f.row.map(c => `<div class="col${c.span ? ' w' + c.span : ''}">${telaCampo(c)}</div>`).join('')}</div>`;
      return telaCampo(f);
    }).join('');
  }

  // Passos compartilhados (leiaute NT 009, em produção desde 08/12/2026)
  const P_DATA = { t: 'Data de competência', tela: 'data', h: '<p>Informe a data da prestação do serviço. O portal avisa logo abaixo: o IBS/CBS pode ser preenchido em notas com competência a partir de 01/01/2026 e passa a ser <b>obrigatório</b> nas notas com competência a partir de <b>01/01/2027</b>.</p>' };
  const P_DATA_LP = { t: 'Data de competência', tela: 'data', h: '<p>Informe a data da prestação do serviço. Para empresas do <b>Lucro Presumido</b>, o preenchimento do IBS/CBS é <b>obrigatório desde 01/10/2026</b> para os serviços em geral, mesmo que o aviso do portal logo abaixo ainda mencione 01/01/2027.</p>' };
  const P_IBS = { t: 'Preencher as informações IBS/CBS?', tela: 'ibs', novo: true };
  const P_EMITENTE_H = '<p>Em "Você irá emitir esta NFS-e como?", marque <b>Prestador/Fornecedor</b> (você é quem presta o serviço). Os dados do emitente são puxados do cadastro: confira o município, o CNPJ e a razão social.</p>';
  const P_LOCAL_CTN = { t: 'Local da prestação e código de tributação nacional', tela: 'localCtn', sug: 'ctn', h: '<p>Em <b>Local do fornecimento/prestação do serviço</b>, selecione o país e o município onde o serviço foi prestado. Depois, no campo <b>Código de Tributação Nacional</b>, digite o código ou o nome da atividade e selecione na lista. <b>O seu código está na caixa verde abaixo.</b> Se aparecer o campo <b>Código Complementar Municipal</b>, selecione o correspondente ao seu serviço.</p>' };
  const P_NBS = { t: 'Item da NBS', tela: 'nbs', novo: true, sug: 'nbs', h: '<p>No campo <b>Item da NBS correspondente ao serviço/fornecimento prestado</b>, digite o código ou parte do nome e escolha na lista. <b>O item do seu serviço está na caixa verde abaixo.</b></p>' };
  const P_CST = { t: 'IBS/CBS: situação e classificação tributária', tela: 'cst', novo: true, sug: 'cst', h: '<p>Logo abaixo do NBS vêm dois campos: selecione primeiro o <b>Código de Situação Tributária (CST)</b> e depois o <b>Código de Classificação Tributária (cClassTrib)</b> indicados na consulta do seu serviço (campo 6). Os dois precisam combinar. Veja a explicação no <a href="#campo-6">campo 6</a>.</p>' };
  const P_INDOP = { t: 'Código indicador da operação', tela: 'indop', novo: true, sug: 'indop', h: '<p>Para atendimento <b>presencial</b> o indicador costuma ser <b>030101 - Serviço prestado fisicamente sobre a pessoa</b>; se o serviço foi <b>online</b>, use <b>100301 - Demais serviços, em operações onerosas</b>. O indicador certo para o seu serviço está na caixa verde abaixo. Ao selecionar, o portal mostra o <b>Município de incidência do IBS/CBS</b>. Veja a explicação no <a href="#campo-5">campo 5</a>.</p>' };
  const P_DESCRICAO = { t: 'Descrição do serviço', tela: 'descricao', h: '<p>Descreva no campo <b>Descrição do Serviço/Fornecimento</b> os detalhes da prestação de serviços realizada.</p>' };
  const P_INFOCOMPL = { t: 'Informações complementares', tela: 'infoCompl', h: '<p>Os campos <b>Número do documento de responsabilidade técnica</b>, <b>Documento de referência</b>, <b>Informações complementares</b> e <b>Número do Pedido, Ordem de Compra, Ordem de Serviço ou Projeto</b> <b>não</b> devem ser preenchidos. Clique em <b>Avançar</b>.</p>' };
  const P_VALORES = { t: 'Valores do serviço', tela: 'valores', h: '<p>Em <b>Valor da operação/serviço prestado</b>, preencha o valor da nota fiscal. Se deu desconto na própria nota, informe em <b>Desconto incondicionado</b>; ele reduz a base do ISS e do IBS/CBS.</p>' };
  const P_IBSCBS_CONF = { t: 'Conferir o IBS/CBS', tela: 'ibscbsConf', h: '<p>Nesta tela o CST e o cClassTrib aparecem só para <b>conferência</b>, já com o que você escolheu no passo Serviço. Se precisar corrigir, clique em <b>Voltar</b>.</p>' };
  const P_AJUSTE = { t: 'Ajuste da base de cálculo do ISSQN e/ou IBS/CBS', tela: 'ajusteBc', novo: true, h: '<p>Marque <b>Não</b>. O ajuste só existe quando parte do valor da nota não é receita sua (materiais e subempreitada em obra, repasses a terceiros por conta e ordem do cliente, glosa de convênio). Deixe o campo <b>Valor do Ajuste da BC IBS/CBS Comércio Exterior</b> em branco.</p><div class="obs"><b>Só marque Sim com orientação da Custom.</b> Com Sim, o portal pede o tipo de ajuste e os documentos que comprovam, e a prefeitura precisa admitir o ajuste para o seu código de serviço; do contrário a nota é rejeitada. Veja o <a href="#campo-7">campo 7</a>.</div>' };
  const P_RESUMO = { t: 'Conferir o resumo', tela: 'resumo', h: '<p>Clicando em <b>Avançar</b>, o sistema apresenta um resumo da nota fiscal. Confira se todos os dados estão corretos. No final aparece a <b>prévia dos valores</b>: em 2026 o IBS (0,1%) e a CBS (0,9%) aparecem só a título informativo, sem cobrança. Se houver algo errado, clique em <b>Editar</b> no bloco correspondente ou em <b>Voltar</b>.</p>' };
  const P_EMITIR = { t: 'Emitir a NFS-e', tela: 'emitir', h: '<p>Se os dados estiverem corretos, clique em <b>Emitir NFS-e</b>, no canto direito, no final da página, e confira se a nota foi emitida.</p>' };
  const P_BAIXAR = { t: 'Baixar e enviar ao cliente', h: '<p>Baixe os arquivos pelos botões <b>Baixar XML</b> e <b>Visualizar NFS-e</b> e envie para o seu cliente. Para conferir as notas emitidas anteriormente, clique em <b>NFS-e emitidas</b>.</p>' };
  const P_CANCEL = [
    { t: 'Menu Notas Emitidas', tela: 'menuNotas', h: '<p>Para conferir as notas emitidas no menu inicial ou cancelar alguma nota, clique no ícone <b>NFS-e Emitidas</b> da barra superior.</p>' },
    { t: 'Lista de notas', tela: 'lista', h: '<p>Aqui você confere todas as notas emitidas.</p>' },
    { t: 'Cancelar uma nota', tela: 'cancelarMenu', h: '<p>Clique nos três pontinhos na lateral direita da nota e depois em <b>Cancelar NFS-e</b>.</p>' },
    { t: 'Motivo e justificativa', tela: 'cancelModal', h: '<p>No campo <b>Motivo do cancelamento</b>, selecione sempre <b>Serviço não prestado</b>. Escreva a justificativa e clique em <b>Cancelar NFS-e</b>.</p><div class="obs"><b>Atenção:</b> use sempre o motivo <b>Serviço não prestado</b>, mesmo que o motivo real seja outro (erro de valor, de código ou de cliente). A prefeitura só aceita o cancelamento com esse motivo; com os demais, o cancelamento é recusado. Se preferir, explique o que aconteceu de fato no campo Justificativa.</div>' },
    { t: 'Confirmação do cancelamento', tela: 'msgCancelada', h: '<p>Confira o cancelamento pela mensagem que aparece em seguida.</p>' },
    { t: 'Nota cancelada', tela: 'cancelada', h: '<p>Notas canceladas aparecem com este ícone na coluna Situação do menu <b>Notas Emitidas</b>.</p>' }
  ];
  const OBS_EXTERIOR = '<div class="obs"><b>Cliente no exterior?</b> Volte ao <a href="#destino-cliente">início do manual</a> e escolha <b>No exterior</b> em "Meu cliente está": o passo a passo muda e mostra as telas próprias da nota para o exterior.</div>';
  const H_TOMADOR = '<p>Em <b>Tomador/Adquirente do serviço</b>, informe se o seu cliente está ou não no Brasil e o CNPJ ou CPF; ao clicar na lupa, alguns dados são puxados automaticamente. Complete com telefone, e-mail e endereço.</p>' + OBS_EXTERIOR;
  const H_EXPORT = '<p>Após selecionar o código de serviço, clique em <b>Não</b> para sinalizar que não houve exportação do seu serviço. O portal mostra então o município de incidência do ISSQN.</p>' + OBS_EXTERIOR + '';
  const H_COMPRAS = '<p>Marque <b>Não</b>. Só marque <b>Sim</b> quando o tomador da nota for órgão público (União, Estado, Distrito Federal, Município, autarquia ou fundação). Veja o <a href="#campo-2">campo 2</a>.</p>';
  const H_DEST = '<p>Marque <b>Sim</b>: quem contrata e paga é quem recebe o serviço. Marque <b>Não</b> só quando outra pessoa recebe o serviço no lugar de quem contratou. Veja o <a href="#campo-3">campo 3</a>.</p>';
  const H_INTERM = '<p>Selecione <b>Intermediário não informado</b> e clique em <b>Avançar</b>.</p>';

  // Simples Nacional: manual oficial da Custom com os campos novos, na ordem atual do portal
  const MANUAL_SIMPLES = [
    { t: 'Acesse o Emissor Nacional', h: '<p>Entre em <a href="https://www.nfse.gov.br/EmissorNacional/Login" target="_blank" rel="noopener">nfse.gov.br/EmissorNacional/Login</a>.</p>' },
    { t: 'Faça o login', tela: 'login', op: { senha: 1, cert: 1 }, h: '<p>Entre com a sua senha de acesso ou com o certificado digital da empresa (para isso, instale o certificado no computador). Também é possível entrar com a conta gov.br.</p>' },
    { t: 'Abra a emissão', tela: 'home', h: '<p>Clique em <b>Entrar</b>, vá ao menu <b>Acesso Rápido</b> e clique no ícone <b>Nova NFS-e</b>, destacado na tela.</p>' },
    P_DATA,
    Object.assign({}, P_IBS, { h: '<p>Marque <b>Sim</b>. Para o Simples Nacional o preenchimento é opcional em 2026 e obrigatório a partir de 01/01/2027; a Custom orienta preencher desde já. Os campos novos que aparecem a seguir estão explicados na seção <a href="#campos">Campos novos</a>.</p>' }),
    { t: 'Emitente da NFS-e', tela: 'emitenteSimples', h: P_EMITENTE_H + '<p>Em "Opção no Simples Nacional" deve aparecer <b>Optante - Microempresa ou Empresa de Pequeno Porte (ME/EPP)</b>.</p>' },
    { t: 'Regime de apuração dos tributos', tela: 'regime', h: '<p>Selecione <b>Regime de apuração dos tributos federais e municipal pelo Simples Nacional</b>.</p>' },
    { t: 'Compras governamentais', tela: 'compras', h: H_COMPRAS },
    { t: 'Tomador/Adquirente do serviço', tela: 'tomador', h: H_TOMADOR },
    { t: 'Destinatário do serviço', tela: 'destinatario', h: H_DEST },
    { t: 'Intermediário do serviço', tela: 'intermediario', h: H_INTERM },
    P_LOCAL_CTN,
    { t: 'Imunidade, exportação ou não incidência do ISSQN', tela: 'exportacao', h: H_EXPORT },
    P_NBS, P_CST, P_INDOP, P_DESCRICAO, P_INFOCOMPL, P_VALORES,
    { t: 'Tributação municipal (ISSQN)', tela: 'municipal', h: '<p>Em <b>Há retenção do ISSQN pelo Tomador ou pelo Intermediário?</b>, marque <b>Não</b>. Mantenha "Operação tributável" e "Nenhum" no regime especial, e <b>Não</b> nas demais perguntas. O portal avisa que esses dados não podem ser alterados porque o ISSQN é apurado pelo Simples Nacional.</p><div class="obs"><b>Obs.:</b> se houver a necessidade de retenção do ISS pelo tomador, pode-se selecionar a opção <b>Sim</b>.</div>' },
    P_IBSCBS_CONF, P_AJUSTE,
    { t: 'Outros tributos (PIS/COFINS)', tela: 'federalSimples', h: '<p>Em <b>Outros tributos</b>, selecione <b>00 - Nenhum</b> em Situação Tributária do PIS/COFINS e <b>0 - PIS/COFINS/CSLL Não Retidos</b> no tipo de retenção, como na tela. Deixe IRRF e contribuições retidas em branco.</p>' },
    { t: 'Valor aproximado dos tributos', tela: 'aproxSimples', h: '<p>Selecione <b>Informar alíquota do Simples Nacional</b> e preencha a alíquota da sua empresa.</p><div class="obs"><b>A alíquota do Simples sempre deve ser informada de acordo com o relatório enviado no Nibo.</b> No Nibo, clique para abrir o <b>RELATÓRIO SIMPLES NACIONAL</b>. Nele consta a apuração da empresa, em qual anexo, seção e tabela foi enquadrada. Em destaque amarelo está a <b>ALÍQUOTA DO SIMPLES NACIONAL</b>; na partilha constam os impostos que compõem a guia e, embaixo de cada um, suas alíquotas e valores.</div>', img2: 'm21-nibo', cap2: 'Relatório Simples Nacional no Nibo', alt2: 'Relatório Simples Nacional no Nibo com a alíquota destacada em amarelo e a partilha dos impostos' },
    P_RESUMO, P_EMITIR, P_BAIXAR
  ].concat(P_CANCEL);

  // MEI: manual oficial do MEI com os campos novos, na ordem atual do portal
  const MANUAL_MEI = [
    { t: 'Acesse o Emissor Nacional e faça o login', tela: 'login', op: { senha: 1 }, h: '<p>Entre em <a href="https://www.nfse.gov.br/EmissorNacional/Login" target="_blank" rel="noopener">nfse.gov.br/EmissorNacional/Login</a>, insira o seu <b>CNPJ</b> e a <b>senha</b> e clique em <b>Entrar</b>.</p>' },
    { t: 'Abra a emissão', tela: 'home', h: '<p>No <b>Acesso Rápido</b>, clique no ícone <b>Nova NFS-e</b>, destacado na tela.</p>' },
    P_DATA,
    Object.assign({}, P_IBS, { h: '<p>Marque <b>Sim</b>. Para o MEI o preenchimento é opcional em 2026 e obrigatório a partir de 01/01/2027; a Custom orienta preencher desde já. Os campos novos que aparecem a seguir estão explicados na seção <a href="#campos">Campos novos</a>.</p>' }),
    { t: 'Emitente da NFS-e', tela: 'emitenteMei', h: P_EMITENTE_H + '<p>Em "Opção no Simples Nacional", na sua tela aparece <b>Optante - Microempreendedor Individual (MEI)</b>.</p>' },
    { t: 'Compras governamentais', tela: 'compras', novo: true, h: H_COMPRAS },
    { t: 'Tomador/Adquirente do serviço', tela: 'tomador', h: '<p>Em <b>Tomador/Adquirente do serviço</b>, informe se o seu cliente está ou não no Brasil e insira o CNPJ ou CPF; ao clicar na lupa, alguns dados são puxados de forma automática. Marque a caixinha <b>Informar endereço</b> e complete os demais dados.</p>' + OBS_EXTERIOR },
    { t: 'Destinatário do serviço', tela: 'destinatario', novo: true, h: H_DEST },
    { t: 'Intermediário do serviço', tela: 'intermediario', h: H_INTERM },
    Object.assign({}, P_LOCAL_CTN, { tela: 'localCtnMei' }),
    { t: 'Imunidade, exportação ou não incidência do ISSQN', tela: 'exportacao', h: H_EXPORT },
    P_NBS, P_CST, P_INDOP,
    { t: 'Descrição do serviço', tela: 'descricao', h: '<p>Descreva no campo <b>Descrição do Serviço/Fornecimento</b> os detalhes da prestação de serviços realizada: o serviço prestado, dados de contrato e demais dados que julgar necessários.</p>' },
    P_INFOCOMPL, P_VALORES,
    { t: 'Tributação municipal (ISSQN)', tela: 'municipalMei', h: '<p>Os dados desta tela <b>não devem ser alterados</b>: "Operação tributável", "Nenhum" no regime especial e <b>Não</b> em todas as perguntas. O portal avisa que a tributação municipal não pode ser alterada porque os tributos são apurados pelo Simples Nacional.</p>' },
    P_IBSCBS_CONF, P_AJUSTE,
    { t: 'Outros tributos (PIS/COFINS)', tela: 'federalMei', h: '<p>Esses campos você <b>não irá preencher</b>: deixe "Selecione..." na situação tributária de PIS/COFINS e no tipo de retenção, e os valores retidos em branco.</p>' },
    { t: 'Valor aproximado dos tributos', tela: 'aproxMei', h: '<p>Marque a última opção: <b>Não informar nenhum valor estimado para os Tributos (Decreto 8.264/2014)</b>.</p>' },
    P_RESUMO,
    { t: 'Emitir, baixar e enviar ao cliente', tela: 'emitir', h: '<p>Se os dados estiverem corretos, clique em <b>Emitir NFS-e</b>, no canto direito, no final da página, e confira se a nota foi emitida. Baixe os arquivos pelos botões <b>Baixar XML</b> e <b>Visualizar NFS-e</b> e envie para o seu cliente. Para conferir as notas emitidas anteriormente, clique em <b>NFS-e emitidas</b>.</p>' }
  ].concat(P_CANCEL);

  // Lucro Presumido: manual oficial revisado (PIS/COFINS por fora, retenções, IBS/CBS e valor aproximado), na ordem atual do portal
  const MANUAL_LP = [
    { t: 'Acesse o Emissor Nacional', h: '<p>Entre em <a href="https://www.nfse.gov.br/EmissorNacional/Login" target="_blank" rel="noopener">nfse.gov.br/EmissorNacional/Login</a>.</p>' },
    { t: 'Faça o login', tela: 'login', op: { cert: 1 }, h: '<p>Entre com o <b>certificado digital</b> da empresa; para isso, instale o certificado no computador.</p>' },
    { t: 'Abra a emissão', tela: 'home', h: '<p>Clique em <b>Entrar</b>, vá ao menu <b>Acesso Rápido</b> e clique no ícone <b>Nova NFS-e</b>, destacado na tela.</p>' },
    P_DATA,
    Object.assign({}, P_IBS, { h: '<p>Clique em <b>Sim</b> para a opção de preencher as informações com IBS/CBS. Para o Lucro Presumido os campos são obrigatórios na NFS-e desde 01/10/2026. Os campos novos que aparecem a seguir estão explicados na seção <a href="#campos">Campos novos</a>.</p>' }),
    { t: 'Emitente da NFS-e', tela: 'emitenteLp', h: P_EMITENTE_H + '<p>Para empresas fora do Simples Nacional, em "Opção no Simples Nacional" aparece <b>Não Optante</b> e o campo "Regime de Apuração" não se aplica.</p>' },
    { t: 'Compras governamentais', tela: 'compras', h: H_COMPRAS },
    { t: 'Tomador/Adquirente do serviço', tela: 'tomador', h: H_TOMADOR },
    { t: 'Destinatário do serviço', tela: 'destinatario', h: H_DEST },
    { t: 'Intermediário do serviço', tela: 'intermediario', h: H_INTERM },
    P_LOCAL_CTN,
    { t: 'Imunidade, exportação ou não incidência do ISSQN', tela: 'exportacao', h: H_EXPORT },
    P_NBS, P_CST, P_INDOP, P_DESCRICAO, P_INFOCOMPL, P_VALORES,
    { t: 'Tributação municipal (ISSQN)', tela: 'municipalLp', h: '<p>Mantenha "Operação tributável" e "Nenhum" no regime especial e marque <b>Não</b> nas três perguntas (exigibilidade suspensa, retenção e benefício municipal). A alíquota e o valor do ISSQN são calculados pelo portal a partir do valor da nota.</p><div class="obs"><b>Obs.:</b> se houver a necessidade de retenção do ISS pelo tomador, pode-se selecionar a opção <b>Sim</b> em "Há retenção do ISSQN pelo Tomador ou pelo Intermediário?".</div>' },
    P_IBSCBS_CONF, P_AJUSTE,
    { t: 'Outros tributos: PIS e COFINS', tela: 'federalLp', h: '<p>No bloco <b>Outros tributos</b> (antiga tributação federal), preencha <b>01 - Operação Tributável com Alíquota Básica</b> em Situação Tributária do PIS/COFINS.</p><p><b>BC PIS/COFINS</b> é a <b>base de cálculo</b> do PIS e da COFINS: informe aqui o <b>valor total da nota fiscal</b> (o mesmo valor do serviço, sem descontar nada). No exemplo da tela, uma nota de R$ 1.000,00 tem BC PIS/COFINS de R$ 1.000,00.</p><p>Alíquotas: <b>PIS 0,65%</b> e <b>COFINS 3%</b>. Os valores de débito são calculados pelo portal sobre essa base.</p>' },
    { t: 'Tipo de retenção de PIS/COFINS/CSLL', tela: 'retencaoLp', h: '<p>Preencha de acordo com a situação: se o seu cliente <b>não</b> vai reter, selecione <b>0 - PIS/COFINS/CSLL Não Retidos</b>; se vai reter, escolha a opção correspondente (<b>3 - PIS/COFINS/CSLL Retidos</b> ou as opções parciais 4, 5 e 6).</p>' },
    { t: 'IRRF e contribuições retidas', tela: 'retidosLp', h: '<p>Os campos <b>IRRF</b>, <b>Contribuições Sociais Retidas</b> e <b>Contribuição Previdenciária Retida</b> só devem ser informados <b>quando houver retenção</b> pelo cliente. Se não tiver retenção, deixe em branco.</p><div class="obs">Em caso de dúvida sobre a retenção, entre em contato com a Custom antes de emitir.</div>' },
    { t: 'Valor aproximado dos tributos', tela: 'aproxLp', h: '<p>Marque <b>Configurar os valores percentuais correspondentes</b> e preencha os percentuais <b>Federal</b>, <b>Estadual</b> (0,00) e <b>Municipal</b>.</p><div class="obs"><b>Os percentuais da sua empresa: consulte a Custom.</b> Eles dependem da apuração do Lucro Presumido e da alíquota do ISS do seu serviço, por isso deixamos os campos em branco na tela.</div>' },
    P_RESUMO, Object.assign({}, P_EMITIR, { tela: 'emitirLp' }), P_BAIXAR
  ].concat(P_CANCEL);

  const MANUAIS = { simples: MANUAL_SIMPLES, mei: MANUAL_MEI, normal: MANUAL_LP };
  MANUAL_LP[MANUAL_LP.indexOf(P_DATA)] = P_DATA_LP;

  // Cliente no exterior (exportação de serviço): passos próprios, com capturas do Emissor Nacional (dez/2026)
  const EXT_QUANDO = '<div class="obs ext"><b>Quando é exportação:</b> cliente no exterior <b>e</b> serviço usado lá fora. Se o cliente está no exterior mas o serviço produz efeito no Brasil (imóvel, obra, evento, pessoa ou negócio daqui), não é exportação: escolha <b>No Brasil</b> no início do manual e marque apenas o tomador como Exterior. Em dúvida, fale com a Custom antes de emitir.</div>';
  const P_EXT_TOMADOR = { t: 'Tomador no exterior', ext: true, img: 'p_ext_tomador', h: '<p>Em <b>Tomador/Adquirente do serviço</b>, na pergunta "Onde está localizado o estabelecimento/domicílio?", marque <b>Exterior</b>.</p>' + EXT_QUANDO };
  const P_EXT_NIF = { t: 'NIF e dados do tomador', ext: true, img: 'p_ext_nif', h: '<p>Em "O NIF será informado?", marque <b>Sim</b> caso a empresa tenha <b>NIF</b> (o número de identificação fiscal dela no país de origem) e informe o número; se não tiver, marque <b>Não</b>. Depois preencha os dados da empresa contratante: nome/razão social, logradouro, número, bairro, cidade, código postal, estado ou província e país.</p>' };
  const P_EXT_EXPORT = { t: 'Exportação de serviço', ext: true, img: 'p_ext_motivo', img2: 'p_ext_export', cap2: 'Motivo selecionado; logo abaixo, o país em que se verificou o resultado do serviço', h: '<p>Depois do código de tributação, na pergunta "O serviço/fornecimento prestado é um caso de: imunidade, exportação de serviço ou não incidência do ISSQN?", marque <b>Sim</b>. Em "Qual o motivo da não tributação do ISSQN", selecione <b>Exportação de Serviço</b>. Em seguida, informe o <b>país em que se verificou o resultado</b> do serviço.</p><div class="obs ext">O portal avisa: guarde os documentos que comprovam que o serviço atendeu a uma demanda no exterior (contrato, invoice, comprovante de recebimento), para apresentar ao Fisco se solicitado.</div>' };
  const P_EXT_COMEX = { t: 'Informações para comércio exterior', ext: true, img: 'p_ext_comex', img2: 'p_ext_moeda', cap2: 'Campo Moeda: digite o nome da moeda e selecione na lista', h: '<p>Preencha o bloco <b>Informações para Comércio Exterior</b> como na tela: <b>Modo de Prestação</b>: Consumo no Exterior; <b>Vínculo entre as partes</b>: Sem vínculo com o tomador/Prestador; os dois <b>Mecanismos de apoio/fomento</b>: Nenhum; <b>Vínculo à movimentação temporária de bens</b>: Não; <b>Compartilhar com o MDIC</b>: Não.</p><p>No campo <b>Moeda</b>, digite o nome da moeda de recebimento (por exemplo, dólar ou euro) e selecione na lista. Se houver fatura (invoice), informe o número e o valor total na moeda estrangeira; o número do contrato é opcional.</p>' };
  const H_EXT_INDOP = '<p>Para cliente no exterior, selecione o indicador de <b>adquirente no exterior</b> mostrado abaixo (para os serviços em geral, <b>100302</b>), no lugar do indicador normal do serviço.</p>';
  const OBS_EXT_CST = '<div class="obs ext"><b>Exportação:</b> como o serviço é usado fora do Brasil, não há IBS nem CBS (art. 8º da LC 214/2025). Use o CST <b>410</b> e o cClassTrib <b>410004</b>, no lugar dos códigos normais do serviço.</div>';
  function passosManual() {
    const base = MANUAIS[regime];
    if (destino !== 'ext') return base;
    const out = [];
    base.forEach(p => {
      if (p.tela === 'tomador') out.push(P_EXT_TOMADOR, P_EXT_NIF);
      else if (p.tela === 'exportacao') out.push(P_EXT_EXPORT);
      else if (p.sug === 'cst') out.push(Object.assign({}, p, { h: p.h + OBS_EXT_CST }));
      else if (p.sug === 'indop') out.push(Object.assign({}, p, { h: H_EXT_INDOP }));
      else if (p.tela === 'descricao') out.push(p, P_EXT_COMEX);
      else out.push(p);
    });
    return out;
  }
  // códigos de IBS/CBS da exportação, mostrados nos passos do CST e do indicador quando o cliente está no exterior
  function sugExt(tipo) {
    const lbl = '<span class="lbl">Cliente no exterior<small>exportação de serviço</small></span>';
    if (tipo === 'cst') {
      const d = DATA && DATA.cclass['410004'];
      return `<div class="sug">${lbl}<p class="ajuda">Selecione o CST <b>410</b> e depois o cClassTrib <b>410004</b>.</p><div class="resp"><div class="opt"><span class="cod">410004</span><span class="des"><b>CST 410</b> · ${esc(d ? d.cstDesc : 'Imunidade e não incidência')}<small>${esc(d ? d.nome : 'Exportações de bens e serviços')}</small></span>${copyBtn('410004')}<span class="tag"><span class="ok">Sem IBS e sem CBS</span><span>art. 8º LC 214/2025</span></span></div></div></div>`;
    }
    const EXT = { '100301': '100302', '100101': '100102', '100501': '100502' };
    const c = atual ? calcCodigos(atual) : null;
    const lista = !c ? [] : (c.aguardando ? [...new Set(atual.x.map(x => x.o).filter(Boolean))] : c.ioList);
    const io = EXT[lista.find(o => EXT[o]) || '100301'];
    return `<div class="sug">${lbl}<p class="ajuda">Selecione este código na lista "Código indicador da operação".</p><div class="resp"><div class="opt"><span class="cod">${esc(io)}</span><span class="des">${esc(((DATA && DATA.indop[io]) || {}).t || 'Operação com adquirente no exterior')}<span class="dica"><b>Quando usar:</b> cliente (adquirente) residente ou domiciliado no exterior.</span></span>${copyBtn(io)}</div></div></div>`;
  }


  // Capturas reais do Emissor Nacional (site/img/p_*.png), leiaute NT 009 (dezembro/2026).
  // Valor: imagem principal ou [principal, segunda imagem, legenda da segunda]. Telas sem captura continuam reproduzidas.
  const TELA_IMG = {
    login: 'p_login', home: 'p_home', data: 'p_data', ibs: 'p_ibs',
    emitenteSimples: ['p_emitir_como', 'p_emitente', 'Dados do emitente, com a opção no Simples Nacional'],
    emitenteMei: ['p_emitir_como', 'p_emitente', 'Dados do emitente; no MEI aparece Optante - Microempreendedor Individual (MEI)'],
    emitenteLp: ['p_emitir_como', 'p_emitente_lp', 'Dados do emitente, com Não Optante no Simples Nacional'],
    regime: 'p_regime', compras: 'p_compras', tomador: 'p_tomador', destinatario: 'p_destinatario', intermediario: 'p_intermediario',
    localCtn: ['p_ctn_vazio', 'p_ctn_compl', 'Código selecionado; o código complementar municipal aparece só em alguns municípios'],
    localCtnMei: ['p_ctn_vazio', 'p_ctn', 'Código selecionado'],
    exportacao: 'p_exportacao', nbs: ['p_nbs_busca', 'p_nbs', 'Item da NBS selecionado; em seguida vêm o CST, o cClassTrib e o indicador da operação'],
    cst: ['p_cst_lista', 'p_cclass_lista', 'Depois do CST, a lista de cClassTrib'],
    indop: ['p_indop', 'p_ibscbs_ok', 'Os quatro campos do passo Serviço: preencha com os códigos das caixas verdes; o município de incidência do IBS/CBS aparece depois do indicador'],
    descricao: 'p_descricao', infoCompl: 'p_infocompl', valores: 'p_valores',
    municipal: 'p_municipal', municipalMei: 'p_municipal', municipalLp: 'p_municipal_lp',
    ibscbsConf: 'p_ibscbs', ajusteBc: 'p_ajuste_bc', federalSimples: 'p_federal',
    federalLp: 'p_federal_lp_a', retencaoLp: ['p_retencao_lista', 'p_retidos_lp', 'Tipo de retenção selecionado'], retidosLp: 'p_retidos_lp',
    aproxSimples: 'p_aprox_simples', aproxLp: 'p_aprox_lp2',
    resumo: ['p_resumo', 'p_previa_ibscbs', 'Prévia dos valores: IBS/CBS calculados apenas para informação em 2026'],
    emitir: 'p_emitir', emitirLp: 'p_emitir_lp',
    menuNotas: 'p_menu_notas', lista: 'p_lista', cancelarMenu: 'p_cancelar_menu', cancelModal: 'p_cancel_modal'
  };
  function renderManual() {
    const el = $('#manual-passos');
    if (!el) return;
    el.innerHTML = passosManual().map((p, i) => {
      let fig = '';
      const real = p.tela && TELA_IMG[p.tela];
      const img = real ? (Array.isArray(real) ? real[0] : real) : p.img;
      const img2 = real && Array.isArray(real) ? real[1] : p.img2;
      const cap2 = real && Array.isArray(real) ? real[2] : p.cap2;
      if (img) fig = `<figure data-zoom="img/${img}.png${ASSET_V}" title="Toque para ampliar"><img src="img/${img}.png${ASSET_V}" alt="${esc('Tela do passo ' + (i + 1) + ': ' + p.t)}" loading="lazy"><figcaption><span>Tela do Emissor Nacional de NFS-e</span><b>Toque para ampliar</b></figcaption></figure>`;
      else if (p.tela) fig = `<figure class="tela-fig"><div class="tela" role="img" aria-label="${esc('Reprodução da tela do passo ' + (i + 1) + ': ' + p.t)}">${tela(p.tela, p.op)}</div><figcaption><span>Reprodução da tela do Emissor Nacional de NFS-e</span><b>O destaque roxo mostra onde agir</b></figcaption></figure>`;
      const extra = img2 ? `<figure data-zoom="img/${img2}.png${ASSET_V}" title="Toque para ampliar"><img src="img/${img2}.png${ASSET_V}" alt="${esc(p.alt2 || cap2 || '')}" loading="lazy"><figcaption><span>${esc(cap2 || '')}</span><b>Toque para ampliar</b></figcaption></figure>` : '';
      return `<article class="passo${p.ext ? ' ext' : (p.novo ? ' novo' : '')}" id="manual-${i + 1}">
        <div class="txt"><h3><span class="num">${i + 1}</span>${esc(p.t)}${p.ext ? ' <span class="tag"><span>Exterior</span></span>' : (p.novo ? ' <span class="tag"><span class="ok">Campo novo</span></span>' : '')}</h3></div>
        ${fig}
        <div class="txt">${p.h}</div>${sugHtml(p.sug)}${extra}
      </article>`;
    }).join('');
    ligarNbs(el);
  }


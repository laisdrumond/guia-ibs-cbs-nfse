  // Passos compartilhados (leiaute NT 009, em produção desde 08/12/2026)
  const P_DATA = { t: 'Data de competência', tela: 'data', h: '<p>Informe a data da prestação do serviço. O portal avisa logo abaixo: o IBS/CBS pode ser preenchido em notas com competência a partir de 01/01/2026 e passa a ser <b>obrigatório</b> nas notas com competência a partir de <b>01/01/2027</b>.</p>' };
  const P_IBS = { t: 'Preencher as informações IBS/CBS?', tela: 'ibs', novo: true };
  const P_EMITENTE_H = '<p>Em "Você irá emitir esta NFS-e como?", marque <b>Prestador/Fornecedor</b> (você é quem presta o serviço). Os dados do emitente são puxados do cadastro: confira o município, o CNPJ e a razão social.</p>';
  const P_LOCAL_CTN = { t: 'Local da prestação e código de tributação nacional', tela: 'localCtn', h: '<p>Em <b>Local do fornecimento/prestação do serviço</b>, selecione o país e o município onde o serviço foi prestado. Depois, no campo <b>Código de Tributação Nacional</b>, digite a atividade ou o CNAE: o sistema mostra o código a selecionar (no exemplo, 04.16.01 Psicologia). Se aparecer o campo <b>Código Complementar Municipal</b>, selecione o correspondente.</p><div class="obs">Não sabe o código? ' + CONSULTA + ': a busca aceita o nome do serviço.</div>' };
  const P_NBS = { t: 'Item da NBS', tela: 'nbs', novo: true, h: '<p>No campo <b>Item da NBS correspondente ao serviço/fornecimento prestado</b>, digite o código ou parte do nome e escolha na lista (no exemplo, 123019800 Serviços de psicologia). Para saber o código certo, ' + CONSULTA + ' e copie o item NBS indicado (campo 4).</p>' };
  const P_CST = { t: 'IBS/CBS: situação e classificação tributária', tela: 'cst', novo: true, h: '<p>Logo abaixo do NBS vêm dois campos: selecione primeiro o <b>Código de Situação Tributária (CST)</b> e depois o <b>Código de Classificação Tributária (cClassTrib)</b> indicados na consulta do seu serviço (campo 6). Os dois precisam combinar. Veja a explicação no <a href="#campo-6">campo 6</a>.</p>' };
  const P_INDOP = { t: 'Código indicador da operação', tela: 'indop', novo: true, h: '<p>Para atendimento <b>presencial</b> o indicador costuma ser <b>030101 - Serviço prestado fisicamente sobre a pessoa</b>; se o serviço foi <b>online</b>, use <b>100301 - Demais serviços, em operações onerosas</b>. O indicador certo para o seu serviço está na consulta (campo 5): ' + CONSULTA + '. Ao selecionar, o portal mostra o <b>Município de incidência do IBS/CBS</b>. Veja a explicação no <a href="#campo-5">campo 5</a>.</p>' };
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
  const OBS_EXTERIOR = '<div class="obs"><b>Cliente no exterior?</b> Marque "Exterior" e veja o bloco vermelho de exportação na consulta do seu serviço: os códigos de IBS/CBS mudam quando o serviço produz efeito fora do Brasil.</div>';
  const H_TOMADOR = '<p>Em <b>Tomador/Adquirente do serviço</b>, informe se o seu cliente está ou não no Brasil e o CNPJ ou CPF; ao clicar na lupa, alguns dados são puxados automaticamente. Complete com telefone, e-mail e endereço.</p>' + OBS_EXTERIOR;
  const H_EXPORT = '<p>Após selecionar o código de serviço, clique em <b>Não</b> para sinalizar que não houve exportação do seu serviço. O portal mostra então o município de incidência do ISSQN.</p><div class="obs"><b>Cliente no exterior com serviço usado lá fora</b> é exportação: aí a resposta é <b>Sim</b> e os códigos de IBS/CBS seguem o bloco vermelho da consulta do serviço. Se o efeito do serviço ocorre no Brasil, continua <b>Não</b>.</div>';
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
    { t: 'Imunidade, exportação ou não incidência do ISSQN', tela: 'exportacao', h: '<p>Após selecionar o código de serviço, clique em <b>Não</b> para sinalizar que não houve exportação do seu serviço.</p><div class="obs"><b>Caso a sua prestação de serviço seja para o exterior, informe "Sim"</b> e use os códigos de IBS/CBS do bloco vermelho da consulta do serviço. Se o efeito do serviço ocorre no Brasil, continua <b>Não</b>.</div>' },
    P_NBS, P_CST, P_INDOP, P_DESCRICAO, P_INFOCOMPL, P_VALORES,
    { t: 'Tributação municipal (ISSQN)', tela: 'municipalLp', h: '<p>Mantenha "Operação tributável" e "Nenhum" no regime especial e marque <b>Não</b> nas três perguntas (exigibilidade suspensa, retenção e benefício municipal). A alíquota e o valor do ISSQN são calculados pelo portal a partir do valor da nota.</p><div class="obs"><b>Obs.:</b> se houver a necessidade de retenção do ISS pelo tomador, pode-se selecionar a opção <b>Sim</b> em "Há retenção do ISSQN pelo Tomador ou pelo Intermediário?".</div>' },
    P_IBSCBS_CONF, P_AJUSTE,
    { t: 'Outros tributos: PIS e COFINS', tela: 'federalLp', h: '<p>No bloco <b>Outros tributos</b> (antiga tributação federal), preencha <b>01 - Operação Tributável com Alíquota Básica</b> em Situação Tributária do PIS/COFINS. Em <b>BC PIS/COFINS</b> informe o valor da nota fiscal. Alíquotas: <b>PIS 0,65%</b> e <b>COFINS 3%</b>. Os valores de débito são calculados pelo portal.</p>' },
    { t: 'Tipo de retenção de PIS/COFINS/CSLL', tela: 'retencaoLp', h: '<p>Preencha de acordo com a situação: se o seu cliente <b>não</b> vai reter, selecione <b>0 - PIS/COFINS/CSLL Não Retidos</b>; se vai reter, escolha a opção correspondente (<b>3 - PIS/COFINS/CSLL Retidos</b> ou as opções parciais 4, 5 e 6).</p>' },
    { t: 'IRRF e contribuições retidas', tela: 'retidosLp', h: '<p>Os campos <b>IRRF</b>, <b>Contribuições Sociais Retidas</b> e <b>Contribuição Previdenciária Retida</b> só devem ser informados <b>quando houver retenção</b> pelo cliente. Se não tiver retenção, deixe em branco.</p><div class="obs">Em caso de dúvida sobre a retenção, entre em contato com a Custom antes de emitir.</div>' },
    { t: 'Valor aproximado dos tributos', tela: 'aproxLp', h: '<p>Marque <b>Configurar os valores percentuais correspondentes</b> e preencha os percentuais <b>Federal</b>, <b>Estadual</b> (0,00) e <b>Municipal</b>.</p><div class="obs"><b>Os percentuais da sua empresa: consulte a Custom.</b> Eles dependem da apuração do Lucro Presumido e da alíquota do ISS do seu serviço, por isso deixamos os campos em branco na tela.</div>' },
    P_RESUMO, Object.assign({}, P_EMITIR, { tela: 'emitirLp' }), P_BAIXAR
  ].concat(P_CANCEL);

  const MANUAIS = { simples: MANUAL_SIMPLES, mei: MANUAL_MEI, normal: MANUAL_LP };

  // Capturas reais do Emissor Nacional (site/img/p_*.png), leiaute NT 009 (dezembro/2026).
  // Valor: imagem principal ou [principal, segunda imagem, legenda da segunda]. Telas sem captura continuam reproduzidas.
  const TELA_IMG = {
    login: 'p_login', home: 'p_home', data: 'p_data', ibs: 'p_ibs',
    emitenteSimples: ['p_emitir_como', 'p_emitente', 'Dados do emitente, com a opção no Simples Nacional'],
    emitenteMei: ['p_emitir_como', 'p_emitente', 'Dados do emitente; no MEI aparece Optante - Microempreendedor Individual (MEI)'],
    emitenteLp: ['p_emitir_como', 'p_emitente_lp', 'Dados do emitente, com Não Optante no Simples Nacional'],
    regime: 'p_regime', compras: 'p_compras', tomador: 'p_tomador', destinatario: 'p_destinatario', intermediario: 'p_intermediario',
    localCtn: ['p_ctn_busca', 'p_ctn_compl', 'Código selecionado; o código complementar municipal aparece só em alguns municípios'],
    localCtnMei: ['p_ctn_busca', 'p_ctn', 'Código selecionado'],
    exportacao: 'p_exportacao', nbs: ['p_nbs_busca', 'p_nbs', 'Item da NBS selecionado; em seguida vêm o CST, o cClassTrib e o indicador da operação'],
    cst: ['p_cst_lista', 'p_cclass_lista', 'Depois do CST, a lista de cClassTrib'],
    indop: ['p_indop', 'p_ibscbs_ok', 'Os quatro campos preenchidos e o município de incidência do IBS/CBS'],
    descricao: 'p_descricao', infoCompl: 'p_infocompl', valores: 'p_valores',
    municipal: 'p_municipal', municipalMei: 'p_municipal', municipalLp: 'p_municipal_lp',
    ibscbsConf: 'p_ibscbs', ajusteBc: 'p_ajuste_bc', federalSimples: 'p_federal',
    federalLp: 'p_federal_lp_a', retencaoLp: ['p_retencao_lista', 'p_retidos_lp', 'Tipo de retenção selecionado'], retidosLp: 'p_retidos_lp',
    aproxSimples: 'p_aprox_simples', aproxLp: 'p_aprox_lp2',
    resumo: ['p_resumo', 'p_previa_ibscbs', 'Prévia dos valores: IBS/CBS calculados apenas para informação em 2026'],
    emitir: 'p_emitir', emitirLp: 'p_emitir_lp',
    menuNotas: 'p_menu_notas', lista: 'p_lista', cancelarMenu: 'p_cancelar_menu', cancelModal: 'p_cancel_modal'
  };

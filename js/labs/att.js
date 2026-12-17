(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var L = usar('labs', './registro');

  function cenario(v) {
    var texto = String(v.texto == null ? '' : v.texto);
    if (!texto.trim()) { return L.erro('Escreva um cenário com as linhas Dado, Quando e Então.'); }
    var linhas = texto.split('\n');
    var acha = function (re) { return linhas.filter(function (l) { return re.test(l); }); };
    var dado = acha(/^\s*(dado|given)\b/i); var quando = acha(/^\s*(quando|when)\b/i); var entao = acha(/^\s*(ent[aã]o|then)\b/i);
    var p = [];
    if (!dado.length) { p.push('Falta o passo Dado, que descreve o estado inicial.'); }
    if (!quando.length) { p.push('Falta o passo Quando, que descreve a ação.'); }
    if (!entao.length) { p.push('Falta o passo Então, que descreve o resultado esperado.'); }
    if (/\b(eu|meu|minha|nos|nós)\b/i.test(texto)) { p.push('Use a terceira pessoa ("o cliente"), não a primeira.'); }
    if (quando.some(function (l) { return /\b(clic\w*|digit\w*|bot[aã]o)\b/i.test(l); })) { p.push('O passo Quando deve descrever uma ação semântica, não técnica (como "confirma o pedido").'); }
    if (entao.some(function (l) { return /\b(funciona|sucesso|corretamente|tudo certo)\b/i.test(l) && !/\d/.test(l); })) { p.push('O passo Então deve descrever uma observação específica, não um resultado genérico.'); }
    return { ok: p.length === 0, linhas: p.length ? p : ['Cenário aderente às diretrizes: três seções, terceira pessoa, ação semântica e resultado específico.'] };
  }

  function carta(v) {
    var objetivo = String(v.objetivo || '').trim(); var area = String(v.area || '').trim(); var d = L.num(v.duracao);
    var p = [];
    if (!objetivo) { p.push('Escreva o objetivo da carta (o que explorar).'); }
    if (!area) { p.push('Indique a área ou história a explorar.'); }
    if (!(d >= 60 && d <= 120)) { p.push('A sessão deve caber em 60 a 120 minutos.'); }
    return { ok: p.length === 0, linhas: p.length ? p : ['Carta de teste bem formada: objetivo, área e uma sessão de ' + d + ' minutos. Registre defeitos, ideias e perguntas.'] };
  }

  function ciclo(v) {
    var fase = String(v.fase); var res = String(v.resultado);
    var m = {
      'vermelho|falha': 'Correto: o teste novo deve falhar. Agora escreva o código mínimo para fazê-lo passar (verde).',
      'vermelho|passa': 'Atenção: um teste novo que já passa não prova nada. Reescreva o teste para descrever uma expectativa ainda não implementada.',
      'verde|passa': 'Bom: o código mínimo satisfaz o teste. Agora refatore código e teste sem mudar o comportamento.',
      'verde|falha': 'Continue ajustando o código mínimo até o teste passar, sem acrescentar o que o teste não pede.',
      'refatorar|passa': 'Ótimo: o ciclo está completo. Escolha a próxima expectativa e volte ao vermelho.',
      'refatorar|falha': 'A refatoração mudou o comportamento. Desfaça a mudança e refatore em passos menores.'
    }[fase + '|' + res];
    return m ? { ok: true, linhas: [m] } : L.erro('Escolha uma fase e um resultado.');
  }

  function automacao(v) {
    var n = L.num(v.testes); var man = L.num(v.manual); var aut = L.num(v.auto); var ex = L.num(v.execucoes);
    if (!(n >= 1 && man >= 0 && aut >= 0 && ex >= 1)) { return L.erro('Informe números positivos para testes, tempos e execuções.'); }
    var hm = (n * man * ex) / 60; var ha = (n * aut * ex) / 60;
    return { ok: true, linhas: ['Manual: ' + L.fmt(hm) + ' horas por semana.', 'Automatizado: ' + L.fmt(ha) + ' horas por semana.', 'Economia: ' + L.fmt(hm - ha) + ' horas por semana, sem contar o esforço de criar e manter os scripts.'] };
  }

  var N = function (id, rotulo, valor) { return { id: id, rotulo: rotulo, tipo: 'numero', valor: valor }; };
  var S = function (id, rotulo, opcoes) { return { id: id, rotulo: rotulo, tipo: 'selecao', valor: opcoes[0], opcoes: opcoes }; };
  var labs = [
    { id: 'cenario-bdd', titulo: 'Cenário BDD', intro: 'Escreva um cenário e confira as diretrizes de Dado, Quando e Então.', campos: [{ id: 'texto', rotulo: 'Cenário', tipo: 'area', valor: 'Dado que o cliente tem R$ 150 no carrinho\nQuando o cliente confirma o pedido\nEntão o sistema aplica 10% de desconto e mostra R$ 135' }], executar: cenario },
    { id: 'carta-teste', titulo: 'Carta de teste', intro: 'Monte uma carta para uma sessão exploratória.', campos: [{ id: 'objetivo', rotulo: 'Objetivo', tipo: 'texto', valor: 'Explorar a recuperação de senha' }, { id: 'area', rotulo: 'Área ou história', tipo: 'texto', valor: 'Conta do usuário' }, N('duracao', 'Duração (minutos)', 90)], executar: carta },
    { id: 'ciclo-tdd', titulo: 'Ciclo do TDD', intro: 'Informe a fase e o resultado do teste para saber o próximo passo.', campos: [S('fase', 'Fase', ['vermelho', 'verde', 'refatorar']), S('resultado', 'Resultado do teste', ['falha', 'passa'])], executar: ciclo },
    { id: 'tempo-automacao', titulo: 'Tempo de automação', intro: 'Compare o tempo manual e o automatizado de uma suíte.', campos: [N('testes', 'Testes na suíte', 120), N('manual', 'Minutos por teste (manual)', 3), N('auto', 'Minutos por teste (automático)', 0.2), N('execucoes', 'Execuções por semana', 5)], executar: automacao }
  ];
  L.registrar('att', labs);

  var api = { labs: labs, cenario: cenario, carta: carta, ciclo: ciclo, automacao: automacao };
  if (node) { module.exports = api; } else { QA.labsAtt = api; }
})(typeof window !== 'undefined' ? window : globalThis);

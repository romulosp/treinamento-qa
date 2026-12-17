(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var L = usar('labs', './registro');

  function inteiros(v, nomes) {
    var n = nomes.map(function (k) { return L.num(v[k]); });
    return n.every(Number.isInteger) ? n : null;
  }

  function particao(v) {
    var n = inteiros(v, ['min', 'max']);
    if (!n || n[0] > n[1]) { return L.erro('Informe dois números inteiros, com o mínimo menor ou igual ao máximo.'); }
    return { ok: true, linhas: [
      'Partição inválida (abaixo): valores menores que ' + n[0] + '. Exemplo: ' + (n[0] - 1) + '.',
      'Partição válida: de ' + n[0] + ' a ' + n[1] + '. Exemplo: ' + Math.floor((n[0] + n[1]) / 2) + '.',
      'Partição inválida (acima): valores maiores que ' + n[1] + '. Exemplo: ' + (n[1] + 1) + '.',
      'Um valor de cada partição já dá 3 casos de teste, e cada partição cobre muitos valores equivalentes.'] };
  }

  function unicos(lista) {
    return lista.filter(function (x, i) { return lista.indexOf(x) === i; }).sort(function (a, b) { return a - b; });
  }

  function valorLimite(v) {
    var n = inteiros(v, ['min', 'max']);
    if (!n || n[0] > n[1]) { return L.erro('Informe dois números inteiros, com o mínimo menor ou igual ao máximo.'); }
    var dois = unicos([n[0] - 1, n[0], n[1], n[1] + 1]);
    var tres = unicos([n[0] - 1, n[0], n[0] + 1, n[1] - 1, n[1], n[1] + 1]);
    return { ok: true, linhas: [
      'Dois valores por limite (' + dois.length + ' casos): ' + dois.join(', ') + '.',
      'Três valores por limite (' + tres.length + ' casos): ' + tres.join(', ') + '.',
      'Os valores ' + (n[0] - 1) + ' e ' + (n[1] + 1) + ' ficam fora da faixa e devem ser rejeitados.'] };
  }

  function tabelaDecisao(v) {
    var c = inteiros(v, ['condicoes']);
    if (!c || c[0] < 1 || c[0] > 5) { return L.erro('Informe de 1 a 5 condições.'); }
    var regras = Math.pow(2, c[0]);
    var linhas = ['Com ' + c[0] + ' condições booleanas há ' + regras + ' combinações (regras).'];
    if (c[0] <= 3) {
      for (var r = 0; r < regras; r++) {
        var cols = [];
        for (var k = 0; k < c[0]; k++) { cols.push('C' + (k + 1) + '=' + ((r >> (c[0] - 1 - k)) & 1 ? 'F' : 'V')); }
        linhas.push('Regra ' + (r + 1) + ': ' + cols.join(', '));
      }
    }
    linhas.push('A tabela pode ser reduzida quando uma condição é irrelevante para o resultado de várias regras.');
    return { ok: true, linhas: linhas };
  }

  function transicao(v) {
    var n = inteiros(v, ['estados', 'eventos', 'validas', 'executadas']);
    if (!n || n[0] < 1 || n[1] < 1 || n[2] < 1) { return L.erro('Informe números inteiros positivos.'); }
    var total = n[0] * n[1];
    if (n[2] > total || n[3] < 0 || n[3] > n[2]) { return L.erro('As transições válidas não podem passar de estados vezes eventos, e as executadas não passam das válidas.'); }
    var cob = Math.round((n[3] * 100) / n[2]);
    return { ok: true, linhas: [
      'Pares estado e evento possíveis: ' + total + '. Válidos: ' + n[2] + '. Inválidos: ' + (total - n[2]) + '.',
      'Cobertura de transições válidas: ' + cob + '%.',
      cob === 100 ? 'Todas as transições válidas foram exercitadas.' : 'Faltam ' + (n[2] - n[3]) + ' transições válidas para cobrir.'] };
  }

  function cobertura(v) {
    var n = inteiros(v, ['total', 'cobertos']);
    var meta = L.num(v.meta);
    if (!n || n[0] < 1 || n[1] < 0 || n[1] > n[0] || !(meta >= 0 && meta <= 100)) { return L.erro('Informe o total, os itens cobertos (até o total) e uma meta de 0 a 100.'); }
    var pct = (n[1] * 100) / n[0];
    return { ok: true, linhas: ['Cobertura: ' + L.fmt(pct) + '%.', pct >= meta ? 'A meta de ' + L.fmt(meta) + '% foi atingida.' : 'Faltam ' + Math.ceil((meta * n[0]) / 100 - n[1]) + ' itens para a meta de ' + L.fmt(meta) + '%.'] };
  }

  function estimativa(v) {
    var o = L.num(v.otimista); var m = L.num(v.provavel); var p = L.num(v.pessimista);
    if (!(o >= 0 && m >= o && p >= m)) { return L.erro('Informe valores com otimista menor ou igual ao provável e provável menor ou igual ao pessimista.'); }
    var e = (o + 4 * m + p) / 6; var d = (p - o) / 6;
    return { ok: true, linhas: ['Estimativa de três pontos: ' + L.fmt(e) + '.', 'Desvio padrão aproximado: ' + L.fmt(d) + '.', 'Faixa de confiança de cerca de 68%: de ' + L.fmt(e - d) + ' a ' + L.fmt(e + d) + '.'] };
  }

  function risco(v) {
    var n = inteiros(v, ['probabilidade', 'impacto']);
    if (!n || n.some(function (x) { return x < 1 || x > 5; })) { return L.erro('Probabilidade e impacto devem ser inteiros de 1 a 5.'); }
    var s = n[0] * n[1];
    var nivel = s >= 15 ? 'alto' : s >= 7 ? 'médio' : 'baixo';
    var acao = { alto: 'Teste com prioridade máxima e mais profundidade.', 'médio': 'Teste com profundidade moderada.', baixo: 'Teste mais leve, com possibilidade de exploratório.' }[nivel];
    return { ok: true, linhas: ['Nível de risco: ' + s + ' (' + nivel + ').', acao] };
  }

  var N = function (id, rotulo, valor) { return { id: id, rotulo: rotulo, tipo: 'numero', valor: valor }; };
  var labs = [
    { id: 'particao', titulo: 'Partição de equivalência', intro: 'Informe a faixa válida e veja as partições e os valores representativos.', campos: [N('min', 'Mínimo válido', 18), N('max', 'Máximo válido', 65)], executar: particao },
    { id: 'valor-limite', titulo: 'Análise de valor limite', intro: 'Veja os valores de teste nas bordas da faixa.', campos: [N('min', 'Mínimo válido', 1), N('max', 'Máximo válido', 10)], executar: valorLimite },
    { id: 'tabela-decisao', titulo: 'Tabela de decisão', intro: 'Calcule quantas regras uma tabela completa tem.', campos: [N('condicoes', 'Número de condições', 3)], executar: tabelaDecisao },
    { id: 'transicao', titulo: 'Transição de estado', intro: 'Calcule pares inválidos e cobertura das transições válidas.', campos: [N('estados', 'Estados', 4), N('eventos', 'Eventos', 3), N('validas', 'Transições válidas', 7), N('executadas', 'Transições executadas', 5)], executar: transicao },
    { id: 'cobertura', titulo: 'Cobertura', intro: 'Calcule a porcentagem coberta e o que falta para a meta.', campos: [N('total', 'Itens totais', 50), N('cobertos', 'Itens cobertos', 40), N('meta', 'Meta (%)', 90)], executar: cobertura },
    { id: 'estimativa', titulo: 'Estimativa de três pontos', intro: 'Combine os cenários otimista, provável e pessimista.', campos: [N('otimista', 'Otimista', 4), N('provavel', 'Provável', 6), N('pessimista', 'Pessimista', 14)], executar: estimativa },
    { id: 'risco', titulo: 'Nível de risco', intro: 'Probabilidade vezes impacto, de 1 a 5, define a prioridade do teste.', campos: [N('probabilidade', 'Probabilidade (1 a 5)', 3), N('impacto', 'Impacto (1 a 5)', 4)], executar: risco }
  ];
  L.registrar('ctfl', labs);

  var api = { labs: labs, particao: particao, valorLimite: valorLimite, tabelaDecisao: tabelaDecisao, transicao: transicao, cobertura: cobertura, estimativa: estimativa, risco: risco };
  if (node) { module.exports = api; } else { QA.labsCtfl = api; }
})(typeof window !== 'undefined' ? window : globalThis);

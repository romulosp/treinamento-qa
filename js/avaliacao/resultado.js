(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  var MINIMO = 70;

  function grupo(itens) {
    var pontos = itens.reduce(function (a, i) { return a + i.c.pontos; }, 0);
    return { total: itens.length, acertos: itens.filter(function (i) { return i.c.certo; }).length, pontos: pontos };
  }

  // itens: [{ questao, resposta, c: { pontos, certo, emBranco } }]
  function resumir(itens) {
    var total = itens.length;
    var pontos = itens.reduce(function (a, i) { return a + i.c.pontos; }, 0);
    var nota = total ? Math.round(pontos / total * 100) : 0;
    var erradas = itens.filter(function (i) { return !i.c.certo; });
    var secoes = {};
    erradas.forEach(function (i) {
      var m = i.questao.modulo;
      secoes[m] = secoes[m] || [];
      if (secoes[m].indexOf(i.questao.secao) < 0) { secoes[m].push(i.questao.secao); }
    });
    return {
      nota: nota, aprovado: nota >= MINIMO, total: total, pontos: pontos,
      acertos: itens.filter(function (i) { return i.c.certo; }).length,
      parcial: itens.some(function (i) { return i.c.pontos > 0 && i.c.pontos < 1; }),
      emBranco: itens.filter(function (i) { return i.c.emBranco; }).length,
      desempenho: {
        facilMedia: grupo(itens.filter(function (i) { return i.questao.dificuldade !== 'dificil'; })),
        dificil: grupo(itens.filter(function (i) { return i.questao.dificuldade === 'dificil'; }))
      },
      revisar: Object.keys(secoes).map(function (m) { return { modulo: m, secoes: secoes[m] }; }),
      erradas: erradas.map(function (i) { return i.questao.id; }),
      itens: itens
    };
  }

  var api = { MINIMO: MINIMO, resumir: resumir };
  if (node) { module.exports = api; } else { QA.resultado = api; }
})(typeof window !== 'undefined' ? window : globalThis);

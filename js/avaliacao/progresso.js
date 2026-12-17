(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var nomes = usar('eventosNomes', '../nucleo/eventos-nomes');
  var D = usar('dom', '../nucleo/dom');

  var BASE = 100; var BONUS = 50; var NOTA_BONUS = 90; var POR_REVISAO = 5;
  // XP mínimo de cada faixa, da menor para a maior.
  var FAIXAS = [
    { id: 'branca', nome: 'Faixa branca', xp: 0 }, { id: 'amarela', nome: 'Faixa amarela', xp: 200 },
    { id: 'laranja', nome: 'Faixa laranja', xp: 500 }, { id: 'verde', nome: 'Faixa verde', xp: 1000 },
    { id: 'azul', nome: 'Faixa azul', xp: 2000 }, { id: 'roxa', nome: 'Faixa roxa', xp: 3500 },
    { id: 'preta', nome: 'Faixa preta', xp: 5000 }
  ];

  function numero(v) { return typeof v === 'number' && isFinite(v) && v >= 0; }
  function valido(v) {
    return !!v && typeof v === 'object' && numero(v.revisoes) && !!v.etapas && typeof v.etapas === 'object' && !Array.isArray(v.etapas) &&
      Object.keys(v.etapas).every(function (k) { return numero(v.etapas[k]); });
  }
  function ler(store) { return store.ler('xp', { etapas: {}, revisoes: 0 }, valido); }

  // Cada etapa rende XP uma vez; nota alta rende o bônus uma vez. Nunca diminui.
  function premiar(store, trilha, etapa, nota) {
    var x = ler(store); var k = trilha + '.' + etapa;
    var pontos = BASE + (nota >= NOTA_BONUS ? BONUS : 0);
    var antes = x.etapas[k] || 0;
    if (pontos <= antes) { return 0; }
    x.etapas[k] = pontos; store.gravar('xp', x);
    return pontos - antes;
  }

  function revisao(store) { var x = ler(store); x.revisoes += 1; store.gravar('xp', x); return POR_REVISAO; }

  function total(store) {
    var x = ler(store);
    return Object.keys(x.etapas).reduce(function (s, k) { return s + x.etapas[k]; }, 0) + x.revisoes * POR_REVISAO;
  }

  function faixa(xp) {
    var i = 0;
    FAIXAS.forEach(function (f, n) { if (xp >= f.xp) { i = n; } });
    var prox = FAIXAS[i + 1] || null;
    var pct = prox ? Math.floor(((xp - FAIXAS[i].xp) * 100) / (prox.xp - FAIXAS[i].xp)) : 100;
    return { atual: FAIXAS[i], proxima: prox, falta: prox ? prox.xp - xp : 0, pct: pct };
  }

  function nome(store) { return store.ler('nome', '', function (v) { return typeof v === 'string' && v.length <= 60; }); }
  function gravarNome(store, texto) { var n = D.limparNome(texto); store.gravar('nome', n); return n; }

  // A data de conclusão é registrada na primeira vez e não muda mais.
  function conclusao(store, trilhaId, agora) {
    var k = trilhaId + '.conclusao';
    var v = store.ler(k, null, numero);
    if (v === null) { v = agora; store.gravar(k, v); }
    return v;
  }

  function ligar(bus, store) {
    return bus.on(nomes.TESTE_APROVADO, function (d) {
      if (d && d.trilha && d.etapa) { premiar(store, d.trilha, d.etapa, d.nota || 0); }
    });
  }

  var api = { FAIXAS: FAIXAS, BASE: BASE, BONUS: BONUS, POR_REVISAO: POR_REVISAO, ler: ler, premiar: premiar, revisao: revisao,
    total: total, faixa: faixa, nome: nome, gravarNome: gravarNome, conclusao: conclusao, ligar: ligar };
  if (node) { module.exports = api; } else { QA.progresso = api; }
})(typeof window !== 'undefined' ? window : globalThis);

(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var A = usar('aleatorio', '../nucleo/aleatorio');

  var QUESTOES = 5;
  var DIA = 86400000;
  var MAX_DIAS = 400;
  var DATA = /^\d{4}-\d{2}-\d{2}$/;

  // Dia no fuso do aluno, como AAAA-MM-DD.
  function dia(agora) {
    var d = new Date(agora);
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function valido(v) {
    return !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length <= MAX_DIAS &&
      Object.keys(v).every(function (k) { return DATA.test(k) && Number.isInteger(v[k]) && v[k] >= 0 && v[k] <= QUESTOES; });
  }

  function chave(trilhaId) { return trilhaId + '.desafio'; }
  function ler(store, trilhaId) { return store.ler(chave(trilhaId), {}, valido); }

  // Mesmo dia e mesma trilha: sempre as mesmas questões.
  function escolher(questoes, trilhaId, diaTxt) {
    var rng = A.criar(A.hash(trilhaId + '|desafio|' + diaTxt));
    var ordem = A.embaralhar(rng, questoes.slice().sort(function (a, b) { return a.id < b.id ? -1 : 1; }));
    var sel = []; var grupos = {};
    ordem.forEach(function (q) {
      if (sel.length < QUESTOES && !grupos[q.grupo]) { grupos[q.grupo] = true; sel.push(q); }
    });
    ordem.forEach(function (q) { if (sel.length < QUESTOES && sel.indexOf(q) < 0) { sel.push(q); } });
    return sel;
  }

  // Primeira conclusão do dia vale pontos; repetir não grava de novo.
  function registrar(store, trilhaId, diaTxt, acertos) {
    var v = ler(store, trilhaId);
    if (!DATA.test(diaTxt) || !(acertos >= 0 && acertos <= QUESTOES) || diaTxt in v) { return false; }
    v[diaTxt] = Math.floor(acertos);
    var chaves = Object.keys(v).sort();
    while (chaves.length > MAX_DIAS) { delete v[chaves.shift()]; }
    store.gravar(chave(trilhaId), v);
    return true;
  }

  function feito(store, trilhaId, diaTxt) {
    var v = ler(store, trilhaId);
    return diaTxt in v ? v[diaTxt] : null;
  }

  // Dias seguidos até hoje (ou até ontem, se hoje ainda não foi feito).
  function sequencia(store, trilhaId, agora) {
    var v = ler(store, trilhaId);
    var t = agora; var n = 0;
    if (!(dia(t) in v)) { t -= DIA; }
    while (dia(t) in v) { n++; t -= DIA; }
    return n;
  }

  var api = { QUESTOES: QUESTOES, dia: dia, ler: ler, escolher: escolher, registrar: registrar, feito: feito, sequencia: sequencia };
  if (node) { module.exports = api; } else { QA.desafio = api; }
})(typeof window !== 'undefined' ? window : globalThis);

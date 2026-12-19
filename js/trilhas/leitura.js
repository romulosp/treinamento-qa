(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  var PALAVRAS_POR_MINUTO = 200;
  var MINUTOS_FIXOS = 2; // cobrem a animação principal e os casos na prática
  var IGNORADOS = ['id', 'tipo', 'versao', 'roteiro', 'testes', 'lab', 'revisao', 'esquemas'];
  var PALAVRAS_REVISAO = 160; // leitura ativa: pensar antes de abrir a resposta

  function contar(s) { return s.trim() === '' ? 0 : s.trim().split(/\s+/).length; }

  function somar(v) {
    if (typeof v === 'string') { return contar(v); }
    if (Array.isArray(v)) { return v.reduce(function (a, x) { return a + somar(x); }, 0); }
    if (v && typeof v === 'object') {
      return Object.keys(v).reduce(function (a, k) { return a + somar(v[k]); }, 0);
    }
    return 0;
  }

  // Conta as palavras do módulo, ignorando campos técnicos.
  function palavras(m) {
    return Object.keys(m).reduce(function (a, k) {
      return IGNORADOS.indexOf(k) >= 0 ? a : a + somar(m[k]);
    }, 0);
  }

  // A revisão fica fora do tempo da aula e tem estimativa própria.
  function minutos(m) { return Math.ceil(palavras(m) / PALAVRAS_POR_MINUTO + MINUTOS_FIXOS); }

  function minutosRevisao(m) {
    var r = m && m.revisao;
    return Array.isArray(r) && r.length ? Math.max(1, Math.ceil(somar(r) / PALAVRAS_REVISAO)) : 0;
  }

  function totalNivel(nivel) {
    return nivel.modulos.reduce(function (a, m) { return a + minutos(m); }, 0);
  }

  var api = { palavras: palavras, minutos: minutos, minutosRevisao: minutosRevisao, totalNivel: totalNivel, PALAVRAS_POR_MINUTO: PALAVRAS_POR_MINUTO };
  if (node) { module.exports = api; } else { QA.leitura = api; }
})(typeof window !== 'undefined' ? window : globalThis);

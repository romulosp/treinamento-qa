(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');

  // Região de status: o leitor de tela anuncia cada aviso.
  function criar(doc, ponto) {
    var regiao = D.el(doc, 'div', { role: 'status', 'aria-live': 'polite', class: 'avisos' });
    ponto.appendChild(regiao);
    return {
      anunciar: function (msg) { regiao.textContent = String(msg); },
      limpar: function () { regiao.textContent = ''; },
      regiao: regiao
    };
  }

  var api = { criar: criar };
  if (node) { module.exports = api; } else { QA.avisos = api; }
})(typeof window !== 'undefined' ? window : globalThis);

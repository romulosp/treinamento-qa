(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  // Versão semântica única. Mude também novidades.html.
  var VERSAO = { numero: '1.1.0', data: '2026-12-17' };

  if (node) { module.exports = VERSAO; } else { QA.versao = VERSAO; }
})(typeof window !== 'undefined' ? window : globalThis);

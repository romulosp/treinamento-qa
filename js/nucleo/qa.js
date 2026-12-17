(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? {} : (g.QA = g.QA || {});
  QA.nome = 'Treinamento de Certificação em Qualidade de Software';
  QA.PREFIXO = 'qa.v1.';
  if (node) { module.exports = QA; }
})(typeof window !== 'undefined' ? window : globalThis);

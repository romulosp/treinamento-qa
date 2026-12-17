(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  // ID de cliente OAuth da Web (público por natureza; não é segredo). Vem de ID_CLIENTE_SALVAR_NUVEM_GOOGLE.
  // O arquivo .properties de origem nunca entra no repositório.
  var CONFIG = { clientId: '715688086076-hr2j3ua3tb92ouq804fb8ohmnjm4ppbp.apps.googleusercontent.com' };

  if (node) { module.exports = CONFIG; } else { QA.googleConfig = CONFIG; }
})(typeof window !== 'undefined' ? window : globalThis);

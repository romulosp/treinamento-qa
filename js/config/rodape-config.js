(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  // Valor DEFINIR desativa a linha correspondente do rodapé.
  var CONFIG = {
    autor: 'Rômulo Penha',
    pix: '035.395.061.01',
    pixCodigo: '00020126330014br.gov.bcb.pix0111035395061015204000053039865802BR5912ROMULO PENHA6009CEILANDIA62070503***6304AD8B',
    pixQr: 'assets/pix-contribua.png',
    licenca: 'MIT',
    licencaUrl: 'LICENSE.txt'
  };

  if (node) { module.exports = CONFIG; } else { QA.rodapeConfig = CONFIG; }
})(typeof window !== 'undefined' ? window : globalThis);

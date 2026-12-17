(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;

  // Roda no <head>, antes da primeira pintura, para o tema não "piscar".
  function rodar(w) {
    if (!w || !w.document || !w.QA) { return null; }
    // O navegador mede o destino de âncoras e retornos durante a primeira pintura.
    var nav = w.performance && w.performance.getEntriesByType && w.performance.getEntriesByType('navigation')[0];
    if ((nav && nav.type === 'back_forward') || (w.location && w.location.hash) || (w.parent && w.parent !== w)) {
      w.document.documentElement.setAttribute('data-restaurar', '');
    }
    var mq = w.matchMedia ? w.matchMedia('(prefers-color-scheme: light)') : null;
    return w.QA.tema.iniciar(w.document, w.QA.armazenamento.padrao(), mq);
  }

  if (node) { module.exports = { rodar: rodar }; } else { rodar(g); }
})(typeof window !== 'undefined' ? window : globalThis);

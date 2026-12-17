(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var Q = usar('questao', './questao');
  var AVISOS = [300, 60];

  // Soma por formato, +20% se estendido, arredondado para o minuto de cima (em segundos).
  function total(questoes, estendido) {
    var s = questoes.reduce(function (a, q) { return a + Q.FORMATOS[q.formato].tempo; }, 0);
    if (estendido) { s = s * 1.2; }
    return Math.ceil(s / 60 - 1e-9) * 60;
  }

  function restante(inicioMs, agoraMs, totalSeg) {
    return Math.max(0, totalSeg - Math.floor((agoraMs - inicioMs) / 1000));
  }

  // Limiares cruzados entre duas leituras (cada um uma vez).
  function avisos(antes, depois) {
    return AVISOS.filter(function (l) { return antes > l && depois <= l; });
  }

  function formatar(seg) {
    var m = Math.floor(seg / 60); var s = seg % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  var api = { total: total, restante: restante, avisos: avisos, formatar: formatar, AVISOS: AVISOS };
  if (node) { module.exports = api; } else { QA.cronometro = api; }
})(typeof window !== 'undefined' ? window : globalThis);

(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  // Gerador mulberry32: mesma semente, mesma sequência.
  function criar(semente) {
    var a = semente >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function inteiro(rng, min, max) {
    return min + Math.floor(rng() * (max - min + 1));
  }

  function embaralhar(rng, lista) {
    var c = lista.slice();
    for (var i = c.length - 1; i > 0; i--) {
      var j = inteiro(rng, 0, i);
      var t = c[i]; c[i] = c[j]; c[j] = t;
    }
    return c;
  }

  // Hash FNV-1a de texto para semente.
  function hash(texto) {
    var h = 2166136261;
    var s = String(texto);
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  var api = { criar: criar, inteiro: inteiro, embaralhar: embaralhar, hash: hash };
  if (node) { module.exports = api; } else { QA.aleatorio = api; }
})(typeof window !== 'undefined' ? window : globalThis);

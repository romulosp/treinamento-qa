(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  function tem(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  function parse(search) {
    var o = {};
    var s = String(search || '').replace(/^\?/, '');
    if (!s) { return o; }
    s.split('&').forEach(function (p) {
      if (!p) { return; }
      var i = p.indexOf('=');
      var k = i < 0 ? p : p.slice(0, i);
      var v = i < 0 ? '' : p.slice(i + 1);
      try {
        k = decodeURIComponent(k);
        v = decodeURIComponent(v.replace(/\+/g, ' '));
      } catch (e) { return; }
      if (!tem(o, k)) { o[k] = v; }
    });
    return o;
  }

  // Aceita só inteiro dentro da faixa; senão, null.
  function inteiro(valor, min, max) {
    if (typeof valor !== 'string' || !/^-?\d{1,9}$/.test(valor)) { return null; }
    var n = Number(valor);
    return n >= min && n <= max ? n : null;
  }

  // Aceita só valores de uma lista fechada; senão, null.
  function opcao(valor, lista) {
    return typeof valor === 'string' && lista.indexOf(valor) >= 0 ? valor : null;
  }

  function ler(search, nome) {
    var o = parse(search);
    return tem(o, nome) ? o[nome] : null;
  }

  function remover(search, nome) {
    var partes = String(search || '').replace(/^\?/, '').split('&').filter(function (p) {
      return p && p.split('=')[0] !== nome;
    });
    return partes.length ? '?' + partes.join('&') : '';
  }

  var api = { parse: parse, inteiro: inteiro, opcao: opcao, ler: ler, remover: remover };
  if (node) { module.exports = api; } else { QA.url = api; }
})(typeof window !== 'undefined' ? window : globalThis);

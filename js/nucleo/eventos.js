(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  function criar(aoErro) {
    var ouvintes = {};
    function erro(e, nome) {
      if (aoErro) { aoErro(e, nome); }
      else if (typeof console !== 'undefined') { console.error('Ouvinte falhou em ' + nome, e); }
    }
    function on(nome, fn) {
      (ouvintes[nome] = ouvintes[nome] || []).push(fn);
      return function () { off(nome, fn); };
    }
    function off(nome, fn) {
      ouvintes[nome] = (ouvintes[nome] || []).filter(function (f) { return f !== fn; });
    }
    // Um ouvinte com erro não impede os demais.
    function emit(nome, dados) {
      var lista = (ouvintes[nome] || []).slice();
      lista.forEach(function (fn) {
        try { fn(dados); } catch (e) { erro(e, nome); }
      });
      return lista.length;
    }
    return { on: on, off: off, emit: emit };
  }

  var api = { criar: criar, global: criar() };
  if (node) { module.exports = api; } else { QA.eventos = api; }
})(typeof window !== 'undefined' ? window : globalThis);

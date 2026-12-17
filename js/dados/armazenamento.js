(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  var PREFIXO = 'qa.v1.';
  var MAX_VALOR = 100000;

  function chaveValida(c) {
    return typeof c === 'string' && /^[a-z0-9][a-z0-9._-]{0,79}$/.test(c);
  }

  function tentarStorage() {
    try {
      var s = g.localStorage;
      var t = PREFIXO + 'teste';
      s.setItem(t, '1');
      s.removeItem(t);
      return s;
    } catch (e) { return null; }
  }

  // Único acesso a localStorage. Sem disco, tudo continua em memória.
  function criar(opc) {
    opc = opc || {};
    var agora = opc.agora || Date.now;
    var disco = opc.storage === undefined ? tentarStorage() : opc.storage;
    var mem = {};

    function valido(o) {
      return o && typeof o === 'object' && 't' in o && 'v' in o &&
        typeof o.t === 'number' && isFinite(o.t) && o.t >= 0;
    }

    function bruto(chave) {
      if (!chaveValida(chave)) { return null; }
      if (Object.prototype.hasOwnProperty.call(mem, chave)) { return mem[chave]; }
      if (!disco) { return null; }
      try {
        var txt = disco.getItem(PREFIXO + chave);
        if (txt == null || txt.length > MAX_VALOR) { return null; }
        var o = JSON.parse(txt);
        return valido(o) ? o : null;
      } catch (e) { return null; }
    }

    // Valor lido; adulterado, ausente ou reprovado pelo validador vira padrão.
    function ler(chave, padrao, validar) {
      var o = bruto(chave);
      if (!o) { return padrao; }
      if (validar && !validar(o.v)) { return padrao; }
      return o.v;
    }

    function carimbo(chave) {
      var o = bruto(chave);
      return o ? o.t : null;
    }

    function gravar(chave, valor, t) {
      if (!chaveValida(chave) || valor === undefined) { return false; }
      var o = { v: valor, t: typeof t === 'number' ? t : agora() };
      var txt;
      try { txt = JSON.stringify(o); } catch (e) { return false; }
      if (txt.length > MAX_VALOR) { return false; }
      if (disco) {
        try {
          disco.setItem(PREFIXO + chave, txt);
          delete mem[chave];
          return true;
        } catch (e) { /* cheio ou bloqueado: segue em memória */ }
      }
      mem[chave] = o;
      return true;
    }

    function remover(chave) {
      if (!chaveValida(chave)) { return; }
      delete mem[chave];
      if (disco) { try { disco.removeItem(PREFIXO + chave); } catch (e) { /* ignora */ } }
    }

    function chaves() {
      var r = Object.keys(mem);
      if (disco) {
        try {
          for (var i = 0; i < disco.length; i++) {
            var k = disco.key(i);
            if (k && k.indexOf(PREFIXO) === 0) {
              var c = k.slice(PREFIXO.length);
              if (chaveValida(c) && r.indexOf(c) < 0) { r.push(c); }
            }
          }
        } catch (e) { /* ignora */ }
      }
      return r.sort();
    }

    function exportar() {
      var out = {};
      chaves().forEach(function (c) {
        var o = bruto(c);
        if (o) { out[c] = o; }
      });
      return out;
    }

    function apagarTudo() {
      chaves().forEach(remover);
    }

    return {
      ler: ler, gravar: gravar, remover: remover, carimbo: carimbo,
      chaves: chaves, exportar: exportar, apagarTudo: apagarTudo,
      emMemoria: function () { return !disco || Object.keys(mem).length > 0; }
    };
  }

  var padrao = null;
  function instancia() { return padrao || (padrao = criar()); }

  var api = { PREFIXO: PREFIXO, chaveValida: chaveValida, criar: criar, padrao: instancia };
  if (node) { module.exports = api; } else { QA.armazenamento = api; }
})(typeof window !== 'undefined' ? window : globalThis);

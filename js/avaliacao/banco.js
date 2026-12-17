(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var Q = usar('questao', './questao');
  var modelo = usar('modelo', '../trilhas/modelo');
  var cat = usar('catalogo', '../trilhas/catalogo');

  var bancos = {};
  var extras = {};
  var EXTRAS = ['', 'o-', 'p-', 'q-', 'r-', 's-', 't-', 'n-'];  // '' = importadas (fontes abertas); 'o-' = escritas aqui, com base nos temas das fontes
  var ID = /^[a-z0-9][a-z0-9-]*$/;

  function moduloDe(trilhaId, moduloId) {
    var t = cat.TRILHAS.filter(function (x) { return x.id === trilhaId; })[0];
    return t ? modelo.modulosDe(t).filter(function (m) { return m.id === moduloId; })[0] || null : null;
  }

  // Só entra banco válido. Os arquivos de conteúdo chamam esta função.
  function registrar(trilhaId, moduloId, questoes, modulo) {
    var r = Q.validarBanco(moduloId, questoes, modulo || moduloDe(trilhaId, moduloId));
    if (r.ok) { (bancos[trilhaId] = bancos[trilhaId] || {})[moduloId] = questoes; }
    return r;
  }

  // Questões importadas de fontes abertas (origem "externa"): ficam à parte e se somam ao banco original.
  function registrarExtra(trilhaId, moduloId, questoes, modulo) {
    var r = Q.validarBanco(moduloId, questoes, modulo || moduloDe(trilhaId, moduloId));
    if (r.ok) {
      // Registrar de novo as mesmas questões (mesmo id) substitui; lotes diferentes se somam.
      var novos = {}; questoes.forEach(function (q) { novos[q.id] = true; });
      var antes = ((extras[trilhaId] = extras[trilhaId] || {})[moduloId] || []).filter(function (q) { return !novos[q.id]; });
      extras[trilhaId][moduloId] = antes.concat(questoes);
    }
    return r;
  }

  function obter(trilhaId, moduloId) {
    var o = bancos[trilhaId] && bancos[trilhaId][moduloId];
    if (!o) { return null; }
    var e = extras[trilhaId] && extras[trilhaId][moduloId];
    return e ? o.concat(e) : o;
  }
  function tem(trilhaId, moduloId) { return !!obter(trilhaId, moduloId); }
  function limpar() { bancos = {}; extras = {}; }

  function banco(trilhaId, moduloIds) {
    return moduloIds.reduce(function (a, m) { return a.concat(obter(trilhaId, m) || []); }, []);
  }

  // Carrega por <script> clássico, só o que falta. cb(null) ou cb(mensagem).
  function carregar(doc, trilhaId, moduloIds, cb) {
    var t = cat.TRILHAS.filter(function (x) { return x.id === trilhaId; })[0];
    var extra = !!(t && t.extras);
    var falta = moduloIds.filter(function (m) { return !tem(trilhaId, m); });
    if (!falta.length) { cb(null); return; }
    var pendentes = falta.length; var falhou = false;
    function fim(erro) {
      if (erro && !falhou) { falhou = true; cb(erro); }
      if (!erro && --pendentes === 0 && !falhou) { cb(null); }
    }
    falta.forEach(function (m) {
      if (!ID.test(trilhaId) || !ID.test(m)) { fim('Módulo inválido.'); return; }
      var s = doc.createElement('script');
      s.setAttribute('src', 'js/conteudo/' + trilhaId + '/banco-' + m + '.js');
      s.onload = function () {
        if (!tem(trilhaId, m)) { fim('O banco do módulo ' + m + ' está inválido.'); return; }
        if (!extra) { fim(null); return; }
        // Extras são opcionais: se faltarem ou forem inválidos, o banco original segue valendo.
        var resta = EXTRAS.length;
        EXTRAS.forEach(function (pre) {
          var e = doc.createElement('script');
          e.setAttribute('src', 'js/conteudo/' + trilhaId + '/banco-extra-' + pre + m + '.js');
          e.onload = e.onerror = function () { if (--resta === 0) { fim(null); } };
          doc.body.appendChild(e);
        });
      };
      s.onerror = function () { fim('Não foi possível carregar o banco do módulo ' + m + '.'); };
      doc.body.appendChild(s);
    });
  }

  var api = { registrar: registrar, registrarExtra: registrarExtra, obter: obter, tem: tem, limpar: limpar, banco: banco, carregar: carregar };
  if (node) { module.exports = api; } else { QA.banco = api; }
})(typeof window !== 'undefined' ? window : globalThis);

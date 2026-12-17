(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var banco = usar('banco', '../avaliacao/banco');

  var DIF = { f: 'facil', m: 'media', d: 'dificil' };

  // Montador de banco de questões de um módulo. Nas listas de alternativas,
  // a primeira é a correta (o sorteio embaralha a ordem na hora da prova).
  // Parâmetros comuns: sec, tema, dif (f|m|d), obj, k, enun, expl.
  function criar(trilha, modulo, inicio) {
    var lista = [];
    function base(formato, sec, tema, dif, obj, k, enun, expl) {
      var n = lista.length + 1;
      var q = { id: modulo + '-q' + ((inicio || 0) + n), modulo: modulo, secao: sec, tema: tema, grupo: modulo + '-g' + ((inicio || 0) + n), dificuldade: DIF[dif],
        origem: 'original', objetivo: obj, k: k, formato: formato, enunciado: enun, explicacao: expl };
      lista.push(q);
      return q;
    }
    function alts(l, certas) {
      return l.map(function (a, i) { return { texto: a[0], porque: a[1], correta: certas.indexOf(i) >= 0 }; });
    }
    var api = {
      unica: function (s, t, d, o, k, e, x, as) { base('unica', s, t, d, o, k, e, x).alternativas = alts(as, [0]); return api; },
      cenario: function (s, t, d, o, k, e, x, cen, as) {
        var q = base('cenario', s, t, d, o, k, e, x); q.cenario = cen; q.alternativas = alts(as, [0]); return api;
      },
      vf: function (s, t, d, o, k, e, x, correta, pv, pf) {
        var q = base('vf', s, t, d, o, k, e, x); q.correta = correta; q.porques = { v: pv, f: pf }; return api;
      },
      multi: function (s, t, d, o, k, e, x, certas, erradas) {
        var q = base('multi', s, t, d, o, k, e, x);
        q.alternativas = alts(certas.concat(erradas), certas.map(function (c, i) { return i; })); return api;
      },
      ordenar: function (s, t, d, o, k, e, x, itens) {
        base('ordenar', s, t, d, o, k, e, x).itens = itens.map(function (i) { return { texto: i[0], porque: i[1] }; }); return api;
      },
      associar: function (s, t, d, o, k, e, x, pares, distratores) {
        var q = base('associar', s, t, d, o, k, e, x);
        q.pares = pares.map(function (p) { return { esquerda: p[0], direita: p[1], porque: p[2] }; });
        q.distratores = distratores || []; return api;
      },
      lacunas: function (s, t, d, o, k, e, x, texto, ls, bancoPalavras) {
        var q = base('lacunas', s, t, d, o, k, e, x); q.texto = texto;
        q.lacunas = ls.map(function (l) { return { resposta: l[0], porque: l[1] }; }); q.banco = bancoPalavras; return api;
      },
      numerica: function (s, t, d, o, k, e, x, resposta, tol, unidade, passos) {
        var q = base('numerica', s, t, d, o, k, e, x); q.resposta = resposta; q.tolerancia = tol; q.passos = passos;
        if (unidade) { q.unidade = unidade; } return api;
      },
      curta: function (s, t, d, o, k, e, x, aceitas, porque) {
        var q = base('curta', s, t, d, o, k, e, x); q.aceitas = aceitas; q.porque = porque; return api;
      },
      lista: function () { return lista; },
      registrar: function () { return inicio ? banco.registrarExtra(trilha, modulo, lista) : banco.registrar(trilha, modulo, lista); }
    };
    return api;
  }

  // Montador das questões importadas (origem "externa"). Cada item: [idExterno, k, dif, objetivo, tema, enunciado, explicação, alternativas, índiceCorreta].
  // Os ids seguem <módulo>-q<100+n> para o caderno achar o módulo; o grupo é próprio de cada questão.
  function importar(trilha, modulo, meta) {
    var lista = [];
    function add(r) {
      var n = lista.length + 1;
      lista.push({ id: modulo + '-q' + (100 + n), modulo: modulo, secao: 'oque', tema: r[4], grupo: modulo + '-gx' + n, dificuldade: DIF[r[2]],
        origem: 'externa', fonte: meta.fonte, licenca: meta.licenca, autoria: meta.autoria, idExterno: r[0],
        objetivo: r[3], k: r[1], formato: 'unica', enunciado: r[5], explicacao: r[6],
        alternativas: r[7].map(function (t, i) { return { texto: t, correta: i === r[8] }; }) });
      if (r[9]) { lista[lista.length - 1].objetivoInferido = true; }
    }
    return {
      add: add, lista: function () { return lista; },
      registrar: function () { return banco.registrarExtra(trilha, modulo, lista); }
    };
  }

  var api = { criar: criar, importar: importar };
  if (node) { module.exports = api; } else { QA.ajuda = api; }
})(typeof window !== 'undefined' ? window : globalThis);

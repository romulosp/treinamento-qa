(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var A = usar('aleatorio', '../nucleo/aleatorio');
  var Q = usar('questao', './questao');

  var TETO_FORMATO = 0.4;
  var PROXIMAS = { dificil: ['dificil', 'media', 'facil'], media: ['media', 'dificil', 'facil'], facil: ['facil', 'media', 'dificil'] };
  var EXIGIDAS = ['arrastar', 'escrever', 'multi'];

  // 35% fáceis e médias (metade fáceis, arredondando para médias) e 65% difíceis.
  function quotas(total) {
    var fm = Math.round(total * 0.35);
    var f = Math.floor(fm / 2);
    return { facil: f, media: fm - f, dificil: total - fm };
  }

  function cat(q) { return Q.FORMATOS[q.formato].cat; }

  // Reparte os espaços de cada dificuldade entre os módulos, em rodízio.
  function repartir(modulos, lim, qs) {
    var slots = {}; modulos.forEach(function (m) { slots[m] = []; });
    var p = 0;
    ['dificil', 'media', 'facil'].forEach(function (d) {
      for (var r = qs[d]; r > 0; r--) {
        var t = 0;
        while (slots[modulos[p % modulos.length]].length >= lim[modulos[p % modulos.length]] && t++ < modulos.length) { p++; }
        slots[modulos[p % modulos.length]].push(d); p++;
      }
    });
    return slots;
  }

  function selecionar(banco, cfg, semente, evitar) {
    var rng = A.criar(semente);
    // cfg.cotas (opcional) fixa quantas questões vêm de cada módulo, como a distribuição por capítulo da prova real.
    var lim = {}; cfg.modulos.forEach(function (m) { lim[m] = cfg.cotas ? (cfg.cotas[m] || 0) : cfg.porModulo; });
    var total = cfg.modulos.reduce(function (a, m) { return a + lim[m]; }, 0);
    var cap = Math.max(1, Math.floor(TETO_FORMATO * total));
    var ordem = A.embaralhar(rng, cfg.modulos);
    var slots = repartir(ordem, lim, quotas(total));
    var pool = {};
    ordem.forEach(function (m) {
      var lista = banco.filter(function (q) { return q.modulo === m; }).sort(function (a, b) { return a.id < b.id ? -1 : 1; });
      pool[m] = A.embaralhar(rng, lista);
    });
    var usadas = {}; var grupos = {}; var fmt = {}; var sel = []; var degradado = false;
    var evit = {}; (evitar || []).forEach(function (id) { evit[id] = true; });

    function aceita(q, nivel) {
      if (usadas[q.id]) { return false; }
      if (nivel < 1 && evit[q.id]) { return false; }
      if (nivel < 2 && grupos[q.grupo]) { return false; }
      if (nivel < 3 && (fmt[q.formato] || 0) >= cap) { return false; }
      return true;
    }
    function tomar(q) { usadas[q.id] = true; grupos[q.grupo] = true; fmt[q.formato] = (fmt[q.formato] || 0) + 1; sel.push(q); }

    function escolher(m, d) {
      var mods = [m].concat(ordem.filter(function (x) { return x !== m; }));
      for (var i = 0; i < mods.length; i++) {
        for (var j = 0; j < 3; j++) {
          var dif = PROXIMAS[d][j];
          for (var nivel = 0; nivel < 4; nivel++) {
            var q = pool[mods[i]].filter(function (x) { return x.dificuldade === dif && aceita(x, nivel); })[0];
            if (q) { if (i > 0 || j > 0) { degradado = true; } return q; }
          }
        }
      }
      return null;
    }

    ordem.forEach(function (m) {
      slots[m].forEach(function (d) {
        var q = escolher(m, d);
        if (q) { tomar(q); } else { degradado = true; }
      });
    });

    if (total >= 9) {
      EXIGIDAS.forEach(function (c) {
        if (sel.some(function (q) { return cat(q) === c; })) { return; }
        var feito = false;
        sel.slice().forEach(function (v) {
          if (feito) { return; }
          var contagem = sel.filter(function (q) { return cat(q) === cat(v); }).length;
          var precisa = EXIGIDAS.indexOf(cat(v)) >= 0 && contagem <= 1;
          if (precisa) { return; }
          var troca = banco.filter(function (x) {
            return cat(x) === c && !usadas[x.id] && x.modulo === v.modulo && x.dificuldade === v.dificuldade &&
              (!grupos[x.grupo] || x.grupo === v.grupo);
          }).sort(function (a, b) { return a.id < b.id ? -1 : 1; })[0];
          if (!troca) { return; }
          sel.splice(sel.indexOf(v), 1, troca);
          usadas[v.id] = false; usadas[troca.id] = true; grupos[troca.grupo] = true;
          fmt[v.formato]--; fmt[troca.formato] = (fmt[troca.formato] || 0) + 1;
          feito = true;
        });
        if (!feito) { degradado = true; }
      });
    }

    var dist = { facil: 0, media: 0, dificil: 0 };
    sel.forEach(function (q) { dist[q.dificuldade]++; });
    return { questoes: A.embaralhar(rng, sel), degradado: degradado, distribuicao: dist };
  }

  // Ordem sorteada das opções de cada questão (V/F mantém a ordem).
  function ordens(questao, rng) {
    var n = { unica: (questao.alternativas || []).length, cenario: (questao.alternativas || []).length, multi: (questao.alternativas || []).length,
      ordenar: (questao.itens || []).length, associar: (questao.pares || []).length + (questao.distratores || []).length,
      lacunas: (questao.banco || []).length }[questao.formato];
    if (!n) { return null; }
    var base = []; for (var i = 0; i < n; i++) { base.push(i); }
    return A.embaralhar(rng, base);
  }

  var api = { quotas: quotas, selecionar: selecionar, ordens: ordens, TETO_FORMATO: TETO_FORMATO };
  if (node) { module.exports = api; } else { QA.sorteio = api; }
})(typeof window !== 'undefined' ? window : globalThis);

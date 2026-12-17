(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var Q = usar('questao', './questao');

  function fracao(certos, total) { return total ? certos / total : 0; }

  function numero(v) {
    if (typeof v === 'number') { return v; }
    var s = String(v == null ? '' : v).trim().replace(',', '.');
    return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
  }

  function branco(q, r) {
    if (r === undefined || r === null) { return true; }
    if (q.formato === 'numerica' || q.formato === 'curta') { return String(r).trim() === ''; }
    if (Array.isArray(r)) { return !r.length; }
    return false;
  }

  // Respostas usam sempre os índices da ordem original.
  function pontos(q, r) {
    switch (q.formato) {
      case 'cenario':
      case 'unica': return q.alternativas[r] && q.alternativas[r].correta ? 1 : 0;
      case 'vf': return r === q.correta ? 1 : 0;
      case 'multi':
        var certas = q.alternativas.filter(function (a) { return a.correta; }).length;
        var acertos = 0; var erros = 0;
        r.forEach(function (i) { if (q.alternativas[i] && q.alternativas[i].correta) { acertos++; } else { erros++; } });
        return Math.max(0, (acertos - erros) / certas);
      case 'ordenar':
        return fracao(q.itens.filter(function (x, i) { return r[i] === i; }).length, q.itens.length);
      case 'associar':
        return fracao(q.pares.filter(function (x, i) { return r[i] === i; }).length, q.pares.length);
      case 'lacunas':
        return fracao(q.lacunas.filter(function (x, i) { return r[i] === x.resposta; }).length, q.lacunas.length);
      case 'numerica':
        var n = numero(r);
        if (isNaN(n)) { return 0; }
        var margem = q.resposta === 0 ? q.tolerancia / 100 : Math.abs(q.resposta) * q.tolerancia / 100;
        return Math.abs(n - q.resposta) <= margem + 1e-9 ? 1 : 0;
      default:
        var alvo = Q.normalizar(r);
        return q.aceitas.some(function (a) { return Q.normalizar(a) === alvo; }) ? 1 : 0;
    }
  }

  function corrigir(q, r) {
    var vazio = branco(q, r);
    var p = vazio ? 0 : pontos(q, r);
    return { pontos: p, certo: p === 1, emBranco: vazio };
  }

  var api = { corrigir: corrigir, numero: numero };
  if (node) { module.exports = api; } else { QA.correcao = api; }
})(typeof window !== 'undefined' ? window : globalThis);

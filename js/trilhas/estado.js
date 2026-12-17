(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', './modelo');
  var MINIMO = 70;

  var ICONES = { embreve: '◷', bloqueado: '🔒', liberado: '▶', concluido: '✔' };
  var TEXTOS = { embreve: 'Em breve', bloqueado: 'Bloqueado', liberado: 'Liberado', concluido: 'Concluído' };

  function aprovado(notas, trilha, modulo) {
    var n = notas && notas[trilha.id] ? notas[trilha.id][modulo.id] : null;
    return typeof n === 'number' && n >= MINIMO;
  }

  // Estado calculado das notas, nunca gravado.
  function calcular(trilhas, notas) {
    var out = [];
    trilhas.forEach(function (t, i) {
      var anterior = i > 0 ? out[i - 1] : null;
      var estado, motivo = '';
      if (anterior && anterior.estado !== 'concluido') {
        estado = 'bloqueado';
        motivo = 'Conclua a trilha ' + trilhas[i - 1].titulo + ' antes (aprove os testes de todos os módulos).';
      } else if (!modelo.modulosDe(t).length) {
        estado = 'embreve';
        motivo = 'Conteúdo em preparação.';
      } else if (modelo.modulosDe(t).length >= (t.previstos || 0) && modelo.modulosDe(t).every(function (m) { return aprovado(notas, t, m); })) {
        estado = 'concluido';
      } else {
        estado = 'liberado';
      }
      out.push({ id: t.id, estado: estado, motivo: motivo, icone: ICONES[estado], texto: TEXTOS[estado] });
    });
    return out;
  }

  // Trilha atual: a primeira ainda não concluída.
  function atual(estados) {
    for (var i = 0; i < estados.length; i++) {
      if (estados[i].estado !== 'concluido') { return estados[i].id; }
    }
    return null;
  }

  var api = { MINIMO: MINIMO, ICONES: ICONES, TEXTOS: TEXTOS, calcular: calcular, atual: atual };
  if (node) { module.exports = api; } else { QA.estado = api; }
})(typeof window !== 'undefined' ? window : globalThis);

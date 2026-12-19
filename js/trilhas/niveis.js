(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var est = usar('estado', './estado');

  function aprovado(notas, trilha, m) {
    var n = notas && notas[trilha.id] ? notas[trilha.id][m.id] : null;
    return typeof n === 'number' && n >= est.MINIMO;
  }

  // Estado de cada nível, calculado das notas; nada é gravado.
  function estadoNiveis(trilha, notas, trilhaLiberada) {
    var out = [];
    (trilha.niveis || []).forEach(function (n, i) {
      var ant = i > 0 ? out[i - 1] : null;
      var estado; var motivo = '';
      if (!trilhaLiberada) {
        estado = 'bloqueado'; motivo = 'Libere a trilha ' + trilha.titulo + ' antes.';
      } else if (ant && ant.estado !== 'concluido') {
        estado = 'bloqueado';
        motivo = trilha.niveis[i - 1].modulos.every(function (m) { return m.semTeste; })
          ? 'Conclua a leitura do nível ' + trilha.niveis[i - 1].id + ' para liberar.'
          : 'Aprove os testes do nível ' + trilha.niveis[i - 1].id + ' para liberar.';
      } else if (!n.modulos.length) {
        estado = 'embreve'; motivo = 'Conteúdo em preparação.';
      } else if (n.modulos.every(function (m) { return aprovado(notas, trilha, m); })) {
        estado = 'concluido';
      } else {
        estado = 'liberado';
      }
      out.push({ id: n.id, estado: estado, motivo: motivo, icone: est.ICONES[estado], texto: est.TEXTOS[estado] });
    });
    return out;
  }

  function atual(estados) {
    for (var i = 0; i < estados.length; i++) {
      if (estados[i].estado !== 'concluido') { return estados[i].id; }
    }
    return null;
  }

  function vizinhos(trilha, id) {
    var ns = trilha.niveis || [];
    var i = ns.map(function (n) { return n.id; }).indexOf(id);
    return { anterior: i > 0 ? ns[i - 1] : null, proximo: i >= 0 && i < ns.length - 1 ? ns[i + 1] : null };
  }

  function porId(trilha, id) {
    return (trilha.niveis || []).filter(function (n) { return n.id === id; })[0] || null;
  }

  var api = { estadoNiveis: estadoNiveis, atual: atual, vizinhos: vizinhos, porId: porId };
  if (node) { module.exports = api; } else { QA.niveis = api; }
})(typeof window !== 'undefined' ? window : globalThis);

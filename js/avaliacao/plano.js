(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../trilhas/modelo');

  var TESTE_QUESTOES = 15;
  var ALVO_SIMULADO = 40;
  var COTAS_CTFL = { m01: 4, m02: 4, m03: 3, m04: 3, m05: 2, m06: 2, m07: 3, m08: 3, m09: 2, m10: 3, m11: 2, m12: 2, m13: 2, m14: 3, m15: 2 };
  // Quanto maior, mais abrangente (vence quando cobrem os mesmos módulos).
  var PESO = { prova3: 1, prova6: 2, metade: 3, final: 4 };

  function etapa(id, tipo, titulo, ms, por, pos) {
    return { id: id, tipo: tipo, titulo: titulo, modulos: ms.map(function (m) { return m.id; }), porModulo: por, pos: pos };
  }

  // Etapas geradas da lista de módulos da trilha, em ordem de aparição.
  function montarPlano(trilha) {
    var ms = modelo.modulosDe(trilha);
    var n = ms.length;
    var provas = [];
    ms.forEach(function (m, i) {
      var pos = i + 1;
      if (pos % 3 === 0) { provas.push(etapa('prova3-' + pos, 'prova3', 'Prova dos 3 módulos (' + ms[pos - 3].id + ' a ' + m.id + ')', ms.slice(pos - 3, pos), 3, pos)); }
      if (pos % 6 === 0) { provas.push(etapa('prova6-' + pos, 'prova6', 'Prova dos 6 módulos (' + ms[pos - 6].id + ' a ' + m.id + ')', ms.slice(pos - 6, pos), 2, pos)); }
    });
    if (n >= 2) {
      var meio = Math.ceil(n / 2);
      provas.push(etapa('metade', 'metade', 'Prova da metade do curso', ms.slice(0, meio), 2, meio));
      provas.push(etapa('final', 'final', 'Prova final', ms, 2, n));
    }
    var vencedoras = {};
    provas.forEach(function (p) {
      var k = p.modulos.join(',');
      if (!vencedoras[k] || PESO[p.tipo] > PESO[vencedoras[k].tipo]) { vencedoras[k] = p; }
    });
    // Módulo "semTeste" (orientação) conclui pela leitura e não tem etapa de teste.
    var etapas = ms.map(function (m, i) {
      return m.semTeste ? null : etapa('teste-' + m.id, 'teste', 'Teste do módulo ' + m.titulo, [m], TESTE_QUESTOES, i + 1);
    }).filter(Boolean).concat(Object.keys(vencedoras).map(function (k) { return vencedoras[k]; }));
    var ordemTipo = { teste: 0, prova3: 1, prova6: 2, metade: 3, final: 4 };
    return etapas.sort(function (a, b) { return a.pos - b.pos || ordemTipo[a.tipo] - ordemTipo[b.tipo]; });
  }

  // resultados: { <idEtapa>: { aprovada, melhor, tentativas } }
  function estados(plano, resultados) {
    var pendente = null;
    return plano.map(function (e) {
      var r = (resultados && resultados[e.id]) || {};
      var out = { id: e.id, melhor: r.melhor == null ? null : r.melhor, tentativas: r.tentativas || 0 };
      if (r.aprovada) { out.estado = 'aprovada'; out.icone = '✔'; out.texto = 'Aprovada'; out.motivo = ''; return out; }
      if (!pendente) { pendente = e; out.estado = 'liberada'; out.icone = '▶'; out.texto = 'Liberada'; out.motivo = ''; return out; }
      out.estado = 'bloqueada'; out.icone = '🔒'; out.texto = 'Bloqueada'; out.motivo = 'Antes, aprove: ' + pendente.titulo + '.';
      return out;
    });
  }

  // Simulado: prova longa com todos os módulos (≈40 questões), livre e sem efeito no desbloqueio.
  function simulado(trilha) {
    var ms = modelo.modulosDe(trilha);
    var por = Math.max(1, Math.round(ALVO_SIMULADO / Math.max(1, ms.length)));
    var e = etapa('simulado', 'simulado', 'Simulado completo', ms, por, ms.length);
    // No CTFL a prova real tem 40 questões divididas por capítulo: 8, 6, 4, 11, 9 e 2.
    if (trilha.id === 'ctfl' && Object.keys(COTAS_CTFL).every(function (id) { return ms.some(function (m) { return m.id === id; }); })) { e.cotas = COTAS_CTFL; }
    return e;
  }

  function porId(plano, id) { return plano.filter(function (e) { return e.id === id; })[0] || null; }

  var api = { montarPlano: montarPlano, simulado: simulado, estados: estados, porId: porId, TESTE_QUESTOES: TESTE_QUESTOES };
  if (node) { module.exports = api; } else { QA.plano = api; }
})(typeof window !== 'undefined' ? window : globalThis);

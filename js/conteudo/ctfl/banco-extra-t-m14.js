// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm14', 250);

  b.unica('oque', 'Uso das métricas', 'd', 'FL-5.3.1', 'K2',
    'Para que se usam as métricas de teste?',
    'Para acompanhar o progresso, avaliar a qualidade e apoiar decisões. Elas devem ser interpretadas com contexto.',
    [['Acompanhar o progresso e apoiar decisões', 'Finalidade.'],
      ['Punir pessoas', 'Não é finalidade.'],
      ['Substituir o teste', 'Não substituem.'],
      ['Enfeitar relatórios', 'Não é finalidade.']]);
  b.unica('oque', 'Relatório de conclusão', 'd', 'FL-5.3.2', 'K2',
    'Quando o relatório de conclusão de teste costuma ser emitido?',
    'Ao final de um projeto, fase ou iteração, resumindo o que foi testado e os resultados em relação aos critérios de saída. Serve de registro e de base para lições aprendidas.',
    [['Ao final do projeto, fase ou iteração', 'Momento típico.'],
      ['Antes do planejamento', 'Impossível.'],
      ['Somente na primeira semana', 'Não faz sentido.'],
      ['Nunca', 'Deve ser emitido.']]);
  b.unica('oque', 'Severidade e prioridade', 'd', 'FL-5.5.1', 'K2',
    'Qual é a diferença entre severidade e prioridade de um defeito?',
    'Severidade é o impacto do defeito; prioridade é a urgência da correção. Podem divergir, como um erro grave em área pouco usada.',
    [['Severidade é impacto; prioridade é urgência', 'Definições.'],
      ['São sempre iguais', 'Podem diferir.'],
      ['Prioridade é impacto', 'Inverteu.'],
      ['Severidade é urgência', 'Inverteu.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM14 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

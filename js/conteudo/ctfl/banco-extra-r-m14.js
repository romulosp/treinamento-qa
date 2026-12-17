// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm14', 230);

  b.unica('oque', 'Métricas', 'd', 'FL-5.3.1', 'K1',
    'Qual é uma métrica típica de progresso do teste?',
    'A porcentagem de casos executados em relação aos planejados indica o avanço da execução. Também são usadas taxas de aprovação e de defeitos.',
    [['Percentual de casos de teste executados', 'Mede o avanço.'],
      ['Número de funcionários da empresa', 'Não é métrica de teste.'],
      ['Tamanho do escritório', 'Não é métrica de teste.'],
      ['Preço do produto', 'Não é métrica de teste.']]);
  b.unica('oque', 'Gestão de configuração', 'd', 'FL-5.4.1', 'K2',
    'Qual é o papel da gestão de configuração no teste?',
    'Ela identifica e controla versões dos itens de teste e do software, mantendo a rastreabilidade entre eles. Assim é possível reproduzir resultados em versões específicas.',
    [['Identificar e controlar versões, garantindo rastreabilidade', 'Permite reproduzir resultados.'],
      ['Definir a estratégia de preços', 'Não é o papel.'],
      ['Aprovar o plano do cliente', 'Não é o papel.'],
      ['Substituir o teste de regressão', 'Não substitui.']]);
  b.unica('oque', 'Relatório de defeito', 'd', 'FL-5.5.1', 'K2',
    'Qual é o propósito principal de um relatório de defeito?',
    'Ele fornece informação suficiente para identificar, reproduzir e resolver o defeito, além de acompanhar sua qualidade ao longo do tempo. Descrição clara reduz idas e vindas.',
    [['Dar informação suficiente para reproduzir e resolver o defeito', 'Facilita a correção.'],
      ['Culpar o autor do código', 'Não é o objetivo.'],
      ['Substituir o plano de teste', 'Não substitui.'],
      ['Registrar apenas que algo falhou, sem detalhes', 'Pouco útil.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM14 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

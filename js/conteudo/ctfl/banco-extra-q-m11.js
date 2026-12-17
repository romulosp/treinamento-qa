// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm11', 220);

  b.unica('oque', 'Plano', 'd', 'FL-5.1.1', 'K2',
    'Em um projeto ágil, como tende a ser o plano de teste?',
    'O formato e o nível de detalhe variam com o contexto. Em projetos ágeis o plano costuma ser mais enxuto e revisado a cada iteração.',
    [['Mais enxuto e ajustado a cada iteração', 'Acompanha a mudança.'],
      ['Idêntico a um plano extenso e congelado', 'Não se adapta ao ciclo curto.'],
      ['Inexistente, pois nada é planejado', 'O planejamento existe, só que leve.'],
      ['Escrito apenas ao final do projeto', 'Perde a função de orientar.']]);
  b.unica('oque', 'DoD', 'd', 'FL-5.1.3', 'K2',
    'O que é a definição de pronto (DoD) em times ágeis?',
    'É um conjunto de critérios de saída para considerar um item concluído. Entra, por exemplo, o item estar testado e revisado.',
    [['Critérios de saída para considerar um item concluído', 'Define quando está pronto.'],
      ['Critérios de entrada para iniciar o desenvolvimento', 'Isso se aproxima da definição de preparado.'],
      ['Um relatório de defeitos', 'Não é relatório.'],
      ['O plano de teste da sprint', 'Documento diferente.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM11 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

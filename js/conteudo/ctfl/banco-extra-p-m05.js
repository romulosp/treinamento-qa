// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm05', 210);

  b.unica('oque', 'Estático', 'd', 'FL-3.1.1', 'K1',
    'Qual conjunto só contém produtos que podem passar por teste estático?',
    'Teste estático examina produtos sem executá-los, como requisitos, código e contratos. Tempo de resposta e consumo de memória só existem na execução.',
    [['Requisitos, código-fonte e contrato', 'Todos são examináveis sem execução.'],
      ['Requisitos e tempo de resposta sob carga', 'O tempo de resposta exige execução.'],
      ['Código-fonte e consumo de memória', 'O consumo exige execução.'],
      ['Contrato e falhas observadas em produção', 'Falhas observadas dependem de execução.']]);
  b.unica('oque', 'Prevenção', 'd', 'FL-3.1.2', 'K2',
    'Qual achado é um exemplo de prevenção de defeitos pelo teste estático?',
    'Revisar um desenho antes da implementação evita que o defeito entre no código. Detectar uma falha depois, pela execução, é um teste dinâmico.',
    [['Uma revisão do desenho aponta uma inconsistência antes de qualquer código', 'O defeito é achado antes de propagar.'],
      ['A suíte de regressão noturna aponta uma quebra', 'É detecção dinâmica após o código existir.'],
      ['Um testador explora a tela e vê um erro', 'É teste dinâmico exploratório.'],
      ['Um cliente reporta uma falha em produção', 'É detecção tardia, depois da liberação.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

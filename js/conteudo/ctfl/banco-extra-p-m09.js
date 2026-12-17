// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm09', 210);

  b.unica('oque', 'Instruções', 'd', 'FL-4.3.1', 'K3',
    'Um código tem 5 instruções executáveis e o teste executa 4. Qual a cobertura de instruções?',
    'A cobertura é as instruções executadas dividida pelas executáveis. Quatro de cinco dão 80 por cento.',
    [['80%', '4 dividido por 5.'],
      ['20%', 'É a parte não coberta.'],
      ['40%', 'Valor sem base.'],
      ['100%', 'Uma instrução ficou sem execução.']]);
  b.unica('oque', 'Decisões', 'd', 'FL-4.3.2', 'K2',
    'O que a cobertura de decisões exige?',
    'Exige exercitar cada decisão com resultado verdadeiro e falso. Isso é mais forte que cobrir só as instruções.',
    [['Exercitar cada decisão como verdadeira e como falsa', 'É a definição.'],
      ['Executar cada instrução uma vez', 'Isso é cobertura de instruções.'],
      ['Cobrir todos os caminhos possíveis', 'Seria cobertura de caminhos, bem mais forte.'],
      ['Testar todos os valores de entrada', 'Isso é teste exaustivo, inviável.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM09 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

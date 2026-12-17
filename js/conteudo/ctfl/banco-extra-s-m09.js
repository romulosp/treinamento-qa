// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm09', 240);

  b.unica('oque', 'Outro cálculo de instruções', 'd', 'FL-4.3.1', 'K3',
    'Um programa tem 25 instruções e os testes cobrem 20. Qual é a cobertura de instruções?',
    'A cobertura é 20 dividido por 25, o que resulta em 0,8. Portanto, 80%.',
    [['80%', '20 de 25.'],
      ['20%', 'Erro.'],
      ['25%', 'Erro.'],
      ['95%', 'Erro.']]);
  b.unica('oque', 'Cobertura de decisões', 'd', 'FL-4.3.2', 'K3',
    'Um programa tem 4 decisões, cada uma com saídas verdadeira e falsa, ou seja, 8 resultados. Os testes exercitam 6. Qual a cobertura de decisões?',
    'Divide-se o número de resultados exercitados pelo total, 6 por 8. Resulta em 75%.',
    [['75%', '6 de 8.'],
      ['60%', 'Erro.'],
      ['80%', 'Erro.'],
      ['100%', 'Erro.']]);
  b.unica('oque', 'Limites da cobertura', 'd', 'FL-4.3.3', 'K2',
    'O que 100% de cobertura de instruções não garante?',
    'Mesmo cobrindo todas as instruções, defeitos podem permanecer, por exemplo em decisões não exercitadas em todos os resultados. Também faltaria código que deveria existir.',
    [['Que o software esteja livre de defeitos', 'Cobertura não garante isso.'],
      ['Que cada instrução foi executada ao menos uma vez', 'Isso a cobertura garante.'],
      ['Que o código foi compilado', 'Não é a questão.'],
      ['Que existe um teste por instrução', 'Não é a questão.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM09 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm10', 210);

  b.unica('oque', 'Exploratório', 'd', 'FL-4.4.2', 'K2',
    'Quando o teste exploratório é especialmente útil?',
    'Ele ajuda quando a especificação é pobre ou o tempo é curto, e complementa técnicas formais. A missão da sessão orienta o foco.',
    [['Quando há pouca especificação e pouco tempo', 'É o contexto típico.'],
      ['Quando há especificação completa e tempo de sobra', 'Técnicas formais seriam mais diretas.'],
      ['Quando é preciso medir cobertura de código', 'Isso é caixa-branca.'],
      ['Quando se exige evidência documental detalhada', 'O exploratório documenta pouco.']]);
  b.unica('oque', 'Critérios de aceite', 'd', 'FL-4.5.2', 'K2',
    'Qual critério de aceite está bem escrito?',
    'Bom critério é verificável e objetivo, por exemplo em formato Dado, Quando, Então. Frases subjetivas não permitem decidir se foi atendido.',
    [['Dado um cliente com 5000 pontos, quando resgata um produto de 4000 pontos, então o saldo fica em 1000', 'É específico e verificável.'],
      ['O resgate deve ser agradável', 'Subjetivo e não verificável.'],
      ['O sistema deve ser rápido', 'Sem limite mensurável.'],
      ['Deve funcionar bem para todos', 'Vago, sem condição de aceite.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM10 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

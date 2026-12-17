// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm07', 210);

  b.unica('oque', 'Partições', 'd', 'FL-4.2.1', 'K3',
    'Um campo de quantidade aceita de 1 a 10. Qual conjunto cobre todas as partições com menos casos?',
    'Há uma partição válida e duas inválidas, abaixo de 1 e acima de 10. Basta um valor de cada para cobri-las.',
    [['0, 5 e 11', 'Um de cada partição.'],
      ['1 e 10', 'Só valores válidos de fronteira, sem partições inválidas.'],
      ['5', 'Cobre só a partição válida.'],
      ['1, 5 e 10', 'Todos pertencem à partição válida.']]);
  b.unica('oque', 'Valor limite', 'd', 'FL-4.2.2', 'K3',
    'Frete grátis a partir de 10 itens. Pelo valor limite de 2 valores, quais testar na fronteira?',
    'Na fronteira entre 9 e 10 testam-se os dois lados dela. Isso confirma onde o comportamento muda.',
    [['9 e 10', 'Último valor pago e primeiro grátis.'],
      ['10 e 11', 'Ficam do mesmo lado da fronteira.'],
      ['0 e 100', 'Estão longe da fronteira.'],
      ['10 apenas', 'Não cobre o outro lado.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM07 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

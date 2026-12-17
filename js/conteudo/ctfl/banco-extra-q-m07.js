// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm07', 220);

  b.unica('oque', 'Particionamento', 'd', 'FL-4.2.1', 'K2',
    'Por que testar também partições inválidas?',
    'Elas verificam como o sistema trata entradas indevidas, com mensagens e rejeição corretas. Ignorá-las deixa o tratamento de erros sem teste.',
    [['Para verificar o tratamento de entradas indevidas', 'Cobre o comportamento diante de erro.'],
      ['Para aumentar artificialmente o número de testes', 'Não é o motivo.'],
      ['Porque são mais fáceis de escrever', 'Facilidade não é critério.'],
      ['Porque o particionamento exige todos os valores', 'Exige um por partição.']]);
  b.unica('oque', 'Valor limite', 'd', 'FL-4.2.2', 'K3',
    'Campo aceita 0 a 120 inteiros. Pelo valor limite de 3 valores, quais testar no limite superior?',
    'Testam-se o limite e seus dois vizinhos: 119, 120 e 121. Isso cobre os dois lados da fronteira.',
    [['119, 120 e 121', 'Vizinho abaixo, limite e vizinho acima.'],
      ['120, 121 e 122', 'Falta o vizinho interno.'],
      ['0, 60 e 120', 'São valores de partição, não de fronteira.'],
      ['118, 119 e 120', 'Fica todo dentro da faixa.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM07 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

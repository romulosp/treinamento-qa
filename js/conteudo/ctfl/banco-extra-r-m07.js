// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm07', 230);

  b.unica('oque', 'Particionamento', 'd', 'FL-4.2.1', 'K3',
    'Um campo aceita idades de 18 a 65 anos. Quantas partições de equivalência existem, considerando válidas e inválidas?',
    'Há uma partição válida, de 18 a 65, e duas inválidas, abaixo de 18 e acima de 65, totalizando três. Um valor de cada partição basta para a cobertura.',
    [['Três', 'Uma válida e duas inválidas.'],
      ['Uma', 'Ignora as inválidas.'],
      ['Duas', 'Falta uma partição.'],
      ['Quarenta e oito', 'Confunde com o número de valores válidos.']]);
  b.unica('oque', 'Valor limite', 'd', 'FL-4.2.2', 'K3',
    'Um campo aceita inteiros de 10 a 20. Quantos testes a análise de valor limite de dois valores exige?',
    'Com dois valores por limite, testam-se 9 e 10 no inferior e 20 e 21 no superior. São, portanto, quatro casos.',
    [['Quatro', '9, 10, 20 e 21.'],
      ['Dois', 'Cobriria apenas um valor por limite.'],
      ['Seis', 'Seria com três valores por limite.'],
      ['Onze', 'Seria testar todos os válidos.']]);
  b.unica('oque', 'Caixa-preta', 'd', 'FL-4.1.1', 'K2',
    'Em que se baseiam as técnicas de teste de caixa-preta?',
    'Elas derivam casos de teste a partir da especificação, de modelos ou do comportamento esperado, sem considerar a estrutura interna. Assim se aplicam mesmo sem acesso ao código.',
    [['Na especificação e no comportamento esperado, sem usar o código', 'Ignoram a estrutura interna.'],
      ['Na estrutura interna do código', 'É caixa-branca.'],
      ['Na experiência pessoal apenas', 'É baseada na experiência.'],
      ['Nos defeitos antigos do projeto apenas', 'Não é a base das técnicas.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM07 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

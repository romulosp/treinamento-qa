// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm03', 220);

  b.unica('oque', 'Boas práticas', 'd', 'FL-2.1.2', 'K2',
    'Qual prática é boa em qualquer modelo de ciclo de vida?',
    'Para cada atividade de desenvolvimento deve haver uma atividade de teste correspondente, e os testadores revisam produtos de trabalho cedo. Isso vale em modelos sequenciais e ágeis.',
    [['Revisar os produtos de trabalho assim que há rascunhos', 'Antecipa a descoberta de defeitos.'],
      ['Começar a analisar o teste só após a codificação', 'Perde o benefício de antecipar.'],
      ['Usar os mesmos objetivos em todos os níveis', 'Cada nível tem objetivos próprios.'],
      ['Evitar a participação dos testadores nas revisões', 'Reduz a eficácia das revisões.']]);
  b.unica('oque', 'Test-first', 'd', 'FL-2.1.3', 'K2',
    'Qual é a sequência típica do TDD?',
    'No TDD escreve-se um teste que falha, programa-se o mínimo para passar e depois reestrutura-se o código. O ciclo se repete a cada pequeno passo.',
    [['Escrever o teste, programar o mínimo e refatorar', 'É o ciclo vermelho, verde e refatorar.'],
      ['Programar tudo, depois escrever os testes', 'É test-last.'],
      ['Refatorar, escrever o teste e depois programar', 'Inverte a ordem.'],
      ['Só testar manualmente ao final', 'Não é TDD.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

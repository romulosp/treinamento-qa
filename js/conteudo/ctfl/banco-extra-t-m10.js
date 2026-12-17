// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm10', 250);

  b.unica('oque', 'Base da suposição', 'd', 'FL-4.4.1', 'K2',
    'Qual fonte alimenta a técnica de suposição de erros?',
    'A experiência do testador e dados de defeitos anteriores indicam onde os erros costumam ocorrer. Com isso, os testes miram os pontos mais prováveis de falha.',
    [['Experiência e dados de defeitos anteriores', 'Base da técnica.'],
      ['Apenas a norma ISO', 'Não é a base.'],
      ['Apenas o código', 'Não é a base.'],
      ['Escolha aleatória', 'Não é a base.']]);
  b.unica('oque', 'Carta de teste', 'd', 'FL-4.4.2', 'K2',
    'Para que serve a carta de teste exploratório?',
    'Define o objetivo da sessão, como a área a explorar, sem prescrever passos detalhados. Orienta o testador.',
    [['Definir o objetivo da sessão sem prescrever passos', 'Orienta a exploração.'],
      ['Substituir o relatório de defeitos', 'Não substitui.'],
      ['Detalhar cada clique', 'Não faz isso.'],
      ['Aprovar o orçamento', 'Não faz isso.']]);
  b.unica('oque', 'Histórias de usuário', 'd', 'FL-4.5.1', 'K2',
    'Que elementos compõem uma boa história de usuário?',
    'Costumam ter o papel do usuário, o objetivo e o benefício, além de critérios de aceitação. Assim se compreende o valor e como verificá-lo.',
    [['Papel, objetivo, benefício e critérios de aceitação', 'Elementos típicos.'],
      ['Somente o nome do projeto', 'Insuficiente.'],
      ['Apenas o diagrama de classes', 'Não é isso.'],
      ['Somente o orçamento', 'Não é isso.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM10 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

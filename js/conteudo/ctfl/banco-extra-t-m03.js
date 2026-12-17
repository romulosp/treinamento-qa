// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm03', 250);

  b.unica('oque', 'Modelo iterativo', 'd', 'FL-2.1.1', 'K2',
    'O que caracteriza o desenvolvimento iterativo?',
    'O software é desenvolvido em ciclos repetidos, refinando requisitos e produto a cada iteração. O feedback guia os ciclos seguintes.',
    [['Ciclos repetidos que refinam o produto com feedback', 'Característica do modelo.'],
      ['Uma única fase longa sem feedback', 'Seria sequencial.'],
      ['Ausência de requisitos', 'Não é isso.'],
      ['Entrega apenas no final', 'Não é isso.']]);
  b.unica('oque', 'TDD e ATDD', 'd', 'FL-2.1.3', 'K2',
    'Qual abordagem usa critérios de aceitação para guiar o desenvolvimento?',
    'O ATDD parte de critérios de aceitação discutidos com o negócio e os transforma em testes antes da implementação. O TDD, por sua vez, parte de testes de unidade.',
    [['ATDD', 'Usa critérios de aceitação.'],
      ['Cascata', 'Não usa.'],
      ['Teste ad hoc', 'Não usa.'],
      ['Teste de carga', 'Não é abordagem de desenvolvimento.']]);
  b.unica('oque', 'Níveis e atividades', 'd', 'FL-2.1.2', 'K2',
    'Por que os testadores devem se envolver cedo em qualquer ciclo de vida?',
    'O envolvimento cedo permite revisar requisitos e planejar testes, encontrando defeitos antes de virarem código. Isso reduz custos.',
    [['Para encontrar defeitos antes de virarem código', 'Reduz custo.'],
      ['Para evitar conversar com desenvolvedores', 'Não é objetivo.'],
      ['Para atrasar o projeto', 'Não é objetivo.'],
      ['Para reduzir a qualidade', 'Não é objetivo.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm12', 240);

  b.unica('oque', 'Wideband Delphi', 'd', 'FL-5.1.5', 'K2',
    'Como funciona a estimativa por Wideband Delphi?',
    'Especialistas estimam individualmente, discutem as diferenças e repetem a rodada até convergir. A técnica reduz influências individuais.',
    [['Especialistas estimam, discutem as diferenças e repetem até convergir', 'É a descrição da técnica.'],
      ['Uma única pessoa impõe o número', 'Não é a técnica.'],
      ['Usa apenas dados históricos', 'Seria por proporção.'],
      ['Sorteia valores', 'Não é a técnica.']]);
  b.unica('oque', 'Pirâmide de testes', 'd', 'FL-5.1.6', 'K2',
    'Qual afirmação descreve a pirâmide de testes?',
    'Há muitos testes de baixo nível, rápidos e baratos, e poucos testes de alto nível, lentos e custosos. A forma indica a distribuição ideal de esforço.',
    [['Muitos testes de baixo nível e poucos de alto nível', 'É a ideia da pirâmide.'],
      ['Poucos testes unitários e muitos de interface', 'Está invertida.'],
      ['Quantidade igual em todos os níveis', 'Não é a ideia.'],
      ['Apenas testes manuais', 'Não é a ideia.']]);
  b.unica('oque', 'Quadrante Q3', 'd', 'FL-5.1.7', 'K1',
    'O que caracteriza o quadrante Q3 dos testes ágeis?',
    'O Q3 reúne testes voltados ao negócio que criticam o produto, como exploratório e de usabilidade. Eles são em boa parte manuais.',
    [['Testes de negócio que criticam o produto, como o exploratório', 'Característica do Q3.'],
      ['Testes de componente automatizados', 'É o Q1.'],
      ['Testes de desempenho', 'É o Q4.'],
      ['Testes unitários', 'É o Q1.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM12 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

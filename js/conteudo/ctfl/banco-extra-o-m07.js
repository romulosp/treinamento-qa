// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm07', 200);

  b.unica('oque', 'Categorias', 'd', 'FL-4.1.1', 'K2',
    'Casos derivados da estrutura interna do código pertencem a qual categoria de técnica?',
    'Técnicas caixa-branca usam a estrutura interna. As caixa-preta usam a especificação e as baseadas em experiência usam o conhecimento do testador.',
    [['Caixa-branca', 'Parte do código.'],
      ['Caixa-preta', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Baseada em experiência', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Colaborativa', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Particionamento', 'd', 'FL-4.2.1', 'K3',
    'Um campo aceita idades de 18 a 65. Qual conjunto cobre as três partições com o mínimo de casos?',
    'As partições são menor que 18, de 18 a 65 e maior que 65. Um valor de cada basta no particionamento.',
    [['17, 40 e 66', 'Um de cada partição.'],
      ['18 e 65', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['18, 19 e 64', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['40', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Valor limite', 'd', 'FL-4.2.2', 'K3',
    'Pelo valor limite de 2 valores, quais testar no limite superior de 1 a 100?',
    'Em cada limite testam-se o valor e seu vizinho do outro lado. No limite superior, 100 e 101.',
    [['100 e 101', 'Limite e vizinho externo.'],
      ['99 e 100', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['100 apenas', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['101 e 102', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Valor limite', 'd', 'FL-4.2.2', 'K3',
    'Pelo valor limite de 3 valores, quais testar no limite inferior de 10 a 50?',
    'Com três valores, testam-se o limite e os dois vizinhos: 9, 10 e 11. Assim se cobre o valor de fronteira e os dois lados dele.',
    [['9, 10 e 11', 'Vizinho abaixo, limite e vizinho acima.'],
      ['10, 11 e 12', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['8, 9 e 10', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['10 e 50', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Escolha da técnica', 'd', 'FL-4.1.1', 'K2',
    'Em um módulo legado sem documentação, qual técnica tende a ser mais útil?',
    'Com pouca especificação, técnicas baseadas em experiência, como o teste exploratório, compensam a falta de base. Elas também complementam as formais.',
    [['Teste exploratório e suposição de erros', 'Não dependem de especificação completa.'],
      ['Particionamento a partir da especificação', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Tabela de decisão de requisitos inexistentes', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Só cobertura de código', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM07 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

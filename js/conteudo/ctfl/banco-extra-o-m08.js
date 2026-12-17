// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm08', 200);

  b.unica('oque', 'Tabela de decisão', 'd', 'FL-4.2.3', 'K3',
    'Duas condições binárias geram quantas regras na tabela completa?',
    'Cada condição binária dobra o número de combinações, então duas geram 2 vezes 2, ou 4 regras. Essa conta vale para qualquer quantidade de condições binárias.',
    [['4', '2 elevado a 2.'],
      ['2', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['3', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['8', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Tabela de decisão', 'd', 'FL-4.2.3', 'K3',
    'Uma tabela tem 3 condições binárias, sem colapso. Quantas regras ela tem?',
    'Três condições binárias geram 2 elevado a 3, ou 8 combinações. Cada condição extra dobra o total.',
    [['8', '2 elevado a 3.'],
      ['6', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['3', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['9', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Uso', 'd', 'FL-4.2.3', 'K2',
    'Quando a tabela de decisão é a técnica mais indicada?',
    'Ela modela regras de negócio em que combinações de condições levam a resultados diferentes. Já os estados e eventos pedem outro modelo.',
    [['Quando combinações de condições determinam ações diferentes', 'É o seu foco.'],
      ['Quando o comportamento depende de estados e eventos', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Para medir cobertura de instruções', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Para medir desempenho sob carga', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Transição de estados', 'd', 'FL-4.2.4', 'K2',
    'Qual sistema se beneficia mais do teste de transição de estados?',
    'Sistemas cujo comportamento muda conforme o estado atual e os eventos, como sessões e fluxos de aprovação, se beneficiam dessa técnica. Funções puras, sem memória, não precisam dela.',
    [['Um fluxo de aprovação com estados e eventos', 'O estado muda o comportamento.'],
      ['Uma calculadora sem memória', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Um conversor de unidades puro', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Uma função que soma dois números', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Transições', 'd', 'FL-4.2.4', 'K3',
    'Um modelo tem 5 transições válidas e os testes percorreram 4 delas. Qual a cobertura de transições válidas?',
    'A cobertura é a fração de transições válidas exercitadas, aqui 4 de 5, ou 80 por cento. A transição que ficou de fora indica o próximo caso a escrever.',
    [['80%', '4 dividido por 5.'],
      ['100%', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['60%', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['40%', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM08 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

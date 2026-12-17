// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm11', 200);

  b.unica('oque', 'Plano de teste', 'd', 'FL-5.1.1', 'K2',
    'O que um plano de teste documenta?',
    'Ele registra objetivos, escopo, abordagem, recursos, cronograma e riscos. Também serve de comunicação com as partes interessadas.',
    [['Escopo, abordagem, recursos, cronograma e critérios', 'É o conteúdo típico.'],
      ['O código-fonte do produto', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Os defeitos ainda não encontrados', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['O resultado final dos testes', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Planejamento ágil', 'd', 'FL-5.1.2', 'K1',
    'Qual contribuição o testador dá no planejamento de iteração?',
    'Ele ajuda na análise de riscos e da testabilidade das histórias e na estimativa de esforço de teste. Isso reduz a incerteza antes do compromisso.',
    [['Analisar riscos e testabilidade e estimar o esforço de teste', 'Apoia o compromisso da iteração.'],
      ['Definir sozinho o orçamento', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Escolher a arquitetura', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Aprovar o release', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Critérios', 'd', 'FL-5.1.3', 'K2',
    'Qual é a diferença entre critérios de entrada e de saída?',
    'Os de entrada definem o que deve estar pronto para começar uma atividade. Os de saída definem quando ela pode ser considerada concluída.',
    [['Entrada: pré-condições para começar; saída: quando concluir', 'Distinção correta.'],
      ['Entrada é quando parar; saída é quando começar', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['São o mesmo conceito', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Só existem em projetos ágeis', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Estimativa', 'd', 'FL-5.1.4', 'K3',
    'Pela razão histórica de que o teste consome 30% do esforço de desenvolvimento, quanto estimar para 600 horas de desenvolvimento?',
    'Estimativa por razões aplica a proporção histórica ao esforço de desenvolvimento: 30% de 600 dá 180 horas. A razão vem de projetos parecidos já concluídos.',
    [['180 horas', '0,3 vezes 600.'],
      ['30 horas', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['420 horas', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['900 horas', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Três pontos', 'd', 'FL-5.1.4', 'K2',
    'Qual técnica combina estimativas otimista, mais provável e pessimista?',
    'A estimativa de três pontos usa os três valores, calculando uma média ponderada e a incerteza. É baseada em especialistas. A diferença entre os extremos indica a incerteza da estimativa.',
    [['Estimativa de três pontos', 'Usa os três valores.'],
      ['Estimativa por razões', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Extrapolação com métricas', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Cobertura de decisões', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM11 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

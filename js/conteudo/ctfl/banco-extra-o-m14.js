// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm14', 200);

  b.unica('oque', 'Métricas', 'd', 'FL-5.3.1', 'K2',
    'Qual é uma métrica típica de progresso de teste?',
    'Percentual de casos executados e de aprovados mostra o andamento contra o plano. Linhas de código não medem progresso de teste.',
    [['Percentual de casos executados e aprovados', 'Mede progresso real.'],
      ['Linhas de código escritas', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Horas de reunião', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Custo da licença do editor', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Relatórios', 'd', 'FL-5.3.2', 'K2',
    'Qual a diferença entre relatório de progresso e de conclusão?',
    'O de progresso mostra a situação durante o teste. O de conclusão resume tudo ao fim e avalia a qualidade alcançada.',
    [['Progresso informa durante o teste; conclusão resume ao final', 'Momentos diferentes.'],
      ['São idênticos', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['O de progresso é só ao final', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['O de conclusão lista apenas defeitos', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Configuração', 'd', 'FL-5.4.1', 'K2',
    'O que é uma linha de base na gestão de configuração?',
    'É uma versão aprovada de itens de configuração, usada como referência e alterada só por controle formal. Isso garante que todos testem a mesma versão.',
    [['Uma versão aprovada usada como referência', 'Muda só por processo formal.'],
      ['Um defeito crítico', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['O plano de teste rascunho', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Uma ferramenta de automação', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Relatório de defeito', 'd', 'FL-5.5.1', 'K2',
    'Qual informação é essencial em um relatório de defeito?',
    'Passos para reproduzir, resultado esperado e obtido, ambiente e versão permitem entender e corrigir. Opiniões sobre culpados atrapalham.',
    [['Passos para reproduzir, resultados esperado e obtido, ambiente e versão', 'Torna o defeito reproduzível.'],
      ['O nome do culpado', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Uma sugestão de demissão', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Apenas o título', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);
  b.unica('oque', 'Severidade e prioridade', 'd', 'FL-5.5.1', 'K2',
    'Qual afirmação distingue severidade e prioridade?',
    'Severidade mede o impacto técnico do defeito. Prioridade indica a urgência de correção sob a ótica do negócio.',
    [['Severidade é impacto; prioridade é urgência de correção', 'Conceitos diferentes.'],
      ['São sinônimos', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Prioridade mede o impacto técnico', 'Não é o que o conceito pedido define; compare com a alternativa correta.'],
      ['Severidade é decidida só pelo gerente', 'Não é o que o conceito pedido define; compare com a alternativa correta.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM14 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

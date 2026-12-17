// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm02', 230);

  b.unica('oque', 'Processo de teste', 'd', 'FL-1.4.1', 'K2',
    'Qual atividade do processo de teste compara o progresso real com o planejado e avalia critérios de saída?',
    'O monitoramento e controle compara o andamento com o plano, mede resultados e verifica os critérios de saída. Quando o desvio é relevante, ações corretivas são tomadas.',
    [['Monitoramento e controle do teste', 'É a atividade que acompanha o progresso e avalia critérios de saída.'],
      ['Implementação do teste', 'Prepara o testware e o ambiente, não acompanha o progresso.'],
      ['Análise do teste', 'Define o que testar, a partir da base de teste.'],
      ['Conclusão do teste', 'Ocorre ao final, consolidando entregáveis e lições aprendidas.']]);
  b.unica('oque', 'Rastreabilidade', 'd', 'FL-1.4.4', 'K2',
    'Que benefício a rastreabilidade entre base de teste e casos de teste oferece?',
    'Ela permite saber quais requisitos têm testes e quais ainda não estão cobertos. Também ajuda a avaliar o impacto de mudanças e a mostrar o resultado de forma compreensível.',
    [['Medir a cobertura dos requisitos e avaliar o impacto de mudanças', 'Mostra o que está coberto e o que muda se um requisito mudar.'],
      ['Eliminar a necessidade de executar casos de teste', 'A rastreabilidade não substitui a execução.'],
      ['Garantir que não existam defeitos nos requisitos', 'Ela não prova ausência de defeitos.'],
      ['Reduzir o número de requisitos do projeto', 'Não altera o escopo.']]);
  b.unica('oque', 'Habilidades do testador', 'd', 'FL-1.5.1', 'K2',
    'Qual conjunto descreve habilidades genéricas valiosas para testadores?',
    'Testadores precisam de pensamento crítico, atenção a detalhes, curiosidade e boa comunicação. Essas habilidades ajudam a investigar o comportamento do sistema e a relatar o que encontram sem atritos.',
    [['Pensamento crítico, atenção a detalhes e boa comunicação', 'São habilidades-chave citadas para a função.'],
      ['Somente domínio de uma linguagem de programação', 'Conhecimento técnico ajuda, mas não basta.'],
      ['Evitar questionamentos para não gerar conflito', 'A postura crítica é desejável.'],
      ['Foco exclusivo em ferramentas de automação', 'A função vai além de ferramentas.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

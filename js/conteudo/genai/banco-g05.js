(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('genai', 'g05');

  b.unica('pontos', 'Análise de impacto', 'f', 'GenAI-2.2.3', 'K2', 'Para que serve a análise de impacto apoiada por IA na regressão?',
    'Ela examina as mudanças de código para identificar áreas de maior risco. Assim o teste de regressão se concentra onde é mais necessário.',
    [['Identificar áreas de alto risco para regressão direcionada', 'É o objetivo da análise de impacto.'], ['Apagar os testes antigos', 'Não é o objetivo.'], ['Aumentar o número de usuários', 'Não tem relação.'], ['Compilar o sistema', 'Não é teste.']])
  .unica('pontos', 'Técnica por tarefa', 'f', 'GenAI-2.2.5', 'K2', 'Qual técnica de prompting é mais indicada para tarefas de formato repetitivo ou restrito?',
    'Dar exemplos do formato desejado orienta o modelo a repetir o padrão. É o caso do prompting de poucos disparos.',
    [['Prompting de poucos disparos', 'Usa exemplos do formato.'], ['Encadeamento de prompts', 'É para tarefas complexas com verificação.'], ['Meta prompting', 'É para criar prompts em tarefas dinâmicas.'], ['Nenhuma técnica', 'A técnica ajuda.']])
  .unica('oque', 'Testes adaptativos', 'm', 'GenAI-2.2.3', 'K2', 'O que fazem os testes autocorretivos e adaptativos apoiados por IA?',
    'Eles ajustam scripts a pequenas mudanças na interface ou na API, evitando falhas desnecessárias. Isso mantém a suíte estável ao longo do tempo.',
    [['Ajustam scripts a mudanças pequenas na interface ou na API', 'É o papel descrito.'], ['Apagam falhas dos relatórios', 'Isso esconderia problemas.'], ['Aprovam todos os testes automaticamente', 'Não é assim.'], ['Substituem o ambiente de teste', 'Não é função.']])
  .unica('oque', 'Controle de testes', 'm', 'GenAI-2.2.4', 'K2', 'Como a IA pode apoiar o controle de testes?',
    'Ela fornece insights para redefinir prioridades, ajustar cronogramas e realocar recursos. Isso mantém o esforço em áreas de alta prioridade.',
    [['Dando insights para repriorizar, ajustar cronograma e realocar recursos', 'É o apoio descrito.'], ['Dispensando metas e planos', 'Planos continuam necessários.'], ['Cancelando automaticamente os testes', 'Não é função.'], ['Evitando qualquer relatório', 'Ela ajuda a gerar relatórios.']])
  .unica('oque', 'Meta prompting na escolha', 'm', 'GenAI-2.2.5', 'K2', 'Para que tipo de tarefa o meta prompting é recomendado?',
    'Ele serve a tarefas flexíveis e dinâmicas, ajudando a criar prompts para novas tarefas. É útil em análises complexas, como relatórios e anomalias.',
    [['Tarefas flexíveis e dinâmicas, como criar prompts para novas tarefas', 'É o caso de uso recomendado.'], ['Apenas tarefas com formato fixo e exemplos', 'Isso é poucos disparos.'], ['Apenas tarefas com etapas verificadas', 'Isso é encadeamento.'], ['Nenhuma tarefa de teste', 'Ele é útil em teste.']])
  .cenario('casos', 'Interface instável', 'd', 'GenAI-2.2.3', 'K3', 'Que apoio da IA reduz o problema?',
    'Testes de interface falham quando localizadores mudam, e a IA pode adaptar os scripts. O resultado deve ser conferido por uma pessoa.',
    'A suíte de interface de um aplicativo falha a cada ajuste de layout, mesmo sem defeitos reais.',
    [['Adaptar scripts a mudanças de localizadores, com revisão humana', 'Reduz falhas por mudanças pequenas.'], ['Remover a suíte de interface', 'Perde cobertura.'], ['Ignorar todas as falhas', 'Esconde defeitos reais.'], ['Rodar apenas uma vez por ano', 'Perde o feedback.']])
  .cenario('exemplos', 'Relatório de teste', 'd', 'GenAI-2.2.5', 'K3', 'Qual técnica combina melhor com a necessidade?',
    'Relatórios com formato específico e repetido se beneficiam de exemplos no prompt. Poucos disparos fixa o formato.',
    'Uma gerente quer que todo relatório diário de regressão siga o mesmo modelo, com seções fixas, gerado pela IA a partir dos resultados.',
    [['Poucos disparos, com exemplos do relatório desejado', 'Mantém o formato repetitivo.'], ['Zero disparo sem formato', 'Resulta em formatos variados.'], ['Nenhum prompt', 'A IA precisa de prompt.'], ['Apenas aumentar a temperatura', 'Aumentaria a variação.']])
  .vf('pontos', 'Combinar técnicas', 'd', 'GenAI-2.2.5', 'K2', 'Verdadeiro ou falso: as técnicas de prompting não podem ser combinadas em um mesmo caso de uso.',
    'As técnicas podem ser combinadas: o meta prompting pode gerar um prompt com exemplos que depois é dividido em etapas. Combinar costuma melhorar o resultado.',
    false, 'Seria verdade se fossem excludentes, mas elas se complementam.', 'O syllabus afirma que é possível usar várias técnicas em um único caso de uso.')
  .multi('pontos', 'Apoios na regressão', 'd', 'GenAI-2.2.3', 'K2', 'Quais atividades de regressão a IA pode apoiar?',
    'A IA apoia análise de impacto, relatórios e causa raiz. Ela não elimina a necessidade de verificar resultados.',
    [['Análise de impacto e otimização de testes', 'Foca o esforço.'], ['Relatórios de teste automatizados e insights', 'Resumem e destacam tendências.'], ['Relatórios de defeito com análise de causa raiz', 'Compilam logs e evidências.']],
    [['Garantir que o resultado nunca precise de revisão', 'Revisão sempre cabe conforme o risco.'], ['Substituir o pipeline de CI/CD', 'Ela o apoia.']])
  .multi('pontos', 'Apoios no monitoramento', 'd', 'GenAI-2.2.4', 'K3', 'Quais são apoios da IA ao monitoramento e controle de testes?',
    'A IA ajuda na análise de métricas, em relatórios de conclusão e em painéis com resumos. Não altera sozinha o orçamento do projeto.',
    [['Análise de métricas e tendências para prever riscos', 'Alerta sobre desvios do plano.'], ['Relatórios de conclusão com lições aprendidas', 'Apoia a melhoria futura.'], ['Painéis dinâmicos e resumos em linguagem natural', 'Facilitam a comunicação.']],
    [['Aprovar sozinha mudanças no orçamento', 'Isso é decisão humana.'], ['Eliminar a coleta de dados de teste', 'Os dados continuam necessários.']])
  .ordenar('veja', 'Combinação de técnicas', 'd', 'GenAI-2.2.5', 'K3', 'Ordene o uso combinado de técnicas descrito no syllabus.',
    'O meta prompting cria o prompt inicial, que pode conter exemplos e ser refinado. Por fim a tarefa é dividida em etapas verificáveis.',
    [['Usar meta prompting para criar o prompt inicial', 'Primeiro passo.'], ['Adaptar os exemplos do prompt (poucos disparos)', 'Segundo passo.'], ['Dividir a tarefa em subtarefas verificadas (encadeamento)', 'Terceiro passo.']])
  .associar('pontos', 'Tarefa e técnica', 'd', 'GenAI-2.2.5', 'K3', 'Associe cada tarefa à técnica de prompting mais adequada.',
    'A técnica se escolhe pela natureza da tarefa: complexa e verificável, repetitiva ou dinâmica. Essa escolha melhora a consistência do resultado.',
    [['Análise complexa com verificação a cada passo', 'Encadeamento de prompts', 'Etapas verificadas.'], ['Gerar cenários Gherkin sempre no mesmo padrão', 'Poucos disparos', 'Exemplos fixam o formato.'], ['Criar prompts para uma tarefa nova', 'Meta prompting', 'A IA ajuda a escrever o prompt.']], ['Prompt do sistema'])
  .lacunas('quando', 'Regressão e CI', 'd', 'GenAI-2.2.3', 'K2', 'Complete a frase.',
    'A análise de impacto identifica áreas de alto risco para a regressão. Os testes de interface costumam ficar instáveis com mudanças de layout.',
    'A análise de {1} identifica áreas de alto risco, e os testes de {2} ficam instáveis quando o layout muda.',
    [['impacto', 'Aponta onde a mudança afeta.'], ['interface', 'Dependem dos elementos visuais.']], ['impacto', 'interface', 'cobertura', 'carga'])
  .numerica('casos', 'Regressão focada', 'd', 'GenAI-2.2.3', 'K3', 'A suíte completa tem 800 testes. A análise de impacto indica que 120 cobrem as áreas afetadas. Que porcentagem da suíte será executada?',
    'Dividindo 120 por 800 obtemos 0,15, ou 15 por cento da suíte. O restante pode rodar em ciclos menos frequentes.',
    15, 0, '%', ['120 / 800 = 0,15.', '0,15 x 100 = 15%.'])
  .curta('oque', 'Sigla de integração', 'd', 'GenAI-2.2.3', 'K1', 'Qual sigla designa os pipelines de integração e entrega contínuas em que a regressão automatizada roda com alta frequência?',
    'CI/CD significa integração e entrega contínuas, e a regressão automatizada nesses pipelines roda com frequência. Esse é o cenário em que a IA ajuda a manter as suítes.',
    ['CI/CD', 'ci cd', 'cicd'], 'CI/CD é integração e entrega contínuas.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoGenaiG05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

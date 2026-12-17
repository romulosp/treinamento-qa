(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaGenai', './estrutura');

  var M = {
    id: 'g05', titulo: 'IA na regressão, no monitoramento e na escolha de técnicas', tipo: 'padrao',
    roteiro: 'Um pipeline de CI gira na tela. Quando um botão muda de lugar no aplicativo, o script de teste quebra em vermelho, e a IA ajusta o localizador e devolve o verde. Ao lado, um painel de métricas se enche e um resumo em linguagem natural aparece. No fim, uma tabela casa cada técnica de prompt com o tipo de tarefa.',
    oque: [
      'A regressão automatizada cresce a cada versão e roda em pipelines de CI/CD. A IA ajuda a criar, manter e otimizar essas suítes: implementar scripts de automação orientada por palavras-chave, fazer análise de impacto para focar o teste onde a mudança pode quebrar algo, adaptar scripts a pequenas mudanças de interface ou API (testes autocorretivos e adaptativos), gerar relatórios e insights e compor relatórios de defeito com análise de causa raiz.',
      'No monitoramento e controle, a IA analisa dados, resume métricas e tendências, prevê riscos, sugere repriorizações e realocações, gera relatórios de conclusão e painéis dinâmicos com resumos em linguagem natural.',
      'Para escolher a técnica de prompt: encadeamento para tarefas complexas que pedem precisão e verificação em cada etapa, poucos disparos para tarefas com formato repetitivo ou restrito, e meta prompting para tarefas flexíveis e dinâmicas. É possível combinar as três no mesmo caso de uso.'
    ],
    analogia: [
      'A regressão com IA é como um carro com sensores que se ajustam a mudanças pequenas da estrada: se uma placa muda de lugar, o motorista automático ainda a reconhece. Mesmo assim o motorista humano segue atento, porque o sensor pode errar.',
      'Escolher técnica de prompt é escolher a ferramenta da oficina: chave de etapas para peças delicadas, gabarito para peças iguais e um assistente que desenha a ferramenta quando ela ainda não existe.'
    ],
    veja: ['Na animação, uma alteração de layout faz o teste de interface falhar. A IA propõe um novo localizador, o teste volta a passar e um selo "revise a mudança" pede confirmação humana. Depois um painel mostra a tendência de defeitos e um resumo em palavras.'],
    quando: [
      'Use a IA em regressão quando a suíte for grande, instável por mudanças de interface ou API e quando você precisar focar o esforço onde o código mudou.',
      'Use no monitoramento quando houver muitos dados espalhados em ferramentas e partes interessadas que precisem de resumos claros e rápidos.'
    ],
    pontos: [
      'Regressão com IA: scripts orientados por palavras-chave, análise de impacto, testes autocorretivos e adaptativos, relatórios e insights, relatos de defeito com causa raiz.',
      'Testes de GUI ficam instáveis com mudanças de interface; a IA pode adaptar localizadores e interações. Testes de API mudam formatos e pontos de extremidade; a IA ajusta scripts e gera dados diversos.',
      'O resultado da IA deve ser verificado conforme o risco.',
      'Monitoramento e controle: análise de métricas e tendências, previsão de riscos, controle (reprioridade, cronograma, recursos), relatórios de conclusão e painéis com resumos em linguagem natural.',
      'Encadeamento: tarefas complexas com verificação em cada etapa. Poucos disparos: formatos repetitivos (Gherkin, palavras-chave, relatórios). Meta prompting: tarefas flexíveis e dinâmicas.',
      'As técnicas podem ser combinadas no mesmo caso de uso.',
      'Para o LLM analisar o impacto de uma mudança, forneça o resumo da mudança, os módulos afetados e a lista de testes existentes, e peça uma lista priorizada de testes a repetir. Fluxo: descrever a mudança, fornecer os testes, pedir a lista priorizada e validar e executar os escolhidos. Exemplo: 120 de 800 testes é 15%.',
      'Teste de regressão verifica se uma mudança causou efeitos colaterais em áreas que já funcionavam; roda com alta frequência em pipelines de CI/CD (integração e entrega contínuas).',
      'No monitoramento, o LLM resume resultados de execução, identifica padrões de falha e rascunha relatórios de progresso; os números devem ser conferidos na fonte (logs), e ele nunca altera os resultados.'
    ],
    armadilhas: [
      'Achar que testes autocorretivos eliminam a revisão: mudanças feitas pela IA devem ser conferidas.',
      'Confundir análise de impacto (onde a mudança afeta) com análise de causa raiz (por que o defeito ocorreu).',
      'Achar que uma única técnica de prompt serve para tudo: a escolha depende da tarefa.',
      'Achar que métricas geradas por IA dispensam validação dos dados de origem.',
      'A lista de regressão sugerida pelo LLM não dispensa a revisão: o modelo pode omitir testes relevantes ou incluir irrelevantes, e a decisão é humana.',
      'Sem um prompt bom e com formato fixo a padronizar, combine meta prompting (para criar o prompt) com poucos disparos (para fixar o formato). O meta prompting também pode sugerir qual técnica e estrutura usar na tarefa.'
    ],
    exemplos: [
      'A IA analisa um commit e aponta os módulos de maior risco para a regressão desta noite.',
      'Um script de interface falha porque o identificador do botão mudou, e a IA sugere o novo localizador.',
      'A IA monta um resumo em linguagem natural das tendências de defeitos para a reunião semanal.'
    ],
    caso: {
      situacao: 'A suíte de interface de uma loja virtual quebrava a cada ajuste visual e consumia dias de manutenção.',
      decisao: 'O time adotou uma ferramenta com IA para sugerir correções de localizadores, mantendo uma revisão humana de cada mudança e registrando as sugestões aceitas.',
      resultado: 'As falhas por mudanças pequenas caíram e o tempo de manutenção diminuiu, sem perder o controle do que foi alterado.'
    },
    casos: [
      { situacao: 'O pipeline roda toda a regressão a cada commit e leva horas.', problema: 'O feedback é lento e os recursos são caros.', solucao: 'Usar análise de impacto para selecionar os testes das áreas afetadas.', resultado: 'A regressão fica direcionada e mais rápida.' },
      { situacao: 'Há centenas de relatórios de teste a cada ciclo e poucas pessoas para ler.', problema: 'Padrões de falha passam despercebidos.', solucao: 'Usar prompts estruturados para agrupar defeitos parecidos e cruzar com anomalias conhecidas.', resultado: 'A análise fica mais rápida e acionável.' },
      { situacao: 'A gerência quer saber o andamento dos testes sem ler planilhas.', problema: 'Os dados estão espalhados em várias ferramentas.', solucao: 'Gerar métricas e um resumo em linguagem natural a partir dos dados de teste.', resultado: 'A decisão fica mais rápida com um painel claro.' }
    ],
    aprofundamento: [
      'Na automação orientada por palavras-chave, as palavras-chave representam etapas comuns de teste. A IA pode documentar a biblioteca, gerar scripts iniciais, validá-los e expandir a cobertura, e um prompt do sistema pode criar um assistente que depure scripts.',
      'Na seleção de técnicas, o meta prompting costuma gerar o prompt inicial, que pode conter exemplos (poucos disparos) e ser dividido em etapas verificadas (encadeamento). Essa combinação é comum em tarefas de análise de relatórios e detecção de anomalias.'
    ],
    revisao: [
      'Para que serve a análise de impacto apoiada por IA na regressão? Identificar áreas de alto risco para regressão direcionada. Ela examina as mudanças de código para identificar áreas de maior risco. Assim o teste de regressão se concentra onde é mais necessário.',
      'Qual técnica de prompting é mais indicada para tarefas de formato repetitivo ou restrito? Prompting de poucos disparos. Dar exemplos do formato desejado orienta o modelo a repetir o padrão. É o caso do prompting de poucos disparos.',
      'O que fazem os testes autocorretivos e adaptativos apoiados por IA? Ajustam scripts a mudanças pequenas na interface ou na API. Eles ajustam scripts a pequenas mudanças na interface ou na API, evitando falhas desnecessárias. Isso mantém a suíte estável ao longo do tempo.',
      'Como a IA pode apoiar o controle de testes? Dando insights para repriorizar, ajustar cronograma e realocar recursos. Ela fornece insights para redefinir prioridades, ajustar cronogramas e realocar recursos. Isso mantém o esforço em áreas de alta prioridade.',
      'Para que tipo de tarefa o meta prompting é recomendado? Tarefas flexíveis e dinâmicas, como criar prompts para novas tarefas. Ele serve a tarefas flexíveis e dinâmicas, ajudando a criar prompts para novas tarefas. É útil em análises complexas, como relatórios e anomalias.',
      'A suíte de interface de um aplicativo falha a cada ajuste de layout, mesmo sem defeitos reais. Que apoio da IA reduz o problema? Adaptar scripts a mudanças de localizadores, com revisão humana. Testes de interface falham quando localizadores mudam, e a IA pode adaptar os scripts. O resultado deve ser conferido por uma pessoa.',
      'Uma gerente quer que todo relatório diário de regressão siga o mesmo modelo, com seções fixas, gerado pela IA a partir dos resultados. Qual técnica combina melhor com a necessidade? Poucos disparos, com exemplos do relatório desejado. Relatórios com formato específico e repetido se beneficiam de exemplos no prompt. Poucos disparos fixa o formato.',
      'Falso: as técnicas de prompting não podem ser combinadas em um mesmo caso de uso. As técnicas podem ser combinadas: o meta prompting pode gerar um prompt com exemplos que depois é dividido em etapas. Combinar costuma melhorar o resultado.',
      'Atividades de regressão a IA pode apoiar: Análise de impacto e otimização de testes; Relatórios de teste automatizados e insights; Relatórios de defeito com análise de causa raiz. A IA apoia análise de impacto, relatórios e causa raiz. Ela não elimina a necessidade de verificar resultados.',
      'Apoios da IA ao monitoramento e controle de testes: Análise de métricas e tendências para prever riscos; Relatórios de conclusão com lições aprendidas; Painéis dinâmicos e resumos em linguagem natural. A IA ajuda na análise de métricas, em relatórios de conclusão e em painéis com resumos. Não altera sozinha o orçamento do projeto.',
      'Ordem correta (o uso combinado de técnicas descrito no syllabus): Usar meta prompting para criar o prompt inicial; depois Adaptar os exemplos do prompt (poucos disparos); depois Dividir a tarefa em subtarefas verificadas (encadeamento). O meta prompting cria o prompt inicial, que pode conter exemplos e ser refinado. Por fim a tarefa é dividida em etapas verificáveis.',
      'Associação (cada tarefa à técnica de prompting mais adequada): Análise complexa com verificação a cada passo corresponde a Encadeamento de prompts; Gerar cenários Gherkin sempre no mesmo padrão corresponde a Poucos disparos; Criar prompts para uma tarefa nova corresponde a Meta prompting. A técnica se escolhe pela natureza da tarefa: complexa e verificável, repetitiva ou dinâmica. Essa escolha melhora a consistência do resultado.',
      'A análise de impacto identifica áreas de alto risco, e os testes de interface ficam instáveis quando o layout muda. A análise de impacto identifica áreas de alto risco para a regressão. Os testes de interface costumam ficar instáveis com mudanças de layout.',
      'A suíte completa tem 800 testes. A análise de impacto indica que 120 cobrem as áreas afetadas. Que porcentagem da suíte será executada? Resposta: 15. Dividindo 120 por 800 obtemos 0,15, ou 15 por cento da suíte. O restante pode rodar em ciclos menos frequentes.',
      'Qual sigla designa os pipelines de integração e entrega contínuas em que a regressão automatizada roda com alta frequência? CI/CD. CI/CD significa integração e entrega contínuas, e a regressão automatizada nesses pipelines roda com frequência. Esse é o cenário em que a IA ajuda a manter as suítes.',
      'Como um LLM pode apoiar o teste de regressão? Analisando o impacto da mudança e sugerindo testes a repetir. Pode ajudar a analisar o impacto de uma mudança e sugerir os testes a repetir, além de atualizar scripts afetados. O testador valida as sugestões.',
      'Qual informação ajuda o LLM a analisar o impacto de uma mudança? Resumo da mudança, módulos afetados e testes existentes. O resumo da mudança, os módulos afetados e a lista de testes existentes, em prompt claro. Com esses insumos, o modelo propõe quais testes priorizar.',
      'Como o LLM pode ajudar quando a interface muda e os scripts quebram? Sugerindo ajustes nos scripts, que são verificados. Pode sugerir ajustes nos seletores e nos passos, a partir do novo código ou da tela, acelerando a manutenção. Os ajustes precisam ser verificados.',
      'Como o LLM pode apoiar o monitoramento e controle do teste? Resumindo resultados e identificando padrões de falha. Pode resumir resultados de execução, identificar padrões de falha e rascunhar relatórios de progresso. O testador confirma as conclusões.',
      'Qual técnica de prompt favorece tarefas com várias etapas, como analisar, projetar e revisar? Encadeamento de prompts. O encadeamento de prompts divide o trabalho em etapas, permitindo verificação entre elas. É adequado a fluxos de múltiplas fases.',
      'Como o meta prompting ajuda a escolher a técnica de prompt? Pedindo ao LLM que sugira a estrutura do prompt para a tarefa. O testador pede ao LLM sugestões de técnica e estrutura para a tarefa, usando o modelo para melhorar o próprio prompt. Os resultados precisam ser avaliados.',
      'Uma pequena mudança no cálculo de frete exige decidir rapidamente quais dos 800 testes de regressão repetir. Qual uso do LLM tende a ser o mais útil? Fornecer a mudança e os testes e pedir uma lista priorizada para validar. Fornecer a descrição da mudança e os testes existentes, e pedir quais devem ser repetidos com justificativa, ajuda a focar a regressão. O testador valida a lista.',
      'O testador precisa produzir um relatório diário de progresso a partir de logs de execução. Como o LLM pode ajudar sem comprometer a confiabilidade? Rascunhar o resumo e conferir os números na fonte. Pode rascunhar o resumo a partir dos dados da execução, e o testador confere números e conclusões antes de enviar. Números devem vir da fonte, não do modelo.',
      'O time quer padronizar a geração de casos, com formato fixo, e ainda não tem um prompt bom. Que combinação de técnicas é a mais adequada? Meta prompting para criar o prompt e poucos disparos para fixar o formato. Meta prompting para criar um bom prompt e poucos disparos com exemplos do formato produzem resultados consistentes. A avaliação posterior ajusta o prompt.',
      'Apoios do LLM no teste de regressão: Analisar o impacto da mudança; Sugerir testes a repetir; Atualizar scripts afetados. Analisar impacto, sugerir testes e atualizar scripts são apoios. Dispensar a revisão não é.',
      'Apoios do LLM no monitoramento do teste: Resumir resultados de execução; Identificar padrões de falha; Rascunhar relatórios. Resumir execuções, achar padrões de falha e rascunhar relatórios são apoios. Alterar os resultados não é.',
      'Combinações entre técnica de prompt e tarefa são adequadas: Encadeamento para fluxos longos; Poucos disparos para formato específico; Meta prompting para melhorar prompts. Encadeamento para fluxos longos, poucos disparos para formato específico e meta prompting para melhorar prompts. Zero disparo para formato rígido nem sempre basta.',
      'Falso: a lista de testes de regressão sugerida por um LLM dispensa a revisão do testador. O testador deve validar a lista, pois o modelo pode omitir testes relevantes ou incluir irrelevantes. A decisão é humana.',
      'Ordem correta (o uso do llm na seleção de testes de regressão): Descrever a mudança realizada; depois Fornecer a lista de testes existentes; depois Pedir a lista priorizada; depois Validar e executar os testes escolhidos. Descreve-se a mudança, fornece-se a lista de testes, pede-se a priorização e o testador valida antes de executar. A validação fecha o processo.',
      'Associação (cada tarefa à técnica de prompt mais adequada): Fluxo em várias etapas corresponde a Encadeamento de prompts; Formato específico de saída corresponde a Poucos disparos; Melhorar o próprio prompt corresponde a Meta prompting. Cada tarefa se beneficia de uma técnica diferente.',
      'O teste de regressão verifica efeitos colaterais, e o LLM pode apoiar a análise de impacto. O teste de regressão verifica efeitos colaterais. O LLM pode apoiar a análise de impacto.',
      'A suíte de regressão tem 800 testes. A análise de impacto, validada pelo testador, indica repetir 15% deles. Quantos testes serão repetidos? Resposta: 120. Calcula-se 15% de 800, ou seja, 0,15 x 800. Resultam 120 testes.',
      'Como se chama o teste que verifica se uma mudança causou efeitos colaterais em áreas já funcionais? regressão. É o teste de regressão. É forte candidato à automação.',
      'Como se chama a técnica de usar o LLM para ajudar a criar ou melhorar prompts? meta prompting. É o meta prompting. O resultado deve ser avaliado.'
    ],
    dicas: [
      'Reconheça a técnica pelo problema: precisão por etapas é encadeamento; formato repetitivo é poucos disparos; criar prompts novos é meta prompting.',
      'Em perguntas de regressão, procure palavras como análise de impacto, autocorreção, instabilidade e relatórios.',
      'Lembre que qualquer saída da IA precisa de verificação proporcional ao risco.'
    ],
    pratique: { texto: 'Descreva uma tarefa de teste do seu trabalho e escolha a técnica (ou a combinação) que usaria, justificando em uma frase. Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'genai'; })[0], 2, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaGenaiG05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

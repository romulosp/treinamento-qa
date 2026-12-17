(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('genai', 'g10');

  b.unica('pontos', 'Shadow AI', 'f', 'GenAI-5.1.1', 'K1', 'O que é Shadow AI?',
    'Shadow AI é o uso de ferramentas de IA sem aprovação ou supervisão formal da organização. Ela cria riscos de segurança, conformidade e propriedade intelectual.',
    [['Uso de ferramentas de IA sem aprovação ou supervisão da organização', 'É a definição.'], ['Um modelo treinado só à noite', 'Não é isso.'], ['Um tipo de banco vetorial', 'Não é isso.'], ['Uma norma ISO', 'Não é uma norma.']])
  .unica('pontos', 'Fases de adoção', 'f', 'GenAI-5.1.4', 'K1', 'Qual é a primeira fase da adoção da IA generativa em uma organização de teste?',
    'A primeira fase é a descoberta, voltada à conscientização e ao desenvolvimento de capacidades. Depois vêm a iniciação e definição de uso e, por fim, a utilização e iteração.',
    [['Descoberta', 'É a primeira fase.'], ['Utilização e iteração', 'É a última fase.'], ['Iniciação e definição de uso', 'É a segunda fase.'], ['Desativação', 'Não é uma fase citada.']])
  .unica('oque', 'Critério de seleção', 'm', 'GenAI-5.1.3', 'K2', 'Qual é um critério para selecionar LLMs ou SLMs para tarefas de teste?',
    'O syllabus cita desempenho do modelo, potencial de ajuste fino, custo recorrente e comunidade e suporte. Cor da logomarca não é critério.',
    [['Custo recorrente de uso', 'É um dos critérios.'], ['Cor da logomarca do fornecedor', 'Não é critério técnico.'], ['Número de funcionários do fornecedor', 'Não é critério citado.'], ['Nome do modelo', 'Não é critério.']])
  .unica('oque', 'Habilidade essencial', 'm', 'GenAI-5.2.1', 'K2', 'Qual é uma habilidade essencial para trabalhar com IA generativa em teste?',
    'Os testadores precisam dominar a engenharia de prompts e avaliar o testware gerado por IA. Isso combina conhecimento de teste com habilidades de IA.',
    [['Avaliar o testware gerado por IA e refinar prompts', 'Combina teste e IA.'], ['Memorizar o código do modelo', 'Não é exigido.'], ['Substituir toda a análise humana', 'Não é o objetivo.'], ['Evitar qualquer treinamento', 'Treinamento é necessário.']])
  .unica('oque', 'Padrão de prompt', 'm', 'GenAI-5.2.2', 'K1', 'O que é um padrão de prompt?',
    'Um padrão de prompt é um modelo reutilizável para criar prompts eficazes e resultados consistentes. Bibliotecas de padrões são compartilhadas nas comunidades de prática.',
    [['Um modelo reutilizável para criar prompts eficazes', 'É a definição.'], ['Uma norma de segurança', 'Não é isso.'], ['Uma métrica de acurácia', 'Não é isso.'], ['Um tipo de modelo de linguagem', 'Não é isso.']])
  .cenario('casos', 'Estratégia de adoção', 'd', 'GenAI-5.1.2', 'K2', 'Que aspecto da estratégia está faltando?',
    'Uma estratégia deve incluir diretrizes de uso, com regras para dados confidenciais, transparência e revisão do testware gerado. Sem isso, o uso fica desordenado e arriscado.',
    'Uma empresa comprou licenças de IA para toda a equipe de teste, mas não definiu regras sobre que dados podem ser enviados nem exige revisão do que a IA gera.',
    [['Diretrizes de processo com regras de dados, transparência e portas de qualidade', 'Fecha a lacuna da estratégia.'], ['Mais licenças para a mesma equipe', 'Não resolve a falta de regras.'], ['Remover o treinamento', 'Agrava o problema.'], ['Proibir qualquer registro de uso', 'Reduz a transparência.']])
  .cenario('exemplos', 'Casos em fases diferentes', 'd', 'GenAI-5.1.4', 'K2', 'O que isso mostra sobre as fases da adoção?',
    'As fases podem ser executadas em paralelo para casos de uso diferentes. Um caso pode estar em utilização e iteração enquanto outro ainda está na descoberta.',
    'Uma organização já usa IA de forma consolidada para analisar relatórios de teste, mas ainda está experimentando IA para automação de testes.',
    [['As fases podem ocorrer em paralelo para casos de uso diferentes', 'É o que o syllabus afirma.'], ['As fases são sempre idênticas para todos os casos', 'Não é verdade.'], ['A adoção só ocorre após a aposentadoria da equipe', 'Não faz sentido.'], ['A organização está violando o syllabus', 'Não está.']])
  .vf('pontos', 'Papel do testador', 'd', 'GenAI-5.2.3', 'K1', 'Verdadeiro ou falso: com a IA generativa, o testador deixa de precisar conhecer técnicas de teste.',
    'Os testadores evoluem para especialistas em testes assistidos por IA, combinando a experiência em técnicas com a capacidade de orientar e verificar o testware gerado. A competência tradicional continua indispensável.',
    false, 'Seria verdade se a IA fosse sempre correta, mas é preciso verificar seus resultados.', 'O syllabus diz que os testadores combinam experiência em técnicas com habilidades para verificar o testware gerado.')
  .multi('pontos', 'Riscos da Shadow AI', 'd', 'GenAI-5.1.1', 'K1', 'Quais são riscos da Shadow AI?',
    'Os riscos são pontos fracos de segurança e privacidade, problemas de conformidade e propriedade intelectual incerta. Redução de custos não é um risco.',
    [['Vazamentos por ferramentas pessoais sem segurança robusta', 'Segurança e privacidade.'], ['Não conformidade com padrões e regulamentos', 'Conformidade.'], ['Disputas de propriedade intelectual por licenças pouco claras', 'Propriedade intelectual.']],
    [['Redução automática de todos os custos', 'Não é um risco.'], ['Aumento garantido da qualidade', 'Não é um risco.']])
  .multi('pontos', 'Mudança nos papéis', 'd', 'GenAI-5.2.3', 'K1', 'Quais mudanças ocorrem nos papéis ao adotar a IA generativa?',
    'Testadores passam a revisar a saída da IA e manter bibliotecas de prompts, e gerentes passam a definir estratégia e governança de IA. As competências tradicionais continuam importantes.',
    [['Testadores revisam saídas da IA e refinam prompts', 'Novas tarefas.'], ['Testadores mantêm bibliotecas de prompts específicas de teste', 'Novas tarefas.'], ['Gerentes passam a tratar estratégia, risco e governança de IA', 'Novas responsabilidades.']],
    [['Gerentes deixam de coordenar qualquer atividade', 'Não é o caso.'], ['Testadores deixam de verificar o testware', 'Verificar é essencial.']])
  .ordenar('veja', 'Fases de adoção', 'd', 'GenAI-5.1.4', 'K1', 'Ordene as fases da adoção da IA generativa em uma organização de teste.',
    'A adoção começa pela conscientização, passa pela priorização de casos de uso e termina na integração com medição contínua. Essa ordem orienta o roteiro.',
    [['Descoberta', 'Conscientização e primeiras experiências.'], ['Iniciação e definição de uso', 'Prioriza casos de uso e infraestrutura.'], ['Utilização e iteração', 'Integra e monitora continuamente.']])
  .associar('pontos', 'Critérios de seleção', 'd', 'GenAI-5.1.3', 'K2', 'Associe cada critério de seleção de modelos à sua descrição.',
    'Cada critério olha uma dimensão: resultado, adaptação, custo e apoio. Considerar todos evita escolhas apenas pela fama do modelo.',
    [['Desempenho do modelo', 'Avaliar as tarefas visadas com métricas da organização', 'Compara com padrões de referência.'], ['Potencial de ajuste fino', 'Avaliar se vale ajustar com dados do domínio', 'Pode aumentar a acurácia.'], ['Custo recorrente', 'Considerar licenças e despesas operacionais', 'Precisa caber no orçamento.']], ['Cor da interface'])
  .lacunas('quando', 'Fases e papéis', 'd', 'GenAI-5.2.2', 'K1', 'Complete a frase.',
    'As comunidades de prática compartilham bibliotecas de padrões de prompt. Isso apoia a melhoria contínua.',
    'As comunidades de {1} compartilham bibliotecas de padrões de {2}.',
    [['prática', 'Reúnem as pessoas para compartilhar.'], ['prompt', 'São os modelos de prompts.']], ['prática', 'prompt', 'carga', 'rede'])
  .numerica('casos', 'Custo mensal', 'd', 'GenAI-5.1.3', 'K3', 'Uma tarefa de teste usa 50 mil tokens por dia e o preço é 2 dólares por milhão de tokens. Quantos dólares custam 30 dias de uso?',
    'Em 30 dias são 1,5 milhão de tokens, ou seja, 50 mil vezes 30. Multiplicando 1,5 por 2 dólares, o custo é de 3 dólares.',
    3, 0, 'dólares', ['50000 x 30 = 1500000 tokens.', '1,5 x 2 = 3 dólares.'])
  .curta('oque', 'Uso não autorizado', 'd', 'GenAI-5.1.1', 'K1', 'Como se chama o uso de ferramentas de IA generativa sem aprovação ou supervisão da organização?',
    'Esse uso é chamado de Shadow AI. Ele traz riscos de segurança, conformidade e propriedade intelectual.',
    ['Shadow AI', 'shadow ai', 'IA sombra', 'ia na sombra'], 'É a Shadow AI.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoGenaiG10 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

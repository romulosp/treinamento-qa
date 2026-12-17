(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaGenai', './estrutura');

  var M = {
    id: 'g10', titulo: 'Adoção da IA generativa e gestão da mudança', tipo: 'padrao',
    roteiro: 'Um mapa de estrada mostra três fases: descoberta, iniciação e definição de uso, e utilização e iteração, com um sinal de alerta sobre uma bifurcação chamada Shadow AI. Abaixo, a equipe de teste muda de papel: testadores viram especialistas em testes assistidos por IA e gerentes passam a coordenar equipes mistas de pessoas e agentes.',
    oque: [
      'Shadow AI é o uso de ferramentas de IA sem aprovação ou supervisão da organização. Ela traz riscos de segurança da informação e privacidade, de conformidade com normas e regulamentos e de propriedade intelectual incerta, quando as licenças são pouco claras.',
      'Uma estratégia de IA generativa em teste define objetivos mensuráveis (produtividade, ciclos mais curtos, qualidade), seleciona os modelos certos, cuida da qualidade dos dados de entrada, treina as pessoas, mede a eficácia (métricas da seção 2.3) e estabelece diretrizes de uso, com regras para dados confidenciais, transparência sobre o que foi gerado por IA e portas de qualidade com revisão do testware gerado. Na escolha de LLMs e SLMs avaliam-se desempenho do modelo, potencial de ajuste fino, custo recorrente e comunidade e suporte.',
      'A adoção tem três fases: descoberta (conscientização e primeiros usos), iniciação e definição de uso (casos de uso priorizados e infraestrutura) e utilização e iteração (integração plena, monitoramento e medição). A gestão da mudança exige novas habilidades, formação prática das equipes (prompts, padrões de prompt, comunidades de prática) e a evolução dos papéis: testadores revisam e refinam a saída da IA e mantêm bibliotecas de prompts, e gerentes definem estratégia, risco e governança de IA.'
    ],
    analogia: [
      'Adotar IA numa equipe é como introduzir uma ferramenta elétrica numa oficina de marcenaria. Se cada pessoa traz a sua serra sem avisar, há acidentes e ninguém sabe o que foi usado (Shadow AI). Com um plano, treinamento e regras, a oficina produz mais e com segurança.',
      'As três fases são como aprender a nadar: primeiro você entra na parte rasa para conhecer a água (descoberta), depois escolhe os estilos que vai praticar (iniciação) e por fim nada com regularidade e mede seus tempos (utilização e iteração).'
    ],
    veja: ['Na animação, um mapa de três estações avança em paralelo para dois casos de uso: a análise de relatórios de teste já está na terceira estação, enquanto a automação ainda está na primeira. Uma nuvem com a pergunta "vou perder meu emprego?" aparece e é respondida com treinamento e novos papéis.'],
    quando: [
      'Use este conteúdo ao propor ou avaliar a adoção de IA em uma equipe, ao escolher modelos, ao desenhar treinamento e ao revisar papéis e responsabilidades.',
      'Ele também ajuda a conduzir conversas difíceis, como o medo de perder o emprego, e a lidar com o uso informal de ferramentas não aprovadas.'
    ],
    pontos: [
      'Shadow AI: uso de IA não aprovada; riscos de segurança e privacidade, de conformidade e de propriedade intelectual incerta.',
      'Estratégia: objetivos mensuráveis, seleção de LLMs, qualidade de dados, treinamento, métricas e diretrizes (dados confidenciais, transparência, portas de qualidade).',
      'Critérios de seleção de LLMs/SLMs: desempenho do modelo, potencial de ajuste fino, custo recorrente e comunidade e suporte.',
      'Fases da adoção: descoberta, iniciação e definição de uso, utilização e iteração; podem ocorrer em paralelo para casos de uso diferentes.',
      'Habilidades essenciais: engenharia de prompts, janelas de contexto, revisão do testware gerado, riscos e mitigações, higienização de dados e consciência ambiental.',
      'Formação: prática com vários modelos, caminhos de aprendizagem, aprendizado entre pares, padrões de prompt e comunidades de prática.',
      'Papéis: testadores viram especialistas em testes assistidos por IA; gerentes criam estratégia e governança de IA e coordenam equipes híbridas.',
      'Resposta organizacional à Shadow AI (por exemplo, testadores colando dados de clientes num chatbot público): definir uma política de uso, oferecer ferramentas aprovadas e orientar a equipe. Riscos também descritos como vazamento de dados, falta de governança e resultados não verificados.',
      'Boa prática de adoção: começar com um piloto de escopo limitado, medir resultados e riscos e só então ampliar. A mesma progressão aparece descrita como conscientização e treinamento, experimentação controlada, projetos-piloto com métricas e implantação ampla com governança.',
      'Critérios práticos para escolher uma ferramenta com IA: segurança e privacidade dos dados, qualidade das saídas (precisão e utilidade), custo total (licenças, uso e integração) e integração ao processo existente. Popularidade sozinha não é critério.',
      'Habilidades para bons prompts: clareza nas instruções, conhecimento do domínio, iteração a partir dos resultados e pensamento crítico para avaliar e verificar as saídas.'
    ],
    armadilhas: [
      'Achar que Shadow AI é só um problema técnico: é também de conformidade e de propriedade intelectual.',
      'Achar que basta comprar a ferramenta: sem estratégia, treinamento e diretrizes, a adoção falha.',
      'Escolher o modelo só pelo desempenho, ignorando custo recorrente, potencial de ajuste fino e suporte.',
      'Achar que as fases são sequenciais para toda a organização: casos de uso diferentes podem estar em fases diferentes.',
      'Ignorar o medo de perda de emprego, que afeta a adoção e o moral da equipe.',
      'Compare o custo total com o ganho esperado, não só o preço da licença: uma licença barata com alto custo por uso pode sair mais cara que uma licença cara com uso incluso.',
      'O julgamento humano continua essencial: com IA, o trabalho do testador tem mais revisão, validação e orientação das saídas, com foco em risco, mas ele não deixa de precisar de técnicas de teste.'
    ],
    exemplos: [
      'Uma empresa publica uma política: que dados podem ir à IA, quem aprova ferramentas e como marcar o que foi gerado por IA.',
      'Um grupo de teste mantém uma biblioteca de padrões de prompt e se reúne todo mês para compartilhar o que funcionou.',
      'Uma gerente passa a acompanhar riscos de IA e a combinar o trabalho de pessoas com o de agentes de teste.'
    ],
    caso: {
      situacao: 'Vários testadores usavam, por conta própria, chatbots pessoais para gerar casos, colando trechos de requisitos confidenciais.',
      decisao: 'A gerência reconheceu o risco de Shadow AI, definiu uma estratégia com objetivos mensuráveis, aprovou ferramentas, publicou diretrizes e treinou a equipe.',
      resultado: 'O uso passou a ser transparente e seguro, e a equipe ganhou produtividade com portas de qualidade para o testware gerado.'
    },
    casos: [
      { situacao: 'A equipe descobre que alguém usa uma ferramenta de IA de licença pouco clara.', problema: 'Há risco de propriedade intelectual e de vazamento.', solucao: 'Criar uma lista de ferramentas aprovadas e uma política de uso.', resultado: 'O risco diminui e as pessoas sabem o que podem usar.' },
      { situacao: 'Há três modelos candidatos e o orçamento é limitado.', problema: 'A escolha só pelo desempenho pode estourar o custo.', solucao: 'Comparar desempenho, ajuste fino, custo recorrente e suporte da comunidade.', resultado: 'O modelo escolhido cabe no orçamento e atende às tarefas.' },
      { situacao: 'Os testadores temem ser substituídos pela IA.', problema: 'O medo reduz a adesão e o moral.', solucao: 'Explicar os novos papéis, oferecer treinamento e criar comunidades de prática.', resultado: 'A equipe passa a ver a IA como apoio e desenvolve novas habilidades.' }
    ],
    aprofundamento: [
      'Um padrão de prompt é um modelo reutilizável para criar prompts eficazes e resultados consistentes. As equipes progridem de prompts básicos para prompts específicos de teste e compartilham bibliotecas e lições aprendidas em reuniões regulares das comunidades internas de prática.',
      'Com a IA, o testador deixa de ser apenas especialista em projetar e executar testes e passa a combinar sua experiência em técnicas com a capacidade de orientar e verificar o testware gerado. Os gerentes, além de liderar pessoas, coordenam agentes de teste e mantêm o equilíbrio entre recursos humanos e de IA, preservando as competências tradicionais de teste e a alfabetização em IA.',
      'Contas de custo: 50 mil tokens por dia em 30 dias são 1,5 milhão; a 2 dólares por milhão, custam 3 dólares. 30 usuários a R$ 50 (R$ 1.500) mais R$ 400 de uso somam R$ 1.900 por mês.'
    ],
    revisao: [
      'O que é Shadow AI? Uso de ferramentas de IA sem aprovação ou supervisão da organização. Shadow AI é o uso de ferramentas de IA sem aprovação ou supervisão formal da organização. Ela cria riscos de segurança, conformidade e propriedade intelectual.',
      'Qual é a primeira fase da adoção da IA generativa em uma organização de teste? Descoberta. A primeira fase é a descoberta, voltada à conscientização e ao desenvolvimento de capacidades. Depois vêm a iniciação e definição de uso e, por fim, a utilização e iteração.',
      'Qual é um critério para selecionar LLMs ou SLMs para tarefas de teste? Custo recorrente de uso. O syllabus cita desempenho do modelo, potencial de ajuste fino, custo recorrente e comunidade e suporte. Cor da logomarca não é critério.',
      'Qual é uma habilidade essencial para trabalhar com IA generativa em teste? Avaliar o testware gerado por IA e refinar prompts. Os testadores precisam dominar a engenharia de prompts e avaliar o testware gerado por IA. Isso combina conhecimento de teste com habilidades de IA.',
      'O que é um padrão de prompt? Um modelo reutilizável para criar prompts eficazes. Um padrão de prompt é um modelo reutilizável para criar prompts eficazes e resultados consistentes. Bibliotecas de padrões são compartilhadas nas comunidades de prática.',
      'Uma empresa comprou licenças de IA para toda a equipe de teste, mas não definiu regras sobre que dados podem ser enviados nem exige revisão do que a IA gera. Que aspecto da estratégia está faltando? Diretrizes de processo com regras de dados, transparência e portas de qualidade. Uma estratégia deve incluir diretrizes de uso, com regras para dados confidenciais, transparência e revisão do testware gerado. Sem isso, o uso fica desordenado e arriscado.',
      'Uma organização já usa IA de forma consolidada para analisar relatórios de teste, mas ainda está experimentando IA para automação de testes. O que isso mostra sobre as fases da adoção? As fases podem ocorrer em paralelo para casos de uso diferentes. As fases podem ser executadas em paralelo para casos de uso diferentes. Um caso pode estar em utilização e iteração enquanto outro ainda está na descoberta.',
      'Falso: com a IA generativa, o testador deixa de precisar conhecer técnicas de teste. Os testadores evoluem para especialistas em testes assistidos por IA, combinando a experiência em técnicas com a capacidade de orientar e verificar o testware gerado. A competência tradicional continua indispensável.',
      'Riscos da Shadow AI: Vazamentos por ferramentas pessoais sem segurança robusta; Não conformidade com padrões e regulamentos; Disputas de propriedade intelectual por licenças pouco claras. Os riscos são pontos fracos de segurança e privacidade, problemas de conformidade e propriedade intelectual incerta. Redução de custos não é um risco.',
      'Mudanças ocorrem nos papéis ao adotar a IA generativa: Testadores revisam saídas da IA e refinam prompts; Testadores mantêm bibliotecas de prompts específicas de teste; Gerentes passam a tratar estratégia, risco e governança de IA. Testadores passam a revisar a saída da IA e manter bibliotecas de prompts, e gerentes passam a definir estratégia e governança de IA. As competências tradicionais continuam importantes.',
      'Ordem correta (as fases da adoção da ia generativa em uma organização de teste): Descoberta; depois Iniciação e definição de uso; depois Utilização e iteração. A adoção começa pela conscientização, passa pela priorização de casos de uso e termina na integração com medição contínua. Essa ordem orienta o roteiro.',
      'Associação (cada critério de seleção de modelos à sua descrição): Desempenho do modelo corresponde a Avaliar as tarefas visadas com métricas da organização; Potencial de ajuste fino corresponde a Avaliar se vale ajustar com dados do domínio; Custo recorrente corresponde a Considerar licenças e despesas operacionais. Cada critério olha uma dimensão: resultado, adaptação, custo e apoio. Considerar todos evita escolhas apenas pela fama do modelo.',
      'As comunidades de prática compartilham bibliotecas de padrões de prompt. As comunidades de prática compartilham bibliotecas de padrões de prompt. Isso apoia a melhoria contínua.',
      'Uma tarefa de teste usa 50 mil tokens por dia e o preço é 2 dólares por milhão de tokens. Quantos dólares custam 30 dias de uso? Resposta: 3. Em 30 dias são 1,5 milhão de tokens, ou seja, 50 mil vezes 30. Multiplicando 1,5 por 2 dólares, o custo é de 3 dólares.',
      'Como se chama o uso de ferramentas de IA generativa sem aprovação ou supervisão da organização? Shadow AI. Esse uso é chamado de Shadow AI. Ele traz riscos de segurança, conformidade e propriedade intelectual.',
      'Qual é o significado de Shadow AI nas organizações? Uso de IA sem aprovação ou conhecimento da organização. É o uso de ferramentas de IA por pessoas da organização sem aprovação ou conhecimento da área responsável. Gera riscos de segurança e privacidade.',
      'Qual é uma boa prática para adotar IA generativa em teste? Começar com piloto limitado, medir e depois ampliar. Começar com um piloto de escopo limitado, medir resultados e riscos e só então ampliar. Adoção ampla sem avaliação multiplica falhas.',
      'Quais critérios ajudam a escolher uma ferramenta com IA generativa? Segurança, qualidade, custo e integração. Segurança e privacidade dos dados, qualidade das saídas, custo e integração com o processo existente. A popularidade sozinha não basta.',
      'Qual sequência descreve fases de adoção da IA generativa em uma organização? Conscientização, experimentação, piloto e implantação com governança. Costuma-se avançar de conscientização e experimentação para pilotos e depois para implantação ampla com governança. Cada fase gera aprendizado.',
      'Qual habilidade é essencial ao testador que usa IA generativa? Pensamento crítico para avaliar as saídas. O pensamento crítico para avaliar e verificar as saídas, junto com boa formulação de prompts. Confiar sem avaliar é um risco.',
      'Perceberam que vários testadores colam dados de clientes em um chatbot público, sem aprovação. Qual é a resposta mais adequada da organização? Definir política, oferecer ferramentas aprovadas e orientar a equipe. Estabelecer políticas claras, oferecer ferramentas aprovadas e orientar as pessoas, em vez de apenas proibir. Assim se reduz o uso escondido.',
      'A equipe compara duas ferramentas, uma com licença barata e alto custo por uso, e outra com licença cara e uso incluso. Qual critério deve entrar na decisão? Comparar o custo total com o ganho esperado. O custo total deve considerar licenças, uso por token, integração e treinamento, comparado ao ganho esperado. A decisão não deve se basear só no preço da licença.',
      'A equipe adotou IA generativa para rascunhar casos e scripts, e os testadores perguntam como seu trabalho será afetado. Como o papel do testador tende a mudar? Mais revisão, validação e orientação das saídas, com foco em risco. O testador passa a revisar, validar e orientar saídas de IA, com foco em risco e qualidade, enquanto a IA assume tarefas repetitivas. O julgamento humano permanece.',
      'Riscos o uso de Shadow AI pode trazer: Vazamento de dados; Falta de governança; Resultados não verificados. Vazamento de dados, falta de governança e resultados não verificados são riscos. Redução de risco não é.',
      'Critérios entram na seleção de ferramentas de IA: Segurança dos dados; Qualidade das saídas; Custo total. Segurança dos dados, qualidade das saídas e custo são critérios. A cor da tela inicial não é.',
      'Habilidades ajudam a elaborar bons prompts: Clareza nas instruções; Conhecimento do domínio; Iteração a partir dos resultados. Clareza, conhecimento do domínio e iteração a partir dos resultados ajudam. Ignorar o feedback não ajuda.',
      'Falso: com IA generativa, o julgamento humano deixa de ser necessário no teste. O julgamento humano continua essencial para validar saídas, avaliar riscos e decidir. A IA apoia, não substitui.',
      'Ordem correta (as fases de adoção da ia generativa): Conscientização e treinamento; depois Experimentação controlada; depois Projetos-piloto com métricas; depois Implantação ampla com governança. Começa-se com conscientização, passa-se à experimentação, aos pilotos e então à implantação com governança. Cada fase informa a seguinte.',
      'Associação (cada critério à sua preocupação): Segurança corresponde a Proteger dados e acessos; Qualidade das saídas corresponde a Precisão e utilidade dos resultados; Custo corresponde a Licenças, uso e integração. Cada critério de seleção trata de uma preocupação distinta.',
      'A Shadow AI é o uso de IA sem aprovação, o que traz riscos de segurança. A Shadow AI é o uso de IA sem aprovação. Ela traz riscos de segurança.',
      'Uma ferramenta custa R$ 50 por usuário por mês e será usada por 30 pessoas, mais R$ 400 mensais de uso. Qual é o custo mensal total, em reais? Resposta: 1900. Multiplicam-se 30 usuários por R$ 50, que dá R$ 1.500. Somados ao uso de R$ 400, o total é R$ 1.900.',
      'Como se chama o uso de ferramentas de IA sem conhecimento ou aprovação da organização? Responda em inglês. Shadow AI. É a Shadow AI. Gera riscos de segurança e governança.'
    ],
    dicas: [
      'Decore as três fases pela ordem e uma ação de cada: treinar e experimentar, priorizar casos de uso e infraestrutura, integrar e medir.',
      'Nos riscos da Shadow AI, lembre as três palavras: segurança e privacidade, conformidade e propriedade intelectual.',
      'Questões de papéis pedem: testador vira especialista em testes assistidos por IA; gerente cuida de estratégia, risco e governança de IA e de equipes híbridas.'
    ],
    pratique: { texto: 'Escreva cinco regras para uma política de uso de IA na sua equipe (dados, ferramentas aprovadas, transparência, revisão e treinamento). Depois faça o teste do módulo e conclua a trilha.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'genai'; })[0], 5, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaGenaiG10 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

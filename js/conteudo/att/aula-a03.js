(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAtt', './estrutura');

  var M = {
    id: 'a03', titulo: 'Teste baseado em experiência e qualidade do código', tipo: 'padrao',
    roteiro: 'Uma tabela de risco em três linhas (alto, médio e baixo) acende células que recomendam automação, teste exploratório ou caixa-preta. Depois uma carta de teste de 90 minutos entra em ação com um relógio, e no fim um código desorganizado é arrumado por refatoração enquanto uma ferramenta de análise estática marca pontos de dívida técnica.',
    oque: [
      'Em projetos ágeis, o equilíbrio entre testes automatizados, testes exploratórios e testes manuais de caixa-preta depende do risco e das características do projeto. Uma tabela de combinação indica para cada nível de risco o grau de recomendação: altamente recomendado, recomendado, indiferente, não recomendado ou não usar. Em sistemas de missão ou segurança crítica a ênfase em automação e caixa-preta é maior; em sistemas não críticos, o exploratório ganha peso.',
      'Cartas de teste orientam sessões exploratórias de 60 a 120 minutos. Para criá-las, analisam-se épicos e histórias: quem são os usuários, qual é a funcionalidade principal, quais ações o usuário pode executar e se o objetivo é satisfeito quando o recurso termina. As descobertas (defeitos, ideias, perguntas e melhorias) são documentadas e resumidas numa reunião de balanço.',
      'Refatoração limpa e simplifica código e casos de teste sem mudar o comportamento. As etapas são identificação, análise, refatoração, execução e avaliação. Revisões de código (por pessoas) e análise estática (por ferramenta) ajudam a achar defeitos e a gerenciar o débito técnico, que é o esforço extra futuro causado por soluções inferiores escolhidas agora.'
    ],
    analogia: [
      'A tabela de risco é como escolher o equipamento de segurança de uma obra: quanto maior o risco, mais proteção e mais inspeções combinadas. A carta de teste é como uma missão de exploração com tempo limitado: você leva um objetivo, explora, anota e volta com um relato.',
      'A refatoração é arrumar o armário sem mudar o que existe nele: tudo continua lá, só que mais fácil de achar. O débito técnico é como um empréstimo: o atalho de hoje cobra juros em esforço no futuro.'
    ],
    veja: ['Na animação, uma carta "explorar o fluxo de recuperação de senha" abre uma sessão de 90 minutos. Um bloco de notas coleta defeitos, perguntas e ideias, e ao final a reunião de balanço resume cobertura e achados. No código, a ferramenta de análise estática marca uma função complexa que vai para o backlog como dívida.'],
    quando: [
      'Use a tabela de combinação ao planejar a estratégia de teste de uma iteração ou release, conforme o risco de cada funcionalidade. Use cartas de teste para explorar histórias novas e áreas com defeitos agrupados.',
      'Use refatoração de testes quando a funcionalidade evolui e os casos antigos ficam desatualizados, e use revisões e análise estática a cada integração, planejando tempo para elas na iteração.'
    ],
    pontos: [
      'O equilíbrio entre automação, exploratório e caixa-preta depende do nível de risco e das características do projeto; a tabela é um exemplo adaptável.',
      'Em sistemas de missão crítica ou segurança crítica, risco alto pede automação e caixa-preta altamente recomendadas; em sistemas não críticos, o exploratório é altamente recomendado em todos os níveis.',
      'Carta de teste: granularidade nem pequena demais nem grande demais, cabendo em 60 a 120 minutos.',
      'Ao criar cartas, considerar usuários, funcionalidade principal, ações possíveis e se o objetivo da história é satisfeito.',
      'Documentar descobertas: defeitos, ideias, perguntas e sugestões; resumir na reunião de balanço.',
      'Refatoração: identificação, análise, refatoração, execução e avaliação; não deve mudar o resultado da execução dos testes.',
      'Débito técnico: esforço extra futuro por soluções inferiores; revisões de código e análise estática ajudam a identificá-lo e gerenciá-lo.',
      'Revisão de código é feita por pessoas; análise estática é feita por ferramentas e não executa o código.',
      'Teste exploratório baseado em sessão: tempo definido (uma a duas horas), carta de teste com a missão e o foco, notas dos achados e debriefing. Fluxo: definir a carta, explorar tomando notas, fazer o debriefing e decidir novas sessões.',
      'A carta de teste (test charter) define missão, área a explorar e tempo, podendo trazer riscos e ideias, mas não prescreve passos. Boa carta tem foco claro, por exemplo: explorar o fluxo de pagamento com cartões recusados, em até 60 minutos.',
      'Papel do exploratório no ágil: a automação cobre o que é repetitivo e estável, e a exploração investiga o que é novo, arriscado ou inesperado, achando problemas que scripts não preveem. É especialmente valioso com pouca documentação, tempo curto ou riscos a investigar.',
      'Refatoração segura: garantir testes que protejam o comportamento, fazer uma pequena mudança, executar os testes e repetir. Código legado sem testes (por exemplo, função de 400 linhas) pede primeiro testes de caracterização, que registram o comportamento atual, e depois refatoração em passos pequenos.',
      'Testes automatizados dão a rede de segurança da refatoração: mostram rápido se o comportamento mudou. Resultados esperados: código mais legível, manutenção mais simples e menos risco de defeitos futuros.'
    ],
    armadilhas: [
      'Achar que a tabela de combinação é uma regra fixa: ela é um exemplo a adaptar ao projeto.',
      'Fazer cartas de teste grandes demais para uma sessão de 60 a 120 minutos ou pequenas demais para explorar.',
      'Achar que refatoração muda o comportamento observável: ela não deve alterar o resultado dos testes.',
      'Achar que testadores precisam programar bem para participar de revisões: precisam entender a linguagem, não ter grande habilidade de codificação.',
      'Achar que análise estática executa o código: ela o examina sem executá-lo.',
      'Quanto maior o risco, mais o exploratório vira complemento de testes formais e documentados (por exemplo, bomba de infusão médica). Em sistema de baixo risco e prazo curto (landing page), sessões exploratórias com carta podem ser a abordagem principal.',
      'Sessão sem notas e sem debriefing perde os achados: fica impossível reproduzir problemas e orientar as próximas sessões.',
      'Análise estática aponta violações de padrão, complexidade excessiva e possíveis defeitos como variáveis não usadas, mas não aponta lentidão em produção, que pede teste dinâmico. Revisões não substituem testes dinâmicos.',
      'Na revisão de código o testador técnico observa testabilidade, testes ausentes e casos extremos não tratados (por exemplo, mudança de regra de desconto sem novos testes), além de defeitos.'
    ],
    exemplos: [
      'Num sistema de segurança crítica, uma funcionalidade de risco alto recebe automação e caixa-preta, com sessões exploratórias complementares.',
      'Uma carta diz: "Explorar o cadastro de cliente com dados internacionais para achar problemas de validação".',
      'A ferramenta de análise estática da integração contínua aponta alta complexidade num módulo, e a equipe cria uma tarefa de refatoração no backlog.'
    ],
    caso: {
      situacao: 'Uma equipe tinha uma regressão automatizada grande, mas defeitos escapavam em fluxos novos e o código de teste estava cada vez mais difícil de manter.',
      decisao: 'Adotou sessões exploratórias guiadas por cartas nas histórias novas, refatorou testes duplicados e passou a revisar código com os testadores e rodar análise estática na integração.',
      resultado: 'Os defeitos de fluxos novos foram achados cedo, a suíte ficou menor e mais clara e o débito técnico passou a ser visível no backlog.'
    },
    casos: [
      { situacao: 'Uma funcionalidade de baixo risco aparece num sistema não crítico.', problema: 'Gastar muita automação nela seria desperdício.', solucao: 'Priorizar teste exploratório, que é altamente recomendado no risco baixo desse contexto.', resultado: 'O esforço vai para onde mais agrega.' },
      { situacao: 'Uma carta de teste tem 15 funcionalidades.', problema: 'A sessão não cabe em 60 a 120 minutos.', solucao: 'Dividir em cartas menores, cada uma com um foco claro.', resultado: 'As sessões ficam executáveis e comparáveis.' },
      { situacao: 'Os testes de regressão duplicaram a mesma lógica em dezenas de casos.', problema: 'Cada mudança exige ajustes em vários lugares.', solucao: 'Refatorar os testes sem mudar seu comportamento e reexecutar para avaliar.', resultado: 'A manutenção fica mais barata e a cobertura é mantida.' }
    ],
    aprofundamento: [
      'Os testadores usam heurísticas para guiar a criatividade durante o teste exploratório e ao analisar histórias para criar cartas. O resumo das sessões na reunião de balanço fornece progresso, cobertura e eficiência, e pode alimentar relatórios de gestão e retrospectivas, embora métricas precisas de sessões exploratórias sejam um desafio.',
      'O débito técnico pode ocorrer em código, artefatos de teste, infraestrutura e no próprio pipeline. Quando incorrido deliberadamente ou identificado, deve ser tratado logo, ou entrar no backlog. A relação custo-benefício quase sempre favorece revisões e análise estática, porque o código defeituoso que se espalha custa mais para corrigir.',
      'Débito técnico acumulado aumenta o esforço de manutenção e de teste. Para controlá-lo: registrar o débito de forma explícita no backlog, usar análise estática e refatorar continuamente.',
      'Contas comuns: 6 sessões de 90 minutos são 540 minutos, ou 9 horas; 12 defeitos em 400 linhas são 3 defeitos por 100 linhas.'
    ],
    revisao: [
      'Qual duração típica uma carta de teste deve comportar? De 60 a 120 minutos. A carta não deve ser pequena nem grande demais: deve caber em uma sessão de 60 a 120 minutos. Isso mantém a exploração focada.',
      'O que é débito técnico? Esforço extra futuro causado por soluções inferiores adotadas agora. É o esforço extra necessário no futuro por causa de uma solução inferior escolhida agora por ser mais fácil. Costuma ser incorrido por concessões e pelo acúmulo de pequenas mudanças.',
      'Qual é o efeito esperado da refatoração sobre o comportamento observável? Nenhuma mudança no comportamento observável. A refatoração limpa e simplifica o código e os testes sem alterar o comportamento. Os testes devem continuar passando.',
      'O que caracteriza a análise de código estática? Exame do código por uma ferramenta, sem executá-lo. É o exame sistemático do código por uma ferramenta, sem executá-lo. Seus resultados apontam problemas ou indicadores que pedem avaliação.',
      'Qual habilidade um testador precisa para participar de revisões de código? Compreender a linguagem usada, sem precisar de habilidade avançada de codificação. Precisa entender a linguagem de programação do código, mas não habilidades avançadas de codificação. Ele contribui com a perspectiva de teste.',
      'Uma equipe testa um sistema de segurança crítica e precisa definir a estratégia para uma funcionalidade de risco alto. Qual combinação a tabela de sistemas críticos recomenda? Automação e caixa-preta altamente recomendadas, com exploratório recomendado. Em sistemas de missão ou segurança crítica, o risco alto tem automação e caixa-preta altamente recomendadas, com exploratório recomendado. A tabela é um exemplo adaptável.',
      'Uma equipe testa um aplicativo interno não crítico e precisa decidir como cobrir uma funcionalidade de risco baixo. Qual abordagem a tabela destaca para o risco baixo nesse contexto? Teste exploratório altamente recomendado. Em sistemas não críticos, o teste exploratório é altamente recomendado em todos os níveis, enquanto automação e caixa-preta não são usados no risco baixo. O custo-benefício é melhor assim.',
      'Falso: a refatoração de testes deve alterar o resultado da execução dos testes. A refatoração não deve influenciar o resultado da execução. Se o resultado muda, deixou de ser refatoração.',
      'Perguntas devem ser consideradas ao analisar uma história para criar uma carta de teste: Quem são os usuários da história; Qual é a funcionalidade principal; Quais ações o usuário pode executar. Devem-se considerar os usuários, a funcionalidade principal e as ações possíveis. A cor do logotipo da empresa não importa.',
      'Benefícios das revisões de código e da análise estática: Identificar defeitos e gerenciar débito técnico; Treinar e compartilhar conhecimento na equipe; Melhorar a legibilidade e a manutenção do código. Elas ajudam a identificar defeitos, gerenciar débito técnico e compartilhar conhecimento. Não garantem ausência de defeitos.',
      'Ordem correta (as etapas da refatoração de casos de teste): Identificação; depois Análise; depois Refatoração; depois Execução; depois Avaliação. Identificam-se os testes, analisa-se o impacto, refatora-se, executa-se de novo e avalia-se. A avaliação encerra o processo quando o limite de qualidade é atendido.',
      'Associação (cada situação ao seu tratamento na tabela de combinação do syllabus (sistema de segurança crítica)): Risco alto corresponde a Automatizados e caixa-preta altamente recomendados; Risco médio corresponde a Todos os três recomendados; Risco baixo corresponde a Exploratórios altamente recomendados. A tabela mostra que o rigor cresce com o risco, com mais recomendações de automação e caixa-preta no risco alto. O exploratório é recomendado em toda a faixa e destacado no risco baixo.',
      'A revisão de código é feita por pessoas, e a análise de código estática é feita por uma ferramenta. A revisão de código é feita por pessoas, e a análise estática é feita por uma ferramenta. As duas ajudam a controlar o débito técnico.',
      'Uma equipe planeja 6 sessões exploratórias de 90 minutos cada. Quantas horas de teste exploratório serão gastas? Resposta: 9. Multiplicando 6 sessões por 90 minutos obtemos 540 minutos. Dividindo por 60 chegamos a 9 horas.',
      'Como se chama a reunião em que as informações de uma sessão exploratória são coletadas e resumidas, mostrando progresso, cobertura e eficiência? reunião de balanço. É a reunião de balanço, também chamada de debriefing. Nela as descobertas da sessão são agregadas para gerar um resumo.',
      'Qual é o papel do teste exploratório em equipes ágeis? Complementar a automação achando problemas que scripts não preveem. Ele complementa os testes automatizados, explorando o produto para achar problemas que scripts não preveem, com aprendizado rápido. Ajuda a cobrir riscos de uso real.',
      'Como o risco do sistema influencia o uso de testes exploratórios? Quanto maior o risco, mais o exploratório complementa testes formais. Em sistemas de baixo risco, o teste exploratório pode ser a principal abordagem, enquanto em sistemas críticos ele complementa testes mais formais e documentados. O nível de rigor acompanha o risco.',
      'O que caracteriza o teste exploratório baseado em sessão? Sessões com tempo, carta e debriefing. É conduzido em sessões com tempo definido, missão (carta) e registro dos achados, seguidas de debriefing. Dá estrutura à exploração.',
      'Qual é a duração típica de uma sessão exploratória? Entre uma e duas horas. Costuma durar entre uma e duas horas, tempo suficiente para foco e curto o bastante para manter a atenção. Sessões muito longas perdem eficácia.',
      'O que consta em uma carta de teste exploratório? Missão, área a explorar e tempo. Consta a missão, a área ou funcionalidade a explorar e restrições de tempo, sem prescrever passos. Pode incluir riscos e ideias de teste.',
      'Qual é o objetivo do debriefing de uma sessão? Compartilhar descobertas e definir os próximos passos. Compartilhar o que foi descoberto, discutir problemas e riscos e definir novas sessões ou ações. É onde o conhecimento se espalha.',
      'O que é refatoração? Melhorar a estrutura interna sem mudar o comportamento externo. É a melhoria da estrutura interna do código sem alterar seu comportamento externo. Torna o código mais fácil de entender e manter.',
      'Por que testes automatizados são importantes ao refatorar? Detectam rapidamente se o comportamento mudou. Eles indicam rapidamente se o comportamento mudou durante a refatoração, dando segurança para alterar a estrutura. Sem eles, o risco de regressão cresce.',
      'No contexto ágil, o que se entende por débito técnico? Custo futuro acumulado por atalhos de baixa qualidade. É o custo futuro acumulado por atalhos e soluções de baixa qualidade tomadas hoje para ganhar velocidade. Aumenta o esforço de manutenção e de teste.',
      'Qual é um benefício da análise estática do código para o time ágil? Feedback rápido sobre padrões, complexidade e possíveis defeitos. Ela encontra, sem executar o código, violações de padrão, complexidade excessiva e possíveis defeitos, com feedback rápido na integração. Complementa os testes dinâmicos.',
      'Qual é a contribuição do testador técnico em revisões de código? Observar testabilidade, testes ausentes e riscos. Ele observa testabilidade, casos de teste ausentes e riscos, além de defeitos. Sua perspectiva complementa a do desenvolvedor.',
      'Qual é um benefício das revisões de código? Encontrar defeitos cedo e difundir conhecimento. Elas encontram defeitos cedo, difundem conhecimento na equipe e melhoram a qualidade do código. Reduzem custos de correção.',
      'Qual é a relação ideal entre exploração e automação no ágil? A automação cobre o repetitivo e a exploração investiga o novo e o arriscado. A automação cobre a verificação repetitiva e rápida, e a exploração investiga o que é novo, arriscado ou inesperado. Cada uma compensa a limitação da outra.',
      'Qual é uma prática segura na refatoração? Mudanças pequenas com execução dos testes a cada passo. Fazer mudanças pequenas e executar os testes a cada passo, de modo a localizar rápido qualquer regressão. Mudanças enormes dificultam achar a causa.',
      'Uma equipe desenvolve o software de controle de infusão de uma bomba médica e discute usar apenas testes exploratórios. Que abordagem de teste é a mais adequada? Testes formais e documentados, com exploração como complemento. Em um sistema crítico, é preciso rigor, documentação e rastreabilidade, e o teste exploratório entra como complemento para achar o que os testes formais não preveem. Apenas explorar seria insuficiente.',
      'Uma landing page de campanha, sem dados sensíveis, precisa ser validada em dois dias. Qual abordagem se justifica? Sessões exploratórias com carta, e automação nas partes estáveis. Para um sistema de baixo risco e prazo curto, a exploração com sessões e carta é eficiente e suficiente, com automação nas partes estáveis. O custo de testes formais extensos não se justifica.',
      'O time vai explorar o novo checkout e quer uma carta útil para a sessão de uma hora. Qual carta é a mais adequada? Explorar o fluxo de pagamento com cartões recusados, em até 60 minutos. Uma boa carta tem missão clara e foco, como explorar o fluxo de pagamento com cartões recusados, sem prescrever passos. Missões vagas dificultam o foco.',
      'Uma função de 400 linhas e sem testes precisa ficar mais legível, mas o time teme quebrar o comportamento. Qual é a estratégia mais segura? Criar testes de caracterização e depois refatorar em passos pequenos. Primeiro garantir testes que protejam o comportamento e depois refatorar em passos pequenos, executando os testes sempre. Assim se evitam regressões.',
      'A cada iteração, os testes quebram mais e as alterações levam mais tempo, pois o código acumulou atalhos. Qual ação ajuda a controlar o problema? Registrar o débito, usar análise estática e refatorar continuamente. Tratar o débito técnico de forma explícita, com itens no backlog, análise estática e refatoração contínua, evita que ele cresça sem controle. Ignorá-lo aumenta o custo.',
      'Um desenvolvedor submete uma mudança de regras de desconto sem novos testes. Como o testador contribui? Verificar se há testes e se casos extremos foram tratados. Ele verifica se há testes para a mudança, se os casos extremos foram tratados e se o código é testável. Sua visão antecipa defeitos.',
      'O testador explorou o produto por duas horas e encontrou problemas, mas não anotou nada e não conversou com a equipe. O que faltou à sessão? Registro das notas e debriefing. Faltaram notas e debriefing, essenciais para reproduzir achados e orientar as próximas sessões. Sem registro, o aprendizado se perde.',
      'Elementos fazem parte de uma sessão exploratória estruturada: Carta de teste; Tempo definido; Debriefing. Carta, tempo definido, notas e debriefing estruturam a sessão. Um roteiro passo a passo não faz parte dela.',
      'Resultados são esperados da refatoração: Código mais legível; Manutenção mais simples; Menos risco de defeitos futuros. Espera-se código mais legível, manutenção mais simples e menor risco de defeitos futuros. Não se espera mudança de comportamento.',
      'Benefícios de revisões de código com a participação do testador: Achar defeitos cedo; Melhorar a testabilidade; Compartilhar conhecimento. Permitem achar defeitos cedo, melhorar a testabilidade e compartilhar conhecimento. Não substituem os testes dinâmicos.',
      'Problemas a análise estática costuma apontar: Violações de padrão de código; Complexidade excessiva; Variáveis não usadas. Aponta violações de padrões, complexidade alta e possíveis defeitos como variáveis não usadas. Não aponta lentidão em produção, que exige execução.',
      'Em quais situações o teste exploratório é especialmente valioso: Pouca documentação disponível; Tempo curto de teste; Riscos a investigar. É valioso quando há pouca documentação, tempo curto ou riscos a investigar. Em contextos de conformidade rígida, ele apenas complementa.',
      'Falso: a refatoração deve alterar o comportamento externo do software. A refatoração muda a estrutura, não o comportamento externo. Se o comportamento mudar, deixou de ser refatoração.',
      'Falso: a carta de teste prescreve cada passo que o testador deve executar. A carta define a missão e o foco, deixando o testador livre para decidir como explorar. Isso distingue a exploração de scripts.',
      'Verdadeiro: o débito técnico acumulado tende a aumentar o esforço de manutenção e de teste. Atalhos de baixa qualidade tornam o código mais difícil de mudar e de testar. Por isso devem ser tratados.',
      'Ordem correta (os passos de uma refatoração segura): Garantir testes que protejam o comportamento; depois Fazer uma pequena mudança estrutural; depois Executar os testes; depois Repetir até concluir. Garante-se a rede de testes, faz-se uma pequena mudança, executam-se os testes e repete-se. Isso protege o comportamento.',
      'Ordem correta (o fluxo de uma sessão de teste exploratório): Definir a carta; depois Explorar e tomar notas; depois Fazer o debriefing; depois Decidir novas sessões. Define-se a carta, explora-se com notas e faz-se o debriefing. Os achados orientam novas sessões.',
      'Associação (cada prática ao seu propósito): Revisão de código corresponde a Achar defeitos e compartilhar conhecimento; Análise estática corresponde a Apontar padrões violados sem executar o código; Refatoração corresponde a Melhorar a estrutura mantendo o comportamento. Essas práticas atacam a qualidade do código por ângulos distintos.',
      'Associação (cada elemento do teste exploratório à sua função): Carta corresponde a Define a missão da sessão; Notas corresponde a Registram os achados; Debriefing corresponde a Compartilha os resultados. Cada elemento dá estrutura à exploração.',
      'A refatoração melhora a estrutura do código sem alterar o comportamento externo. A refatoração melhora a estrutura do código. O comportamento externo permanece o mesmo.',
      'Uma sessão exploratória tem uma carta de teste e termina com um debriefing. A sessão tem tempo definido e carta. Ao final há debriefing.',
      'Uma equipe fará 6 sessões exploratórias de 90 minutos. Quantas horas de exploração serão feitas? Resposta: 9. Somam-se 6 x 90 = 540 minutos. Em horas, são 9.',
      'Uma revisão de código achou 12 defeitos em 400 linhas. Quantos defeitos há por 100 linhas? Resposta: 3. Divide-se 12 por 400 e multiplica-se por 100. Resultam 3 defeitos por 100 linhas.',
      'Como se chama o custo futuro acumulado por atalhos de baixa qualidade no código? Use o termo de duas palavras. débito técnico. Chama-se débito técnico. Cresce quando atalhos não são corrigidos.',
      'Como se chama o documento curto que define a missão de uma sessão exploratória? carta de teste. É a carta de teste, ou test charter. Orienta sem prescrever passos.',
      'Qual termo designa melhorar a estrutura interna do código sem alterar seu comportamento externo? refatoração. É a refatoração. É feita em passos pequenos, protegida por testes.'
    ],
    dicas: [
      'Nas tabelas de risco, compare as duas: o sistema crítico recomenda automação e caixa-preta com mais força no risco alto, e o não crítico destaca o exploratório.',
      'Memorize as cinco etapas da refatoração de testes na ordem: identificação, análise, refatoração, execução e avaliação.',
      'Revisão de código é manual e feita por pessoas; análise estática é por ferramenta, sem executar o código.'
    ],
    pratique: { texto: 'Escreva uma carta de teste de 90 minutos para uma funcionalidade que você conhece, com objetivo, área e o que registrar. Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'att'; })[0], 3, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaAttA03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

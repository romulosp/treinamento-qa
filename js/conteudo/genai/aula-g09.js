(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaGenai', './estrutura');

  var M = {
    id: 'g09', titulo: 'Infraestrutura com LLM: RAG, agentes, ajuste fino e LLMOps', tipo: 'padrao',
    roteiro: 'Uma pergunta entra pelo front-end, passa pelo back-end e dispara a busca em um banco vetorial, que devolve trechos de documentos. Os trechos se juntam ao prompt e o LLM responde com base neles. Em seguida um agente aparece com uma caixa de ferramentas, executa passos e pede aprovação humana. No fim, um painel de LLMOps monitora custo, versões e qualidade.',
    oque: [
      'Uma infraestrutura de teste com tecnologia LLM tem front-end (a interface do testador), back-end (autenticação, recuperação de dados, preparo do prompt e conversa com o LLM) e o próprio LLM, hospedado por terceiros via API ou interno. O back-end integra fontes de dados, como bancos relacionais e bancos de dados vetoriais, e pós-processa a saída do modelo antes de mostrá-la.',
      'O RAG (geração aumentada por recuperação) enriquece o modelo com dados externos: os documentos são divididos em blocos, transformados em embeddings e guardados num banco vetorial. Na consulta, o sistema recupera os blocos mais parecidos e os entrega ao LLM como contexto para gerar uma resposta fundamentada. Os agentes com tecnologia LLM vão além: executam tarefas invocando ferramentas, com autonomia total ou parcial (semiautônomos), e podem trabalhar em arquiteturas multiagentes com orquestração.',
      'O ajuste fino treina mais um modelo pré-treinado (LLM ou SLM) com dados do domínio para tarefas específicas, com desafios como viés, sobreajuste, opacidade e recursos computacionais. O LLMOps reúne práticas, ferramentas e processos para implantar e manter LLMs em produção, com três caminhos: chatbot de IA, ferramenta de teste com IA ou ferramenta desenvolvida internamente.'
    ],
    analogia: [
      'O RAG é como uma prova com consulta: antes de responder, o aluno busca as páginas certas no material e responde com base nelas. Sem a consulta, ele responderia de memória e arriscaria inventar.',
      'O agente é um assistente que, além de conversar, usa ferramentas: abre o sistema, roda um teste, anota o resultado. O ajuste fino é um curso de especialização para o assistente, e o LLMOps é a gestão da empresa que mantém esse assistente trabalhando bem, atualizado e dentro do orçamento.'
    ],
    veja: ['Na animação, a pergunta "quais são as regras de desconto?" vai ao banco vetorial, que devolve três trechos do manual interno. O LLM responde citando-os. Sem a recuperação, a mesma pergunta gera uma resposta genérica e errada.'],
    quando: [
      'Use RAG quando o modelo precisar de informações atualizadas ou internas da empresa, como requisitos, documentação e dados de teste, sem retreinar o modelo.',
      'Use agentes quando uma tarefa repetitiva exigir ações em ferramentas, de preferência semiautônomos nas tarefas críticas. Considere ajuste fino quando for preciso um formato ou vocabulário específico da organização, e LLMOps para sustentar a solução no tempo.'
    ],
    pontos: [
      'Arquitetura: front-end, back-end e LLM, com fontes de dados relacionais e vetoriais e pós-processamento da saída.',
      'RAG: divide documentos em blocos, cria embeddings, guarda em banco vetorial, recupera por similaridade e gera a resposta com esse contexto.',
      'RAG em teste dá acesso a fontes corporativas atualizadas, alinhando a análise e o projeto às especificações mais recentes.',
      'Agentes com LLM executam tarefas invocando ferramentas; podem ser autônomos ou semiautônomos, e multiagentes usam orquestração.',
      'Os agentes herdam alucinações, erros de raciocínio e vieses; mitigar com verificação automatizada ou agentes semiautônomos para tarefas críticas.',
      'Ajuste fino: treino adicional com dados do domínio em LLMs ou SLMs; desafios: dados de alta qualidade, sobreajuste, opacidade e recursos.',
      'LLMOps: práticas e ferramentas para implantar e manter LLMs; três abordagens: chatbot, ferramenta com IA, desenvolvimento interno.',
      'Três formas de adaptar o modelo: engenharia de prompts melhora a instrução dada; RAG fornece contexto recuperado sem alterar o modelo; ajuste fino (fine-tuning) continua o treinamento com dados específicos. Quando o modelo geral erra a terminologia de um domínio muito especializado mesmo com bons prompts, avalie o ajuste fino ponderando dados, custo e esforço.',
      'Preocupações do LLMOps: implantação do modelo, monitoramento em produção e gestão de custos e de versões dos modelos.',
      'Agente baseado em LLM: o LLM decide ações, usa ferramentas e executa etapas para atingir um objetivo, com algum grau de autonomia. Se ele vai executar testes e abrir defeitos sozinho, limite as ações e mantenha supervisão humana ou verificação das saídas.'
    ],
    armadilhas: [
      'Achar que o RAG retreina o modelo: ele apenas fornece contexto recuperado no momento da consulta.',
      'Confundir banco relacional (dados estruturados) com banco vetorial (recuperação semântica por embeddings).',
      'Achar que agentes eliminam alucinações: eles herdam os mesmos riscos.',
      'Achar que ajuste fino é sempre melhor: tem custo, risco de sobreajuste e exige dados de qualidade.',
      'Achar que as três abordagens de LLMOps são excludentes: elas podem coexistir.',
      'O banco vetorial guarda embeddings e busca trechos por similaridade; ele não gera respostas, quem gera é o LLM. O RAG também facilita citar a fonte usada na resposta.',
      'Contas de blocos no RAG: divida o tamanho do documento pelo tamanho do bloco. 6.400 tokens em blocos de 400 dão 16; 9.000 em blocos de 500 dão 18.'
    ],
    exemplos: [
      'Uma ferramenta de teste usa RAG para consultar o repositório de requisitos e gerar casos alinhados à versão mais recente.',
      'Um agente semiautônomo transforma histórias em casos, roda a regressão e monta o relatório, pedindo aprovação humana antes de abrir defeitos.',
      'Uma empresa ajusta um SLM com suas histórias e casos para gerar casos no formato e no vocabulário internos.'
    ],
    caso: {
      situacao: 'Uma empresa de seguros tinha centenas de regras de negócio mudando todo mês e a IA gerava testes baseados em regras desatualizadas.',
      decisao: 'Montou um RAG: dividiu a documentação em blocos, guardou os embeddings num banco vetorial e passou a recuperar as regras vigentes a cada pedido.',
      resultado: 'Os testes passaram a refletir as regras atuais e as alucinações sobre regras antigas diminuíram.'
    },
    casos: [
      { situacao: 'O modelo desconhece a documentação interna da empresa.', problema: 'As respostas são genéricas e podem inventar regras.', solucao: 'Usar RAG para recuperar trechos relevantes e entregá-los como contexto.', resultado: 'As respostas ficam fundamentadas nos documentos.' },
      { situacao: 'Uma tarefa repetitiva exige consultar o sistema, rodar testes e relatar.', problema: 'Um chatbot só responde e não age.', solucao: 'Usar um agente com ferramentas, de forma semiautônoma, com verificação em passos críticos.', resultado: 'O fluxo automatiza o trabalho sem abrir mão do controle.' },
      { situacao: 'A empresa precisa de casos no formato interno exato.', problema: 'Prompts não bastam e o formato varia.', solucao: 'Ajustar um SLM com histórias e casos da organização, cuidando da qualidade e do sobreajuste.', resultado: 'O modelo segue o padrão da casa com menos recursos.' }
    ],
    aprofundamento: [
      'No pré-processamento do RAG os documentos são divididos em blocos de, por exemplo, 256 a 512 tokens, limpos e codificados em vetores. Na consulta, o prompt também vira um vetor e é comparado aos blocos por similaridade semântica. Os blocos mais próximos entram no contexto do modelo, que combina o seu conhecimento prévio com os dados recuperados.',
      'No LLMOps, a abordagem com chatbot exige atenção à privacidade, segurança e custo, e pode usar LLM como serviço ou modelos de código aberto internos. Com ferramenta de teste com IA, avalia-se também as garantias do fornecedor. No desenvolvimento interno, cuida-se de controle, custos operacionais, validação e conhecimento especializado.'
    ],
    revisao: [
      'O que significa RAG no contexto de LLMs? Geração aumentada por recuperação. RAG vem de Retrieval-Augmented Generation, ou geração aumentada por recuperação.',
      'Para que serve um banco de dados vetorial na infraestrutura com LLM? Recuperar conteúdo por similaridade usando embeddings. Ele guarda embeddings e permite recuperar conteúdo por similaridade semântica. É a base da recuperação no RAG.',
      'O que diferencia um agente com tecnologia LLM de um chatbot comum? Executa ações chamando ferramentas, além de conversar. O agente pode agir invocando ferramentas predefinidas, além de responder perguntas. Isso permite interagir com sistemas externos.',
      'O que é o ajuste fino de um modelo de linguagem? Treinar mais um modelo pré-treinado com dados específicos de um domínio. É o treinamento adicional de um modelo pré-treinado com um conjunto de dados direcionado. Assim ele aprende conhecimentos e nuances de um domínio.',
      'O que é LLMOps? Práticas, ferramentas e processos para implantar e manter LLMs em produção. LLMOps é o conjunto de práticas, ferramentas e processos para desenvolver, implantar e manter LLMs em produção. Ele cuida da operação contínua.',
      'A IA gera testes com base em regras de negócio antigas, porque as regras da empresa mudam todo mês e o modelo não as conhece. Qual abordagem resolve melhor o problema? Usar RAG para recuperar as regras vigentes como contexto. Para usar informações atuais e internas sem retreinar o modelo, usa-se RAG. Ele recupera as regras vigentes e as entrega como contexto.',
      'Uma equipe vai usar um agente para abrir defeitos automaticamente em um sistema crítico e teme que ele registre defeitos inexistentes. Qual medida está de acordo com o syllabus? Usar um agente semiautônomo ou verificação automatizada das saídas. Agentes herdam alucinações e erros de raciocínio. Para tarefas críticas, recomenda-se verificação automatizada ou agentes semiautônomos.',
      'Falso: o RAG retreina o modelo com os documentos da empresa a cada consulta. O RAG não retreina o modelo; ele recupera trechos relevantes e os fornece como contexto na hora da geração. O conhecimento do modelo base permanece o mesmo.',
      'Fazem parte da arquitetura típica de uma infraestrutura de teste com LLM: Front-end para interação do testador; Back-end que prepara o prompt e gerencia dados; LLM hospedado por terceiros ou interno. Há front-end, back-end e o próprio LLM, junto com fontes de dados. Uma impressora 3D não é parte dessa arquitetura.',
      'Desafios do ajuste fino de modelos para teste: Garantir dados de treinamento de alta qualidade; Evitar o sobreajuste aos dados de treino; Lidar com a opacidade do raciocínio do modelo. É preciso dados de qualidade, evitar sobreajuste e lidar com a opacidade e com os recursos computacionais. Reduzir a necessidade de dados não é um desafio listado.',
      'Ordem correta (as etapas de um sistema rag): Dividir documentos em blocos e criar embeddings; depois Guardar os vetores no banco vetorial; depois Recuperar os blocos semelhantes à consulta; depois Gerar a resposta com o LLM usando esse contexto. Primeiro os documentos são divididos e codificados, depois a consulta recupera os blocos mais parecidos.',
      'Associação (cada abordagem à sua preocupação principal): Usar um chatbot de IA corresponde a Gerenciar riscos de privacidade, segurança e custo, avaliando as garantias do fornecedor; Usar ferramenta de teste com recursos de IA corresponde a Avaliar a segurança dos dados e as garantias de desempenho do fornecedor; Desenvolver ferramenta interna corresponde a Controle abrangente, custos operacionais e conhecimento especializado. As três abordagens compartilham privacidade, segurança e custo, mas cada uma destaca algo. Escolher envolve ponderar controle e esforço.',
      'O RAG tem duas etapas, a recuperação de informações relevantes e a geração da resposta pelo LLM. O RAG funciona em duas etapas: recuperação e geração. A recuperação usa a similaridade entre embeddings.',
      'Um documento tem 6400 tokens e será dividido em blocos de 400 tokens. Quantos blocos serão criados? Resposta: 16. Dividindo 6400 por 400 obtemos 16 blocos. Cada bloco será codificado em um embedding.',
      'Qual é o nome da prática de operações para implantar e gerenciar LLMs em produção, cuja sigla vem de Large Language Model Operations? LLMOps. Essa prática é chamada LLMOps, de Large Language Model Operations. Ela inclui processos e ferramentas de operação.',
      'Qual é o papel de um banco de dados vetorial em uma solução com LLM? Armazenar embeddings e buscar por similaridade. Armazena embeddings e permite buscar rapidamente os trechos mais semelhantes a uma consulta, apoiando o RAG. Ele não gera texto.',
      'O que significa RAG e qual é sua ideia central? Recuperar informações relevantes e fornecê-las como contexto ao LLM. Isso reduz alucinações sobre dados específicos.',
      'Qual benefício o RAG traz para o teste? Usar documentos atuais da organização sem retreinar o modelo. Permite que o LLM use documentos atuais e específicos da organização, como requisitos e regras, sem retreinar o modelo, e ainda facilita citar fontes. Mantém o modelo base inalterado.',
      'O que é um agente baseado em LLM? Sistema em que o LLM decide ações e usa ferramentas com alguma autonomia. É um sistema em que o LLM decide ações, usa ferramentas e executa etapas para atingir um objetivo, com algum grau de autonomia. Exige supervisão proporcional ao risco.',
      'O que é o ajuste fino (fine-tuning) de um modelo? Continuar o treinamento com dados específicos para adaptar o modelo. É continuar o treinamento de um modelo existente com dados específicos para adaptá-lo a um domínio ou estilo. Exige dados de qualidade e custos adicionais.',
      'As regras de negócio mudam todo mês, e o time quer que o LLM sempre responda com as regras atuais. Qual abordagem é a mais adequada? RAG com repositório de regras atualizado. O RAG recupera as regras vigentes de um repositório e as fornece como contexto, sem retreinar o modelo a cada mudança. Atualizar o repositório basta.',
      'Um agente com LLM poderá executar testes e abrir defeitos automaticamente no sistema da empresa. Qual cuidado é essencial? Limitar as ações e manter supervisão ou verificação das saídas. Em tarefas críticas, deve haver supervisão humana ou verificação automatizada das ações, limitando o que o agente pode fazer. Autonomia total sem controle aumenta o risco.',
      'O modelo geral erra a terminologia de um domínio muito especializado, mesmo com bons prompts. Qual alternativa pode ser considerada, ponderando custo e esforço? Avaliar o ajuste fino, considerando dados, custo e esforço. O ajuste fino pode adaptar o modelo ao vocabulário do domínio, desde que haja dados de qualidade e se aceite o custo. O RAG e o bom prompt devem ser avaliados antes.',
      'Fazem parte de uma arquitetura típica de solução com LLM e RAG: Fontes de dados; Banco vetorial; Back-end que monta o prompt. Fontes de dados, banco vetorial, back-end e o LLM fazem parte. Uma impressora não.',
      'Preocupações do LLMOps: Implantação do modelo; Monitoramento em produção; Gestão de custos e versões. Implantação, monitoramento e gestão de custos e de versões dos modelos são preocupações. Escolher o cardápio do refeitório não é.',
      'Atividades fazem parte do RAG: Dividir documentos em blocos; Gerar embeddings; Recuperar trechos relevantes. Dividir documentos em blocos, gerar embeddings e recuperar os trechos relevantes são atividades. Reiniciar o servidor de impressão não é.',
      'Falso: o RAG retreina o modelo com os documentos a cada consulta. O RAG não retreina o modelo, pois recupera trechos e os envia como contexto. O conhecimento do modelo base permanece o mesmo.',
      'Ordem correta (o fluxo do rag): Dividir os documentos em blocos e gerar embeddings; depois Guardar os vetores no banco vetorial; depois Recuperar blocos semelhantes à consulta; depois Gerar a resposta com o LLM usando o contexto. Cada etapa depende da anterior.',
      'Associação (cada abordagem à sua característica): RAG corresponde a Fornece contexto recuperado sem alterar o modelo; Ajuste fino corresponde a Continua o treinamento com dados específicos; Prompt engineering corresponde a Melhora a instrução dada ao modelo. Cada abordagem adapta o uso do modelo de um modo diferente.',
      'O RAG recupera informações e depois gera a resposta, usando a similaridade entre embeddings. O RAG tem duas etapas, a recuperação e a geração. A recuperação usa similaridade entre embeddings.',
      'Um documento de 9.000 tokens será dividido em blocos de 500 tokens. Quantos blocos serão criados? Resposta: 18. Dividem-se 9.000 por 500. São 18 blocos.',
      'Qual é a sigla de operações de modelos de linguagem em produção, de Large Language Model Operations? LLMOps. É LLMOps. Reúne práticas para implantar e operar LLMs.'
    ],
    dicas: [
      'Associe RAG a recuperar e gerar: duas etapas, recuperação e geração, com banco vetorial e embeddings.',
      'Para agentes, memorize ferramentas, autonomia (autônomo versus semiautônomo) e multiagentes com orquestração.',
      'Nas três abordagens de LLMOps, lembre as preocupações comuns: privacidade, segurança e custo.'
    ],
    pratique: { texto: 'Desenhe num papel o fluxo de um RAG para a sua documentação de requisitos: blocos, embeddings, banco vetorial, recuperação e resposta. Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'genai'; })[0], 4, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaGenaiG09 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

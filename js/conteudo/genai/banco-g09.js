(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('genai', 'g09');

  b.unica('pontos', 'Sigla RAG', 'f', 'GenAI-4.1.2', 'K1', 'O que significa RAG no contexto de LLMs?',
    'RAG vem de Retrieval-Augmented Generation, ou geração aumentada por recuperação. Ele enriquece a resposta com dados externos recuperados.',
    [['Geração aumentada por recuperação', 'É a tradução correta.'], ['Registro automático de grupos', 'Não é a sigla.'], ['Regressão aleatória generalizada', 'Não é a sigla.'], ['Redução de arquivos grandes', 'Não é a sigla.']])
  .unica('pontos', 'Banco vetorial', 'f', 'GenAI-4.1.1', 'K2', 'Para que serve um banco de dados vetorial na infraestrutura com LLM?',
    'Ele guarda embeddings e permite recuperar conteúdo por similaridade semântica. É a base da recuperação no RAG.',
    [['Recuperar conteúdo por similaridade usando embeddings', 'É a função principal.'], ['Substituir o front-end', 'Não é função dele.'], ['Executar scripts de teste', 'Não é função dele.'], ['Gerar imagens', 'Não é função dele.']])
  .unica('oque', 'Agente com LLM', 'm', 'GenAI-4.1.3', 'K2', 'O que diferencia um agente com tecnologia LLM de um chatbot comum?',
    'O agente pode agir invocando ferramentas predefinidas, além de responder perguntas. Isso permite interagir com sistemas externos.',
    [['Executa ações chamando ferramentas, além de conversar', 'É a diferença central.'], ['Não usa LLM', 'Ele usa LLM.'], ['Só responde com texto fixo', 'Isso seria um chatbot de regras.'], ['Só funciona sem ferramentas', 'Ferramentas são centrais.']])
  .unica('oque', 'Ajuste fino', 'm', 'GenAI-4.2.1', 'K2', 'O que é o ajuste fino de um modelo de linguagem?',
    'É o treinamento adicional de um modelo pré-treinado com um conjunto de dados direcionado. Assim ele aprende conhecimentos e nuances de um domínio.',
    [['Treinar mais um modelo pré-treinado com dados específicos de um domínio', 'É a definição.'], ['Reduzir o tamanho do prompt', 'Não é isso.'], ['Trocar o front-end', 'Não tem relação.'], ['Apagar os dados de treinamento originais', 'Não é isso.']])
  .unica('oque', 'LLMOps', 'm', 'GenAI-4.2.2', 'K2', 'O que é LLMOps?',
    'LLMOps é o conjunto de práticas, ferramentas e processos para desenvolver, implantar e manter LLMs em produção. Ele cuida da operação contínua.',
    [['Práticas, ferramentas e processos para implantar e manter LLMs em produção', 'É a definição.'], ['Uma técnica de prompt', 'Não é uma técnica de prompt.'], ['Um tipo de banco de dados', 'Não é banco de dados.'], ['Um formato de arquivo', 'Não é formato.']])
  .cenario('casos', 'Regras atualizadas', 'd', 'GenAI-4.1.2', 'K3', 'Qual abordagem resolve melhor o problema?',
    'Para usar informações atuais e internas sem retreinar o modelo, usa-se RAG. Ele recupera as regras vigentes e as entrega como contexto.',
    'A IA gera testes com base em regras de negócio antigas, porque as regras da empresa mudam todo mês e o modelo não as conhece.',
    [['Usar RAG para recuperar as regras vigentes como contexto', 'Mantém as respostas atualizadas.'], ['Aumentar a temperatura ao máximo', 'Não resolve.'], ['Desistir de usar IA', 'Perde o ganho de produtividade.'], ['Apagar as regras da base', 'Piora o problema.']])
  .cenario('exemplos', 'Supervisão do agente', 'd', 'GenAI-4.1.3', 'K3', 'Qual medida está de acordo com o syllabus?',
    'Agentes herdam alucinações e erros de raciocínio. Para tarefas críticas, recomenda-se verificação automatizada ou agentes semiautônomos.',
    'Uma equipe vai usar um agente para abrir defeitos automaticamente em um sistema crítico e teme que ele registre defeitos inexistentes.',
    [['Usar um agente semiautônomo ou verificação automatizada das saídas', 'Mitiga o risco em tarefas críticas.'], ['Dar autonomia total sem nenhuma verificação', 'Aumenta o risco.'], ['Ocultar os registros do agente', 'Dificulta a auditoria.'], ['Desligar o prompt do sistema', 'Não resolve.']])
  .vf('pontos', 'RAG e retreinamento', 'd', 'GenAI-4.1.2', 'K2', 'Verdadeiro ou falso: o RAG retreina o modelo com os documentos da empresa a cada consulta.',
    'O RAG não retreina o modelo; ele recupera trechos relevantes e os fornece como contexto na hora da geração. O conhecimento do modelo base permanece o mesmo.',
    false, 'Seria verdade para o ajuste fino, não para o RAG.', 'No RAG a informação recuperada entra no contexto, sem alterar o modelo.')
  .multi('pontos', 'Componentes da arquitetura', 'd', 'GenAI-4.1.1', 'K2', 'Quais itens fazem parte da arquitetura típica de uma infraestrutura de teste com LLM?',
    'Há front-end, back-end e o próprio LLM, junto com fontes de dados. Uma impressora 3D não é parte dessa arquitetura.',
    [['Front-end para interação do testador', 'É a interface.'], ['Back-end que prepara o prompt e gerencia dados', 'Orquestra o fluxo.'], ['LLM hospedado por terceiros ou interno', 'Gera as respostas.']],
    [['Impressora 3D', 'Não faz parte.'], ['Sistema de pagamento do usuário final', 'Não faz parte.']])
  .multi('pontos', 'Desafios do ajuste fino', 'd', 'GenAI-4.2.1', 'K2', 'Quais são desafios do ajuste fino de modelos para teste?',
    'É preciso dados de qualidade, evitar sobreajuste e lidar com a opacidade e com os recursos computacionais. Reduzir a necessidade de dados não é um desafio listado.',
    [['Garantir dados de treinamento de alta qualidade', 'Evita viés e imprecisão.'], ['Evitar o sobreajuste aos dados de treino', 'Mantém a generalização.'], ['Lidar com a opacidade do raciocínio do modelo', 'Complica a depuração.']],
    [['Reduzir a necessidade de qualquer dado a zero', 'Não é um desafio listado.'], ['Eliminar para sempre a necessidade de revisão', 'Não é possível.']])
  .ordenar('veja', 'Fluxo do RAG', 'd', 'GenAI-4.1.2', 'K2', 'Ordene as etapas de um sistema RAG.',
    'Primeiro os documentos são divididos e codificados, depois a consulta recupera os blocos mais parecidos. Por fim o LLM gera a resposta com esse contexto.',
    [['Dividir documentos em blocos e criar embeddings', 'Pré-processamento.'], ['Guardar os vetores no banco vetorial', 'Prepara a busca.'], ['Recuperar os blocos semelhantes à consulta', 'Etapa de recuperação.'], ['Gerar a resposta com o LLM usando esse contexto', 'Etapa de geração.']])
  .associar('pontos', 'Abordagens de LLMOps', 'd', 'GenAI-4.2.2', 'K2', 'Associe cada abordagem à sua preocupação principal.',
    'As três abordagens compartilham privacidade, segurança e custo, mas cada uma destaca algo. Escolher envolve ponderar controle e esforço.',
    [['Usar um chatbot de IA', 'Gerenciar riscos de privacidade, segurança e custo, avaliando as garantias do fornecedor', 'Pode usar LLM como serviço.'], ['Usar ferramenta de teste com recursos de IA', 'Avaliar a segurança dos dados e as garantias de desempenho do fornecedor', 'Complementa processos existentes.'], ['Desenvolver ferramenta interna', 'Controle abrangente, custos operacionais e conhecimento especializado', 'Exige validação e manutenção.']], ['Evitar IA por completo'])
  .lacunas('quando', 'RAG em duas etapas', 'd', 'GenAI-4.1.2', 'K1', 'Complete a frase.',
    'O RAG funciona em duas etapas: recuperação e geração. A recuperação usa a similaridade entre embeddings.',
    'O RAG tem duas etapas, a {1} de informações relevantes e a {2} da resposta pelo LLM.',
    [['recuperação', 'Busca os blocos por similaridade.'], ['geração', 'Cria a resposta com o contexto.']], ['recuperação', 'geração', 'exclusão', 'compilação'])
  .numerica('casos', 'Blocos do documento', 'd', 'GenAI-4.1.2', 'K3', 'Um documento tem 6400 tokens e será dividido em blocos de 400 tokens. Quantos blocos serão criados?',
    'Dividindo 6400 por 400 obtemos 16 blocos. Cada bloco será codificado em um embedding.',
    16, 0, 'blocos', ['6400 / 400 = 16.'])
  .curta('oque', 'Sigla de operação', 'd', 'GenAI-4.2.2', 'K1', 'Qual é o nome da prática de operações para implantar e gerenciar LLMs em produção, cuja sigla vem de Large Language Model Operations?',
    'Essa prática é chamada LLMOps, de Large Language Model Operations. Ela inclui processos e ferramentas de operação.',
    ['LLMOps', 'llmops'], 'É o LLMOps.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoGenaiG09 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('genai', 'g01');

  b.unica('pontos', 'Espectro de IA', 'f', 'GenAI-1.1.1', 'K1', 'Qual tipo de IA usa um sistema baseado em regras e símbolos para imitar decisões humanas?',
    'A IA simbólica representa o conhecimento com símbolos e regras lógicas. Ela difere do aprendizado de máquina, que aprende com dados.',
    [['IA simbólica', 'Representa conhecimento por símbolos e regras.'], ['Deep learning', 'Usa redes neurais que aprendem com dados.'], ['IA generativa', 'Cria conteúdo novo a partir de padrões.'], ['Machine learning clássico', 'Aprende com dados preparados.']])
  .unica('oque', 'Definição de LLM', 'f', 'GenAI-1.1.2', 'K2', 'O que é um LLM?',
    'Um LLM é um modelo de linguagem grande, de IA generativa, treinado em enormes conjuntos de texto. Ele gera respostas considerando o contexto do pedido.',
    [['Um modelo de IA generativa treinado em grandes volumes de texto', 'Descreve o que é um LLM.'], ['Um banco de dados relacional de requisitos', 'É outro tipo de sistema.'], ['Um conjunto fixo de regras if-then', 'Isso seria IA simbólica.'], ['Uma ferramenta de execução de testes', 'Não é essa a definição.']])
  .unica('pontos', 'Tokenização', 'm', 'GenAI-1.1.2', 'K2', 'O que é tokenização em modelos de linguagem?',
    'A tokenização divide o texto em unidades menores chamadas tokens, que podem ser caracteres, subpalavras ou palavras. Isso converte a linguagem em uma forma que o modelo consegue processar.',
    [['Dividir o texto em unidades menores chamadas tokens', 'É a definição.'], ['Criptografar o texto antes do envio', 'Não é criptografia.'], ['Traduzir o texto para outro idioma', 'Não é tradução.'], ['Remover as palavras repetidas', 'Não é deduplicação.']])
  .unica('oque', 'Embeddings', 'm', 'GenAI-1.1.2', 'K2', 'O que representam os embeddings?',
    'Embeddings são vetores numéricos que codificam relações semânticas, sintáticas e contextuais entre tokens. Tokens com significado parecido ficam próximos nesse espaço.',
    [['Representações numéricas dos tokens que capturam relações de significado', 'É o papel dos embeddings.'], ['Cópias do texto original em disco', 'Não são cópias de texto.'], ['Regras lógicas escritas por especialistas', 'Isso seria IA simbólica.'], ['Mensagens de erro do modelo', 'Não têm relação.']])
  .unica('oque', 'Janela de contexto', 'm', 'GenAI-1.1.2', 'K2', 'O que a janela de contexto limita?',
    'A janela de contexto define quantos tokens do texto anterior o modelo considera ao gerar a resposta. Passar do limite faz o modelo perder parte da entrada.',
    [['A quantidade de tokens considerada de uma vez pelo modelo', 'Define o alcance da leitura.'], ['O número de usuários simultâneos', 'Não é um limite de usuários.'], ['O tempo de vida do modelo', 'Não tem relação.'], ['O tamanho do arquivo de saída em disco', 'Não é esse o conceito.']])
  .cenario('exemplos', 'Escolha do tipo de modelo', 'd', 'GenAI-1.1.3', 'K2', 'Que tipo de LLM é mais adequado para essa tarefa?',
    'Priorizar considerando riscos e dependências exige raciocínio em várias etapas. Modelos de raciocínio são indicados para tarefas de alta carga cognitiva.',
    'Uma gerente quer que a IA priorize 40 casos de teste considerando risco, dependências e restrições de cronograma, justificando passo a passo.',
    [['Um LLM de raciocínio', 'É feito para inferência lógica em várias etapas.'], ['Um conversor de imagem para texto simples', 'Não resolve a lógica da tarefa.'], ['Uma planilha sem IA', 'Não atende o pedido de justificar em etapas.'], ['Um modelo básico sem nenhuma adaptação', 'Costuma exigir adaptação.']])
  .cenario('caso', 'Modelo multimodal', 'd', 'GenAI-1.1.4', 'K2', 'O que a equipe precisa para fazer a comparação pedida?',
    'Comparar uma imagem de tela com um texto exige um modelo que processe os dois tipos de dado. Os multimodais e os modelos de linguagem visual fazem isso.',
    'Uma equipe quer que a IA compare a captura de tela de um aplicativo com a história de usuário correspondente e aponte divergências.',
    [['Um LLM multimodal, como um modelo de linguagem visual', 'Aceita imagem e texto juntos.'], ['Um modelo que só aceita texto', 'Não enxerga a imagem.'], ['Um gerador de números aleatórios', 'Não faz a análise.'], ['Um tokenizador sozinho', 'Ele só divide o texto em tokens.']])
  .vf('pontos', 'Plausível e correto', 'd', 'GenAI-1.1.2', 'K2', 'Verdadeiro ou falso: um texto gerado por um LLM que parece plausível está garantidamente correto.',
    'Os LLMs geram texto estatisticamente plausível com base no treinamento e no prompt. Plausível não é necessariamente correto, e por isso a verificação é essencial.',
    false, 'Seria verdade se o modelo checasse fatos, mas ele prevê tokens prováveis.', 'O syllabus diz que plausível não é necessariamente correto.')
  .multi('pontos', 'Tipos de IA', 'd', 'GenAI-1.1.1', 'K1', 'Quais itens fazem parte do espectro de IA citado no syllabus?',
    'O espectro inclui IA simbólica, machine learning clássico, deep learning e IA generativa. A computação quântica não aparece nesse espectro.',
    [['IA simbólica', 'Baseada em regras.'], ['Machine learning clássico', 'Baseado em dados preparados.'], ['Deep learning', 'Baseado em redes neurais.']],
    [['Computação quântica', 'Não é um dos tipos listados.'], ['Planilhas eletrônicas', 'Não são um tipo de IA.']])
  .multi('aprofundamento', 'Fontes de variação', 'd', 'GenAI-1.1.2', 'K2', 'Quais fatores contribuem para o comportamento não determinístico dos LLMs?',
    'O não determinismo vem da natureza probabilística da inferência e das configurações de hiperparâmetros. Não decorre de falhas do usuário ao digitar.',
    [['A amostragem probabilística na inferência', 'Escolhe tokens com base em probabilidades.'], ['As configurações de hiperparâmetros', 'Como a temperatura influenciam a variação.']],
    [['Erros de digitação do usuário', 'Não explicam o fenômeno.'], ['A cor do tema da interface', 'Não tem relação.']])
  .ordenar('veja', 'Do texto à resposta', 'd', 'GenAI-1.1.2', 'K2', 'Ordene as etapas básicas pelas quais o texto passa até a resposta de um LLM.',
    'O texto é primeiro dividido em tokens, depois convertido em embeddings e processado pelo transformer. Por fim o modelo prevê o próximo token e gera a resposta.',
    [['Tokenizar o texto de entrada', 'Divide em unidades.'], ['Converter os tokens em embeddings', 'Vetores numéricos.'], ['Processar no modelo transformer', 'Aprende a relação entre tokens.'], ['Prever o próximo token e gerar a resposta', 'É a inferência.']])
  .associar('pontos', 'Tipos de LLM', 'd', 'GenAI-1.1.3', 'K2', 'Associe cada tipo de LLM à sua característica.',
    'Os básicos são amplos e exigem adaptação, os ajustados por instrução seguem pedidos e os de raciocínio dominam etapas lógicas. Escolher o tipo certo depende da tarefa.',
    [['LLM básico', 'Modelo geral treinado em dados vastos, que pede adaptação', 'Base dos demais tipos.'], ['LLM ajustado por instrução', 'Refinado com pedidos e respostas esperadas', 'Melhora o seguimento de instruções.'], ['LLM de raciocínio', 'Reforçado em inferência lógica e etapas intermediárias', 'Indicado para tarefas de alta carga cognitiva.']], ['Modelo de regras'])
  .lacunas('oque', 'Modelos e tokens', 'd', 'GenAI-1.1.2', 'K1', 'Complete a frase.',
    'O texto é dividido em tokens e cada token vira um embedding. A quantidade de tokens que cabe de uma vez é a janela de contexto.',
    'O texto é dividido em {1}, cada um representado por um {2}, e o limite considerado de uma vez é a janela de {3}.',
    [['tokens', 'A tokenização produz tokens.'], ['embedding', 'É a representação numérica.'], ['contexto', 'Nome do limite.']], ['tokens', 'embedding', 'contexto', 'rede', 'regra'])
  .numerica('casos', 'Folga na janela', 'd', 'GenAI-1.1.2', 'K2', 'Um modelo tem janela de contexto de 8000 tokens. Um log tem 5500 tokens e o prompt tem 700 tokens. Quantos tokens ainda cabem na janela?',
    'Somando o log e o prompt temos 6200 tokens ocupados. Subtraindo de 8000, sobram 1800 tokens para a resposta e novas entradas.',
    1800, 0, 'tokens', ['5500 + 700 = 6200.', '8000 - 6200 = 1800.'])
  .curta('pontos', 'SLM', 'd', 'GenAI-1.1.2', 'K1', 'Como se chamam os modelos de linguagem compactos, com menos parâmetros que os grandes, voltados a soluções leves e focadas? Responda com a sigla.',
    'Os modelos de linguagem pequenos são conhecidos pela sigla SLM. Eles consomem menos recursos e podem ser ajustados para tarefas específicas.',
    ['SLM', 'slms', 'modelo de linguagem pequeno'], 'SLM vem de Small Language Model.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoGenaiG01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

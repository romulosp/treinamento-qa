(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaGenai', './estrutura');

  var M = {
    id: 'g01', titulo: 'Fundamentos de IA generativa e LLMs', tipo: 'padrao',
    roteiro: 'Uma frase entra na tela e se quebra em pequenos blocos coloridos, os tokens. Cada bloco vira uma fileira de números e voa para um mapa onde palavras parecidas ficam próximas. Um contador de tokens enche uma barra, a janela de contexto, e a animação mostra o que acontece quando ela transborda.',
    oque: [
      'A inteligência artificial é um campo amplo. A IA simbólica usa regras e símbolos para imitar decisões. O machine learning clássico aprende com dados preparados e serve, por exemplo, para classificar defeitos. O deep learning usa redes neurais para achar padrões em dados enormes. A IA generativa usa deep learning para criar conteúdo novo, como texto, imagem ou código.',
      'Um LLM, ou modelo de linguagem grande, é um modelo generativo treinado em quantidades enormes de texto. Ele quebra o texto em tokens, transforma cada token em um embedding (um vetor de números que guarda relações de significado) e usa a arquitetura transformer para prever o próximo token. O resultado é um texto plausível, mas plausível não é o mesmo que correto.',
      'Os LLMs têm comportamento não determinístico: a mesma pergunta pode render respostas diferentes. A janela de contexto limita quantos tokens o modelo considera de uma vez. Há três famílias: modelos básicos, ajustados por instrução e de raciocínio. Os multimodais aceitam também imagens, áudio e vídeo, e os modelos de linguagem visual ligam imagem e texto.'
    ],
    analogia: [
      'Imagine um colega que leu uma biblioteca inteira, mas só responde completando frases com a palavra mais provável. Ele escreve com fluência, mas não confere os fatos. O LLM é assim: eloquente, rápido e sem compromisso automático com a verdade.',
      'Os tokens são as peças de um quebra-cabeça de letras, o embedding é a posição de cada peça num mapa onde peças parecidas ficam vizinhas, e a janela de contexto é a mesa onde só cabem tantas peças ao mesmo tempo.'
    ],
    veja: ['Na animação, você digita uma frase de teste e vê a contagem de tokens subir. Quando o texto passa do limite da janela, as primeiras peças caem da mesa e o modelo deixa de enxergá-las, o que explica respostas que ignoram o começo de um log muito longo.'],
    quando: [
      'Você usa estes conceitos sempre que decide qual modelo e qual tamanho de entrada usar numa tarefa de teste, por exemplo analisar um log grande, ler uma captura de tela ou gerar casos de teste.',
      'Saber a diferença entre os tipos de modelo ajuda a escolher: um modelo ajustado por instrução serve para tarefas diretas, e um de raciocínio é melhor quando a tarefa exige várias etapas lógicas.'
    ],
    pontos: [
      'Espectro de IA: simbólica (regras), machine learning clássico (dados preparados), deep learning (redes neurais) e IA generativa (cria conteúdo).',
      'LLMs são modelos de GenAI baseados em transformer, treinados em grandes conjuntos de texto; SLMs são modelos menores e mais leves.',
      'Tokenização divide o texto em tokens; embeddings são vetores que guardam relações semânticas entre tokens.',
      'Na inferência o modelo prevê o próximo token; o resultado é plausível, não necessariamente correto.',
      'O comportamento é não determinístico por causa da amostragem probabilística e dos hiperparâmetros.',
      'Janela de contexto é o volume de tokens considerado de uma vez; maior janela custa mais processamento e tempo.',
      'Modelos básicos exigem adaptação; ajustados por instrução seguem pedidos; de raciocínio fazem inferência em várias etapas.',
      'Multimodais processam texto, imagem, som e vídeo; modelos de linguagem visual unem imagem e texto.',
      'Modelo de fundação é outro nome para o modelo básico: treinado em dados amplos e diversos, adaptável a muitas tarefas e base de modelos mais específicos.',
      'A janela de contexto soma o prompt e a resposta. Exemplo: janela de 8.000 tokens, prompt de 5.500 e resposta de 1.800 ocupam 7.300 e sobram 700. Um texto além do limite (como uma especificação de 200 páginas) faz o modelo ignorar partes.',
      'Caminho de um prompt: o texto é dividido em tokens, os tokens viram embeddings, o transformer calcula o próximo token mais provável e os tokens da resposta são convertidos de volta em texto. Custo e limites são medidos em tokens.',
      'Temperatura é um parâmetro de amostragem: valores maiores deixam a resposta mais variada. Temperatura, amostragem probabilística e a formulação do prompt influenciam a variação das respostas.'
    ],
    armadilhas: [
      'Achar que o LLM entende como uma pessoa: ele prevê o próximo token a partir de padrões.',
      'Confundir deep learning com IA generativa: a segunda usa a primeira para criar conteúdo.',
      'Achar que um texto bem escrito é um texto correto: plausível não é verdadeiro.',
      'Achar que uma janela de contexto maior sempre é melhor: ela aumenta custo e tempo de processamento.',
      'Achar que repetir a mesma pergunta dá sempre a mesma resposta: o comportamento é não determinístico.',
      'O LLM não verifica a veracidade dos fatos antes de responder: gera o texto mais provável. A verificação cabe a quem usa a resposta.',
      'Modelos de raciocínio geram etapas intermediárias antes da resposta final; são indicados para regras com várias condições encadeadas ou priorização com justificativa passo a passo.'
    ],
    exemplos: [
      'Uma equipe cola um log de 50 mil linhas no chat e percebe que a análise ignora os primeiros erros, porque o texto excedeu a janela de contexto.',
      'Um testador envia uma captura de tela de um formulário e a descrição da história de usuário a um modelo multimodal, que aponta um botão fora do que foi pedido.',
      'Uma empresa escolhe um modelo pequeno (SLM) para gerar rascunhos simples de casos de teste, economizando recursos.'
    ],
    caso: {
      situacao: 'Uma equipe pediu a um chat que analisasse um relatório de regressão de milhares de linhas e recebeu um resumo que não mencionava as falhas do início do arquivo.',
      decisao: 'Percebeu o limite da janela de contexto, dividiu o relatório em partes menores e pediu um resumo de cada parte antes de consolidar.',
      resultado: 'O resumo final cobriu todas as falhas e o time passou a medir a contagem de tokens antes de enviar textos grandes.'
    },
    casos: [
      { situacao: 'Um testador pergunta a mesma coisa duas vezes e recebe respostas diferentes.', problema: 'Ele acha que o modelo está quebrado.', solucao: 'Lembrar que a amostragem é probabilística e que há variação natural entre execuções.', resultado: 'A equipe passa a validar o conteúdo e não a forma exata do texto.' },
      { situacao: 'Uma tarefa exige comparar regras de negócio e priorizar testes por risco e dependência.', problema: 'Um modelo simples erra a lógica de várias etapas.', solucao: 'Usar um modelo de raciocínio para esse tipo de tarefa.', resultado: 'A priorização sai mais coerente, embora ainda deva ser revisada.' },
      { situacao: 'O time quer que a IA compare uma tela com a história de usuário.', problema: 'Um modelo só de texto não enxerga a imagem.', solucao: 'Usar um modelo multimodal ou de linguagem visual com a captura e o texto.', resultado: 'Discrepâncias visuais aparecem junto com as regras escritas.' }
    ],
    aprofundamento: [
      'Os modelos básicos são pré-treinados em dados vastos e exigem adaptação para tarefas específicas. Os ajustados por instrução passam por mais um estágio com pares de pedido e resposta esperada, o que melhora o seguimento de instruções. Os de raciocínio vão além, com treino em tarefas que exigem inferência lógica e etapas intermediárias.',
      'Em modelos multimodais a tokenização é adaptada a cada tipo de dado: imagens, por exemplo, são convertidas em embeddings por componentes de linguagem visual antes de entrar no transformer. Isso permite casos de teste que combinam dados textuais e pistas visuais.',
      'Embeddings colocam textos de significado parecido próximos no espaço vetorial, o que permite comparar similaridade e sustenta buscas semânticas, como as usadas em RAG.'
    ],
    revisao: [
      'Qual tipo de IA usa um sistema baseado em regras e símbolos para imitar decisões humanas? IA simbólica. A IA simbólica representa o conhecimento com símbolos e regras lógicas. Ela difere do aprendizado de máquina, que aprende com dados.',
      'O que é um LLM? Um modelo de IA generativa treinado em grandes volumes de texto. Um LLM é um modelo de linguagem grande, de IA generativa, treinado em enormes conjuntos de texto.',
      'O que é tokenização em modelos de linguagem? Dividir o texto em unidades menores chamadas tokens. A tokenização divide o texto em unidades menores chamadas tokens, que podem ser caracteres, subpalavras ou palavras. Isso converte a linguagem em uma forma que o modelo consegue processar.',
      'O que representam os embeddings? Representações numéricas dos tokens que capturam relações de significado. Embeddings são vetores numéricos que codificam relações semânticas, sintáticas e contextuais entre tokens. Tokens com significado parecido ficam próximos nesse espaço.',
      'O que a janela de contexto limita? A quantidade de tokens considerada de uma vez pelo modelo. Passar do limite faz o modelo perder parte da entrada.',
      'Uma gerente quer que a IA priorize 40 casos de teste considerando risco, dependências e restrições de cronograma, justificando passo a passo. Que tipo de LLM é mais adequado para essa tarefa? Um LLM de raciocínio. Priorizar considerando riscos e dependências exige raciocínio em várias etapas. Modelos de raciocínio são indicados para tarefas de alta carga cognitiva.',
      'Uma equipe quer que a IA compare a captura de tela de um aplicativo com a história de usuário correspondente e aponte divergências. O que a equipe precisa para fazer a comparação pedida? Um LLM multimodal, como um modelo de linguagem visual. Comparar uma imagem de tela com um texto exige um modelo que processe os dois tipos de dado. Os multimodais e os modelos de linguagem visual fazem isso.',
      'Falso: um texto gerado por um LLM que parece plausível está garantidamente correto. Os LLMs geram texto estatisticamente plausível com base no treinamento e no prompt. Plausível não é necessariamente correto, e por isso a verificação é essencial.',
      'Fazem parte do espectro de IA citado no syllabus: IA simbólica; Machine learning clássico; Deep learning. O espectro inclui IA simbólica, machine learning clássico, deep learning e IA generativa. A computação quântica não aparece nesse espectro.',
      'Contribuem para o comportamento não determinístico dos LLMs: A amostragem probabilística na inferência; As configurações de hiperparâmetros. O não determinismo vem da natureza probabilística da inferência e das configurações de hiperparâmetros. Não decorre de falhas do usuário ao digitar.',
      'Ordem correta (as etapas básicas pelas quais o texto passa até a resposta de um llm): Tokenizar o texto de entrada; depois Converter os tokens em embeddings; depois Processar no modelo transformer; depois Prever o próximo token e gerar a resposta. O texto é primeiro dividido em tokens, depois convertido em embeddings e processado pelo transformer.',
      'Associação (cada tipo de llm à sua característica): LLM básico corresponde a Modelo geral treinado em dados vastos, que pede adaptação; LLM ajustado por instrução corresponde a Refinado com pedidos e respostas esperadas; LLM de raciocínio corresponde a Reforçado em inferência lógica e etapas intermediárias. Os básicos são amplos e exigem adaptação, os ajustados por instrução seguem pedidos e os de raciocínio dominam etapas lógicas. Escolher o tipo certo depende da tarefa.',
      'O texto é dividido em tokens, cada um representado por um embedding, e o limite considerado de uma vez é a janela de contexto. O texto é dividido em tokens e cada token vira um embedding. A quantidade de tokens que cabe de uma vez é a janela de contexto.',
      'Um modelo tem janela de contexto de 8000 tokens. Um log tem 5500 tokens e o prompt tem 700 tokens. Quantos tokens ainda cabem na janela? Resposta: 1800. Somando o log e o prompt temos 6200 tokens ocupados.',
      'Como se chamam os modelos de linguagem compactos, com menos parâmetros que os grandes, voltados a soluções leves e focadas? Responda com a sigla. SLM. Os modelos de linguagem pequenos são conhecidos pela sigla SLM. Eles consomem menos recursos e podem ser ajustados para tarefas específicas.',
      'Qual item pertence à IA generativa e não à IA simbólica clássica? Um modelo que gera texto novo a partir de um prompt. A IA generativa produz conteúdo novo, como texto e imagens, a partir de padrões aprendidos. A IA simbólica usa regras e lógica explícitas.',
      'O que é um token em um modelo de linguagem? Uma unidade de texto processada pelo modelo. É a unidade de texto, como uma palavra, parte de palavra ou símbolo, que o modelo processa. O custo e o limite de contexto são medidos em tokens.',
      'Para que servem os embeddings? Representar significado em vetores para comparar similaridade. Representam textos como vetores numéricos que capturam significado, de modo que textos semelhantes ficam próximos no espaço vetorial. Sustentam buscas por similaridade.',
      'O que limita a janela de contexto de um LLM? A quantidade total de tokens considerada de uma vez. Textos além do limite ficam de fora.',
      'Por que um LLM pode produzir uma resposta plausível porém incorreta? Porque prevê o texto mais provável sem verificar fatos. O modelo gera texto estatisticamente provável, sem verificar fatos. Por isso a saída precisa de verificação humana, especialmente em dados críticos.',
      'O que é um modelo de fundação? Modelo treinado em dados amplos e adaptável a várias tarefas. É um modelo treinado em grandes volumes de dados diversos, que pode ser adaptado a muitas tarefas. Serve de base para modelos mais específicos.',
      'O que distingue um modelo ajustado a instruções (instruction-tuned)? Foi refinado para seguir instruções do usuário. Foi refinado para seguir instruções e responder de forma útil em formato de conversa, além de apenas continuar texto. Isso facilita o uso por prompts.',
      'Qual característica se atribui aos modelos de raciocínio? Geram etapas intermediárias antes da resposta, útil em tarefas complexas. Não eliminam erros.',
      'O que é um modelo multimodal? Processa mais de um tipo de dado, como texto e imagem. É um modelo capaz de processar ou gerar mais de um tipo de dado, como texto e imagem. Permite, por exemplo, analisar a captura de uma tela.',
      'Por que o mesmo prompt pode gerar respostas diferentes em execuções diferentes? Porque há amostragem probabilística controlada por parâmetros. Os modelos amostram a próxima palavra a partir de probabilidades, e parâmetros como a temperatura controlam essa variação. Isso afeta a reprodutibilidade.',
      'O que é um modelo de linguagem pequeno (SLM)? Modelo menor, mais barato e rápido, com menos capacidade geral. É um modelo com bem menos parâmetros que os grandes, mais barato e rápido, e que pode rodar em ambientes restritos, com menor capacidade geral. Serve para tarefas específicas.',
      'Um testador colou uma especificação de 200 páginas em um prompt, e o modelo ignorou os requisitos finais. Qual limitação provavelmente afetou o resultado? A janela de contexto foi excedida. Se o texto excede a janela de contexto, parte do conteúdo fica de fora e o modelo não a considera. É preciso dividir o material ou resumir em etapas.',
      'A equipe precisa analisar regras de negócio com várias condições encadeadas e achar inconsistências. Que tipo de modelo é o mais adequado? Um modelo de raciocínio. Um modelo de raciocínio é indicado quando a tarefa exige várias etapas lógicas, aceitando maior custo e tempo. Para tarefas simples, um modelo menor basta.',
      'O testador quer enviar a imagem de uma tela com erro e perguntar o que parece estar errado na interface. Qual tipo de modelo permite essa análise? Um modelo multimodal que aceita imagem. Um modelo multimodal com capacidade visual interpreta imagens e texto juntos, podendo descrever o que há na tela. Um modelo só de texto não faria isso.',
      'Conceitos fazem parte do funcionamento básico de um LLM: Tokenização; Embeddings; Janela de contexto. Tokenização, embeddings e janela de contexto descrevem como o texto é processado. Compilação de código não faz parte.',
      'Tipos de modelo mencionados no contexto de IA generativa: Modelo de fundação; Modelo ajustado a instruções; Modelo de raciocínio. Modelos de fundação, ajustados a instruções e de raciocínio são tipos distintos. Modelos de compilação não são categoria.',
      'Podem influenciar a variação das respostas: Temperatura; Amostragem probabilística; Formulação do prompt. A temperatura, a amostragem e a formulação do prompt influenciam. O tamanho do monitor não influencia.',
      'Falso: um LLM verifica automaticamente a veracidade de cada fato antes de responder. O modelo gera texto provável e não verifica fatos por conta própria.',
      'Ordem correta (o caminho de um prompt até a resposta): O texto do prompt é dividido em tokens; depois Os tokens viram representações numéricas; depois O modelo calcula a próxima palavra mais provável; depois Os tokens da resposta são convertidos em texto. Depois, convertida em texto.',
      'Associação (cada tipo de modelo à sua característica): Modelo de fundação corresponde a Treinado em dados amplos e adaptável; Modelo ajustado a instruções corresponde a Refinado para seguir instruções do usuário; Modelo de raciocínio corresponde a Decompõe problemas em etapas antes de responder. Os tipos de modelo se distinguem pelo treinamento e pelo uso a que se destinam.',
      'O texto é dividido em tokens, e a janela de contexto limita quantos são considerados. O texto é dividido em tokens. A janela de contexto limita quantos tokens o modelo considera.',
      'A janela de contexto de um modelo é de 8.000 tokens. O prompt usa 5.500 tokens e a resposta esperada precisa de 1.800. Quantos tokens ainda sobram? Resposta: 700. Somam-se 5.500 e 1.800, que dão 7.300. Subtraindo de 8.000, sobram 700 tokens.',
      'Qual é a sigla, em inglês, de grande modelo de linguagem? LLM. É LLM, de Large Language Model. É a base da IA generativa de texto.',
      'Como se chamam as representações numéricas que capturam o significado de textos? embeddings. São os embeddings. Textos semelhantes ficam próximos no espaço vetorial.'
    ],
    dicas: [
      'Memorize os quatro tipos de IA e uma tarefa típica de cada um: regras, classificação, redes neurais e geração de conteúdo.',
      'Distinga com cuidado os três tipos de LLM: básico (amplo, precisa de adaptação), ajustado por instrução (segue pedidos) e de raciocínio (várias etapas).',
      'Se a pergunta falar em resultados diferentes para a mesma entrada, a resposta é não determinismo.'
    ],
    pratique: { texto: 'Pegue um parágrafo de uma especificação e estime quantos tokens ele tem (algo como três quartos de uma palavra por token em inglês e um pouco mais em português). Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'genai'; })[0], 1, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaGenaiG01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

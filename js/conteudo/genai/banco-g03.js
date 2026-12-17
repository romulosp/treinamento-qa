(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('genai', 'g03');

  b.unica('pontos', 'Componentes do prompt', 'f', 'GenAI-2.1.1', 'K1', 'Qual conjunto lista os seis componentes de um prompt estruturado para teste?',
    'Os seis componentes são função, contexto, instrução, dados de entrada, restrições e formato de saída. Todos contribuem para clareza e precisão.',
    [['Função, contexto, instrução, dados de entrada, restrições e formato de saída', 'É a lista oficial.'], ['Título, autor, data, versão, rodapé e capa', 'São elementos de um documento.'], ['Pergunta, resposta, nota, prova, erro e acerto', 'Não são componentes de prompt.'], ['Entrada, processo, saída, memória, disco e rede', 'Descrevem um computador.']])
  .unica('pontos', 'Prompt do sistema', 'f', 'GenAI-2.1.3', 'K2', 'O que define o prompt do sistema?',
    'O prompt do sistema orienta o comportamento geral do LLM durante a sessão. Ele costuma ser definido pelo desenvolvedor ou testador.',
    [['O comportamento, o tom e as regras gerais do LLM na sessão', 'É o seu papel.'], ['A pergunta específica de cada interação', 'Isso é o prompt do usuário.'], ['O resultado final da conversa', 'Não é a resposta do modelo.'], ['A contagem de tokens usados', 'Não é o seu papel.']])
  .unica('oque', 'Encadeamento', 'm', 'GenAI-2.1.2', 'K2', 'O que é o encadeamento de prompts?',
    'O encadeamento divide uma tarefa em etapas intermediárias, verificando e refinando a saída de cada uma antes da próxima. Isso aumenta a acurácia em tarefas complicadas.',
    [['Dividir a tarefa em etapas, verificando cada saída antes de seguir', 'É a definição.'], ['Enviar o mesmo prompt várias vezes seguidas', 'Isso é repetição.'], ['Dar muitos exemplos ao modelo', 'Isso é poucos disparos.'], ['Pedir ao modelo que crie o prompt', 'Isso é meta prompting.']])
  .unica('oque', 'Poucos disparos', 'm', 'GenAI-2.1.2', 'K2', 'O que caracteriza o prompting de poucos disparos?',
    'O prompt inclui alguns exemplos que mostram o comportamento desejado. Zero disparo não tem exemplo, e um disparo tem apenas um.',
    [['O prompt inclui mais de um exemplo do resultado desejado', 'É a definição.'], ['O prompt não inclui nenhum exemplo', 'Isso é zero disparo.'], ['O modelo gera seu próprio prompt', 'Isso é meta prompting.'], ['O prompt é dividido em etapas verificadas', 'Isso é encadeamento.']])
  .unica('oque', 'Meta prompting', 'm', 'GenAI-2.1.2', 'K2', 'No meta prompting, quem cria ou refina o prompt?',
    'A própria IA gera ou refina prompts em um ciclo iterativo, e o testador avalia e ajusta. Isso reduz o esforço manual de desenhar bons prompts.',
    [['A própria IA, com avaliação e ajustes do testador', 'É a ideia central.'], ['Somente o desenvolvedor do modelo', 'Não é assim.'], ['Um compilador automático', 'Não se trata disso.'], ['Ninguém, o prompt é fixo', 'O ciclo é iterativo.']])
  .cenario('exemplos', 'Escolhendo a técnica', 'd', 'GenAI-2.1.2', 'K2', 'Qual técnica está sendo usada?',
    'Fornecer exemplos de histórias com os cenários esperados orienta o modelo a repetir o padrão. Isso é prompting de poucos disparos.',
    'O prompt traz duas histórias de usuário, cada uma com seu cenário em formato Dado, Quando, Então, e pede o cenário de uma terceira história.',
    [['Prompting de poucos disparos', 'Há mais de um exemplo no prompt.'], ['Zero disparo', 'Não há exemplos no zero disparo.'], ['Meta prompting', 'O modelo não está criando o prompt.'], ['Prompt do sistema', 'Não trata do comportamento geral.']])
  .cenario('casos', 'Etapas verificadas', 'd', 'GenAI-2.1.2', 'K2', 'Qual técnica descreve o processo?',
    'Dividir a análise em etapas e checar cada saída antes de continuar é encadeamento de prompts. Ele reduz propagação de erros.',
    'Uma analista pede primeiro as ambiguidades de uma história, corrige a lista e só então pede a avaliação da testabilidade com base na lista corrigida.',
    [['Encadeamento de prompts', 'Cada etapa é verificada antes da próxima.'], ['Poucos disparos', 'Não há exemplos no processo.'], ['Prompt do usuário apenas', 'Descreve só o tipo de prompt.'], ['Geração aleatória', 'Não é uma técnica.']])
  .vf('pontos', 'Prompt do sistema constante', 'd', 'GenAI-2.1.3', 'K2', 'Verdadeiro ou falso: o prompt do sistema muda a cada pergunta do usuário.',
    'O prompt do sistema permanece constante durante a sessão e fixa o comportamento geral. Quem muda a cada interação é o prompt do usuário.',
    false, 'Seria verdade para o prompt do usuário, mas não para o do sistema.', 'O prompt do sistema permanece constante durante toda a sessão.')
  .multi('pontos', 'Elementos do prompt', 'd', 'GenAI-2.1.1', 'K2', 'Quais itens são componentes de um prompt estruturado para teste?',
    'Função, restrições e formato de saída fazem parte da estrutura. Preço e assinatura digital não são componentes.',
    [['Função', 'Define a persona.'], ['Restrições', 'Limitam como aplicar a instrução.'], ['Formato de saída', 'Define a forma da resposta.']],
    [['Preço da licença', 'Não é componente.'], ['Assinatura digital', 'Não é componente.']])
  .multi('pontos', 'Características do prompt do usuário', 'd', 'GenAI-2.1.3', 'K2', 'Quais afirmações descrevem o prompt do usuário?',
    'O prompt do usuário traz a tarefa de cada interação, é visível e deve ser focado e bem estruturado. Ele não fixa o comportamento geral da sessão.',
    [['Muda a cada interação', 'Cada pedido é novo.'], ['É visível para quem usa o chatbot', 'Faz parte do contexto imediato.'], ['Deve ter instruções explícitas, contexto e formato de saída', 'Boas práticas de estruturação.']],
    [['É oculto e fixo durante toda a sessão', 'Isso descreve o prompt do sistema.'], ['É escolhido pelo provedor do modelo', 'Não é assim.']])
  .ordenar('veja', 'Encadeamento de análise', 'd', 'GenAI-2.1.2', 'K3', 'Ordene as etapas de um encadeamento para analisar uma história de usuário.',
    'A análise segue do mais simples ao mais completo: primeiro ambiguidades, depois testabilidade e por fim completude. Cada saída é revisada antes da etapa seguinte.',
    [['Identificar ambiguidades e verificar a lista', 'Primeira etapa.'], ['Avaliar a testabilidade com a lista corrigida', 'Segunda etapa.'], ['Avaliar a completude e refinar os critérios de aceite', 'Etapa final.']])
  .associar('pontos', 'Técnica e uso', 'd', 'GenAI-2.1.2', 'K2', 'Associe cada técnica ao seu uso típico.',
    'Cada técnica resolve um problema diferente: etapas, formato repetitivo ou criação do próprio prompt. Associá-las evita confusão na prova.',
    [['Encadeamento de prompts', 'Tarefas complexas verificadas etapa por etapa', 'Divide em subtarefas.'], ['Poucos disparos', 'Saídas repetitivas num formato específico', 'Usa exemplos.'], ['Meta prompting', 'Criar prompts para novas tarefas', 'A IA ajuda a escrever o prompt.']], ['Prompt de sistema'])
  .lacunas('oque', 'Componentes e técnicas', 'd', 'GenAI-2.1.1', 'K1', 'Complete a frase.',
    'O componente que define a persona é a função, e o que descreve a tarefa é a instrução. Juntos eles orientam o modelo.',
    'A {1} define a persona que o modelo adota, e a {2} descreve a tarefa a executar.',
    [['função', 'Define a perspectiva do modelo.'], ['instrução', 'Descreve a tarefa.']], ['função', 'instrução', 'restrição', 'saída'])
  .numerica('casos', 'Exemplos no prompt', 'd', 'GenAI-2.1.2', 'K3', 'Um prompt tem 3 exemplos de 120 tokens cada, uma instrução de 80 tokens e dados de 340 tokens. Quantos tokens tem o prompt no total?',
    'Os exemplos somam 3 vezes 120, ou 360 tokens. Somando instrução e dados, 360 mais 80 mais 340, chegamos a 780 tokens.',
    780, 0, 'tokens', ['3 x 120 = 360.', '360 + 80 + 340 = 780.'])
  .curta('oque', 'Zero disparo', 'd', 'GenAI-2.1.2', 'K1', 'Como se chama o prompting em que nenhum exemplo é fornecido, e o modelo usa só o conhecimento prévio?',
    'No zero disparo o prompt não traz exemplos e o modelo depende do conhecimento prévio. Com um exemplo seria um disparo, e com vários, poucos disparos.',
    ['zero disparo', 'prompting de zero disparo', 'zero-shot', 'zero shot'], 'É o prompting de zero disparo.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoGenaiG03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaGenai', './estrutura');

  var M = {
    id: 'g03', titulo: 'Estrutura de prompts, técnicas e prompts de sistema', tipo: 'padrao',
    roteiro: 'Seis peças coloridas, função, contexto, instrução, dados de entrada, restrições e formato de saída, se encaixam num quadro e formam um prompt completo. Em seguida três trilhos aparecem: uma corrente de etapas (encadeamento), um molde com exemplos (poucos disparos) e uma lâmpada que cria o próprio prompt (meta prompting).',
    oque: [
      'Um prompt estruturado para teste tem seis componentes: função (a persona do modelo), contexto (o objeto de teste e o cenário), instrução (a tarefa, clara e objetiva), dados de entrada (histórias, critérios, código, capturas), restrições (limites e cuidados) e formato de saída (como a resposta deve ser organizada).',
      'Três técnicas principais complementam a estrutura. O encadeamento de prompts divide a tarefa em etapas, verificando cada saída antes da seguinte. O prompting de poucos disparos dá exemplos no prompt (zero disparo não dá nenhum, um disparo dá um). O meta prompting pede ao modelo que crie ou refine o próprio prompt.',
      'Há ainda dois tipos de prompt. O prompt do sistema define o comportamento geral do modelo, fica constante na sessão e normalmente não é visível ao usuário do chatbot. O prompt do usuário é o pedido de cada interação e muda a cada vez.'
    ],
    analogia: [
      'Pedir algo a um LLM é como pedir um serviço a um profissional novo. Você diz quem ele deve ser (função), onde está (contexto), o que fazer (instrução), com que material (dados), o que evitar (restrições) e como entregar (formato). Quanto mais claro o pedido, menos retrabalho.',
      'O encadeamento é montar um móvel em etapas conferindo cada uma. Poucos disparos é mostrar uma foto do móvel pronto. Meta prompting é pedir ao próprio marceneiro que escreva o manual. O prompt do sistema é o regulamento da oficina, e o do usuário é a encomenda do dia.'
    ],
    veja: ['Na animação, um pedido vago ("faça testes") gera uma resposta genérica. À medida que cada uma das seis peças é adicionada, a resposta fica mais precisa, no formato pedido, e o selo de qualidade acende.'],
    quando: [
      'Use a estrutura de seis componentes sempre que o pedido for importante o bastante para ser repetido ou auditado. Combine-a com a técnica adequada: encadeamento para tarefas complexas com verificação, poucos disparos para saídas repetitivas e meta prompting quando você não sabe como começar.',
      'Use o prompt do sistema para fixar tom, regras e restrições de um assistente de teste, e o prompt do usuário para a tarefa concreta de cada momento.'
    ],
    pontos: [
      'Seis componentes: função, contexto, instrução, dados de entrada, restrições e formato de saída.',
      'Instruções devem ser claras, imperativas e concisas, com os requisitos da tarefa.',
      'Encadeamento de prompts: etapas intermediárias com verificação e refinamento a cada passo; mais acurácia em tarefas complicadas.',
      'Poucos disparos: mais de um exemplo no prompt; zero disparo não tem exemplo e um disparo tem um.',
      'Meta prompting: a IA gera ou refina prompts em ciclo iterativo, útil quando a eficiência do prompt importa ou o testador não sabe começar.',
      'Prompt do sistema: define comportamento, tom e regras para toda a conversa, definido pelo desenvolvedor ou testador, em geral oculto ao usuário.',
      'Prompt do usuário: entrada concreta de cada interação, visível, focada e bem estruturada.',
      'Nomes em inglês: zero disparo é zero-shot, um disparo é one-shot, poucos disparos é few-shot; encadeamento é prompt chaining; prompt do sistema é system prompt. Zero disparo funciona para tarefas simples ou comuns; poucos disparos, quando o formato ou estilo é específico (por exemplo, o formato interno de casos da empresa).',
      'Função das restrições: delimitar o que o modelo deve ou não fazer, como tamanho, tom e escopo, reduzindo desvios. Função do formato de saída: deixar a resposta fácil de revisar e reutilizar. Um prompt que diz só gere testes produz resultado genérico; melhore com contexto, restrições e formato de saída.',
      'No encadeamento, a saída de um prompt alimenta o seguinte, com verificação entre as etapas. Exemplo: extrair as regras da especificação, gerar casos a partir das regras, revisar e consolidar e fazer a validação humana final.'
    ],
    armadilhas: [
      'Misturar as técnicas: poucos disparos exige exemplos; encadeamento exige etapas; meta prompting pede ao modelo um prompt.',
      'Achar que zero disparo é a mesma coisa que um disparo: zero não tem exemplo, um tem exatamente um.',
      'Achar que o prompt do sistema muda a cada pergunta: ele fica constante na sessão.',
      'Esquecer o formato de saída e depois reclamar que a resposta veio desorganizada.',
      'Achar que a estrutura de seis componentes substitui as técnicas: ela é combinada com elas.',
      'Os exemplos do few-shot não retreinam o modelo: só mostram o padrão esperado dentro daquele prompt.',
      'Prompt gerado por meta prompting ainda precisa de revisão humana antes do uso.',
      'Os dois prompts influenciam a resposta: o do sistema traz papel e regras gerais aplicadas a todas as interações; o do usuário traz a tarefa do momento.'
    ],
    exemplos: [
      'Função: analista de testes sênior. Contexto: app de pagamentos. Instrução: gerar condições de teste. Dados: história de usuário. Restrições: cobrir apenas o fluxo de cartão. Formato: tabela com ID, condição e prioridade.',
      'Um prompt de poucos disparos traz duas histórias com seus cenários em Gherkin e pede o cenário para uma terceira história.',
      'Um prompt de sistema diz ao assistente que responda de forma formal, cite princípios de teste e evite especulação.'
    ],
    caso: {
      situacao: 'Uma equipe pedia "gere casos de teste" e recebia listas genéricas e inconsistentes.',
      decisao: 'Passou a usar um modelo com os seis componentes, incluindo dois exemplos de casos no formato da empresa e um prompt de sistema com o tom e as regras do time.',
      resultado: 'Os casos passaram a vir no formato padrão, com menos retrabalho na revisão.'
    },
    casos: [
      { situacao: 'Uma análise de requisito complexa gera uma resposta confusa quando pedida de uma vez.', problema: 'A tarefa é grande demais para um único prompt.', solucao: 'Encadear: primeiro ambiguidades, depois testabilidade e por fim completude, verificando cada saída.', resultado: 'Os erros são pegos cedo e o resultado final é mais acurado.' },
      { situacao: 'O time precisa de cenários em Gherkin sempre no mesmo padrão.', problema: 'A IA varia o formato a cada resposta.', solucao: 'Usar poucos disparos com exemplos do padrão desejado.', resultado: 'A saída segue o formato e fica consistente.' },
      { situacao: 'Uma testadora não sabe como pedir à IA uma análise de relatórios de teste.', problema: 'Ela não consegue formular um bom prompt.', solucao: 'Usar meta prompting: descrever o objetivo e pedir à IA que proponha o prompt, depois refiná-lo.', resultado: 'Ela obtém um prompt melhor com menos esforço.' }
    ],
    aprofundamento: [
      'O meta prompting funciona como um pareamento entre a pessoa e a IA: o testador descreve o objetivo, o modelo propõe um prompt, a pessoa avalia e ajusta. É útil para tarefas flexíveis e dinâmicas, e pode também embutir exemplos que depois serão adaptados.',
      'O prompt do sistema pode conter partes da estrutura, como função, contexto e restrições. O prompt do usuário traz instrução, dados de entrada e formato de saída da tarefa específica. Essa divisão evita repetir regras a cada pergunta.',
      'Contas de tokens: some todas as partes. 3 exemplos de 120 tokens mais instrução de 80 dão 440; acrescentando dados de 340, o total é 780.'
    ],
    revisao: [
      'Qual conjunto lista os seis componentes de um prompt estruturado para teste? Função, contexto, instrução, dados de entrada, restrições e formato de saída. Os seis componentes são função, contexto, instrução, dados de entrada, restrições e formato de saída. Todos contribuem para clareza e precisão.',
      'O que define o prompt do sistema? O comportamento, o tom e as regras gerais do LLM na sessão. O prompt do sistema orienta o comportamento geral do LLM durante a sessão. Ele costuma ser definido pelo desenvolvedor ou testador.',
      'O que é o encadeamento de prompts? Dividir a tarefa em etapas, verificando cada saída antes de seguir. O encadeamento divide uma tarefa em etapas intermediárias, verificando e refinando a saída de cada uma antes da próxima. Isso aumenta a acurácia em tarefas complicadas.',
      'O que caracteriza o prompting de poucos disparos? O prompt inclui mais de um exemplo do resultado desejado. O prompt inclui alguns exemplos que mostram o comportamento desejado. Zero disparo não tem exemplo, e um disparo tem apenas um.',
      'No meta prompting, quem cria ou refina o prompt? A própria IA, com avaliação e ajustes do testador. A própria IA gera ou refina prompts em um ciclo iterativo, e o testador avalia e ajusta. Isso reduz o esforço manual de desenhar bons prompts.',
      'O prompt traz duas histórias de usuário, cada uma com seu cenário em formato Dado, Quando, Então, e pede o cenário de uma terceira história. Qual técnica está sendo usada? Prompting de poucos disparos. Fornecer exemplos de histórias com os cenários esperados orienta o modelo a repetir o padrão. Isso é prompting de poucos disparos.',
      'Uma analista pede primeiro as ambiguidades de uma história, corrige a lista e só então pede a avaliação da testabilidade com base na lista corrigida. Qual técnica descreve o processo? Encadeamento de prompts. Dividir a análise em etapas e checar cada saída antes de continuar é encadeamento de prompts. Ele reduz propagação de erros.',
      'Falso: o prompt do sistema muda a cada pergunta do usuário. O prompt do sistema permanece constante durante a sessão e fixa o comportamento geral. Quem muda a cada interação é o prompt do usuário.',
      'São componentes de um prompt estruturado para teste: Função; Restrições; Formato de saída. Função, restrições e formato de saída fazem parte da estrutura. Preço e assinatura digital não são componentes.',
      'Descrevem o prompt do usuário: Muda a cada interação; É visível para quem usa o chatbot; Deve ter instruções explícitas, contexto e formato de saída. O prompt do usuário traz a tarefa de cada interação, é visível e deve ser focado e bem estruturado. Ele não fixa o comportamento geral da sessão.',
      'Ordem correta (as etapas de um encadeamento para analisar uma história de usuário): Identificar ambiguidades e verificar a lista; depois Avaliar a testabilidade com a lista corrigida; depois Avaliar a completude e refinar os critérios de aceite. A análise segue do mais simples ao mais completo: primeiro ambiguidades, depois testabilidade e por fim completude. Cada saída é revisada antes da etapa seguinte.',
      'Associação (cada técnica ao seu uso típico): Encadeamento de prompts corresponde a Tarefas complexas verificadas etapa por etapa; Poucos disparos corresponde a Saídas repetitivas num formato específico; Meta prompting corresponde a Criar prompts para novas tarefas. Cada técnica resolve um problema diferente: etapas, formato repetitivo ou criação do próprio prompt. Associá-las evita confusão na prova.',
      'A função define a persona que o modelo adota, e a instrução descreve a tarefa a executar. O componente que define a persona é a função, e o que descreve a tarefa é a instrução. Juntos eles orientam o modelo.',
      'Um prompt tem 3 exemplos de 120 tokens cada, uma instrução de 80 tokens e dados de 340 tokens. Quantos tokens tem o prompt no total? Resposta: 780. Os exemplos somam 3 vezes 120, ou 360 tokens. Somando instrução e dados, 360 mais 80 mais 340, chegamos a 780 tokens.',
      'Como se chama o prompting em que nenhum exemplo é fornecido, e o modelo usa só o conhecimento prévio? zero disparo. No zero disparo o prompt não traz exemplos e o modelo depende do conhecimento prévio. Com um exemplo seria um disparo, e com vários, poucos disparos.',
      'Quais elementos compõem um prompt bem estruturado para teste? Contexto, instrução, dados de entrada, restrições e formato de saída. Um prompt completo traz contexto, instrução, dados de entrada, restrições e formato de saída. Isso reduz respostas vagas ou fora do esperado.',
      'Por que especificar o formato de saída no prompt? Facilita revisar e reutilizar a resposta. Sem isso, a saída varia.',
      'Qual é a função das restrições em um prompt? Delimitar o que o modelo deve ou não fazer. As restrições delimitam o que o modelo deve ou não fazer, como tamanho, tom e escopo, reduzindo desvios. Prompts sem limites tendem a divagar.',
      'O que é o prompt de zero disparo (zero-shot)? Descreve a tarefa sem fornecer exemplos. O prompt apenas descreve a tarefa, sem fornecer exemplos. Funciona para tarefas simples ou comuns.',
      'Quando o prompt de poucos disparos (few-shot) é mais indicado? Quando o padrão desejado é específico e exemplos ajudam. Os exemplos orientam sem retreinar.',
      'O que é o encadeamento de prompts (prompt chaining)? Dividir a tarefa em etapas em que a saída de uma alimenta a seguinte. A tarefa é dividida em etapas, e a saída de cada prompt alimenta o seguinte, com verificação possível entre elas. Favorece tarefas complexas.',
      'O que é meta prompting? Usar o LLM para criar ou melhorar prompts. É usar o LLM para ajudar a criar ou melhorar prompts, pedindo que ele sugira a estrutura ou refine a instrução. O resultado ainda precisa de avaliação.',
      'O que é o prompt do sistema? Instrução de fundo com papel e regras aplicada a todas as interações. É a instrução de fundo que define o papel, o tom e as regras gerais do modelo, normalmente definida pelo desenvolvedor e aplicada a todas as interações. O usuário envia o prompt do usuário por cima.',
      'O time quer que o LLM escreva casos de teste exatamente no formato interno da empresa, com campos específicos. Qual técnica é a mais adequada? Prompt de poucos disparos com exemplos do formato. Poucos disparos: dar dois ou três exemplos do formato desejado ajuda o modelo a reproduzi-lo. Zero disparo seria menos previsível.',
      'O time precisa analisar uma especificação longa, extrair as regras de negócio e gerar casos a partir delas. Qual técnica ajuda a reduzir erros? Encadeamento de prompts em etapas verificáveis. O encadeamento divide a tarefa em etapas verificáveis, como extrair regras, gerar casos e revisar, melhorando o controle. Um único prompt grande esconde erros.',
      'O prompt diz apenas: gere testes. O resultado vem genérico e longo. Que melhoria no prompt é a mais provável de ajudar? Incluir contexto, restrições e formato de saída. Acrescentar contexto, restrições e formato de saída, pois o prompt original só diz gere testes. Instruções mais ricas guiam o modelo.',
      'Elementos de um prompt estruturado: Contexto; Instrução; Formato de saída. Contexto, instrução e formato de saída são elementos. Um orçamento não faz parte do prompt.',
      'Técnicas de prompting: Zero disparo; Poucos disparos; Encadeamento de prompts. Zero disparo, poucos disparos e encadeamento são técnicas. Compilar o prompt não é técnica.',
      'Sobre prompts do sistema e do usuário são corretas: O do sistema define papel e regras gerais; O do usuário traz a tarefa do momento; Os dois influenciam a resposta. O prompt do sistema define regras gerais e o do usuário traz a tarefa do momento.',
      'Verdadeiro: o prompt de poucos disparos fornece exemplos da tarefa ao modelo. Os exemplos mostram o padrão esperado, ajudando a seguir formato e estilo. Eles não retreinam o modelo.',
      'Ordem correta (um encadeamento para gerar casos de teste): Extrair as regras da especificação; depois Gerar casos de teste a partir das regras; depois Revisar e consolidar os casos; depois Validação humana final. Extraem-se as regras, geram-se os casos e então se revisa a saída, com checagem humana entre as etapas. A ordem reduz erros.',
      'Associação (cada técnica de prompting ao seu uso típico): Zero disparo corresponde a Tarefas simples descritas sem exemplo; Poucos disparos corresponde a Padrão específico ilustrado com exemplos; Encadeamento corresponde a Tarefa complexa dividida em etapas. Cada técnica de prompting responde a uma necessidade diferente.',
      'Um prompt estruturado traz contexto, instrução e formato de saída. O prompt tem instrução e formato de saída. Também pode ter exemplos.',
      'Um prompt de poucos disparos usa 3 exemplos de 120 tokens cada e uma instrução de 80 tokens. Quantos tokens tem o prompt? Resposta: 440. Os exemplos somam 3 x 120 = 360. Com a instrução de 80, o total é 440 tokens.',
      'Como se chama, em inglês, a técnica de prompt sem exemplos? zero-shot. É o zero-shot. A tarefa é descrita sem exemplos.',
      'Qual prompt define o papel e as regras gerais do modelo, ficando por trás da conversa? prompt do sistema. É o prompt do sistema, também chamado de system prompt. Aplica-se a todas as interações.'
    ],
    dicas: [
      'Decore os seis componentes na ordem: função, contexto, instrução, dados de entrada, restrições e formato de saída.',
      'Se a questão falar em dividir a tarefa e verificar cada etapa, é encadeamento; se falar em dar exemplos, é poucos disparos; se falar em a IA gerar o prompt, é meta prompting.',
      'Prompt do sistema = regras constantes e geralmente invisíveis; prompt do usuário = pedido de cada vez.'
    ],
    pratique: { texto: 'Escreva um prompt com os seis componentes para pedir condições de teste de uma tela de login. Marque cada componente com uma cor e depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'genai'; })[0], 2, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaGenaiG03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

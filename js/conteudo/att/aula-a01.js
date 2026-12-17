(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAtt', './estrutura');

  var M = {
    id: 'a01', titulo: 'Engenharia de requisitos para testadores ágeis', tipo: 'padrao',
    roteiro: 'Um épico gigante aparece como um mapa. Uma lupa percorre storyboards, mapa de histórias, personas, diagramas e casos de uso, e cada técnica acende lacunas em vermelho. Depois um funil de elicitação (questionário quantitativo, qualitativo e entrevista) transforma essas lacunas em critérios de aceite testáveis.',
    oque: [
      'A engenharia de requisitos ajuda equipes ágeis a refinar histórias e épicos, dar contexto, considerar impactos e dependências e achar lacunas, como requisitos não funcionais que faltam. No ágil, essas técnicas são aplicadas durante todo o projeto, de modo menos formal, com feedback contínuo e participação de toda a equipe, e não só do analista de negócios ou do product owner.',
      'Para analisar histórias e épicos, o testador usa técnicas como storyboards (representação visual do fluxo), mapeamento de histórias (prioridade na horizontal e sofisticação na vertical), personas (usuários arquetípicos), diagramas (entidade-relacionamento, classes, UML) e casos de uso.',
      'A engenharia de requisitos tem quatro etapas: elicitação, documentação, negociação e validação, e gestão. Para identificar critérios de aceite, o testador usa técnicas de elicitação, como questionários quantitativos (muitos stakeholders, critérios não funcionais), questionários qualitativos (menos pessoas, critérios funcionais) e entrevistas qualitativas, além de INVEST, SMART e técnicas de teste como partição de equivalência e valor limite.'
    ],
    analogia: [
      'Pense em planejar uma viagem em grupo. O storyboard é o roteiro desenhado dia a dia, o mapa de histórias é a lista do que é essencial e do que é opcional, as personas são os perfis dos viajantes (a criança, o idoso, o mochileiro) e os casos de uso são os passeios possíveis. Quem testa o roteiro descobre as lacunas antes de sair de casa.',
      'A elicitação é conversar com os viajantes: o questionário fechado conta quantos querem praia, o aberto descobre por quê, e a entrevista aprofunda o contexto.'
    ],
    veja: ['Na animação, uma história "o usuário compra um produto" entra no funil. A persona "cliente com deficiência visual" revela um critério de acessibilidade que faltava, o mapa de histórias mostra qual é o menor fluxo de compra para o smoke test, e o critério final aparece escrito de forma testável.'],
    quando: [
      'Use essas técnicas no refinamento do backlog, quando as histórias ainda estão vagas, e a cada iteração, ao detalhar critérios de aceite e planejar testes.',
      'Elas também servem para decidir o que automatizar primeiro, para achar histórias que faltam num épico e para descobrir stakeholders esquecidos.'
    ],
    pontos: [
      'Técnicas: storyboards, mapeamento de histórias, personas, diagramas e casos de uso, todas úteis ao testador para achar lacunas e gerar condições de teste.',
      'Mapeamento de histórias: eixo horizontal é a prioridade e o eixo vertical é a sofisticação da implementação; ajuda a derivar o smoke test e a prioridade dos testes.',
      'Personas ajudam a achar lacunas e inconsistências, elicitar critérios de aceite e descobrir caminhos de teste exploratório.',
      'Casos de uso ajudam a garantir histórias testáveis e bem dimensionadas, revelar stakeholders esquecidos e achar interfaces e pontos de integração.',
      'Etapas da engenharia de requisitos: elicitação, documentação, negociação e validação, e gestão.',
      'Elicitação: questionário quantitativo (muitos stakeholders, não funcional), qualitativo (poucos, funcional) e entrevista qualitativa (contexto e causas).',
      'INVEST, SMART e técnicas de teste (partição de equivalência, valor limite, tabela de decisão, transição de estado) avaliam critérios de aceite.',
      'História de usuário segue o formato: Como um papel, eu quero algo, para obter um benefício. Ela diz quem precisa, o que precisa e para quê, e ganha critérios de aceite.',
      'Épico é um item grande de trabalho, que não cabe numa iteração. Antes de implementar, ele é dividido em histórias pequenas e entregáveis, cada uma com valor e critérios de aceite. Exemplo: épico de 40 pontos com histórias de até 5 pontos exige no mínimo 8 histórias.',
      'O mapa de histórias também organiza as histórias ao longo da jornada do usuário (atividades na ordem em que acontecem), ajudando a planejar fatias de entrega.',
      'INVEST significa Independente, Negociável, Valiosa, Estimável, Pequena (Small) e Testável. Ser grande demais nunca é uma característica INVEST.',
      'Critério de aceite testável tem condição e resultado observáveis e mensuráveis, por exemplo: a busca devolve resultados em até 2 segundos para 95% das consultas. Termos como rápido ou tempo razoável devem ser reescritos com o analista e o dono do produto.',
      'Observação do usuário no seu ambiente revela tarefas implícitas que ele não sabe descrever. Protótipos tornam a ideia concreta e provocam feedback realista, revelando necessidades não ditas.'
    ],
    armadilhas: [
      'Confundir o storyboard da engenharia de requisitos com o painel de tarefas do ágil.',
      'Achar que a engenharia de requisitos é só do analista de negócios: no ágil, toda a equipe participa.',
      'Achar que critério de aceite validado nunca muda: ele está sujeito a mudanças e precisa de gestão de configuração.',
      'Trocar quantitativo e qualitativo: o quantitativo gera dados numéricos de muitos stakeholders; o qualitativo gera profundidade de poucos.',
      'Ignorar conflitos entre stakeholders: todo conflito esquecido pode comprometer o projeto.',
      'Questionário é técnica quantitativa: dá amplitude, alcança muitas pessoas a baixo custo e gera dados fáceis de agregar, mas aprofunda pouco. Entrevista dá profundidade (motivações, porquês) e exige tempo. Muitas vezes o melhor é combinar: questionário amplo e depois entrevistas com um grupo específico.',
      'Critérios contraditórios na mesma história (ou entre áreas) não são resolvidos pelo testador sozinho: ele leva o conflito ao dono do produto para decidir e ajustar os critérios.',
      'Requisitos de qualidade, como desempenho, são fáceis de esquecer e caros quando descobertos tarde. Elicite-os com a mesma atenção dos funcionais e com critérios mensuráveis.',
      'Personas ajudam a lembrar perfis esquecidos (por exemplo, idosos com pouca familiaridade digital), mas não substituem o contato com usuários reais.'
    ],
    exemplos: [
      'O mapa de histórias de uma loja mostra que "buscar, escolher e pagar" é o fluxo mínimo, e esse caminho vira o smoke test.',
      'A persona "usuário idoso" faz a equipe incluir um critério de aceite sobre tamanho de fonte.',
      'Um questionário fechado enviado a 300 clientes mede a satisfação com o tempo de resposta e vira um critério não funcional numérico.'
    ],
    caso: {
      situacao: 'Uma equipe recebeu o épico "gerenciar assinatura" com poucas histórias e critérios vagos, e o time temia entregar algo incompleto.',
      decisao: 'O testador montou um storyboard do fluxo, criou duas personas, listou os casos de uso e aplicou INVEST e partição de equivalência nos critérios, levando as lacunas ao refinamento.',
      resultado: 'Surgiram duas histórias esquecidas (cancelamento e troca de plano) e critérios mensuráveis, que reduziram retrabalho nas iterações.'
    },
    casos: [
      { situacao: 'Uma história diz que o sistema deve ser rápido.', problema: 'O critério não é mensurável.', solucao: 'Usar um questionário quantitativo e métricas para definir limites de tempo de resposta.', resultado: 'O critério passa a ser testável.' },
      { situacao: 'Dois stakeholders querem comportamentos opostos para a mesma história.', problema: 'Os critérios de aceite entram em conflito.', solucao: 'Identificar e negociar o conflito e validar a decisão com todos.', resultado: 'Um único critério validado evita retrabalho.' },
      { situacao: 'O time não sabe por onde começar os testes de um sistema grande.', problema: 'Falta noção do essencial.', solucao: 'Montar o mapa de histórias e testar primeiro o fluxo mais básico.', resultado: 'O smoke test cobre o essencial e orienta as prioridades.' }
    ],
    aprofundamento: [
      'A elicitação envolve descobrir, entender, documentar e revisar necessidades e restrições. A documentação pode usar linguagem natural, modelos (como diagramas de transição de estado) ou exemplos, alinhada ao nível de adesão da equipe aos princípios do Manifesto Ágil. Na negociação e validação resolvem-se conflitos e o conteúdo da história é validado, por exemplo, como uma definição de feito.',
      'Há ainda técnicas de observação, de criatividade (como os seis chapéus do pensamento) e de apoio (como prototipagem de baixa fidelidade). O repertório do testador influencia a qualidade dos critérios elicitados.',
      'Outra forma de descrever o ciclo: elicitar necessidades, analisar e resolver conflitos, especificar requisitos e critérios e validar com os interessados. A preparação de uma história a partir de um épico segue: dividir o épico, definir critérios de aceite, refinar e estimar com o time e planejar na iteração.',
      'O testador técnico contribui na análise de histórias avaliando a testabilidade, apontando ambiguidades e propondo critérios verificáveis antes da implementação, o que reduz retrabalho. Critérios claros reduzem retrabalho, permitem testes objetivos e alinham expectativas, mas não eliminam a necessidade de testar.',
      'Contas comuns: 240 de 300 respostas é 80%; 18% de 1.200 questionários é 216 respostas.'
    ],
    revisao: [
      'O que representa o eixo horizontal de um mapeamento de histórias? A ordem de prioridade das histórias. O eixo horizontal representa a ordem de prioridade das histórias, e o vertical a sofisticação da implementação. Isso ajuda a derivar o smoke test.',
      'O que é uma persona na engenharia de requisitos? Um arquétipo de usuário que ilustra como o sistema será usado. Persona é um personagem fictício ou arquétipo que ilustra como usuários típicos interagem com o sistema. Ajuda a achar lacunas e critérios de aceite.',
      'Para que tipo de situação o questionário quantitativo é mais adequado? Muitos stakeholders e critérios não funcionais. Gera dados numéricos comparáveis.',
      'O que a entrevista qualitativa fornece? Contexto, antecedentes e causas, de onde derivam critérios de aceite. Ela é flexível e traz informações sobre antecedentes, contextos e causas. Dela se derivam critérios de aceite relacionados ao contexto da história.',
      'Como os casos de uso ajudam os testadores? Revelando stakeholders esquecidos e pontos de integração. Eles ajudam a garantir histórias testáveis e bem dimensionadas, a revelar stakeholders esquecidos e a identificar interfaces e pontos de integração. Também mostram a relação entre épicos e histórias.',
      'Duas áreas do negócio querem regras diferentes para o cancelamento de pedidos, e os critérios de aceite ficaram contraditórios. Qual etapa da engenharia de requisitos trata do problema? Negociação e validação. Conflitos entre stakeholders devem ser identificados, negociados e resolvidos na etapa de negociação e validação. Conflitos esquecidos comprometem o projeto.',
      'A equipe precisa de um critério de aceite numérico para tempo de resposta, com opiniões de centenas de usuários. Qual técnica de elicitação é mais adequada? Questionário quantitativo. Um grande número de pessoas e um critério não funcional pedem um questionário quantitativo. Ele gera dados numéricos para uma conclusão mensurável.',
      'Falso: no ágil, as técnicas de engenharia de requisitos são responsabilidade exclusiva do analista de negócios. No ágil elas são aplicadas durante todo o projeto, com participação de toda a equipe. A abordagem é menos formal e usa feedback contínuo.',
      'São técnicas de engenharia de requisitos citadas para analisar histórias e épicos: Storyboards; Personas; Diagramas, como UML e entidade-relacionamento. Storyboards, personas e diagramas estão entre elas. Profiling de memória não é técnica de requisitos.',
      'Técnicas podem ser usadas para identificar e avaliar critérios de aceite: INVEST; SMART; Análise de valor limite. INVEST, SMART e técnicas de teste como valor limite servem para isso. Medir linhas de código não avalia um critério de aceite.',
      'Ordem correta (as etapas da engenharia de requisitos): Elicitação; depois Documentação; depois Negociação e validação; depois Gestão. Começa-se descobrindo as necessidades, depois registra-se e negocia-se e, por fim, gerencia-se a mudança. A ordem mostra o ciclo de vida do requisito.',
      'Associação (cada técnica a um benefício para o testador): Storyboard corresponde a Visualizar o fluxo funcional e achar lacunas de lógica; Mapeamento de histórias corresponde a Determinar o fluxo básico para o smoke test; Personas corresponde a Identificar tipos de usuário e critérios. Cada técnica expõe um tipo de lacuna: de fluxo, de prioridade ou de tipos de usuário. Associá-las ajuda a escolher a certa em cada caso.',
      'O questionário quantitativo usa perguntas fechadas e gera dados numéricos, e o qualitativo usa perguntas abertas. O qualitativo serve a menos stakeholders.',
      'Em um questionário quantitativo, 240 de 300 pessoas respondem que o tempo de resposta é aceitável. Que porcentagem considera aceitável? Resposta: 80. Dividindo 240 por 300 obtemos 0,8, ou 80 por cento. Esse número pode virar parte de um critério de aceite não funcional.',
      'Qual sigla de seis letras, usada para avaliar a qualidade de histórias de usuário, significa Independente, Negociável, Valiosa, Estimável, Pequena e Testável? INVEST. A sigla é INVEST, formada pelas iniciais em inglês dessas características. Ela também pode ajudar a avaliar critérios de aceite.',
      'Qual formato é típico de uma história de usuário? Como um papel, eu quero algo, para obter um benefício. A história descreve quem precisa de algo, o que precisa e para quê, no formato Como um papel, eu quero algo, para obter um benefício. Os critérios de aceite a complementam.',
      'O que é um épico no desenvolvimento ágil? Um item grande que será dividido em histórias menores. Um épico é um item grande de trabalho que precisa ser dividido em histórias menores antes da implementação. Serve para agrupar uma meta ampla.',
      'Para que serve um mapa de histórias? Organizar histórias ao longo da jornada do usuário e planejar entregas. O mapa organiza as histórias ao longo da jornada do usuário, mostrando atividades e a ordem de valor das entregas. Ajuda a planejar fatias de entrega.',
      'O que é uma persona em engenharia de requisitos? Uma representação fictícia de um grupo típico de usuários. É uma representação fictícia, baseada em dados, de um grupo típico de usuários, com objetivos e contexto. Ajuda a decidir e testar com o usuário em mente.',
      'O que descreve um caso de uso? A interação de um ator com o sistema para atingir um objetivo. Descreve a interação entre um ator e o sistema para atingir um objetivo, com fluxo principal e fluxos alternativos. Dele se derivam testes.',
      'Qual é uma característica das entrevistas como técnica de elicitação? Coletam informações qualitativas e permitem aprofundar respostas. As entrevistas coletam informações qualitativas e permitem aprofundar respostas por meio de perguntas de acompanhamento. Exigem tempo e preparo.',
      'Qual é uma vantagem dos questionários na elicitação? Alcançam muitas pessoas e geram dados fáceis de agregar. Alcançam muitas pessoas com custo relativamente baixo e produzem dados fáceis de agregar. Em contrapartida, aprofundam pouco as respostas.',
      'Quando a observação do usuário em seu ambiente é especialmente útil? Quando há tarefas implícitas que o usuário não sabe descrever. Quando o usuário não consegue descrever bem suas ações ou há tarefas implícitas que só aparecem na prática. Revela necessidades não declaradas.',
      'Qual é o benefício de usar protótipos na elicitação? Tornam as ideias concretas e provocam feedback realista. Protótipos tornam as ideias concretas, permitindo que usuários reajam a algo visível e revelem necessidades que não tinham explicitado. Reduzem o risco de entender errado.',
      'Qual critério de aceite é testável? A busca devolve resultados em até 2 segundos para 95% das consultas. Um critério testável tem condição e resultado observáveis, como a busca devolver resultados em até 2 segundos para 95% das consultas. Termos vagos não permitem veredito objetivo.',
      'Qual é a contribuição do testador técnico na análise de histórias? Avaliar testabilidade e propor critérios verificáveis. Ele avalia a testabilidade, aponta ambiguidades e propõe critérios verificáveis antes da implementação. Isso reduz retrabalho.',
      'Por que combinar técnicas quantitativas e qualitativas de elicitação? Amplitude e profundidade se complementam. As quantitativas dão amplitude e as qualitativas dão profundidade, e juntas diminuem o risco de entender mal a necessidade. A escolha depende do objetivo.',
      'Por que requisitos de qualidade, como desempenho, devem ser elicitados com a mesma atenção dos funcionais? Porque, se esquecidos, são descobertos tarde e custam caro. Requisitos de qualidade são facilmente esquecidos e, se descobertos tarde, custam caro. Eles também precisam de critérios mensuráveis.',
      'O produto tem 20 mil usuários e o time quer saber, de forma estatística, quais funções eles mais usam e quais faltam. Qual técnica de elicitação é a mais adequada para esse levantamento? Questionário aplicado a uma amostra grande. Um questionário alcança muitos usuários com baixo custo e gera dados quantitativos sobre preferências. Entrevistas seriam inviáveis em tal escala.',
      'Os usuários abandonam o carrinho de compras, e o time quer entender os motivos por trás disso. Qual técnica de elicitação é a mais adequada para coletar esses dados? Entrevistas qualitativas com usuários que abandonaram. Entrevistas qualitativas permitem entender motivações e dificuldades em profundidade, com perguntas de acompanhamento. Números sozinhos explicam pouco o porquê.',
      'Dois critérios da mesma história se contradizem: um permite pagar com boleto em qualquer valor e outro o proíbe acima de mil reais. Qual é o melhor encaminhamento? Levar o conflito ao dono do produto para decidir e ajustar os critérios. O testador deve levar o conflito ao dono do produto e aos autores para decidir qual regra vale, e atualizar critérios e testes. Testar duas regras contraditórias não resolve.',
      'Um épico, o checkout completo, é grande demais para uma iteração. Como o time deve proceder? Dividir em histórias menores com critérios de aceite. O épico deve ser dividido em histórias pequenas e entregáveis, cada uma com valor e critérios de aceite. O mapa de histórias ajuda a decidir a ordem.',
      'O time só pensa em usuários jovens, mas o produto é usado também por idosos com pouca familiaridade digital. Qual artefato ajuda a garantir que os testes considerem esses usuários? Personas que representem os perfis de usuário. Personas descrevem perfis de usuários com objetivos e contexto, e guiam decisões e testes. Elas ajudam a escolher dados e cenários realistas.',
      'O critério diz que a tela deve carregar em um tempo razoável. O que o testador técnico deve fazer? Pedir que o critério seja reescrito em termos mensuráveis. Deve questionar e reescrever o critério em termos mensuráveis, junto com o analista e o dono do produto. Assim o teste é objetivo.',
      'Uma empresa quer redesenhar o app de bancos e precisa saber o que a maioria usa e por que alguns clientes o evitam. Qual combinação de técnicas é a mais apropriada? Questionário amplo seguido de entrevistas com quem evita o app. Questionários dão visão estatística dos hábitos e entrevistas aprofundam as dificuldades dos grupos que mais sofrem. A combinação reduz o risco de interpretar mal.',
      'Representam artefatos de requisitos em contextos ágeis: Histórias de usuário; Épicos; Mapas de histórias. Histórias de usuário, épicos, personas e mapas de histórias são artefatos usuais. Planilhas de custo não são artefatos de requisito.',
      'Técnicas de elicitação de requisitos: Entrevistas; Questionários; Observação. Entrevistas, questionários, observação e prototipação são técnicas conhecidas. Compilação de código não é.',
      'Benefícios de critérios de aceite claros: Menos retrabalho; Testes objetivos; Expectativas alinhadas. Critérios claros reduzem retrabalho, permitem testes objetivos e alinham expectativas. Não eliminam a necessidade de testar.',
      'Para que as personas ajudam o time: Entender necessidades dos usuários; Escolher cenários realistas; Priorizar funções. Ajudam a entender necessidades, priorizar funções e escolher cenários realistas de teste. Não substituem o contato com usuários reais.',
      'Características descrevem boas histórias de usuário, pela sigla INVEST: Independente; Valiosa; Testável. INVEST indica histórias independentes, negociáveis, valiosas, estimáveis, pequenas e testáveis. Ser grande demais não é uma delas.',
      'Falso: questionários são técnicas qualitativas que aprofundam cada resposta individual. Questionários são, em geral, técnicas quantitativas que reúnem respostas de muitos participantes. O aprofundamento é a força das entrevistas.',
      'Verdadeiro: épicos costumam ser divididos em histórias menores antes de serem implementados. Um épico é grande demais para uma iteração e precisa ser fatiado. Cada fatia deve entregar valor.',
      'Verdadeiro: um requisito sem critério verificável é difícil de testar de forma objetiva. Sem critério verificável, o veredito do teste depende de opinião. Por isso o testador cobra critérios mensuráveis.',
      'Ordem correta (as etapas típicas da engenharia de requisitos): Elicitar necessidades dos interessados; depois Analisar e resolver conflitos; depois Especificar os requisitos e critérios; depois Validar com os interessados. Primeiro se elicita, depois se analisa e especifica, e por fim se valida com os envolvidos. O ciclo pode se repetir.',
      'Ordem correta (a preparação de uma história a partir de um épico): Dividir o épico em histórias; depois Definir critérios de aceite; depois Refinar e estimar com o time; depois Planejar na iteração. O épico é dividido em histórias, ganha critérios, é refinado com o time e só então entra na iteração. Esse fluxo evita surpresas.',
      'Associação (cada técnica de elicitação à sua característica): Questionário corresponde a Alcança muitos participantes com dados agregáveis; Entrevista corresponde a Aprofunda motivações com perguntas de acompanhamento; Observação corresponde a Revela tarefas implícitas no ambiente real. Cada técnica atende a um tipo de pergunta sobre a necessidade dos usuários.',
      'Associação (cada artefato ao seu uso): Persona corresponde a Representa um perfil típico de usuário; Mapa de histórias corresponde a Organiza histórias na jornada do usuário; Caso de uso corresponde a Descreve a interação de um ator com o sistema. Esses artefatos organizam e detalham os requisitos de formas diferentes.',
      'O épico é dividido em histórias menores antes da implementação. Um épico é grande e se divide em histórias. Cada história deve ser pequena e testável.',
      'Questionários favorecem a amplitude, e entrevistas favorecem a profundidade. Questionários são úteis para volume e entrevistas para profundidade. A escolha depende do objetivo.',
      'Um questionário foi enviado a 1.200 usuários e 18% responderam. Quantas respostas foram recebidas? Resposta: 216. Calcula-se 18% de 1.200, ou seja, 0,18 x 1.200. Resultam 216 respostas.',
      'Um épico estimado em 40 pontos será dividido em histórias de no máximo 5 pontos cada. Quantas histórias, no mínimo, serão necessárias? Resposta: 8. Dividem-se os 40 pontos pelo máximo de 5 por história. São 8 histórias no mínimo.',
      'Qual é a sigla, em inglês, que resume as boas características de uma história de usuário (independente, negociável, valiosa, estimável, pequena e testável)? INVEST. A sigla é INVEST, formada pelas iniciais das seis características. Serve de lista de verificação para histórias.',
      'Qual técnica de elicitação coleta respostas padronizadas de muitas pessoas, de forma quantitativa? questionário. É o questionário, também chamado de survey. Gera dados agregáveis.',
      'Como se chama a representação fictícia de um grupo típico de usuários, usada para guiar decisões de produto? persona. Chama-se persona. Ela reúne objetivos, contexto e comportamento do grupo.'
    ],
    dicas: [
      'Associe cada técnica ao seu benefício principal: storyboard e fluxo, mapa de histórias e prioridade, persona e tipos de usuário, diagrama e estrutura de dados, caso de uso e stakeholders.',
      'Questionário quantitativo combina com muitos stakeholders e critérios não funcionais; qualitativo combina com poucos stakeholders e critérios funcionais.',
      'Lembre as quatro etapas na ordem: elicitação, documentação, negociação e validação, gestão.'
    ],
    pratique: { texto: 'Pegue uma história de usuário real e escreva duas personas diferentes e um critério de aceite para cada uma. Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'att'; })[0], 1, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaAttA01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

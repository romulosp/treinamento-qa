(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAct', './estrutura');

  var M = {
    id: 't03', titulo: 'Processos e regras de negócio: BPMN, DMN e testes derivados de modelos', tipo: 'padrao',
    roteiro: 'Um fluxograma se desenha em tempo real: um círculo de início, tarefas retangulares, um losango de decisão que abre dois caminhos e um círculo grosso de fim. Uma tabela de decisão se acopla a uma tarefa de regra de negócio. Depois uma caneta colore, caminho por caminho, os trajetos que viram testes de aceite, até todos os itens de cobertura ficarem verdes.',
    oque: [
      'Processos críticos de negócio, como pedido de caixa, integração de pessoal ou planejamento de produção, precisam funcionar sem interrupção. Garantir isso é um objetivo do teste de aceite, a chamada garantia do processo de negócio. Para dar uma linguagem comum a quem analisa negócio e a quem testa, usam-se dois padrões da OMG: BPMN, para o fluxo do processo, e DMN, para as decisões e regras de negócio dentro do fluxo.',
      'O BPMN usa um subconjunto de elementos: eventos de início, meio e fim, atividades (tarefa e subprocesso, com tarefas indefinidas, de serviço, de usuário e de regra de negócio), gateways exclusivo e paralelo, fluxo de sequência, pistas (pool e lanes), objeto de dados e anotação. Neste syllabus só se usam processos privados, internos. A DMN, por sua vez, entra com tabelas de decisão: nome, cláusulas de entrada e de saída, saídas, anotações e regras, ligadas ao processo por tarefas de regra de negócio.',
      'Os modelos viram testes por meio de critérios de cobertura, no estilo do teste baseado em modelo. Os itens de cobertura típicos são histórias, requisitos e riscos anotados no modelo, decisões das tabelas, cenários de usuário (caminhos diferentes) e todos os caminhos, geralmente sem laços. Combinam-se testes que cubram cada item pelo menos uma vez, e vale misturar critérios, por exemplo todos os caminhos do cenário principal e um caminho de cada alternativo.',
      'Boas práticas de modelagem para aceite: não descrever tudo, apenas o que será testado; usar tabelas de decisão para regras; manter diagramas simples, com subprocessos; modelar em colaboração entre negócio e teste; e anotar histórias, requisitos, riscos e prioridades. No ATDD, os modelos ajudam a detalhar comportamento e critérios nas sessões de refinamento, geram testes com a cobertura necessária, apontam o que muda na manutenção e na regressão, e funcionam como documentação viva. A geração automática de testes pode produzir os scripts.'
    ],
    analogia: [
      'O BPMN é o mapa de metrô do processo: estações são tarefas, bifurcações são decisões, e cada linha é um caminho possível. A DMN é o quadro de regras da catraca: dependendo do tipo de bilhete e do horário, a saída é uma tarifa. Testar é percorrer as linhas e conferir cada regra do quadro.',
      'Escolher um critério de cobertura é como decidir quantas linhas do metrô percorrer: todas, ou só a principal e uma de cada ramal.'
    ],
    veja: ['Na animação, um pedido percorre início, validar pedido, decisão de crédito e fim. A decisão abre dois caminhos, e uma tarefa de regra de negócio consulta uma tabela de três regras. Cada caminho e cada regra acende em verde quando um teste o cobre.'],
    quando: [
      'Use BPMN e DMN quando o comportamento a testar é um fluxo com decisões e regras e o negócio precisa validar o entendimento antes de testar.',
      'Use critérios de cobertura sobre o modelo para saber quando há testes suficientes e para escolher os testes de regressão depois de uma mudança.'
    ],
    pontos: [
      'BPMN representa o fluxo do processo; DMN representa as decisões e regras de negócio.',
      'Subconjunto BPMN do syllabus: eventos de início, meio e fim; tarefa e subprocesso; gateways exclusivo e paralelo; fluxo de sequência; pool e lanes; objeto de dados e anotação.',
      'Quatro tipos de tarefa: indefinida, de serviço, de usuário e de regra de negócio.',
      'Tabela de decisão DMN: nome, entradas, saídas, anotações e regras; ligada ao BPMN por tarefa de regra de negócio.',
      'Itens de cobertura: histórias, requisitos e riscos anotados; decisões da tabela; cenários de usuário; todos os caminhos, em geral sem laços.',
      'A cobertura total cobre cada item pelo menos uma vez; critérios podem ser combinados.',
      'Boas práticas: modelar só o que será testado, tabelas para regras, diagramas simples com subprocessos, colaboração e anotações.',
      'Comportamento dos gateways: o exclusivo (XOR) segue exatamente um caminho de saída, conforme a condição; o paralelo (AND) ativa todos os caminhos de saída ao mesmo tempo, sem avaliar condição, e na junção espera todos os ramos chegarem. O BPMN também tem gateways inclusivo e baseado em eventos, fora do subconjunto usado nos exercícios. Pools e raias (lanes) organizam as atividades por participante ou responsável e mostram as passagens de trabalho; o fluxo de sequência, uma seta contínua, define a ordem de execução; o evento de início é um círculo de borda fina.',
      'Critérios de cobertura sobre BPMN: atividades, fluxos de sequência e caminhos de início a fim. Cobrir todos os caminhos é mais forte e implica cobrir todos os fluxos de sequência. Se os testes percorrem 15 de 20 fluxos, a cobertura de fluxos é 75%.'
    ],
    armadilhas: [
      'Querer modelar todo o sistema, em vez de só o que será testado.',
      'Esquecer que DMN descreve decisões e BPMN descreve fluxo; um não substitui o outro.',
      'Considerar todos os caminhos com laços como cobertura simples: o critério costuma ignorar laços.',
      'Fazer o modelo sozinho, sem rever com negócio, perdendo a função de validar requisitos.',
      'Achar que ATDD visual com modelo é igual ao Gherkin: ele mostra fluxos graficamente.',
      'Testar um gateway paralelo como se ele escolhesse um ramo: o teste precisa verificar que os dois ramos ocorrem (por exemplo, separar estoque e emitir nota) e que o passo seguinte só acontece depois que ambos terminam.',
      'Testar contra um modelo desatualizado: se o analista diz que a regra mudou (desconto máximo de 10% para 15%), confirme a regra vigente com o negócio, atualize o modelo e os testes derivados e só então execute.'
    ],
    exemplos: [
      'Processo de crédito com início, análise, decisão exclusiva (aprovado ou recusado) e dois eventos de fim.',
      'Tabela DMN do desconto: cliente novo com compra acima de 100 recebe 10%, cliente fiel recebe 15%, os demais não recebem.',
      'Dois gateways exclusivos em sequência, cada um com duas saídas, geram quatro caminhos a cobrir.'
    ],
    caso: {
      situacao: 'Um sistema de emissão de apólices tinha regras de desconto espalhadas em documentos diferentes e ninguém sabia se todas as combinações eram testadas.',
      decisao: 'Negócio e teste modelaram o fluxo em BPMN e as regras em uma tabela de decisão DMN, e escolheram como critério cobrir cada regra e cada caminho.',
      resultado: 'Surgiram regras conflitantes ainda no modelo, e os testes de aceite cobriram todas as decisões antes da liberação.'
    },
    casos: [
      { situacao: 'O time quer garantir o fluxo de admissão de pessoas.', problema: 'O fluxo tem aprovações paralelas e decisões.', solucao: 'Modelar com gateways paralelo e exclusivo e derivar um teste por caminho.', resultado: 'O processo é validado ponta a ponta.' },
      { situacao: 'Uma regra de negócio muda.', problema: 'Não se sabe quais testes revisar.', solucao: 'Usar o modelo para identificar os caminhos e as regras afetadas e selecionar os testes de regressão.', resultado: 'A regressão fica focada no que mudou.' },
      { situacao: 'Os stakeholders não leem scripts.', problema: 'Falta validação do entendimento.', solucao: 'Revisar o diagrama simples com os stakeholders, com anotações de riscos e prioridades.', resultado: 'Defeitos de requisito aparecem antes de testar.' }
    ],
    aprofundamento: [
      'O syllabus considera modelo simples aquele com menos de 20 elementos. O limite mantém os exercícios focados na derivação de testes e na leitura dos itens de cobertura.',
      'Ferramentas de teste baseado em modelo podem gerar casos a partir do BPMN e das tabelas DMN e manter a rastreabilidade entre modelos, regras, requisitos e testes.',
      'Na tabela de decisão DMN, cada regra associa uma combinação de entradas a uma saída e costuma gerar ao menos um teste; com 3 condições booleanas e todas as combinações listadas há 8 regras. A política de acerto (hit policy) define o que fazer quando mais de uma regra se aplica ao mesmo tempo, por exemplo aceitar uma só ou coletar várias saídas.',
      'Laços no modelo, como um pedido que volta para correção até o cliente concordar: o critério de todos os caminhos costuma ignorá-los, mas quando são relevantes testa-se a passagem sem repetição, com uma repetição e com várias. Passos para derivar testes: entender o modelo, escolher o critério de cobertura, identificar os caminhos a cobrir e definir dados e casos. Diante de uma mudança: confirmar a regra com o negócio, atualizar o modelo, ajustar os testes derivados e executar.'
    ],
    revisao: [
      'Qual é a função de cada notação no teste de aceite? BPMN modela o fluxo e DMN modela as decisões e regras. O BPMN representa o fluxo do processo de negócio, e a DMN representa as decisões e regras de negócio dentro do fluxo. Elas se complementam.',
      'O que a garantia do processo de negócio busca? Confiança de que processos críticos executam sem interrupção. Busca ter confiança de que processos críticos de negócio podem ser executados sem interrupções. É um objetivo essencial do teste de aceite.',
      'Qual é um item de cobertura típico em modelos de processo de negócio? Cenários de usuário definidos por caminhos diferentes do modelo. Cenários de usuário, definidos por caminhos diferentes pelo modelo, são itens de cobertura. Outros exemplos são decisões das tabelas e requisitos anotados.',
      'Quando se atinge a cobertura total de um critério? Quando cada item é coberto pelo menos uma vez. Quando o conjunto de testes cobre cada ocorrência do item de cobertura no modelo pelo menos uma vez. Pode-se combinar critérios diferentes.',
      'Qual é uma boa prática ao modelar processos para teste de aceite? Modelar o que será testado, sem descrever tudo. Concentrar o modelo nos requisitos a serem testados, sem descrever tudo. Isso mantém o diagrama simples e útil.',
      'Uma regra de desconto depende de tipo de cliente, valor da compra e região, e o time se perde nas combinações. Que recurso ajuda mais a gerenciar essas dependências? Uma tabela de decisão DMN com as regras. Uma tabela de decisão DMN ajuda a gerenciar as dependências entre condições e resultados. Ela torna as regras explícitas e testáveis.',
      'Uma regra de aprovação de crédito mudou, e o time precisa decidir quais testes de aceite reexecutar. Como o modelo ajuda no teste de regressão? Identificar no modelo os caminhos e regras afetados e selecionar esses testes. Com o modelo, é possível identificar os caminhos e as regras afetados pela mudança e selecionar os testes de regressão relacionados. Isso economiza esforço.',
      'Verdadeiro: o critério de todos os caminhos costuma considerar os caminhos sem laços. O syllabus diz que todos os caminhos pelo modelo são cobertos geralmente sem laços. Isso evita um número infinito de caminhos.',
      'Tipos de tarefa BPMN o syllabus considera: Tarefa de serviço; Tarefa de usuário; Tarefa de regra de negócio. São quatro: indefinida, de serviço, de usuário e de regra de negócio. A tarefa de regra de negócio liga o processo a uma tabela DMN.',
      'Princípios de usar modelos de processo e regras no ATDD: Negócio e teste modelam em colaboração; Os testes são derivados dos modelos para demonstrar cobertura; Os modelos servem de documentação viva. Negócio e teste colaboram na modelagem, os modelos são revisados com os stakeholders e deles se derivam testes com a cobertura necessária. Eles também funcionam como documentação viva.',
      'Ordem correta (os passos para derivar testes de um modelo): Modelar o processo e as regras em colaboração; depois Definir os itens de cobertura; depois Identificar os testes que cobrem esses itens; depois Conferir se cada item foi coberto pelo menos uma vez. Primeiro se acorda o modelo, depois se definem os itens de cobertura e então se escolhem os testes que os cobrem. Por fim se verifica a cobertura.',
      'Associação (cada elemento bpmn à sua função): Evento de início corresponde a Começa o processo; Tarefa corresponde a Representa uma atividade a executar; Gateway exclusivo corresponde a Escolhe um caminho entre vários. Os eventos marcam início, meio e fim, a tarefa representa um trabalho, e o gateway abre ou une caminhos. O fluxo de sequência conecta os elementos.',
      'A DMN representa as decisões, e a cobertura total cobre cada item ao menos uma vez. O BPMN representa o fluxo e a DMN representa as decisões. A cobertura total exige cobrir cada item pelo menos uma vez.',
      'Um processo tem dois gateways exclusivos em sequência, cada um com duas saídas que se reúnem depois. Quantos caminhos distintos existem, sem laços? Resposta: 4. Cada gateway oferece 2 opções independentes. O total de caminhos é 2 x 2 = 4.',
      'Qual sigla designa a notação padrão da OMG para modelar processos de negócio? BPMN. A sigla é BPMN, de Business Process Model and Notation. Ela usa técnica de fluxograma.',
      'O que significa a sigla BPMN? Notação e modelo de processo de negócio. BPMN vem de Business Process Model and Notation, uma notação gráfica padronizada para modelar processos de negócio. Ela facilita a comunicação entre negócio e técnica.',
      'Para que serve a notação DMN? Modelar decisões e regras de negócio. DMN, de Decision Model and Notation, modela decisões e regras de negócio, tipicamente em tabelas de decisão. Complementa o BPMN, que modela o fluxo.',
      'O que faz um gateway exclusivo (XOR) no BPMN? Escolhe exatamente um caminho de saída. O gateway exclusivo direciona o fluxo por exatamente um dos caminhos de saída, conforme a condição. Os demais ramos não são seguidos.',
      'O que caracteriza um gateway paralelo (AND) no BPMN? Ativa todos os caminhos de saída ao mesmo tempo. O gateway paralelo ativa todos os caminhos de saída ao mesmo tempo, sem avaliar condições. Na junção, espera todos os ramos chegarem.',
      'Qual elemento do BPMN representa o início de um processo? Evento de início. O evento de início, desenhado como círculo de borda fina, indica onde o processo começa. O evento de fim marca a conclusão.',
      'O que o fluxo de sequência representa no BPMN? A ordem de execução dos elementos do processo. Representa a ordem em que as atividades, eventos e gateways de um processo são executados. É desenhado com uma seta contínua.',
      'O que significa cobrir todos os fluxos de sequência de um modelo BPMN? Cada fluxo de sequência é exercitado ao menos uma vez. Significa que os testes exercitam ao menos uma vez cada seta de sequência do modelo. Isso garante que todas as atividades e decisões foram percorridas.',
      'Qual afirmação compara a cobertura de caminhos com a de fluxos de sequência? Cobrir todos os caminhos é mais forte e implica cobrir todos os fluxos. Percorrer todos os caminhos de início a fim é mais exigente que cobrir cada fluxo, e cobrir todos os caminhos implica cobrir todos os fluxos. Em processos com laços o número de caminhos pode crescer muito.',
      'Qual é o papel de uma coluna de regra em uma tabela de decisão DMN? Associar uma combinação de condições a uma saída. Cada regra associa uma combinação de entradas a uma saída, e cada uma delas vira, em geral, ao menos um teste. Assim as regras de negócio ficam explícitas.',
      'O que define a política de acerto (hit policy) de uma tabela de decisão DMN? Como tratar regras que se aplicam ao mesmo tempo. A política de acerto determina como tratar as regras quando mais de uma pode se aplicar, por exemplo aceitando uma só ou coletando várias saídas. Ela influencia os testes necessários.',
      'O que fazer com os testes quando uma regra de negócio muda no modelo DMN? Atualizar o modelo e os testes derivados dele. Atualiza-se o modelo e os testes derivados dele, de preferência a partir do próprio modelo. A rastreabilidade mostra quais testes são afetados.',
      'Qual elemento do BPMN representa o participante responsável por um conjunto de atividades? Raia (lane) ou pool. Raias e pools organizam as atividades por responsável ou participante, tornando visíveis as passagens de trabalho. Elas ajudam a achar pontos de falha na comunicação.',
      'Qual é um item de cobertura típico em um modelo de processo? Fluxos de sequência e caminhos do processo. Atividades, eventos, gateways e fluxos de sequência são itens que podem ser cobertos. A escolha define o critério de cobertura adotado.',
      'Qual benefício a modelagem de processos e decisões traz ao teste de aceite? Tornar o comportamento explícito e permitir derivar testes sistematicamente. Os modelos tornam o comportamento esperado explícito e compartilhado, e permitem derivar testes de forma sistemática. Também revelam ambiguidades cedo.',
      'O modelo tem um gateway exclusivo com dois ramos, seguido, no fim de ambos, por outro gateway exclusivo com dois ramos, antes do evento de fim. Qual é o número de caminhos distintos e como cobri-los? 4 caminhos, com um teste para cada combinação de ramos. Com dois gateways exclusivos em série, cada um com duas saídas, há 2 x 2 = 4 caminhos. Cobrir todos eles exige quatro testes.',
      'Após a análise de crédito, o pedido pode voltar para correção e nova análise, repetindo até o cliente concordar. Como a cobertura de laços costuma ser abordada nesse caso? Testar sem repetição, com uma repetição e com várias repetições. Em laços, costuma-se cobrir ao menos a passagem sem repetir, uma repetição e mais de uma repetição, quando relevante. Assim se exercitam as fronteiras do laço.',
      'A regra de aprovação de crédito depende de renda, histórico de atrasos e tempo de relacionamento, cada um em faixas. Qual técnica ajuda a verificar todas as combinações relevantes? Tabela de decisão com uma regra por combinação relevante. Uma tabela de decisão torna explícitas as combinações das condições e permite derivar um teste por regra relevante. É a técnica adequada para regras com várias condições.',
      'O modelo DMN diz que o desconto máximo é 10%, mas o analista informou na reunião que passou a ser 15%. O que o testador deve fazer ao notar a divergência? Confirmar a regra com o analista e atualizar modelo e testes. Deve levar a divergência ao analista para confirmar a regra vigente, atualizar o modelo e os testes derivados. Testar contra um modelo desatualizado produz resultados enganosos.',
      'Depois da aprovação do pedido, o processo dispara em paralelo a separação do estoque e a emissão da nota, e só depois envia. Como os testes devem tratar o gateway paralelo? Verificar que os dois ramos ocorrem e que o envio espera ambos. Os testes precisam verificar que todos os ramos são ativados e que o processo só segue quando todos concluem. O gateway paralelo não escolhe entre caminhos.',
      'O time precisa documentar o processo de aprovação de pedidos e, separadamente, a regra que define o nível de aprovação conforme o valor. Qual notação é mais adequada para o caso? BPMN para o processo e DMN para a regra de aprovação. O fluxo de atividades se descreve com BPMN, e a regra de decisão pode ser detalhada em DMN. Usar as duas em conjunto deixa o processo e as regras claros.',
      'O time adota ATDD e usa o modelo DMN das regras de preço como entrada para os critérios. Como os modelos ajudam o ATDD nesse caso? Derivar testes de aceite do modelo antes da implementação. Os modelos servem de base comum, e os testes de aceite são derivados deles antes da implementação, alinhando negócio e desenvolvimento. Mudanças são refletidas nos modelos e nos testes.',
      'Elementos do BPMN: Evento; Atividade; Gateway. O BPMN inclui eventos, atividades, gateways e fluxos de sequência. Cláusulas de contrato e hit policy não pertencem ao BPMN.',
      'Podem servir de critério de cobertura em testes baseados em BPMN: Atividades; Fluxos de sequência; Caminhos do processo. Pode-se cobrir atividades, fluxos de sequência e caminhos completos. Cobrir linhas de código não é critério do modelo de processo.',
      'Sobre tabelas de decisão DMN são corretas: Têm entradas e saídas; Cada regra pode gerar um teste; Possuem uma política de acerto. As tabelas têm condições de entrada, saídas e regras, e uma política de acerto. Elas permitem derivar testes por regra.',
      'Tipos de gateway do BPMN: Exclusivo; Paralelo; Inclusivo. Os gateways exclusivo, paralelo, inclusivo e baseado em eventos são tipos do BPMN. Cada um decide o fluxo de forma diferente.',
      'Benefícios os modelos trazem quando uma regra muda: Localizar as regras afetadas; Atualizar os testes derivados; Compartilhar a mudança com todos. Modelos permitem localizar rapidamente as regras afetadas e atualizar os testes derivados. Também deixam a mudança visível a todos.',
      'Verdadeiro: cobrir todos os caminhos de início a fim implica cobrir todos os fluxos de sequência. Se todos os caminhos são percorridos, cada seta pertencente a algum caminho é exercitada. Por isso a cobertura de caminhos é mais forte.',
      'Falso: o gateway paralelo escolhe um único caminho conforme a condição. Quem escolhe um caminho é o gateway exclusivo. O paralelo ativa todos os ramos de saída.',
      'Verdadeiro: a DMN é usada para representar regras de decisão em tabelas. DMN foi criada para modelar decisões de negócio, e a tabela de decisão é seu recurso mais usado. Isso a torna útil na derivação de testes.',
      'Ordem correta (os passos para derivar testes de um modelo de processo): Entender o modelo de processo; depois Escolher o critério de cobertura; depois Identificar os caminhos a cobrir; depois Definir dados e casos de teste. Primeiro se entende o modelo, depois escolhe-se o critério de cobertura, identificam-se os caminhos e então se definem os dados e casos. Essa ordem garante cobertura planejada.',
      'Ordem correta (a reação a uma mudança de regra de negócio): Confirmar a nova regra com o negócio; depois Atualizar o modelo; depois Ajustar os testes derivados; depois Executar os testes. A mudança é confirmada, o modelo é atualizado, os testes são ajustados e então executados. Fechar o ciclo evita testes desatualizados.',
      'Associação (cada elemento do bpmn à sua função): Evento de início corresponde a Marca onde o processo começa; Gateway exclusivo corresponde a Escolhe um único caminho de saída; Fluxo de sequência corresponde a Define a ordem de execução. Os elementos do BPMN têm papéis claros na descrição do processo.',
      'Associação (a notação ao seu foco principal): BPMN corresponde a Fluxo de atividades de um processo; DMN corresponde a Decisões e regras de negócio; Gherkin corresponde a Cenários de comportamento em linguagem natural. BPMN e DMN têm focos diferentes, embora trabalhem juntas.',
      'O BPMN modela o fluxo dos processos, e a DMN modela as decisões. O BPMN modela processos e a DMN modela decisões. Juntas descrevem o fluxo e as regras.',
      'A cobertura de caminhos implica a cobertura de todos os fluxos de sequência. Cobrir todos os caminhos é mais forte que cobrir fluxos. Ela implica a cobertura de todos os fluxos.',
      'Uma tabela de decisão tem 3 condições booleanas e todas as combinações listadas. Quantas regras ela tem? Resposta: 8. Cada condição tem dois valores, então são 2 x 2 x 2 = 8 combinações. Cada combinação é uma regra.',
      'Um modelo tem 20 fluxos de sequência e os testes percorreram 15. Qual é a cobertura de fluxos, em porcentagem? Resposta: 75. Divide-se 15 por 20, o que resulta em 0,75. A cobertura é 75%.',
      'Como se chama o gateway do BPMN que escolhe exatamente um caminho de saída? Responda com a sigla em inglês. XOR. É o gateway exclusivo, conhecido como XOR. Ele avalia as condições e segue uma única saída.',
      'Qual notação padronizada modela decisões em tabelas, com sigla de três letras? DMN. É a DMN, de Decision Model and Notation. Ela complementa o BPMN.',
      'Qual notação padrão, com sigla de quatro letras, é usada para modelar processos de negócio? BPMN. É o BPMN, de Business Process Model and Notation. É mantida por um consórcio de padronização.'
    ],
    dicas: [
      'Lembre: BPMN é fluxo, DMN é decisão.',
      'Conte caminhos multiplicando as saídas de decisões sequenciais e somando alternativas excludentes, desconsiderando laços.',
      'Cobertura total significa cada item pelo menos uma vez.'
    ],
    pratique: { texto: 'Desenhe no papel um processo com início, uma tarefa, uma decisão com duas saídas e dois fins; liste os caminhos e escreva um teste por caminho. Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'act'; })[0], 3, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaActT03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

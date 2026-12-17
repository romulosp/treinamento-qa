(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAtt', './estrutura');

  var M = {
    id: 'a02', titulo: 'TDD, BDD e ATDD', tipo: 'padrao',
    roteiro: 'Um semáforo vermelho, verde e azul gira: o teste falha (vermelho), o código mínimo faz passar (verde) e a refatoração limpa tudo (azul). Ao lado, um cenário Dado, Quando, Então se escreve em português e se liga a um botão de execução. Por fim, três pessoas (cliente, desenvolvedor e testador) em volta de uma mesa preenchem exemplos num quadro.',
    oque: [
      'O TDD (desenvolvimento orientado por teste) combina modelagem, teste e codificação num ciclo curto: escreve-se um teste que falha (vermelho), escreve-se o código mínimo para passar (verde) e refatora-se o código e o teste mantendo tudo verde. Os testes de unidade devem ser determinísticos, atômicos, isolados e rápidos. O acrônimo FIRST resume um bom teste de unidade: rápido, isolado, reproduzível, autovalidado e completo. Um teste de unidade segue três passos: organizar, atuar e afirmar.',
      'O BDD (desenvolvimento orientado pelo comportamento) reúne desenvolvedores, testadores e negócio numa linguagem compartilhada. Cada história vira cenários executáveis escritos em linguagem natural com as seções Dado (given), Quando (when) e Então (then). O TDD é focado no desenvolvedor, e o BDD e o ATDD são focados no cliente.',
      'O ATDD (desenvolvimento orientado por testes de aceite) separa a intenção do teste, escrita em texto legível por todos, da sua implementação, de preferência automatizada. Cliente, desenvolvedor e testador discutem a história, fazem perguntas e descobrem exemplos concretos. A especificação por exemplo (SBE) reúne padrões para descobrir, discutir e confirmar esses exemplos.'
    ],
    analogia: [
      'O TDD é como escrever a prova antes de dar a aula: você define o que será cobrado, depois ensina só o necessário para o aluno passar e, por fim, melhora o material sem mudar a prova. O ciclo vermelho, verde e refatorar é o ritmo da prática.',
      'O BDD é combinar um contrato em português claro, que todos entendem. O ATDD é a reunião dos três amigos antes de construir: cada um traz sua visão e todos anotam exemplos do que significa "pronto".'
    ],
    veja: ['Na animação, um teste de desconto aparece em vermelho, o código mínimo o deixa verde e a refatoração renomeia variáveis sem mudar a cor. Em seguida um cenário em português vira um teste executável e, por fim, os exemplos do quadro se transformam em testes de aceite.'],
    quando: [
      'Use TDD ao construir unidades de código com alto nível de confiança e design evolutivo. Use BDD quando precisar de uma linguagem comum entre negócio, desenvolvimento e teste, com cenários verificáveis automaticamente.',
      'Use ATDD para alinhar expectativas antes de implementar, descobrindo exemplos de comportamento e casos extremos com as pessoas de negócio, mesmo que nem todos os exemplos sejam automatizados.'
    ],
    pontos: [
      'TDD: testar primeiro; ciclo vermelho (teste falha), verde (código mínimo passa) e refatorar (melhorar sem mudar comportamento).',
      'Teste de unidade: determinístico, atômico, isolado e rápido; padrão organizar, atuar e afirmar.',
      'FIRST: Fast (rápido), Isolated (isolado), Repeatable (reproduzível), Self-validating (autovalidado) e Thorough (completo).',
      'BDD: cenários em linguagem compartilhada com Given (dado), When (quando) e Then (então); cada cenário representa um único comportamento.',
      'Diretrizes de cenários: perspectiva de um usuário específico, terceira pessoa, cenários isolados e atômicos, passos When com ações semânticas e passos Then com observações específicas.',
      'ATDD: separa a intenção do teste (legível) da implementação (automatizada); stakeholders colaboram em exemplos; BDD e ATDD são focados no cliente.',
      'Especificação por exemplo (SBE): coleção de padrões para descobrir, discutir e confirmar resultados de negócio.',
      'No TDD é preciso ver o teste falhar antes de implementar: isso confirma que ele verifica algo que ainda não existe. Um teste que nunca falhou pode não testar nada; se um defeito injetado de propósito deixa a suíte verde, as asserções precisam ser revistas.',
      'FIRST também aparece traduzido como testes rápidos, independentes, repetíveis, autovalidáveis e oportunos (Timely, escritos na hora certa, junto do código). Isolado e independente são a mesma ideia.',
      'Teste instável (flaky) passa ou falha de forma intermitente sem mudança no código. Causas comuns: dependência do tempo real (hora do sistema), da ordem de execução e de dados ou estado global compartilhados. Correção: cada teste cria e limpa o seu próprio contexto.',
      'Dublês de teste (test doubles), como stubs e mocks, substituem dependências reais, como banco de dados e serviços externos, deixando o teste de unidade rápido e isolado.',
      'Reunião dos três amigos: negócio, desenvolvimento e teste discutem a história e seus exemplos antes da implementação, para alinhar o entendimento e achar lacunas. Fluxo do ATDD: discutir com os três amigos, definir critérios e testes de aceite, implementar até passarem e demonstrar ao negócio.',
      'Níveis: o TDD atua no nível de unidade; o ATDD atua no nível de aceite, verificando o comportamento do ponto de vista do negócio.'
    ],
    armadilhas: [
      'Achar que o TDD escreve o código antes: no TDD o teste vem primeiro e deve falhar antes de o código existir.',
      'Escrever mais código do que o teste exige na etapa verde: o código deve satisfazer apenas a expectativa descrita.',
      'Usar passos When técnicos demais, como "clica no botão", em vez de ações semânticas, como "confirma o pedido".',
      'Escrever Then genérico, como "o sistema funciona": o passo deve descrever observações específicas.',
      'Achar que todo exemplo do ATDD precisa ser automatizado: nem sempre é necessário ou econômico.',
      'Cenário BDD deve ser declarativo (descreve o comportamento em linguagem de negócio) e não imperativo (cada clique e campo da tela). Os declarativos continuam válidos quando a interface muda.',
      'Um cenário que verifica vários comportamentos no mesmo Then (frete, e-mail e estoque) deve ser dividido: um comportamento por cenário, com poucos passos.',
      'Cenários BDD escritos só entre desenvolvedores perdem o objetivo: negócio, desenvolvimento e teste devem colaborar na escrita.',
      'TDD traz suíte automatizada, segurança para refatorar e projeto em pequenos passos, mas não garante ausência de defeitos. ATDD não substitui os outros níveis de teste.',
      'Refatorar com testes vermelhos é arriscado: só refatore com tudo verde, pois uma falha passa a indicar mudança de comportamento.'
    ],
    exemplos: [
      'Teste vermelho: "calcular desconto de 10% para compra acima de 100" falha. Código mínimo: o desconto é aplicado. Refatoração: nome do método mais claro.',
      'Cenário: Dado que o cliente tem R$ 150 no carrinho, Quando confirma o pedido, Então o sistema aplica 10% de desconto e mostra R$ 135.',
      'Numa reunião de ATDD, o testador pergunta "e se for exatamente R$ 100?" e o grupo descobre uma regra de limite que ninguém tinha escrito.'
    ],
    caso: {
      situacao: 'Uma equipe entregava funcionalidades que passavam nos testes, mas o cliente dizia que não era o que queria, e o código acumulava dívida.',
      decisao: 'Adotou ATDD nas reuniões de refinamento para descobrir exemplos com o cliente, BDD para escrever cenários executáveis e TDD para implementar cada tarefa.',
      resultado: 'O entendimento ficou compartilhado, os testes de aceite validaram o que importava e o código ficou mais limpo.'
    },
    casos: [
      { situacao: 'Um teste de unidade passa ou falha dependendo do horário do dia.', problema: 'Ele não é determinístico.', solucao: 'Isolar a dependência do relógio e garantir a mesma condição a cada execução.', resultado: 'O teste fica confiável e rápido.' },
      { situacao: 'Cenários escritos como "Clique no botão X e depois no botão Y".', problema: 'Os cenários ficam frágeis e difíceis de ler.', solucao: 'Reescrever com ações semânticas, como "o usuário confirma o pedido".', resultado: 'Os cenários sobrevivem a mudanças de interface.' },
      { situacao: 'Negócio e desenvolvimento interpretam a história de forma diferente.', problema: 'Falta entendimento compartilhado.', solucao: 'Fazer uma sessão de ATDD com exemplos concretos e perguntas sobre casos extremos.', resultado: 'Os exemplos acordados guiam a implementação e os testes de aceite.' }
    ],
    aprofundamento: [
      'No BDD, extrair cenários de uma história envolve identificar os critérios de aceite, os casos de uso e exemplos funcionais, criar cenários durante o teste exploratório, procurar passos repetidos, identificar áreas que exigem dados sintéticos, usar emuladores ou drivers para manter o isolamento e decidir se a seção When se limita a uma etapa.',
      'No ATDD, o testador pode usar técnicas como partição de equivalência e análise de valor limite para fazer perguntas sobre comportamentos interessantes e casos extremos, e apresentar combinações de entradas perguntando se o grupo concorda com o resultado esperado. Os exemplos acordados e as conversas que os geraram já são resultados valiosos por si.',
      'Scenario Outline: cada linha de dados da tabela de exemplos gera uma execução, independentemente do número de colunas (3 colunas e 7 linhas geram 7 execuções).',
      'Contas comuns: 500 testes de 0,2 segundo em sequência levam 100 segundos; 2 critérios com 3 cenários mais 3 critérios com 1 cenário somam 9 cenários.'
    ],
    revisao: [
      'No ciclo vermelho, verde, refatorar do TDD, o que acontece na etapa vermelha? Escreve-se um teste que falha, descrevendo uma expectativa não implementada. Na etapa vermelha escreve-se um teste que falha e descreve uma expectativa ainda não implementada. Só depois se escreve o código para passar.',
      'No BDD, qual seção descreve os resultados esperados do comportamento? Then (Então). A seção Then, ou Então, descreve os resultados esperados. Given descreve o estado inicial e When descreve a ação.',
      'O que significa dizer que um teste de unidade deve ser atômico? Testa apenas a funcionalidade a que se refere. Atômico significa testar apenas a funcionalidade relacionada a ele. Assim a falha aponta claramente a causa.',
      'Quais são os três passos típicos de um teste de unidade? Organizar, atuar e afirmar. O padrão é organizar (preparar o ambiente), atuar (executar a operação) e afirmar (verificar o resultado). Ele estrutura qualquer teste de unidade.',
      'Qual é uma característica do ATDD? Separa a intenção do teste, legível, da sua implementação. O ATDD separa a intenção do teste, legível por todos, da sua implementação automatizada. Isso permite que pessoas de negócio participem.',
      'Um teste de unidade passa de manhã e falha à tarde, sem nenhuma mudança no código, porque depende da hora atual do sistema. Qual característica de teste de unidade está sendo violada? Ser determinístico. Um teste que passa ou falha nas mesmas condições sem mudar o código não é determinístico. A solução é isolar o que causa a variação.',
      'Um cenário diz: Quando o usuário clica no botão azul no canto direito. A equipe quer um cenário mais estável. Qual melhoria alinha o passo às diretrizes do syllabus? Trocar por uma ação semântica, como "o usuário confirma o pedido". Os passos When devem descrever ações semânticas e não técnicas, a menos que o botão seja o foco do teste. A ação semântica sobrevive a mudanças de interface.',
      'Falso: os passos Then devem descrever estados genéricos de sucesso ou erro, como "o sistema funciona". Os passos Then devem descrever observações ou estados específicos. Um resultado genérico não permite verificar nada de concreto.',
      'Características um bom teste de unidade deve ter: Determinístico; Isolado; Rápido. Deve ser determinístico, isolado e rápido. Depender de outros testes e de serviços externos dificulta o isolamento.',
      'Fazem parte das diretrizes para formular cenários BDD: Descrever um comportamento específico do ponto de vista de um usuário; Ser isolados e atômicos; Usar a terceira pessoa nos passos. Os cenários devem descrever um comportamento específico do ponto de vista de um usuário e ser isolados e atômicos. Devem usar a terceira pessoa.',
      'Ordem correta (as etapas do ciclo do tdd): Escrever um teste que falha; depois Escrever o código mínimo para passar; depois Refatorar mantendo os testes passando. O teste vem primeiro e deve falhar, depois o código mínimo o faz passar, e só então se refatora. Esse ritmo curto é a base do TDD.',
      'Associação (cada abordagem ao seu foco principal): TDD corresponde a Focado no desenvolvedor, com testes de unidade primeiro; BDD corresponde a Cenários executáveis em linguagem compartilhada; ATDD corresponde a Exemplos de aceite descobertos em colaboração. O TDD foca o desenvolvedor, o BDD usa a sintaxe Given, When, Then e o ATDD foca a colaboração em exemplos de aceite. Reconhecer essas diferenças evita trocar as siglas.',
      'No FIRST, o F significa rápido e o I significa isolado. No acrônimo FIRST, F é de rápido e I é de isolado. Os outros termos são reproduzível, autovalidado e completo.',
      'Uma história tem 5 critérios de aceite, e 2 deles exigem 3 cenários cada, enquanto os outros 3 exigem 1 cenário cada. Quantos cenários BDD serão escritos? Resposta: 9. Os dois critérios maiores geram 2 vezes 3, ou 6 cenários. Os três restantes geram 3 cenários, e o total é 9.',
      'Qual sigla designa o desenvolvimento orientado por testes de aceite? ATDD. A sigla é ATDD, de Acceptance Test Driven Development. Ela nomeia a prática de guiar o desenvolvimento por exemplos de aceite.',
      'Qual é a sequência do ciclo do TDD? Teste que falha, código mínimo que passa, refatoração. No TDD escreve-se um teste que falha (vermelho), implementa-se o mínimo para passar (verde) e depois se refatora o código. O ciclo se repete em pequenos passos.',
      'Por que o TDD exige ver o teste falhar antes de implementar? Confirma que o teste verifica o comportamento ainda inexistente. Ver o teste falhar confirma que ele realmente verifica algo e que o comportamento ainda não existe. Um teste que nunca falhou pode não testar nada.',
      'O que se faz na fase verde do TDD? Escrever o código mínimo para o teste passar. Escreve-se o código mais simples que faça o teste passar, sem se preocupar ainda com a elegância. O ajuste da estrutura vem na refatoração.',
      'Qual regra vale durante a refatoração no ciclo do TDD? Melhorar a estrutura mantendo todos os testes passando. A refatoração melhora a estrutura sem mudar o comportamento, e os testes devem continuar passando. Se um teste falhar, a mudança alterou o comportamento.',
      'Quais qualidades o acrônimo FIRST atribui a bons testes de unidade? Rápidos, independentes, repetíveis, autovalidáveis e oportunos. FIRST resume testes rápidos, independentes, repetíveis, autovalidáveis e oportunos. Essas qualidades permitem rodá-los com frequência e confiar neles.',
      'Qual é a estrutura do padrão de três passos Arrange, Act, Assert? Preparar, agir e verificar. Prepara-se o contexto (arrange), executa-se a ação testada (act) e verifica-se o resultado (assert). Isso deixa o teste legível.',
      'O que é um teste instável (flaky)? Um teste que alterna entre passar e falhar sem mudança no código. É um teste que passa ou falha de forma intermitente sem mudança no código, por causa de tempo, ordem, dados ou ambiente. Reduz a confiança na suíte.',
      'Qual característica define um teste de unidade? Verifica uma pequena unidade de código de forma isolada. Ele verifica uma pequena unidade de código de forma isolada, rápida e automatizada. Dependências externas costumam ser substituídas por dublês.',
      'Qual é o formato típico de cenário no BDD? Dado, Quando e Então. O cenário usa Dado (Given) para o contexto, Quando (When) para a ação e Então (Then) para o resultado esperado. A linguagem é a do negócio.',
      'Por que cenários BDD devem ser declarativos, descrevendo o comportamento e não a interface? Permanecem válidos quando a interface muda e são legíveis pelo negócio. Cenários declarativos permanecem válidos quando a interface muda e são compreensíveis pelo negócio. Os imperativos, cheios de cliques, ficam frágeis.',
      'O que deve haver em um passo Then bem escrito? Um resultado observável e verificável. Um resultado observável e verificável do comportamento, e não um detalhe interno de implementação. Isso permite uma verificação objetiva.',
      'Qual diretriz se aplica ao tamanho de um cenário BDD? Verificar um único comportamento com poucos passos. Cada cenário deve tratar de um único comportamento, com poucos passos. Cenários longos escondem a causa de uma falha.',
      'Qual é o foco do ATDD? Critérios de aceite discutidos em conjunto que viram testes antes do código. O ATDD usa os critérios de aceite, discutidos por negócio, desenvolvimento e teste, como base de testes definidos antes da implementação. O objetivo é alinhar o entendimento.',
      'O que acontece na reunião dos três amigos? Negócio, desenvolvimento e teste discutem a história e seus exemplos. Negócio, desenvolvimento e teste conversam sobre a história e seus exemplos antes da implementação, para alinhar o entendimento e achar lacunas. Os exemplos viram base de testes.',
      'Em que nível o ATDD costuma ser aplicado? Nível de aceite. Aplica-se ao nível de aceite, verificando o comportamento do ponto de vista do negócio. O TDD, por sua vez, atua no nível de unidade.',
      'Um teste de unidade passa quando rodado sozinho, mas falha quando rodado após outro teste que altera um dado global. Qual é a causa mais provável e como corrigir? Acoplamento por estado compartilhado; cada teste deve criar e limpar seu contexto. A dependência de ordem indica testes acoplados por estado compartilhado. Cada teste deve preparar e limpar seu próprio contexto para ser independente.',
      'O dev escreveu um teste para calcular o desconto de 10% em compras acima de 100 e viu o teste falhar, pois a função ainda não existe. Qual é o próximo passo do ciclo do TDD? Escrever o código mínimo para o teste passar. Depois de ver o teste falhar, escreve-se o código mínimo para fazê-lo passar. Só depois se refatora.',
      'O cenário diz: clicar no terceiro botão, digitar 5 no campo de coordenada X e esperar o texto OK em verde. Como melhorar o cenário? Reescrever em termos de comportamento de negócio. Deve-se reescrevê-lo em termos de comportamento, como cliente com saldo suficiente confirma a compra com sucesso. Detalhes de interface ficam fora do cenário.',
      'Um cenário verifica, no mesmo Then, o cálculo do frete, o envio do e-mail e a atualização do estoque. Qual é o problema e a correção? Dividir em cenários, um para cada comportamento. Um cenário que verifica comportamentos diferentes deve ser dividido, para que uma falha aponte claramente a regra afetada. Cada cenário trata de um comportamento.',
      'Desenvolvimento e negócio entenderam de formas diferentes a regra de cancelamento, e a divergência só apareceu na demonstração. Qual prática ajuda a evitar o problema? Discutir exemplos concretos antes da implementação, com os três amigos. Reunir os três amigos antes da implementação e registrar exemplos concretos alinha o entendimento e vira base de testes de aceite. Descobrir só no aceite sai caro.',
      'Um teste de unidade leva 40 segundos, pois acessa um banco de dados real e um serviço externo. Qual medida melhora o teste de unidade? Usar dublês no lugar das dependências externas. Substituir as dependências lentas, como banco e rede, por dublês torna o teste rápido e isolado. Os testes de integração ficam em outro nível.',
      'Um defeito foi injetado de propósito na função de cálculo, mas a suíte continuou toda verde. O que isso sugere e o que fazer? O teste não verifica o comportamento; rever as asserções. Um teste que nunca falha, mesmo com defeito introduzido, não verifica nada de útil. Deve-se revisar suas asserções e ver o teste falhar antes de confiar nele.',
      'O time quer adotar BDD e escreve cenários só entre desenvolvedores. Quem deve colaborar na escrita dos cenários? Negócio, desenvolvimento e teste em conjunto. Negócio, desenvolvimento e teste colaboram, cada um com sua visão, para que o cenário seja claro e correto. É assim que o BDD cria entendimento compartilhado.',
      'São qualidades de bons testes de unidade (FIRST): Rápido; Independente; Repetível. Rápido, independente e repetível estão em FIRST. Dependente de ordem e manual são o oposto.',
      'Diretrizes valem para bons cenários BDD: Linguagem do negócio; Um comportamento por cenário; Resultados observáveis. Use linguagem do negócio, trate um comportamento por cenário e descreva resultados observáveis. Detalhes de interface e cenários gigantes são más práticas.',
      'Benefícios o TDD costuma trazer: Suíte de testes automatizados; Segurança para refatorar; Projeto guiado em pequenos passos. Gera uma suíte de testes automatizados, orienta o projeto em pequenos passos e dá segurança para refatorar. Não garante ausência de defeitos.',
      'Resultados o ATDD busca: Entendimento compartilhado; Critérios claros; Testes de aceite definidos antes do código. Busca entendimento compartilhado, critérios claros e testes de aceite definidos antes do código. Não substitui os outros níveis de teste.',
      'Costumam tornar um teste instável: Dependência de tempo real; Dependência da ordem de execução; Dados compartilhados entre testes. Dependência de tempo, de ordem de execução e de dados compartilhados são causas comuns. Asserções claras e dados isolados reduzem a instabilidade.',
      'Verdadeiro: no TDD, a refatoração é feita com os testes passando. Com os testes verdes é possível refatorar com segurança, pois uma falha indicaria mudança de comportamento. Refatorar com testes vermelhos esconderia a causa.',
      'Falso: bons cenários BDD devem detalhar cada clique e campo da interface. Cenários devem descrever o comportamento em linguagem de negócio, não a interface. Detalhes de tela os tornam frágeis.',
      'Verdadeiro: o ATDD define os testes de aceite antes da implementação da história. Os critérios discutidos em conjunto são transformados em testes antes do código. Isso orienta a implementação.',
      'Ordem correta (o ciclo do tdd): Escrever um teste que falha; depois Executar e ver o teste falhar; depois Escrever o código mínimo para passar; depois Refatorar mantendo os testes verdes. Escreve-se o teste, vê-se falhar, implementa-se o mínimo e refatora-se. O ciclo recomeça com novo teste.',
      'Ordem correta (o fluxo do atdd em uma história): Discutir a história com os três amigos; depois Definir critérios e testes de aceite; depois Implementar até os testes passarem; depois Demonstrar ao negócio. Primeiro se discutem os critérios, depois se criam os testes e se implementa até que passem. A demonstração valida o resultado.',
      'Associação (cada fase do tdd à sua ação): Vermelho corresponde a Escrever um teste que falha; Verde corresponde a Fazer o teste passar com código mínimo; Refatorar corresponde a Melhorar a estrutura mantendo o comportamento. Cada fase do ciclo tem um objetivo distinto.',
      'Associação (cada palavra do cenário ao seu papel): Given corresponde a Estabelece o contexto; When corresponde a Descreve a ação; Then corresponde a Declara o resultado esperado. Os passos de um cenário BDD têm funções distintas.',
      'No TDD escreve-se primeiro o teste, depois o código mínimo para passar. O TDD começa por um teste que falha e termina com refatoração. O código só é escrito para passar.',
      'No BDD, o Given descreve o contexto, o When a ação e o Then o resultado. O BDD usa o formato Dado, Quando e Então. Os cenários usam a linguagem do negócio.',
      'Uma suíte tem 500 testes de unidade e cada um leva em média 0,2 segundo. Quantos segundos leva a suíte inteira, rodando em sequência? Resposta: 100. Multiplicam-se 500 testes por 0,2 segundo. O total é 100 segundos.',
      'Um Scenario Outline tem 3 colunas e uma tabela de exemplos com 7 linhas de dados. Quantas execuções do cenário ele gera? Resposta: 7. Cada linha de dados gera uma execução, independentemente do número de colunas. São 7 execuções.',
      'Qual é a sigla em inglês do desenvolvimento guiado por testes? TDD. É TDD, de Test Driven Development. O teste vem antes do código.',
      'Como se chamam os objetos que substituem dependências reais em testes de unidade, como stubs e mocks? dublês de teste. São chamados de dublês de teste, ou test doubles. Servem para isolar a unidade testada.',
      'Qual é a sigla do desenvolvimento guiado por testes de aceite? ATDD. É ATDD, de Acceptance Test Driven Development. Os critérios de aceite guiam a implementação.'
    ],
    dicas: [
      'Para o ciclo do TDD, memorize a cor e a ação: vermelho escreve o teste que falha, verde faz passar com o mínimo, e refatorar melhora sem mudar o comportamento.',
      'FIRST e as quatro características (determinístico, atômico, isolado, rápido) aparecem juntas; saiba distinguir cada palavra.',
      'Associe TDD ao desenvolvedor, e BDD e ATDD ao cliente; BDD é a sintaxe Given, When, Then.'
    ],
    pratique: { texto: 'Escolha uma regra simples (por exemplo, frete grátis acima de um valor), escreva um cenário Dado, Quando, Então e esboce os três passos do ciclo do TDD para ela. Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'att'; })[0], 2, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaAttA02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

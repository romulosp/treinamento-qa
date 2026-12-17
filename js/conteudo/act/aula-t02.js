(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAct', './estrutura');

  var M = {
    id: 't02', titulo: 'Critérios de aceite, testes de aceite, Gherkin e abordagens por experiência', tipo: 'padrao',
    roteiro: 'Um requisito entra numa máquina de refinar e sai em critérios curtos, cada um com uma régua que marca "pode ser medido". Em seguida um bloco Dado, Quando, Então é montado peça por peça. Por fim, um relógio de sessão corre enquanto uma pessoa explora a tela seguindo uma carta de teste, e uma nuvem de usuários reais testa o produto em casa.',
    oque: [
      'Escrever critérios de aceite refina requisitos e histórias e dá base aos testes. Os bons critérios são precisos, mensuráveis e concisos: quem testa consegue dizer se o objeto cumpre ou não cada um. Eles respondem "o que será alcançado?" e não "como será alcançado", portanto não incluem detalhes técnicos da solução. Também devem cobrir requisitos não funcionais, e como qualquer artefato precisam ser revisados.',
      'Para projetar testes de aceite, parte-se dos critérios e aplicam-se técnicas de caixa-preta, como partição de equivalência e análise de valor limite. Outras abordagens ajudam: testes baseados em processos de negócio, possivelmente com tabelas de decisão, testes baseados na experiência, testes baseados em risco e testes baseados em modelo. A rastreabilidade entre requisitos, histórias e casos de teste deve ser mantida.',
      'No Gherkin, o caso de teste é declarativo e segue Dado (a situação), Quando (a ação no sistema) e Então (o resultado esperado). O Dado coloca o objeto de teste num estado, o Quando executa a ação, o Então diz o que se observa. O texto fala de ações do usuário, não de elementos da interface, é compreensível por todos os stakeholders e pode ser analisado por ferramentas para gerar scripts, usando a abordagem orientada por palavras-chave.',
      'O teste exploratório é uma técnica baseada em experiência, sem procedimentos detalhados pré-definidos, em sessões ininterruptas com tempo definido. Quem testa é especialista no domínio, aprende o produto, projeta, executa e interpreta ao mesmo tempo. Usa-se uma carta de teste com finalidade, alvo, escopo, configuração, duração e táticas, e vale fazer em pares. O beta teste é uma forma de aceite feita por usuários reais em seu próprio ambiente, sem procedimentos nem carta, útil para produtos de prateleira ou SaaS, mas não sistemático nem mensurável.'
    ],
    analogia: [
      'Escrever critérios é como combinar com o pedreiro o que será conferido na obra: "a parede está a prumo dentro de um milímetro" é um critério, "a parede está bonita" não é. Gherkin é o recibo de obra em linguagem comum: dado que a parede estava pintada, quando passo a mão, então não solta tinta.',
      'O teste exploratório é como o visitante que conhece bem o tipo de casa e passeia por ela com um roteiro curto de intenções. O beta teste é entregar a casa a moradores reais por um fim de semana para ver o que o fiscal não viu.'
    ],
    veja: ['Na animação, três critérios ruins (vago, técnico e subjetivo) passam por uma peneira e saem reescritos como mensuráveis. Depois o cenário Dado, Quando, Então ganha cores, e a carta de teste aparece ao lado do cronômetro da sessão exploratória.'],
    quando: [
      'Use boas práticas de critérios sempre que uma história chegar ao refinamento e, em particular, ao incluir requisitos não funcionais.',
      'Use Gherkin quando quiser testes legíveis pelo negócio e possíveis de automatizar; use teste exploratório para feedback rápido de novas funções; use beta teste para obter feedback de mercado, sem abrir mão de testes baseados em critérios.'
    ],
    pontos: [
      'Critérios bons são precisos, mensuráveis, concisos e sem detalhes técnicos da solução.',
      'Critérios devem cobrir requisitos funcionais e não funcionais e ser revisados.',
      'Técnicas de caixa-preta, como partição de equivalência e valor limite, derivam testes dos critérios.',
      'Outras abordagens: baseada em processos de negócio, em experiência, em risco e em modelo.',
      'Gherkin usa Dado (situação), Quando (ação no sistema) e Então (resultado observável), sem citar elementos de interface.',
      'Teste exploratório: sessão com tempo definido, carta de teste, quem testa conhece o domínio, bom em pares.',
      'Beta teste: feito por usuários reais em seu ambiente, sem carta nem procedimentos, não sistemático nem mensurável.',
      'Palavras-chave do Gherkin, em inglês e português: Given (Dado) estabelece o contexto ou pré-condição; When (Quando) descreve a ação ou evento que dispara o comportamento; Then (Então) declara o resultado esperado; And (E) e But (Mas) encadeiam passos do mesmo tipo sem repetir a palavra-chave; Background reúne passos de contexto comuns a todos os cenários do arquivo e roda antes de cada um; Scenario Outline (esquema de cenário) com uma tabela Examples verifica o mesmo comportamento com vários conjuntos de dados, e cada linha de dados, sem contar o cabeçalho, gera uma execução (6 linhas, 6 execuções).',
      'Cada critério deve verificar um único comportamento, em linguagem de negócio, para que se saiba qual regra falhou e os testes sejam fáceis de priorizar e manter. Critério que cita botão azul, fonte verde ou consulta SQL deve ser reescrito em termos do resultado observável.'
    ],
    armadilhas: [
      'Escrever critério com detalhe técnico, como "usar o campo X", em vez de dizer o resultado esperado.',
      'Usar palavras como rápido, fácil e amigável sem nenhum número.',
      'Fazer Gherkin com cliques e nomes de botão, o que o torna frágil e ilegível para o negócio.',
      'Achar que o teste exploratório dispensa planejamento: ele tem carta e tempo limitado.',
      'Considerar o beta teste suficiente: ele não garante cobertura dos requisitos e vem tarde.',
      'Colocar várias ações num cenário (login, adicionar itens e finalizar, com um único Então): o ideal é uma ação principal por When; divida em cenários menores. E colocar a ação no Given: Given só prepara o contexto.',
      'Achar que a exploração livre dispensa registro: a sessão exploratória tem missão, tempo limitado, notas e debriefing ao final, em que se compartilham os achados e se decide o que explorar a seguir.'
    ],
    exemplos: [
      'Critério ruim: "O sistema usa criptografia AES". Critério bom: "Os dados do cartão não aparecem em texto legível nos registros".',
      'Dado que o cliente tem saldo de R$ 100, quando ele transfere R$ 30, então o saldo exibido é R$ 70.',
      'Carta: explorar o cadastro de clientes por 60 minutos, simulando uma pessoa usuária iniciante em celular.'
    ],
    caso: {
      situacao: 'A história "enviar pedido" tinha o critério "o envio deve ser feito pelo botão azul na parte inferior". O botão mudou de lugar e todos os testes quebraram.',
      decisao: 'O time reescreveu o critério em termos de resultado e o cenário em Gherkin, sem referência à interface.',
      resultado: 'Os testes ficaram estáveis diante de mudanças visuais e continuaram legíveis para o negócio.'
    },
    casos: [
      { situacao: 'O time não tem tempo para testes formais de um recurso novo.', problema: 'Falta feedback rápido sobre o recurso.', solucao: 'Realizar uma sessão exploratória de 60 minutos com carta de teste e perfil de usuário definido.', resultado: 'Os problemas mais visíveis aparecem antes do teste metódico.' },
      { situacao: 'Um produto SaaS vai ao mercado para um grupo seleto de clientes.', problema: 'É preciso feedback de uso em configurações reais.', solucao: 'Fazer beta teste, mantendo os testes baseados em critérios.', resultado: 'Defeitos de configuração aparecem sem hotfixes onerosos.' },
      { situacao: 'O critério diz "a tela deve ser intuitiva".', problema: 'Não é mensurável.', solucao: 'Reescrever: 90% dos usuários concluem a compra em até 3 minutos no teste de usabilidade.', resultado: 'O teste de aceite passa a ter resultado objetivo.' }
    ],
    aprofundamento: [
      'No teste exploratório, a carta de teste pode ser preparada em conjunto por quem faz análise de negócio e quem testa, e usada por qualquer pessoa responsável pela sessão. Sessões com caixa de tempo ajudam a controlar o esforço dedicado.',
      'Combinar abordagens traz equilíbrio: os critérios dão rastreabilidade e sistematicidade, o exploratório dá velocidade e descoberta, e o beta teste acrescenta a variedade de ambientes reais.',
      'Teste baseado em cenários deriva testes de situações de uso ou de negócio de ponta a ponta, mostrando como o usuário alcança seu objetivo. Testes orientados a regras são os mais indicados quando o resultado depende de combinações de condições, como imposto por tipo de produto, região e regime fiscal. Etapas de uma sessão exploratória: definir carta e tempo, explorar registrando notas, fazer o debriefing e planejar a próxima sessão. Contas: 6 horas em sessões de 60 minutos dão 6 sessões; 5 sessões de 90 minutos dão 7,5 horas.',
      'Limitações do beta teste: o feedback chega de forma não controlada e com qualidade variável, e a cobertura depende do uso espontâneo dos participantes. Ele usa uma versão pré-final, antes do lançamento geral, em dispositivos e ambientes reais, e por isso acha problemas que o laboratório não vê, mas não substitui os testes baseados em critérios.'
    ],
    revisao: [
      'Qual característica descreve um critério de aceite bem escrito? Preciso, mensurável e conciso. Ele é preciso, mensurável e conciso, de modo que quem testa consiga dizer se o objeto o cumpre. Também evita detalhes técnicos da solução.',
      'Quais são as três partes da estrutura Gherkin? Dado, Quando e Então. São Dado, Quando e Então: situação, ação no sistema e resultado esperado. A estrutura padroniza a escrita dos casos de teste.',
      'Que pergunta os critérios de aceite devem responder? O que será alcançado. Eles respondem "o que será alcançado?" e não "como será alcançado". Assim não amarram a solução técnica.',
      'Qual característica define o teste exploratório? Não depende de procedimentos detalhados pré-definidos e ocorre em sessões. Ele não se baseia em procedimentos de teste detalhados definidos antes. As atividades ocorrem numa sessão ininterrupta, com carta de teste.',
      'Quem realiza o beta teste e onde? Usuários potenciais ou existentes, em seu próprio local. O beta teste é feito por usuários potenciais ou existentes em seu próprio local. Ele serve para obter feedback do mercado depois dos testes internos.',
      'Um critério diz "o sistema deve gravar o pedido na tabela PEDIDO usando a procedure X". A equipe quer um critério de aceite adequado. Como reescrever o critério? O pedido confirmado aparece na lista de pedidos do cliente em até 2 segundos. Um bom critério fala do resultado de negócio, sem prescrever a solução. A versão que descreve o resultado mensurável é a correta.',
      'A história é "transferir dinheiro entre contas", e o time quer um cenário de teste de aceite. Qual cenário Gherkin está correto? Dado que a conta A tem R$ 100, quando o cliente transfere R$ 30 para B, então o saldo de A é R$ 70. O cenário correto usa Dado para a situação, Quando para a ação e Então para o resultado, sem citar a interface. A ordem e o papel de cada parte importam.',
      'Falso: casos em Gherkin devem citar elementos da interface, como nomes de botões. O Gherkin descreve ações do usuário no sistema, não elementos de interface. Assim os testes continuam válidos quando a tela muda.',
      'Abordagens podem ser usadas para projetar testes de aceite, além dos critérios: Teste baseado em processos de negócio; Teste baseado em experiência; Teste baseado em risco. Testes baseados em processos de negócio, em experiência, em risco e em modelo complementam o projeto. Cada um cobre uma perspectiva diferente.',
      'Informações podem constar na carta de teste de uma sessão exploratória: Finalidade e escopo da sessão; Duração da sessão; Táticas, como o tipo de usuário simulado. A carta traz finalidade, alvo, escopo, configuração do teste, duração e táticas. Ela orienta a sessão sem definir passos detalhados.',
      'Ordem correta (as partes de um cenário em gherkin): Dado: a situação inicial; depois Quando: a ação no sistema; depois Então: o resultado esperado. O Dado prepara o estado, o Quando executa a ação e o Então verifica as consequências observáveis. Essa sequência é a base do padrão.',
      'Associação (cada característica à abordagem correta): Sessão com carta de teste e tempo definido corresponde a Teste exploratório; Usuários reais testam no próprio local corresponde a Beta teste; Casos derivados de critérios de aceite corresponde a Teste baseado em requisitos. O exploratório usa sessão e carta, enquanto o beta teste ocorre com usuários reais em seu ambiente. Cada um traz um tipo de feedback.',
      'Critérios devem ser mensuráveis e focar no o que, não no como. Os critérios devem ser mensuráveis e responder ao "o que" em vez do "como". No Gherkin, o bloco Dado descreve a situação inicial.',
      'Uma equipe tem 6 horas para explorar e usa sessões de 60 minutos. Quantas sessões completas cabem? Resposta: 6. Seis horas equivalem a 360 minutos. Dividindo por 60, cabem 6 sessões completas.',
      'Qual é o nome da linguagem estruturada com Dado, Quando e Então usada no ATDD e no BDD? Gherkin. É o Gherkin. Inicialmente ligado a algumas ferramentas, hoje é sinônimo do padrão Dado, Quando, Então.',
      'Qual característica diferencia um critério de aceite bem escrito de um mal escrito? Descreve o resultado esperado sem prender a solução técnica. Um bom critério descreve o comportamento esperado do ponto de vista do negócio, sem prender a solução ou a interface. Isso o mantém válido quando o desenho técnico muda.',
      'Por que é recomendável que cada critério verifique um único comportamento? Facilita identificar qual regra falhou e manter os testes. Critérios focados facilitam saber qual regra falhou e permitem priorizar e manter os testes. Misturar vários comportamentos esconde a causa da reprovação.',
      'Qual é a função da palavra Given em um cenário Gherkin? Estabelecer o contexto inicial do cenário. Given estabelece o contexto ou pré-condição antes da ação. When descreve o evento e Then o resultado esperado.',
      'Qual elemento do Gherkin descreve a ação ou evento que dispara o comportamento? When. When indica a ação do usuário ou evento do sistema que provoca o comportamento verificado. Normalmente há uma ação por cenário.',
      'Para que serve o Background em um arquivo Gherkin? Reunir passos de contexto comuns a todos os cenários. O Background reúne passos de contexto comuns a todos os cenários do arquivo, evitando repetição. Ele é executado antes de cada cenário.',
      'Quando usar um esquema de cenário (Scenario Outline) com tabela de exemplos? Quando o mesmo comportamento é verificado com vários conjuntos de dados. Ele é indicado quando o mesmo comportamento deve ser verificado com vários conjuntos de dados, mudando só os valores. Cada linha da tabela vira uma execução.',
      'Qual afirmação descreve corretamente o teste de aceite baseado em cenários? Deriva testes de situações de uso de ponta a ponta. Ele deriva os testes de situações de uso ou de negócio de ponta a ponta, mostrando como o usuário alcança seus objetivos. Complementa os testes orientados a regras.',
      'O que caracteriza o teste exploratório de aceite? Projeto, execução e aprendizado simultâneos guiados por uma carta. Projeto, execução e aprendizado acontecem juntos, guiados por uma carta de teste e por um tempo limitado. O testador usa os resultados para decidir o próximo passo.',
      'O que uma carta de teste exploratório define? A missão da sessão e o tempo reservado. A carta indica a missão da sessão, como a área ou o objetivo a explorar, e o tempo reservado. Não detalha cada passo.',
      'Qual é o objetivo do debriefing ao fim de uma sessão exploratória? Compartilhar achados e decidir o que explorar a seguir. O debriefing compartilha o que foi visto, os problemas achados e o que ainda precisa ser explorado, permitindo ajustar o rumo. Também ajuda a registrar aprendizados.',
      'O que é o beta teste? Uso da versão pré-final por usuários reais para coletar feedback. O beta teste libera uma versão pré-final a usuários reais, em seu próprio ambiente, para coletar feedback antes do lançamento geral. Ele complementa o aceite feito pela equipe.',
      'Qual é uma limitação típica do beta teste? Feedback não controlado e de qualidade variável. O feedback vem de forma não controlada e com qualidade variável, e a cobertura depende do uso espontâneo dos participantes. Por isso não substitui os demais testes.',
      'Por que um critério de aceite não deve descrever a solução técnica? Prende o critério à solução e o torna frágil a mudanças. Se descrever a solução, o critério vira obsoleto quando ela muda e restringe as opções do desenvolvimento. O foco deve estar no comportamento esperado.',
      'Para que servem And e But em Gherkin? Encadear passos do mesmo tipo sem repetir a palavra-chave. Servem para encadear passos do mesmo tipo, evitando repetir Given, When ou Then. Mantêm o cenário legível.',
      'Critério: clicar no botão azul no canto inferior direito e ver a mensagem Pedido OK em fonte verde. Qual é o problema do critério e como corrigir? Descrever o comportamento de negócio, não a interface. O critério depende de detalhes de interface, que podem mudar sem alterar a regra de negócio. O ideal é reescrever em termos do comportamento, como confirmar o pedido com sucesso.',
      'O cenário tem três When seguidos: o usuário faz login, adiciona itens ao carrinho e finaliza a compra, e um único Then confere o e-mail de confirmação. O que há de errado no cenário e como corrigir? Dividir em cenários menores com uma ação principal em cada. Cenários devem ter, em geral, uma ação por When, para verificar um comportamento de cada vez. Dividir o cenário facilita saber o que falhou.',
      'O time escreveu dez cenários idênticos, mudando apenas o valor da compra e o desconto esperado. Qual recurso do Gherkin reduz a repetição? Scenario Outline com tabela de Examples. O Scenario Outline com Examples permite escrever o cenário uma vez e variar os dados em uma tabela. Cada linha gera uma execução.',
      'O fluxo de assinatura é novo, a documentação é escassa e a equipe tem pouco tempo antes da demonstração. Qual abordagem é a mais adequada para investigar o fluxo novo? Sessão exploratória com carta e tempo limitado. Uma sessão exploratória com carta e tempo limitado permite aprender o fluxo e achar problemas rapidamente, sem depender de scripts que ainda não existem. As notas orientam as próximas sessões.',
      'A empresa quer coletar impressões de clientes reais, em seus próprios dispositivos, antes do lançamento geral. Que tipo de teste atende a necessidade? Beta teste com grupo de clientes. O beta teste entrega a versão a usuários reais selecionados e coleta suas impressões em condições reais de uso. Ajuda a achar problemas que a equipe não prevê.',
      'O módulo calcula impostos conforme combinações de tipo de produto, região e regime fiscal. Qual abordagem de aceite se ajusta melhor ao caso? Testes orientados a regras cobrindo as combinações. Regras de negócio com várias condições se verificam bem com testes orientados a regras, que cobrem as combinações relevantes. Os cenários de ponta a ponta complementam.',
      'O critério diz: usar uma consulta SQL com junção à tabela de clientes para listar pedidos. Como o testador deve reagir? Propor reescrever em termos do resultado esperado. O testador deve propor reescrever o critério em termos de comportamento observável, deixando a escolha técnica para o desenvolvimento. Assim o critério permanece válido.',
      'Duas versões foram propostas para o mesmo comportamento. Uma descreve cliques e seletores. A outra diz que, dado um cliente com saldo insuficiente, ao pagar o pedido, a compra é recusada. Qual versão do cenário é mais adequada? A que descreve o comportamento em linguagem de negócio. A versão em linguagem de negócio é legível por todos e não depende da interface. Cenários assim servem de documentação viva.',
      'Boas práticas na escrita de critérios de aceite: Focar em um comportamento por critério; Usar linguagem do negócio; Escrever de modo verificável. Critérios devem ser claros, independentes e focados em um comportamento, em linguagem do negócio. Mencionar a solução técnica ou depender de outros critérios são más práticas.',
      'São palavras-chave do Gherkin: Given; Scenario Outline; Background. Given, When, Then, And, But, Background e Scenario Outline são palavras-chave da linguagem. Compile e Deploy não fazem parte dela.',
      'Fazem parte de uma sessão de teste exploratório conduzida por carta: Missão da sessão; Tempo limitado; Notas e debriefing. A sessão tem missão, tempo limitado, registro de notas e debriefing. Roteiros fixos passo a passo não fazem parte do método.',
      'Sobre o beta teste são corretas: Usa usuários reais em ambiente real; O feedback varia em qualidade; Ocorre antes do lançamento geral. O beta ocorre com usuários reais e ambiente real, coletando feedback antes do lançamento geral. Seu resultado é variável e não substitui outros testes.',
      'Vantagens de escrever cenários em Gherkin: Legibilidade para negócio e técnica; Servem de documentação viva; Podem ser automatizados. Cenários em Gherkin são legíveis por negócio e técnica, servem de documentação e podem ser automatizados. Eles não eliminam a necessidade de revisar.',
      'Falso: o passo Given deve descrever a ação principal que dispara o comportamento. A ação principal pertence ao When. O Given prepara o contexto, e o Then verifica o resultado.',
      'Falso: no teste exploratório de aceite não há necessidade de registrar notas, pois a exploração é livre. Mesmo sendo livre, a exploração precisa de notas para reproduzir achados e orientar a próxima sessão. O registro é parte do método.',
      'Verdadeiro: o beta teste envolve usuários reais usando uma versão pré-final. No beta teste, usuários reais experimentam a versão pré-final em seus ambientes. Os dados coletados orientam ajustes finais.',
      'Ordem correta (as partes de um cenário gherkin): Given: contexto inicial; depois When: ação ou evento; depois Then: resultado esperado. O cenário começa pelo contexto, segue com a ação e termina no resultado esperado. Essa ordem facilita a leitura.',
      'Ordem correta (as etapas de uma sessão de teste exploratório): Definir a carta e o tempo da sessão; depois Explorar o produto e registrar notas; depois Fazer o debriefing; depois Planejar a próxima sessão. A sessão parte da carta, passa pela exploração com notas e termina com o debrief. Os resultados alimentam as próximas cartas.',
      'Associação (a palavra-chave à sua função): Given corresponde a Estabelece o contexto inicial; When corresponde a Descreve a ação ou evento; Then corresponde a Declara o resultado esperado. Cada palavra-chave do Gherkin cumpre um papel na estrutura do cenário. A ordem natural é contexto, ação e resultado.',
      'Associação (o tipo de teste ao seu perfil típico de condução): Teste exploratório com carta corresponde a Testador usando uma missão e tempo definidos; Beta teste corresponde a Usuários reais com a versão pré-final; Teste orientado a cenários corresponde a Testadores seguindo situações de negócio de ponta a ponta. Cada tipo de teste de aceite tem participantes e ambiente próprios. Isso muda o tipo de feedback obtido.',
      'No Gherkin, o Given estabelece o contexto, o When descreve a ação e o Then verifica o resultado. Given prepara o contexto e When descreve a ação. Then verifica o resultado.',
      'A carta de teste define a missão, e ao final da sessão ocorre o debriefing. A carta de teste define a missão da sessão e o tempo disponível. Ao final há um debriefing.',
      'Um Scenario Outline tem uma tabela de Examples com 6 linhas de dados, além do cabeçalho. Quantas execuções de cenário ele gera? Resposta: 6. Cada linha de dados gera uma execução, e o cabeçalho não conta. São 6 execuções.',
      'Uma equipe fará 5 sessões exploratórias de 90 minutos cada. Quantas horas de exploração serão no total? Resposta: 7,5. Somam-se 5 x 90 minutos, ou seja, 450 minutos. Convertidos, são 7,5 horas.',
      'Qual palavra-chave do Gherkin, em inglês, indica a pré-condição do cenário? Given. Given, ou Dado em português, estabelece o estado inicial do sistema. É seguido por When e Then.',
      'Como se chama o documento curto que define a missão de uma sessão exploratória? carta de teste. É a carta de teste, também chamada de test charter. Ela orienta a sessão sem prescrever passos.',
      'Que tipo de teste libera uma versão pré-final a usuários externos para coletar feedback? beta teste. É o beta teste, realizado antes do lançamento geral. Fornece feedback de uso real.'
    ],
    dicas: [
      'Para cada critério faça duas perguntas: dá para medir? descreve o que e não o como?',
      'Memorize o Gherkin como situação, ação e resultado, em linguagem de negócio.',
      'Diferencie exploratório (com carta e sessão) de beta teste (sem carta, feito por usuários reais).'
    ],
    pratique: { texto: 'Pegue uma história qualquer, escreva três critérios mensuráveis, converta um deles para Dado, Quando, Então e defina uma carta de 60 minutos. Depois faça o teste do módulo.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'act'; })[0], 2, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaActT02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

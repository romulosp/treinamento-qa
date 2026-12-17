(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('act', 't02');

  b.unica('pontos', 'Boa prática de critérios', 'f', 'AcT-2.1.1', 'K2', 'Qual característica descreve um critério de aceite bem escrito?',
    'Ele é preciso, mensurável e conciso, de modo que quem testa consiga dizer se o objeto o cumpre. Também evita detalhes técnicos da solução.',
    [['Preciso, mensurável e conciso', 'É a boa prática.'], ['Subjetivo e flexível', 'Não permite medir.'], ['Cheio de detalhes técnicos de implementação', 'Deve evitá-los.'], ['Cobre apenas requisitos funcionais', 'Deve cobrir também os não funcionais.']])
  .unica('pontos', 'Estrutura do Gherkin', 'f', 'AcT-2.2.2', 'K1', 'Quais são as três partes da estrutura Gherkin?',
    'São Dado, Quando e Então: situação, ação no sistema e resultado esperado. A estrutura padroniza a escrita dos casos de teste.',
    [['Dado, Quando e Então', 'É a estrutura.'], ['Entrada, processo e saída', 'Não é o Gherkin.'], ['Plano, execução e relatório', 'Não é o Gherkin.'], ['Início, meio e fim', 'Não é o Gherkin.']])
  .unica('oque', 'O que, não como', 'm', 'AcT-2.1.1', 'K2', 'Que pergunta os critérios de aceite devem responder?',
    'Eles respondem "o que será alcançado?" e não "como será alcançado". Assim não amarram a solução técnica.',
    [['O que será alcançado', 'É o foco.'], ['Como será implementado', 'É detalhe técnico.'], ['Quem vai programar', 'Não é o foco.'], ['Quanto custa o projeto', 'Não é o foco.']])
  .unica('oque', 'Teste exploratório', 'm', 'AcT-2.3.1', 'K2', 'Qual característica define o teste exploratório?',
    'Ele não se baseia em procedimentos de teste detalhados definidos antes. As atividades ocorrem numa sessão ininterrupta, com carta de teste.',
    [['Não depende de procedimentos detalhados pré-definidos e ocorre em sessões', 'É a característica.'], ['Exige scripts completos antes de começar', 'É o contrário.'], ['É feito sempre por usuários finais em casa', 'Isso é beta teste.'], ['Não tem limite de tempo nem objetivo', 'Tem sessão e carta.']])
  .unica('oque', 'Beta teste', 'm', 'AcT-2.3.2', 'K2', 'Quem realiza o beta teste e onde?',
    'O beta teste é feito por usuários potenciais ou existentes em seu próprio local. Ele serve para obter feedback do mercado depois dos testes internos.',
    [['Usuários potenciais ou existentes, em seu próprio local', 'É o beta teste.'], ['Testadores internos em laboratório', 'Não é o beta teste.'], ['Somente analistas de negócio', 'Não é o beta teste.'], ['Só os desenvolvedores', 'Não é o beta teste.']])
  .cenario('casos', 'Critério técnico demais', 'd', 'AcT-2.1.1', 'K3', 'Como reescrever o critério?',
    'Um bom critério fala do resultado de negócio, sem prescrever a solução. A versão que descreve o resultado mensurável é a correta.',
    'Um critério diz "o sistema deve gravar o pedido na tabela PEDIDO usando a procedure X". A equipe quer um critério de aceite adequado.',
    [['O pedido confirmado aparece na lista de pedidos do cliente em até 2 segundos', 'Mensurável e sem detalhe técnico.'], ['Usar a procedure X para gravar tudo', 'Mantém o detalhe técnico.'], ['O pedido deve ser gravado de modo ótimo', 'É vago.'], ['Gravar em qualquer tabela', 'Não é mensurável.']])
  .cenario('exemplos', 'Escrever em Gherkin', 'd', 'AcT-2.2.2', 'K3', 'Qual cenário Gherkin está correto?',
    'O cenário correto usa Dado para a situação, Quando para a ação e Então para o resultado, sem citar a interface. A ordem e o papel de cada parte importam.',
    'A história é "transferir dinheiro entre contas", e o time quer um cenário de teste de aceite.',
    [['Dado que a conta A tem R$ 100, quando o cliente transfere R$ 30 para B, então o saldo de A é R$ 70', 'Segue o padrão.'], ['Quando o cliente clica no botão azul, dado que existe saldo, então funciona', 'Ordem e linguagem erradas.'], ['Então o saldo é R$ 70, quando transfere, dado R$ 100', 'Ordem invertida.'], ['Transferir dinheiro e ver se dá certo', 'Não segue o padrão.']])
  .vf('pontos', 'Gherkin e interface', 'd', 'AcT-2.2.2', 'K2', 'Verdadeiro ou falso: casos em Gherkin devem citar elementos da interface, como nomes de botões.',
    'O Gherkin descreve ações do usuário no sistema, não elementos de interface. Assim os testes continuam válidos quando a tela muda.',
    false, 'Seria verdade se o texto precisasse mencionar botões, mas o Gherkin foca em ações do usuário.', 'O syllabus afirma que os casos não se referem aos elementos da interface do usuário.')
  .multi('pontos', 'Abordagens para aceite', 'd', 'AcT-2.2.1', 'K2', 'Quais abordagens podem ser usadas para projetar testes de aceite, além dos critérios?',
    'Testes baseados em processos de negócio, em experiência, em risco e em modelo complementam o projeto. Cada um cobre uma perspectiva diferente.',
    [['Teste baseado em processos de negócio', 'Valida processos e regras.'], ['Teste baseado em experiência', 'Usa conhecimento de quem testa.'], ['Teste baseado em risco', 'Prioriza pelos riscos.']],
    [['Teste sem nenhum objetivo', 'Não é abordagem.'], ['Teste só por sorteio', 'Não é abordagem.']])
  .multi('pontos', 'Itens da carta de teste', 'd', 'AcT-2.3.1', 'K1', 'Quais informações podem constar na carta de teste de uma sessão exploratória?',
    'A carta traz finalidade, alvo, escopo, configuração do teste, duração e táticas. Ela orienta a sessão sem definir passos detalhados.',
    [['Finalidade e escopo da sessão', 'Constam da carta.'], ['Duração da sessão', 'Constam da carta.'], ['Táticas, como o tipo de usuário simulado', 'Constam da carta.']],
    [['Código-fonte do produto', 'Não faz parte.'], ['Lista completa de scripts detalhados', 'Não é o formato da carta.']])
  .ordenar('veja', 'Passos do Gherkin', 'd', 'AcT-2.2.2', 'K2', 'Ordene as partes de um cenário em Gherkin.',
    'O Dado prepara o estado, o Quando executa a ação e o Então verifica as consequências observáveis. Essa sequência é a base do padrão.',
    [['Dado: a situação inicial', 'Coloca o objeto no estado.'], ['Quando: a ação no sistema', 'Executa a ação de teste.'], ['Então: o resultado esperado', 'Verifica o que se observa.']])
  .associar('pontos', 'Exploratório e beta', 'd', 'AcT-2.3.2', 'K2', 'Associe cada característica à abordagem correta.',
    'O exploratório usa sessão e carta, enquanto o beta teste ocorre com usuários reais em seu ambiente. Cada um traz um tipo de feedback.',
    [['Sessão com carta de teste e tempo definido', 'Teste exploratório', 'Planejamento leve.'], ['Usuários reais testam no próprio local', 'Beta teste', 'Feedback de mercado.'], ['Casos derivados de critérios de aceite', 'Teste baseado em requisitos', 'Rastreabilidade.']], ['Teste de código-fonte linha a linha'])
  .lacunas('quando', 'Boas práticas e Gherkin', 'd', 'AcT-2.1.1', 'K2', 'Complete a frase.',
    'Os critérios devem ser mensuráveis e responder ao "o que" em vez do "como". No Gherkin, o bloco Dado descreve a situação inicial.',
    'Critérios devem ser {1} e focar no {2}, não no como.',
    [['mensuráveis', 'Dá para medir.'], ['o que', 'Resultado desejado.']], ['mensuráveis', 'o que', 'subjetivos', 'quando'])
  .numerica('casos', 'Sessões exploratórias', 'd', 'AcT-2.3.1', 'K3', 'Uma equipe tem 6 horas para explorar e usa sessões de 60 minutos. Quantas sessões completas cabem?',
    'Seis horas equivalem a 360 minutos. Dividindo por 60, cabem 6 sessões completas.',
    6, 0, 'sessões', ['6 x 60 = 360 minutos.', '360 / 60 = 6.'])
  .curta('pontos', 'Linguagem de cenários', 'd', 'AcT-2.2.2', 'K1', 'Qual é o nome da linguagem estruturada com Dado, Quando e Então usada no ATDD e no BDD?',
    'É o Gherkin. Inicialmente ligado a algumas ferramentas, hoje é sinônimo do padrão Dado, Quando, Então.',
    ['Gherkin', 'gherkin'], 'É o Gherkin.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoActT02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

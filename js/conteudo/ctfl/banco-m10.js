(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm10');

  b.unica('oque', 'Suposição de erro', 'f', 'FL-4.4.1', 'K2', 'Em que se baseia a técnica de suposição de erro?',
    'Ela se baseia no conhecimento do testador sobre o histórico do app, erros típicos dos desenvolvedores e falhas em apps semelhantes. A eficácia depende da habilidade de quem testa.',
    [['No conhecimento e na experiência do testador', 'É a base da técnica.'], ['Na cobertura de instruções', 'É caixa-branca.'], ['Em colunas de uma tabela de decisão', 'É caixa-preta.'], ['Em um gerador aleatório', 'Não é a base.']])
  .unica('oque', 'Exploratório', 'f', 'FL-4.4.2', 'K2', 'Qual característica define o teste exploratório?',
    'Os testes são projetados, executados e avaliados ao mesmo tempo, enquanto o testador aprende sobre o objeto. Ele pode ser organizado em sessões.',
    [['Projetar, executar e avaliar testes simultaneamente enquanto se aprende', 'É a definição.'], ['Executar apenas scripts prontos', 'É o oposto.'], ['Usar somente ferramentas automáticas', 'Não é o foco.'], ['Dispensar objetivos', 'Há objetivos na carta de teste.']])
  .unica('pontos', '3C', 'm', 'FL-4.5.1', 'K2', 'Quais são os três aspectos críticos (3C) de uma história de usuário?',
    'São cartão, conversação e confirmação. A confirmação são os critérios de aceite.',
    [['Cartão, conversação e confirmação', 'São os 3C.'], ['Código, cobertura e correção', 'Não são os 3C.'], ['Cliente, custo e cronograma', 'Não são os 3C.'], ['Contrato, canal e checklist', 'Não são os 3C.']])
  .unica('pontos', 'Critérios de aceite', 'm', 'FL-4.5.2', 'K2', 'Qual é um dos formatos mais comuns para escrever critérios de aceite?',
    'Os dois formatos mais comuns são o orientado a cenários, como Dado/Quando/Então, e o orientado a regras. A equipe pode usar outro, desde que seja claro.',
    [['Orientado a cenários, como Dado/Quando/Então', 'Formato de BDD.'], ['Orientado a defeitos', 'Não é um formato comum.'], ['Orientado a ferramentas', 'Não é um formato comum.'], ['Orientado a cobertura de instrução', 'Não é de aceite.']])
  .unica('pontos', 'INVEST', 'm', 'FL-4.5.1', 'K1', 'O que a letra T da sigla INVEST representa em uma boa história de usuário?',
    'O T vem de testável. A sigla reúne independente, negociável, valiosa, estimável, pequena e testável.',
    [['Testável', 'É o T de INVEST.'], ['Técnica', 'Não é o T.'], ['Tardia', 'Não é o T.'], ['Total', 'Não é o T.']])
  .cenario('caso', 'Escolha da técnica', 'd', 'FL-4.4.2', 'K2', 'Qual técnica é mais apropriada?',
    'O exploratório é útil quando há pouca especificação e pressão de tempo. Ele complementa técnicas mais formais.',
    'Uma equipe recebeu um sistema sem documentação e tem dois dias para testar.',
    [['Teste exploratório', 'Adequado a pouco tempo e especificação fraca.'], ['Tabela de decisão completa', 'Exige regras documentadas.'], ['Inspeção formal de requisitos inexistentes', 'Não há requisitos.'], ['Cobertura de ramificação sem acesso ao código', 'Sem código, não aplica.']])
  .cenario('exemplos', 'ATDD', 'd', 'FL-4.5.3', 'K3', 'Qual grupo de testes deve ser criado primeiro?',
    'No ATDD, os primeiros casos são positivos, com o comportamento correto e sem exceções. Depois vêm os negativos e, por fim, os não funcionais.',
    'Após o workshop de especificação de uma história de saque, a equipe vai criar os casos de teste de aceite.',
    [['Os casos positivos, com o fluxo normal', 'São os primeiros.'], ['Os testes de carga', 'São não funcionais, os últimos.'], ['Os casos negativos', 'Vêm depois dos positivos.'], ['Nenhum teste até o código existir', 'Contraria o ATDD.']])
  .vf('pontos', 'Lista de verificação', 'd', 'FL-4.4.3', 'K2', 'Verdadeiro ou falso: uma boa lista de verificação deve conter itens que possam ser checados automaticamente.',
    'Itens verificáveis automaticamente não devem entrar na lista. Os itens devem ser perguntas verificáveis direta e separadamente, e não gerais demais.',
    false, 'Seria verdade se checklists servissem para tudo, mas itens automatizáveis pertencem a ferramentas.', 'O syllabus recomenda evitar itens automatizáveis, de critério de entrada ou saída e gerais demais.')
  .multi('pontos', 'Critérios de aceite', 'd', 'FL-4.5.2', 'K2', 'Para que servem os critérios de aceite?',
    'Eles definem o escopo, criam consenso, descrevem cenários positivos e negativos e dão base ao teste de aceite e à estimativa. Eles nascem da conversa sobre a história.',
    [['Definir o escopo da história', 'É um uso listado.'], ['Descrever cenários positivos e negativos', 'É um uso listado.'], ['Servir de base para o teste de aceite', 'É um uso listado.']],
    [['Substituir a história de usuário', 'Eles a complementam.'], ['Registrar defeitos encontrados', 'Isso é relatório de defeitos.']])
  .multi('aprofundamento', 'Áreas de erro', 'd', 'FL-4.4.1', 'K2', 'Em quais áreas costumam ser pensados os erros na suposição de erro?',
    'Erros, defeitos e falhas se relacionam com entrada, saída, lógica, cálculo, interfaces e dados. A cor do tema não aparece entre elas.',
    [['Entrada, como parâmetros errados ou ausentes', 'Área clássica.'], ['Cálculo, como operando incorreto', 'Área clássica.'], ['Interfaces, como incompatibilidade de parâmetros', 'Área clássica.']],
    [['Cor do tema visual', 'Não é categoria de erro do syllabus.'], ['Preço da licença', 'Não é categoria de erro do syllabus.']])
  .ordenar('pontos', 'Passos do ATDD', 'd', 'FL-4.5.3', 'K3', 'Ordene as etapas do ATDD.',
    'O ATDD começa por um workshop de especificação, e os casos de teste vêm depois. Eles seguem a ordem de positivos, negativos e não funcionais.',
    [['Workshop de especificação da história e dos critérios', 'Esclarece lacunas e ambiguidades.'], ['Criar os casos de teste a partir dos critérios', 'Os casos são exemplos de funcionamento.'],
      ['Casos positivos', 'Confirmam o comportamento correto.'], ['Casos negativos', 'Tratam exceções e erros.'], ['Casos de características não funcionais', 'Cobrem performance, usabilidade etc.']])
  .associar('pontos', 'Técnicas e descrição', 'd', 'FL-4.4.3', 'K2', 'Associe cada técnica à sua descrição.',
    'Cada técnica tem um traço central. A suposição de erro parte do conhecimento do testador, o exploratório projeta e executa juntos, a lista de verificação usa perguntas.',
    [['Suposição de erro', 'Prevê defeitos a partir do conhecimento do testador', 'Pode usar ataques de falha.'], ['Teste exploratório', 'Projeta, executa e avalia ao mesmo tempo', 'Pode ser em sessões.'],
      ['Teste baseado em lista de verificação', 'Cobre itens formulados como perguntas', 'Cada item é verificável.'], ['ATDD', 'Cria testes de aceite antes da implementação', 'Parte de um workshop.']], ['Mede cobertura de instrução'])
  .lacunas('pontos', 'História de usuário', 'd', 'FL-4.5.1', 'K2', 'Complete o formato da história.',
    'O formato mais comum é "Como um ator, quero uma meta, para que eu possa obter um valor". A história é seguida pelos critérios de aceite.',
    'No formato "Como [{1}], quero [{2}], para que eu possa [valor]", completam-se o ator e a meta.',
    [['persona', 'Quem usa.'], ['meta', 'O que quer cumprir.']], ['persona', 'meta', 'defeito', 'risco'])
  .numerica('casos', 'Sessões exploratórias', 'd', 'FL-4.4.2', 'K2', 'Uma equipe planeja 4 sessões exploratórias de 90 minutos cada. Quantas horas de teste exploratório isso representa?',
    'Quatro sessões de 90 minutos somam 360 minutos. Dividido por 60, dá 6 horas.',
    6, 0, 'horas', ['4 x 90 = 360 minutos.', '360 / 60 = 6 horas.'])
  .curta('pontos', 'Sigla', 'd', 'FL-4.5.1', 'K1', 'Qual sigla reúne as características de uma boa história de usuário: independente, negociável, valiosa, estimável, pequena e testável?',
    'A sigla INVEST resume essas características. Ela ajuda a revisar uma história antes de a equipe começar a trabalhar.',
    ['INVEST'], 'INVEST reúne as seis características.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM10 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

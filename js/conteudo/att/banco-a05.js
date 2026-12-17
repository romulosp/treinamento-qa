(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('att', 'a05');

  b.unica('pontos', 'Objetivo da integração contínua', 'f', 'ATT-4.1.1', 'K2', 'Qual é o objetivo da integração contínua?',
    'É fornecer feedback rápido, para que defeitos introduzidos no código sejam achados e corrigidos o mais cedo possível. Os testadores colaboram no desenho desse processo.',
    [['Dar feedback rápido sobre defeitos introduzidos no código', 'É o objetivo.'], ['Evitar qualquer teste automatizado', 'Os testes são centrais.'], ['Implantar sempre em produção sem testes', 'Não é o objetivo.'], ['Eliminar a revisão de código', 'Não é o objetivo.']])
  .unica('pontos', 'Definição de serviço virtual', 'f', 'ATT-4.2.1', 'K2', 'O que é um serviço virtual na virtualização de serviço?',
    'É um serviço de teste compartilhável que simula o comportamento, os dados e o desempenho de um sistema conectado. Permite testar mesmo sem o serviço real.',
    [['Um serviço de teste que simula o comportamento de um sistema conectado', 'É a definição.'], ['Um servidor de produção duplicado', 'Não é isso.'], ['Um teste manual', 'Não é isso.'], ['Um tipo de linguagem de programação', 'Não é isso.']])
  .unica('oque', 'Entrega contínua', 'm', 'ATT-4.1.2', 'K2', 'O que a entrega contínua faz além da integração contínua?',
    'Ela implanta toda alteração num ambiente de pré-produção, semelhante à produção, depois do build. Isso permite testes funcionais com entradas reais e testes não funcionais.',
    [['Implanta cada mudança em um ambiente de pré-produção para testes mais amplos', 'É o acréscimo.'], ['Elimina o ambiente de pré-produção', 'É o oposto.'], ['Substitui a integração contínua', 'Depende dela.'], ['Remove os testes não funcionais', 'Permite executá-los.']])
  .unica('oque', 'Implantação contínua', 'm', 'ATT-4.1.2', 'K2', 'O que caracteriza a implantação contínua?',
    'Toda alteração aprovada é implantada automaticamente na produção. O objetivo é reduzir o tempo entre escrever o código e usá-lo por usuários reais.',
    [['Implantação automática de toda alteração aprovada na produção', 'É a definição.'], ['Implantação manual uma vez por ano', 'Não é a definição.'], ['Uso apenas de ambiente de desenvolvimento', 'Não é a definição.'], ['Execução sem testes', 'Os testes são essenciais.']])
  .unica('oque', 'Teste contínuo', 'm', 'ATT-4.1.2', 'K2', 'O que é o teste contínuo?',
    'É uma abordagem em que mudanças disparam automaticamente os testes que as cobrem, o mais cedo possível. O objetivo é feedback rápido sobre riscos de negócio do candidato a lançamento.',
    [['Executar automaticamente, cedo e com frequência, os testes que cobrem as mudanças', 'É a definição.'], ['Testar só no fim do projeto', 'É o oposto.'], ['Apenas testes manuais mensais', 'Não é o conceito.'], ['Testar sem automação', 'Contraria o conceito.']])
  .cenario('casos', 'Pipeline lento', 'd', 'ATT-4.1.1', 'K4', 'Qual solução reduz o tempo sem abrir mão do feedback?',
    'Reduzir testes de interface em favor de API e de outras camadas acelera a integração contínua. A interface de ponta a ponta costuma ser a maior fonte de lentidão.',
    'A integração contínua leva horas porque centenas de testes de ponta a ponta pela interface rodam a cada envio.',
    [['Aumentar os testes de API e diminuir os de interface na pirâmide', 'É uma das soluções.'], ['Rodar todos os testes uma vez por mês', 'Perde o feedback.'], ['Desligar a integração contínua', 'Remove o benefício.'], ['Adicionar mais testes de interface', 'Piora a lentidão.']])
  .cenario('exemplos', 'Serviço indisponível', 'd', 'ATT-4.2.1', 'K3', 'Que prática ajuda a equipe a seguir testando?',
    'A virtualização de serviço cria um serviço virtual que simula o sistema ausente. Assim desenvolvimento e teste seguem em paralelo.',
    'Uma API parceira ainda não existe, mas a equipe precisa testar o fluxo de compra que depende dela.',
    [['Criar um serviço virtual que simule a API', 'Permite testes em paralelo.'], ['Esperar o parceiro terminar', 'Atrasa os testes.'], ['Testar apenas em produção', 'É arriscado.'], ['Cancelar o fluxo', 'Não é solução.']])
  .vf('pontos', 'Entrega e implantação', 'd', 'ATT-4.1.2', 'K2', 'Verdadeiro ou falso: entrega contínua e implantação contínua são o mesmo conceito.',
    'A entrega contínua implanta em pré-produção, deixando a decisão para a produção, enquanto a implantação contínua leva tudo automaticamente à produção. Por isso são conceitos diferentes.',
    false, 'Seria verdade se ambas levassem tudo à produção automaticamente, mas só a implantação contínua o faz.', 'O syllabus diferencia a entrega contínua, até pré-produção, da implantação contínua, até a produção.')
  .multi('pontos', 'Soluções de equilíbrio', 'd', 'ATT-4.1.1', 'K2', 'Quais são soluções citadas para equilibrar frequência e profundidade da integração contínua?',
    'Priorização por risco, paralelização e configurações por tipo de ciclo estão entre elas. Parar de testar não é uma solução.',
    [['Priorizar os testes por risco', 'Os mais importantes rodam sempre.'], ['Dividir o conjunto e executar em paralelo', 'Reduz o tempo total.'], ['Usar configurações diferentes para ciclos diários e noturnos', 'Ajusta a profundidade.']],
    [['Remover todos os testes automatizados', 'Perde o feedback.'], ['Rodar a integração só uma vez por mês', 'Perde frequência.']])
  .multi('pontos', 'Benefícios da virtualização', 'd', 'ATT-4.2.1', 'K2', 'Quais são benefícios da virtualização de serviço?',
    'Ela permite desenvolvimento e teste em paralelo, descoberta antecipada de defeitos e menos custos de ambiente. Não elimina a necessidade de testar o serviço real.',
    [['Atividades de desenvolvimento e teste em paralelo', 'Desacopla as equipes.'], ['Descoberta antecipada de defeitos', 'Testes mais cedo.'], ['Menos custo e manutenção de ambientes de teste', 'Reduz a infraestrutura necessária.']],
    [['Eliminar toda a necessidade de teste real', 'Não elimina.'], ['Aumentar o risco com dados de produção', 'Reduz o risco com dados.']])
  .ordenar('veja', 'Ciclos de integração', 'd', 'ATT-4.1.1', 'K2', 'Ordene os ciclos de integração do mais leve ao mais completo.',
    'O ciclo diário roda os testes básicos, o noturno roda mais funcionais e o pré-lançamento roda testes detalhados em pré-produção. Cada nível aumenta a profundidade.',
    [['Ciclo diário com testes básicos priorizados', 'Mais rápido.'], ['Ciclo noturno com mais testes funcionais', 'Mais abrangente.'], ['Pré-lançamento com testes detalhados em pré-produção', 'Mais completo.']])
  .associar('pontos', 'Como criar serviços virtuais', 'd', 'ATT-4.2.1', 'K2', 'Associe cada forma de criar um serviço virtual à sua descrição.',
    'Os serviços virtuais podem ser criados a partir de dados, do tráfego de rede ou de agentes. Se nada disso for possível, a equipe os cria com base no protocolo de comunicação.',
    [['Interpretar a partir dos dados', 'Usar arquivos XML, logs históricos ou planilhas', 'Dados existentes.'], ['Monitorar o tráfego da rede', 'Capturar o comportamento acionado pelo teste', 'Observa as mensagens.'], ['Capturar por agentes', 'Recriar lógica do lado do servidor que não é visível', 'Usa agentes.']], ['Comprar o sistema real'])
  .lacunas('quando', 'Integração e implantação', 'd', 'ATT-4.1.2', 'K1', 'Complete a frase.',
    'A entrega contínua implanta em um ambiente de pré-produção, e a implantação contínua leva as mudanças à produção. Ambas dependem da integração contínua.',
    'A entrega contínua implanta em {1}, e a implantação contínua leva as mudanças à {2}.',
    [['pré-produção', 'Ambiente semelhante ao de produção.'], ['produção', 'Usuários reais.']], ['pré-produção', 'produção', 'compilação', 'revisão'])
  .numerica('casos', 'Paralelização', 'd', 'ATT-4.1.1', 'K3', 'Uma suíte leva 120 minutos em sequência. Ela é dividida em 4 partes iguais, executadas em paralelo. Quantos minutos leva a execução, ignorando custos extras?',
    'Dividindo 120 minutos por 4 partes iguais em paralelo, cada parte leva 30 minutos. A execução total termina em 30 minutos.',
    30, 0, 'minutos', ['120 / 4 = 30.'])
  .curta('oque', 'Sigla de SUT', 'd', 'ATT-4.2.1', 'K1', 'Qual sigla designa o sistema alvo de teste citado no syllabus (System Under Test)?',
    'A sigla é SUT, de System Under Test. É o sistema que está sendo testado em um dado momento.',
    ['SUT', 'sut'], 'É o SUT.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoAttA05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

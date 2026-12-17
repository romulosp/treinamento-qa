(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('act', 't03');

  b.unica('pontos', 'BPMN e DMN', 'f', 'AcT-3.1.1', 'K1', 'Qual é a função de cada notação no teste de aceite?',
    'O BPMN representa o fluxo do processo de negócio, e a DMN representa as decisões e regras de negócio dentro do fluxo. Elas se complementam.',
    [['BPMN modela o fluxo e DMN modela as decisões e regras', 'É a divisão.'], ['BPMN modela regras e DMN o fluxo', 'Está invertido.'], ['As duas modelam apenas dados', 'Não é a função.'], ['Nenhuma serve para teste', 'Servem de base.']])
  .unica('pontos', 'Garantia do processo', 'f', 'AcT-3.1.1', 'K2', 'O que a garantia do processo de negócio busca?',
    'Busca ter confiança de que processos críticos de negócio podem ser executados sem interrupções. É um objetivo essencial do teste de aceite.',
    [['Confiança de que processos críticos executam sem interrupção', 'É o objetivo.'], ['Eliminar a necessidade de testes', 'Não é o objetivo.'], ['Substituir a análise de negócio', 'Não é o objetivo.'], ['Medir linhas de código', 'Não é o objetivo.']])
  .unica('oque', 'Itens de cobertura', 'm', 'AcT-3.2.1', 'K2', 'Qual é um item de cobertura típico em modelos de processo de negócio?',
    'Cenários de usuário, definidos por caminhos diferentes pelo modelo, são itens de cobertura. Outros exemplos são decisões das tabelas e requisitos anotados.',
    [['Cenários de usuário definidos por caminhos diferentes do modelo', 'É um item citado.'], ['Quantidade de linhas do código-fonte', 'Não é do modelo.'], ['Número de testadores', 'Não é item de cobertura.'], ['Nome do projeto', 'Não é item de cobertura.']])
  .unica('oque', 'Cobertura total', 'm', 'AcT-3.2.1', 'K2', 'Quando se atinge a cobertura total de um critério?',
    'Quando o conjunto de testes cobre cada ocorrência do item de cobertura no modelo pelo menos uma vez. Pode-se combinar critérios diferentes.',
    [['Quando cada item é coberto pelo menos uma vez', 'É a definição.'], ['Quando metade dos itens é coberta', 'Não é total.'], ['Quando há mais testes que itens', 'Quantidade não basta.'], ['Quando o modelo é desenhado', 'Cobertura é de testes.']])
  .unica('oque', 'Boa prática de modelagem', 'm', 'AcT-3.3.1', 'K2', 'Qual é uma boa prática ao modelar processos para teste de aceite?',
    'Concentrar o modelo nos requisitos a serem testados, sem descrever tudo. Isso mantém o diagrama simples e útil.',
    [['Modelar o que será testado, sem descrever tudo', 'É a boa prática.'], ['Modelar o sistema inteiro num só diagrama', 'Perde simplicidade.'], ['Evitar qualquer anotação', 'Anotações ajudam.'], ['Fazer sem ajuda do negócio', 'Deve ser colaborativo.']])
  .cenario('casos', 'Regras de negócio complexas', 'd', 'AcT-3.3.1', 'K3', 'Que recurso ajuda mais a gerenciar essas dependências?',
    'Uma tabela de decisão DMN ajuda a gerenciar as dependências entre condições e resultados. Ela torna as regras explícitas e testáveis.',
    'Uma regra de desconto depende de tipo de cliente, valor da compra e região, e o time se perde nas combinações.',
    [['Uma tabela de decisão DMN com as regras', 'Organiza condições e resultados.'], ['Mais texto livre na história', 'Mantém a ambiguidade.'], ['Testar só um caso', 'Perde cobertura.'], ['Remover as regras', 'Muda o requisito.']])
  .cenario('exemplos', 'Mudança de regra', 'd', 'AcT-3.3.2', 'K3', 'Como o modelo ajuda no teste de regressão?',
    'Com o modelo, é possível identificar os caminhos e as regras afetados pela mudança e selecionar os testes de regressão relacionados. Isso economiza esforço.',
    'Uma regra de aprovação de crédito mudou, e o time precisa decidir quais testes de aceite reexecutar.',
    [['Identificar no modelo os caminhos e regras afetados e selecionar esses testes', 'Foca a regressão.'], ['Reexecutar um teste ao acaso', 'Não é critério.'], ['Apagar os testes antigos', 'Perde cobertura.'], ['Ignorar a mudança', 'Arrisca o negócio.']])
  .vf('pontos', 'Cobertura de laços', 'd', 'AcT-3.2.1', 'K2', 'Verdadeiro ou falso: o critério de todos os caminhos costuma considerar os caminhos sem laços.',
    'O syllabus diz que todos os caminhos pelo modelo são cobertos geralmente sem laços. Isso evita um número infinito de caminhos.',
    true, 'O texto afirma que os caminhos são considerados geralmente sem laços.', 'Seria falso se laços fossem sempre percorridos, mas isso geraria caminhos demais.')
  .multi('pontos', 'Tipos de tarefa', 'd', 'AcT-3.1.1', 'K1', 'Quais tipos de tarefa BPMN o syllabus considera?',
    'São quatro: indefinida, de serviço, de usuário e de regra de negócio. A tarefa de regra de negócio liga o processo a uma tabela DMN.',
    [['Tarefa de serviço', 'Está no subconjunto.'], ['Tarefa de usuário', 'Está no subconjunto.'], ['Tarefa de regra de negócio', 'Liga à DMN.']],
    [['Tarefa de compilação', 'Não é do BPMN do syllabus.'], ['Tarefa de hardware', 'Não é do subconjunto.']])
  .multi('pontos', 'Princípios do ATDD com modelos', 'd', 'AcT-3.3.2', 'K2', 'Quais são princípios de usar modelos de processo e regras no ATDD?',
    'Negócio e teste colaboram na modelagem, os modelos são revisados com os stakeholders e deles se derivam testes com a cobertura necessária. Eles também funcionam como documentação viva.',
    [['Negócio e teste modelam em colaboração', 'É um princípio.'], ['Os testes são derivados dos modelos para demonstrar cobertura', 'É um princípio.'], ['Os modelos servem de documentação viva', 'É um princípio.']],
    [['O modelo é feito só pelos desenvolvedores', 'Contraria a colaboração.'], ['O modelo nunca é revisado', 'Contraria o princípio.']])
  .ordenar('veja', 'Passos de derivação', 'd', 'AcT-3.2.1', 'K3', 'Ordene os passos para derivar testes de um modelo.',
    'Primeiro se acorda o modelo, depois se definem os itens de cobertura e então se escolhem os testes que os cobrem. Por fim se verifica a cobertura.',
    [['Modelar o processo e as regras em colaboração', 'Base do trabalho.'], ['Definir os itens de cobertura', 'Acordo entre negócio e teste.'], ['Identificar os testes que cobrem esses itens', 'Derivação.'], ['Conferir se cada item foi coberto pelo menos uma vez', 'Verificação.']])
  .associar('pontos', 'Elementos do BPMN', 'd', 'AcT-3.1.1', 'K1', 'Associe cada elemento BPMN à sua função.',
    'Os eventos marcam início, meio e fim, a tarefa representa um trabalho, e o gateway abre ou une caminhos. O fluxo de sequência conecta os elementos.',
    [['Evento de início', 'Começa o processo', 'Círculo fino.'], ['Tarefa', 'Representa uma atividade a executar', 'Retângulo.'], ['Gateway exclusivo', 'Escolhe um caminho entre vários', 'Losango de decisão.']], ['Armazenar o código-fonte'])
  .lacunas('quando', 'Cobertura e notações', 'd', 'AcT-3.2.1', 'K2', 'Complete a frase.',
    'O BPMN representa o fluxo e a DMN representa as decisões. A cobertura total exige cobrir cada item pelo menos uma vez.',
    'A {1} representa as decisões, e a cobertura total cobre cada item ao menos {2} vez.',
    [['DMN', 'Decisões e regras.'], ['uma', 'Uma vez.']], ['DMN', 'uma', 'BPMN', 'duas'])
  .numerica('casos', 'Caminhos do processo', 'd', 'AcT-3.2.1', 'K3', 'Um processo tem dois gateways exclusivos em sequência, cada um com duas saídas que se reúnem depois. Quantos caminhos distintos existem, sem laços?',
    'Cada gateway oferece 2 opções independentes. O total de caminhos é 2 x 2 = 4.',
    4, 0, 'caminhos', ['2 saídas no primeiro gateway.', '2 x 2 = 4 caminhos.'])
  .curta('pontos', 'Sigla dos processos', 'd', 'AcT-3.1.1', 'K1', 'Qual sigla designa a notação padrão da OMG para modelar processos de negócio?',
    'A sigla é BPMN, de Business Process Model and Notation. Ela usa técnica de fluxograma.',
    ['BPMN', 'bpmn'], 'É o BPMN.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoActT03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

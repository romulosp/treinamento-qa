(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('act', 't01');

  b.unica('pontos', 'Critério de aceite', 'f', 'AcT-1.1.2', 'K2', 'O que é um critério de aceite?',
    'É uma afirmação mensurável, verdadeira ou falsa, ligada a um requisito ou história de usuário. Ele indica o que será testado.',
    [['Uma afirmação mensurável que pode ser verdadeira ou falsa', 'É a definição.'], ['Um procedimento detalhado de execução', 'Isso é o teste.'], ['Uma opinião sobre a qualidade', 'Não é mensurável.'], ['Uma lista de defeitos conhecidos', 'Não é a definição.']])
  .unica('pontos', 'Objetivos e requisitos', 'f', 'AcT-1.1.1', 'K1', 'Qual é a relação entre objetivos de negócio, necessidades de negócio e requisitos?',
    'Eles descrevem o que deve ser alcançado em níveis de abstração diferentes, do mais geral ao mais específico. Os requisitos detalham a solução que atende às necessidades.',
    [['Descrevem o que alcançar em níveis de abstração diferentes', 'É a relação.'], ['São sinônimos exatos', 'Têm níveis diferentes.'], ['Só existem em projetos ágeis', 'Existem em qualquer ciclo.'], ['Só dizem respeito a testes', 'Vêm do negócio.']])
  .unica('oque', 'Teste derivado do critério', 'm', 'AcT-1.1.2', 'K2', 'Como os testes de aceite se relacionam com os critérios de aceite?',
    'Os casos de teste de aceite são derivados dos critérios e especificam como verificá-los. O critério diz o que testar; o caso de teste diz como.',
    [['São derivados dos critérios e dizem como verificar', 'É a relação.'], ['Substituem os critérios', 'Não substituem.'], ['São escritos antes de qualquer requisito', 'Dependem dos critérios.'], ['Só existem em projetos tradicionais', 'Existem em ambos.']])
  .unica('oque', 'Efeito de requisitos vagos', 'm', 'AcT-1.1.3', 'K2', 'Qual é o efeito mais provável de requisitos vagos sobre os testes de aceite?',
    'Quem testa faz suposições sobre as expectativas dos stakeholders, e os testes resultantes podem ser inválidos. Isso gera retrabalho e incerteza sobre a liberação.',
    [['Testes baseados em suposições, retrabalho e incerteza', 'É o efeito.'], ['Mais cobertura sem custo', 'Não é o efeito.'], ['Nenhum efeito', 'Há grande efeito.'], ['Eliminação de defeitos', 'Não é o efeito.']])
  .unica('oque', 'Colaboração no planejamento', 'm', 'AcT-1.2.2', 'K2', 'Qual é um exemplo de colaboração entre analistas de negócio e testadores?',
    'Planejar os testes com base na análise de riscos, em conjunto, ajuda a desenvolver e priorizar os casos certos. Além disso, as duas funções se ensinam mutuamente.',
    [['Planejar os testes em conjunto com base nos riscos', 'É um exemplo citado.'], ['Trabalhar separados até a entrega', 'É o que se evita.'], ['Testadores definirem requisitos sozinhos', 'Há colaboração, não substituição.'], ['Esconder os critérios de aceite', 'É o oposto.']])
  .cenario('casos', 'História vaga', 'd', 'AcT-1.1.3', 'K3', 'Qual é a melhor ação do testador?',
    'O testador deve trabalhar com o analista de negócio para resolver a ambiguidade e transformar o pedido em critérios mensuráveis. Testar com suposições geraria testes inválidos.',
    'A história diz "o sistema deve responder rapidamente" e nenhum número aparece. O testador precisa começar a projetar os testes.',
    [['Refinar com o analista de negócio até haver critério mensurável', 'Resolve a ambiguidade.'], ['Assumir um tempo qualquer e testar', 'Gera suposições.'], ['Ignorar a história', 'Deixa o risco sem teste.'], ['Aprovar sem testar', 'Não é aceitável.']])
  .cenario('exemplos', 'Escolha de critério', 'd', 'AcT-1.1.2', 'K3', 'Qual critério está bem escrito?',
    'O critério mensurável, com valor e condição, pode ser verdadeiro ou falso. Os demais são subjetivos ou técnicos.',
    'Uma história de emissão de boleto precisa de um critério de aceite sobre o tempo de geração.',
    [['O boleto é gerado em até 2 segundos para 95% das solicitações', 'É mensurável.'], ['O boleto deve ser gerado de forma agradável', 'É subjetivo.'], ['Usar a biblioteca X para gerar o boleto', 'Descreve a solução técnica.'], ['O boleto deve ser bom', 'Não mede nada.']])
  .vf('pontos', 'Critério e teste', 'd', 'AcT-1.1.2', 'K2', 'Verdadeiro ou falso: o critério de aceite contém os procedimentos detalhados de execução do teste.',
    'O critério representa a condição de teste, isto é, o que testar. Os procedimentos detalhados pertencem aos casos de teste de aceite.',
    false, 'Seria verdade se o critério já trouxesse passos de execução, mas ele só diz o que verificar.', 'O syllabus diz que os critérios não possuem os procedimentos detalhados do teste.')
  .multi('pontos', 'Ágil e requisitos', 'd', 'AcT-1.1.3', 'K2', 'Quais são recursos citados para garantir qualidade de requisitos e histórias?',
    'O checklist INVEST avalia histórias de usuário, e a norma ISO/IEC/IEEE 29148 oferece boas práticas de engenharia de requisitos. Ambos ajudam a evitar ambiguidades.',
    [['Os critérios INVEST', 'Avaliam histórias.'], ['A norma ISO/IEC/IEEE 29148', 'Traz boas práticas.'], ['Revisão conjunta de negócio e teste', 'Esclarece ambiguidades.']],
    [['Ignorar a opinião de quem testa', 'Piora a qualidade.'], ['Escrever requisitos sem critérios', 'Perde verificabilidade.']])
  .multi('pontos', 'Análise de negócio e teste', 'd', 'AcT-1.2.1', 'K2', 'Quais atividades de análise de negócio dão suporte ao teste de aceite?',
    'Quem faz análise de negócio revisa scripts, esclarece dúvidas, ajuda na criação de dados e na avaliação dos resultados. Também colabora na conclusão do teste.',
    [['Revisar procedimentos e scripts dos testadores', 'Apoia a implementação.'], ['Ajudar na criação de dados de teste', 'Apoia testes de negócio.'], ['Apoiar a avaliação dos resultados dos testes', 'Apoia a execução.']],
    [['Programar o objeto de teste sozinho', 'Não é o papel descrito.'], ['Cancelar os testes de aceite', 'Não é o papel descrito.']])
  .ordenar('veja', 'Da necessidade ao teste', 'd', 'AcT-1.1.2', 'K2', 'Ordene a cadeia do mais geral ao mais específico.',
    'A cadeia vai do objetivo de negócio até o teste de aceite. Cada degrau detalha o anterior e prepara o próximo.',
    [['Objetivo de negócio', 'O mais geral.'], ['Requisito ou história de usuário', 'Detalha a necessidade.'], ['Critério de aceite', 'Condição mensurável.'], ['Caso de teste de aceite', 'Como verificar.']])
  .associar('pontos', 'ATDD e BDD', 'd', 'AcT-1.2.3', 'K2', 'Associe cada abordagem à sua característica.',
    'O ATDD produz testes de forma colaborativa e admite formas textuais ou gráficas, enquanto o BDD usa Gherkin com Dado, Quando e Então. Ambos tratam os testes como documentação viva.',
    [['ATDD', 'Testes de aceite produzidos de forma colaborativa na análise de requisitos', 'Colaboração.'], ['BDD', 'Cenários em Dado, Quando e Então', 'Gherkin.'], ['Documentação viva', 'Casos de teste que negócio lê e entende', 'Resultado das duas.']], ['Teste sem requisitos'])
  .lacunas('quando', 'Teste antecipado', 'd', 'AcT-1.2.3', 'K2', 'Complete a frase.',
    'Em ágil, os critérios e os casos de aceite são criados na análise de requisitos e no refinamento do backlog. Isso aplica o princípio do teste antecipado.',
    'Em ágil, os critérios de aceite nascem no {1} do backlog, aplicando o princípio do teste {2}.',
    [['refinamento', 'Sessões de refinamento.'], ['antecipado', 'Testar desde o início.']], ['refinamento', 'antecipado', 'encerramento', 'tardio'])
  .numerica('casos', 'Cobertura de critérios', 'd', 'AcT-1.1.2', 'K3', 'Uma história tem 24 critérios de aceite e 18 deles já têm teste. Qual é a cobertura de critérios, em porcentagem?',
    'A cobertura é 18 dividido por 24, que dá 0,75. Em porcentagem, 75%.',
    75, 0, '%', ['18 / 24 = 0,75.', '0,75 x 100 = 75%.'])
  .curta('pontos', 'Sigla INVEST', 'd', 'AcT-1.1.3', 'K1', 'Qual conjunto de critérios é usado em ágil para avaliar a qualidade de histórias de usuário?',
    'São os critérios INVEST. Eles formam um checklist usado por analistas de negócio, Product Owners, desenvolvedores e testadores.',
    ['INVEST', 'invest'], 'É o INVEST.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoActT01 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

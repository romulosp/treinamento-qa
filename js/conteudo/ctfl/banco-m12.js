(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm12');

  b.unica('oque', 'Priorização por risco', 'f', 'FL-5.1.5', 'K3', 'Na priorização baseada em risco, quais casos de teste são executados primeiro?',
    'Os casos que cobrem os riscos mais importantes vão primeiro, de acordo com a análise de risco. Assim o esforço limitado reduz mais o risco.',
    [['Os que cobrem os riscos mais importantes', 'É a regra da priorização por risco.'], ['Os mais rápidos', 'Velocidade não é critério.'], ['Os mais recentes', 'Data não é critério.'], ['Os de menor cobertura', 'O contrário da cobertura.']])
  .unica('oque', 'Pirâmide', 'f', 'FL-5.1.6', 'K1', 'Como são os testes da camada inferior da pirâmide de teste?',
    'A base tem testes pequenos, isolados e rápidos, que verificam uma pequena parte da funcionalidade. Por isso são necessários muitos.',
    [['Pequenos, isolados, rápidos e numerosos', 'Descrição da base.'], ['Grandes, lentos e poucos', 'Descrição do topo.'], ['Somente manuais', 'A pirâmide apoia a automação.'], ['De ponta a ponta', 'Estão no topo.']])
  .unica('pontos', 'Quadrante Q1', 'm', 'FL-5.1.7', 'K2', 'O que o quadrante Q1 contém?',
    'O Q1 é voltado à tecnologia e apoia a equipe, com testes de componente e de integração de componentes. Eles devem ser automatizados e ficar no CI.',
    [['Testes de componente e integração de componentes', 'É o conteúdo do Q1.'], ['Testes exploratórios e de usabilidade', 'São do Q3.'], ['Testes de histórias de usuário', 'São do Q2.'], ['Smoke tests e não funcionais', 'São do Q4.']])
  .unica('pontos', 'Quadrante Q3', 'm', 'FL-5.1.7', 'K2', 'Qual quadrante contém testes exploratórios, de usabilidade e de aceite do usuário?',
    'O Q3 é voltado ao negócio e avalia o produto, com testes orientados ao usuário e geralmente manuais. Ele critica o produto contra as expectativas.',
    [['Q3', 'Negócio, avalia o produto.'], ['Q1', 'Tecnologia, apoia a equipe.'], ['Q2', 'Negócio, apoia a equipe.'], ['Q4', 'Tecnologia, avalia o produto.']])
  .unica('pontos', 'Dependência', 'm', 'FL-5.1.5', 'K3', 'Um caso de alta prioridade depende de um de baixa. Qual é a ordem correta de execução?',
    'Se o caso de maior prioridade depende de outro, o de menor prioridade deve rodar primeiro. A dependência vale mais que a ordem de prioridade.',
    [['O de baixa prioridade primeiro, depois o de alta', 'A dependência manda.'], ['O de alta prioridade primeiro, sempre', 'Falharia por falta de preparação.'], ['Os dois ao mesmo tempo', 'Não resolve a dependência.'], ['Nenhum dos dois', 'Não faz sentido.']])
  .cenario('caso', 'Escolha do critério', 'd', 'FL-5.1.5', 'K3', 'Qual estratégia de priorização o time adotou?',
    'Os requisitos têm prioridades definidas pelos stakeholders, e os casos rastreados a eles são ordenados por essa importância. Essa é a priorização baseada em requisitos.',
    'Os stakeholders classificaram os requisitos em alta, média e baixa prioridade, e a equipe executa primeiro os casos ligados aos requisitos de alta prioridade.',
    [['Baseada em requisitos', 'A ordem vem da prioridade dos requisitos.'], ['Baseada em risco', 'Usaria a análise de risco.'], ['Baseada em cobertura', 'Usaria a medição de cobertura.'], ['Aleatória', 'Não há aleatoriedade.']])
  .cenario('exemplos', 'Pirâmide invertida', 'd', 'FL-5.1.6', 'K1', 'Qual é o problema mais provável?',
    'Com poucos testes de unidade e muitos de interface, a pirâmide fica invertida, o que gera execução lenta e manutenção cara. O ideal é ter muitos testes pequenos na base.',
    'Uma equipe tem 20 testes de unidade e 800 testes de interface do usuário, que levam horas para rodar e quebram com frequência.',
    [['A pirâmide está invertida, com excesso de testes lentos de topo', 'Poucos na base, muitos no topo.'], ['Faltam testes de ponta a ponta', 'Há muitos deles.'], ['A equipe testa rápido demais', 'O problema é a lentidão.'], ['Os testes são pequenos demais', 'Os de topo são grandes.']])
  .vf('pontos', 'Topo da pirâmide', 'd', 'FL-5.1.6', 'K1', 'Verdadeiro ou falso: na pirâmide de teste, os testes das camadas superiores são mais rápidos e mais isolados do que os da base.',
    'Quanto mais alta a camada, menor a granularidade e o isolamento e maior o tempo de execução. Por isso o enunciado está invertido.',
    false, 'Seria verdade se o topo fosse formado por testes pequenos.', 'O topo tem testes lentos e de grande escopo.')
  .multi('pontos', 'Estratégias', 'd', 'FL-5.1.5', 'K3', 'Quais são estratégias de priorização de casos de teste?',
    'As estratégias descritas são baseadas em risco, em cobertura e em requisitos. Ordem alfabética não é uma estratégia do syllabus.',
    [['Baseada em risco', 'Segue a análise de risco.'], ['Baseada em cobertura', 'Prioriza maior cobertura.'], ['Baseada em requisitos', 'Segue prioridades dos requisitos.']],
    [['Em ordem alfabética do nome do caso', 'Não é estratégia.'], ['Pelo autor do caso de teste', 'Não é estratégia.']])
  .multi('aprofundamento', 'Quadrantes voltados à tecnologia', 'd', 'FL-5.1.7', 'K2', 'Quais itens pertencem a quadrantes voltados para a tecnologia?',
    'Q1 e Q4 são voltados para a tecnologia. Q2 e Q3 são voltados para os negócios.',
    [['Testes de componente (Q1)', 'Tecnologia.'], ['Smoke tests (Q4)', 'Tecnologia.'], ['Testes não funcionais, exceto usabilidade (Q4)', 'Tecnologia.']],
    [['Testes exploratórios (Q3)', 'Negócio.'], ['Testes de histórias de usuário (Q2)', 'Negócio.']])
  .ordenar('pontos', 'Camadas da pirâmide', 'd', 'FL-5.1.6', 'K1', 'Ordene as camadas da pirâmide do modelo original, da base ao topo.',
    'O modelo original tem unidade na base, serviço no meio e interface do usuário no topo. Quanto mais acima, menos testes e mais lentos.',
    [['Testes de unidade', 'Base: muitos e rápidos.'], ['Testes de serviço', 'Meio: integrações.'], ['Testes de interface do usuário', 'Topo: poucos e lentos.']])
  .associar('pontos', 'Quadrantes', 'd', 'FL-5.1.7', 'K2', 'Associe cada quadrante ao seu conteúdo típico.',
    'Cada quadrante combina foco (negócio ou tecnologia) e finalidade (apoiar a equipe ou avaliar o produto). Reconheça-os pelos exemplos.',
    [['Q1', 'Testes de componente e de integração', 'Tecnologia, apoia a equipe.'], ['Q2', 'Testes de histórias de usuário e de API', 'Negócio, apoia a equipe.'],
      ['Q3', 'Testes exploratórios e de usabilidade', 'Negócio, avalia o produto.'], ['Q4', 'Smoke tests e testes não funcionais', 'Tecnologia, avalia o produto.']], ['Revisões formais'])
  .lacunas('pontos', 'Priorização', 'd', 'FL-5.1.5', 'K3', 'Complete a frase.',
    'Na priorização baseada em risco, os testes que cobrem riscos maiores vão antes. A ordem depende da análise de risco.',
    'Na priorização baseada em {1}, os casos que cobrem os riscos mais importantes são executados {2}.',
    [['risco', 'Segue a análise de risco.'], ['primeiro', 'Têm prioridade.']], ['risco', 'primeiro', 'cobertura', 'último'])
  .numerica('casos', 'Cobertura adicional', 'd', 'FL-5.1.5', 'K3', 'Um código tem 100 instruções. O caso T1 cobre 40. O caso T2 cobre 30, mas 10 delas já eram cobertas por T1. Qual é a cobertura de instrução, em percentual, depois de executar T1 e T2?',
    'T2 traz 20 instruções novas, porque 10 já estavam cobertas. A soma é 40 mais 20, que dá 60 instruções, ou 60%.',
    60, 0, '%', ['T2 traz 30 - 10 = 20 novas.', '40 + 20 = 60 de 100 = 60%.'])
  .curta('pontos', 'Quadrante', 'd', 'FL-5.1.7', 'K1', 'Em qual quadrante ficam os testes de componente? Responda com a sigla.',
    'Os testes de componente e de integração de componentes ficam no Q1. Esse quadrante é voltado para a tecnologia e apoia a equipe.',
    ['Q1', 'quadrante 1'], 'Q1 reúne os testes técnicos que orientam o desenvolvimento.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM12 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

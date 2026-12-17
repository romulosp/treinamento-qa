// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm11', 230);

  b.unica('oque', 'Planejamento da iteração', 'd', 'FL-5.1.2', 'K2',
    'Como o testador contribui no planejamento de uma iteração ágil?',
    'O testador ajuda a refinar as histórias, a avaliar a testabilidade e a estimar o esforço de teste. Sua participação traz uma visão de qualidade desde o início.',
    [['Ajudando a refinar histórias, avaliar testabilidade e estimar o esforço', 'Contribui com a perspectiva de teste.'],
      ['Aprovando sozinho o escopo da iteração', 'Decisão é da equipe e do dono do produto.'],
      ['Esperando o fim da iteração para saber do escopo', 'Fica sem participação.'],
      ['Apenas montando o ambiente de produção', 'Não é a contribuição principal.']]);
  b.unica('oque', 'Quadrantes de teste', 'd', 'FL-5.1.7', 'K1',
    'Em qual quadrante ficam testes de componente automatizados, orientados à tecnologia e que apoiam a equipe?',
    'O Q1 reúne testes de componente e de integração de componentes, automatizados, que apoiam a equipe. O Q2 tem testes funcionais voltados ao negócio.',
    [['Q1', 'Q1 reúne testes de componente.'],
      ['Q2', 'Orientados ao negócio.'],
      ['Q3', 'Críticos ao produto, voltados ao negócio.'],
      ['Q4', 'Críticos ao produto, tecnológicos.']]);
  b.unica('oque', 'Critérios de entrada', 'd', 'FL-5.1.3', 'K2',
    'Qual é um exemplo de critério de entrada?',
    'Critérios de entrada definem condições para iniciar uma atividade, como ambiente de teste disponível e casos prontos. Os de saída definem quando concluir.',
    [['Ambiente de teste disponível e casos de teste prontos', 'Pré-condições para começar.'],
      ['Todos os defeitos críticos corrigidos e reexecutados', 'Seria critério de saída.'],
      ['Relatório de conclusão assinado', 'Seria posterior.'],
      ['Cobertura final de 100%', 'Seria critério de saída.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM11 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

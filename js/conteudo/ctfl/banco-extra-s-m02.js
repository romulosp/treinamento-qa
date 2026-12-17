// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm02', 240);

  b.unica('oque', 'Contexto do processo', 'd', 'FL-1.4.2', 'K2',
    'Qual fator de contexto pode influenciar o processo de teste de uma organização?',
    'Fatores como o modelo de ciclo de vida, o risco do produto e as restrições de prazo e orçamento moldam o processo. Por isso não existe um processo único para todos os casos.',
    [['O modelo de ciclo de vida e os riscos do projeto', 'Influenciam o processo.'],
      ['A cor do logotipo da empresa', 'Irrelevante.'],
      ['O sistema operacional do computador pessoal do gerente', 'Irrelevante.'],
      ['O número de feriados no ano', 'Irrelevante.']]);
  b.unica('oque', 'Testware', 'd', 'FL-1.4.3', 'K1',
    'Qual item é considerado testware?',
    'Testware engloba os produtos de trabalho gerados durante o teste, como casos de teste, scripts, dados e relatórios. Ele deve ser mantido sob gestão de configuração.',
    [['Casos de teste e scripts', 'São produtos de trabalho do teste.'],
      ['O código de produção da aplicação', 'É produto, não testware.'],
      ['O contrato com o cliente', 'Não é testware.'],
      ['A planta do escritório', 'Não é testware.']]);
  b.unica('oque', 'Abordagem de equipe completa', 'd', 'FL-1.5.2', 'K2',
    'Na abordagem de equipe completa, quem responde pela qualidade do produto?',
    'Todos os membros, com conhecimentos distintos, compartilham a responsabilidade pela qualidade. A colaboração aumenta a comunicação e reduz gargalos.',
    [['Todos compartilham a responsabilidade pela qualidade', 'É a ideia central.'],
      ['Somente testadores respondem pela qualidade', 'É o oposto.'],
      ['Cada pessoa trabalha isolada em sua função', 'Reduz colaboração.'],
      ['Só o gerente testa o produto', 'Não é a ideia.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

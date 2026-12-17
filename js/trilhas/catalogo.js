(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  // Ordem obrigatória: cada trilha só abre com a anterior concluída.
  // "niveis" (com módulos) é preenchido pelas Changes de conteúdo.
  var TRILHAS = [
    { id: 'ctfl', previstos: 16, titulo: 'CTFL 4.0', certificacao: 'Foundation Level',
      resumo: 'Fundamentos de teste de software: conceitos, ciclo de vida, técnicas, gerenciamento e ferramentas.',
      niveis: [], modulos: [], extras: true },
    { id: 'act', extras: true, previstos: 6, titulo: 'CTFL-AcT', certificacao: 'Foundation Level: Acceptance Testing',
      resumo: 'Teste de aceite: requisitos, critérios de aceite e análise de negócio.',
      niveis: [], modulos: [] },
    { id: 'att', extras: true, previstos: 6, titulo: 'CTAL-ATT', certificacao: 'Advanced Level: Agile Technical Tester',
      resumo: 'Teste técnico no Ágil: requisitos, TDD, BDD, automação e entrega contínua.',
      niveis: [], modulos: [] },
    { id: 'genai', extras: true, previstos: 11, titulo: 'CT-GenAI', certificacao: 'Specialist: Testes com IA Generativa',
      resumo: 'IA generativa em teste: prompts, riscos, infraestrutura e adoção.',
      niveis: [], modulos: [] }
  ];

  function ids(lista) { return (lista || TRILHAS).map(function (t) { return t.id; }); }

  var api = { TRILHAS: TRILHAS, ids: ids };
  if (node) { module.exports = api; } else { QA.catalogo = api; }
})(typeof window !== 'undefined' ? window : globalThis);

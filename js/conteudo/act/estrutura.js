(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var cat = usar('catalogo', '../../trilhas/catalogo');

  // Os seis níveis do CTFL-AcT. Os módulos entram pelos arquivos aula-*.js.
  var NIVEIS = [
    { id: 0, titulo: 'Antes de começar', quando: 'Antes de tudo: entenda a certificação, o exame e como estudar.' },
    { id: 1, titulo: 'Relações fundamentais', quando: 'Quando precisa ligar objetivos de negócio, requisitos, critérios e testes de aceite.' },
    { id: 2, titulo: 'Critérios e testes de aceite', quando: 'Quando vai escrever critérios, projetar testes em Gherkin e explorar o produto.' },
    { id: 3, titulo: 'Processos e regras de negócio', quando: 'Quando precisa modelar com BPMN e DMN e derivar testes dos modelos.' },
    { id: 4, titulo: 'Requisitos não funcionais', quando: 'Quando precisa tratar usabilidade, performance e segurança no aceite.' },
    { id: 5, titulo: 'Teste colaborativo de aceite', quando: 'Quando precisa colaborar, analisar defeitos, reportar e usar ferramentas.' }
  ];

  var trilha = cat.TRILHAS.filter(function (t) { return t.id === 'act'; })[0];
  if (!trilha.niveis.length) {
    NIVEIS.forEach(function (n) { trilha.niveis.push({ id: n.id, titulo: n.titulo, quando: n.quando, modulos: [] }); });
  }

  var api = { NIVEIS: NIVEIS };
  if (node) { module.exports = api; } else { QA.estruturaAct = api; }
})(typeof window !== 'undefined' ? window : globalThis);

(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var cat = usar('catalogo', '../../trilhas/catalogo');

  // Os seis níveis do CTAL-ATT. Os módulos entram pelos arquivos aula-*.js.
  var NIVEIS = [
    { id: 0, titulo: 'Antes de começar', quando: 'Antes de tudo: entenda a certificação, o exame e como estudar.' },
    { id: 1, titulo: 'Engenharia de requisitos', quando: 'Quando precisa analisar histórias e épicos e achar critérios de aceite testáveis.' },
    { id: 2, titulo: 'Desenvolvimento guiado por testes', quando: 'Quando vai praticar TDD, BDD e ATDD num time ágil.' },
    { id: 3, titulo: 'Experiência e qualidade do código', quando: 'Quando precisa combinar testes exploratórios com automação e cuidar do código.' },
    { id: 4, titulo: 'Automação de teste', quando: 'Quando vai escolher técnicas e o nível de automação para o projeto.' },
    { id: 5, titulo: 'Implantação e entrega', quando: 'Quando precisa ligar o teste à integração, entrega contínua e virtualização.' }
  ];

  var trilha = cat.TRILHAS.filter(function (t) { return t.id === 'att'; })[0];
  if (!trilha.niveis.length) {
    NIVEIS.forEach(function (n) { trilha.niveis.push({ id: n.id, titulo: n.titulo, quando: n.quando, modulos: [] }); });
  }

  var api = { NIVEIS: NIVEIS };
  if (node) { module.exports = api; } else { QA.estruturaAtt = api; }
})(typeof window !== 'undefined' ? window : globalThis);

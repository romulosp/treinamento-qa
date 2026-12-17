(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var cat = usar('catalogo', '../../trilhas/catalogo');

  // Os sete níveis do CTFL 4.0. Os módulos entram pelos arquivos aula-*.js.
  var NIVEIS = [
    { id: 0, titulo: 'Antes de começar', quando: 'Antes de tudo: entenda a certificação, o exame e como estudar.' },
    { id: 1, titulo: 'Fundamentos do teste', quando: 'Quando você precisa saber o que é testar, por que testar e como a equipe trabalha.' },
    { id: 2, titulo: 'Teste no ciclo de vida', quando: 'Quando precisa encaixar o teste no modo como o software é construído e mantido.' },
    { id: 3, titulo: 'Teste estático', quando: 'Quando quer achar defeitos sem executar nada, lendo e revisando.' },
    { id: 4, titulo: 'Análise e modelagem de teste', quando: 'Quando precisa derivar casos de teste com técnicas.' },
    { id: 5, titulo: 'Gerenciamento das atividades de teste', quando: 'Quando precisa planejar, estimar, priorizar e relatar.' },
    { id: 6, titulo: 'Ferramentas de teste', quando: 'Quando vai escolher ou usar ferramentas e automação.' }
  ];

  var trilha = cat.TRILHAS.filter(function (t) { return t.id === 'ctfl'; })[0];
  if (!trilha.niveis.length) {
    NIVEIS.forEach(function (n) { trilha.niveis.push({ id: n.id, titulo: n.titulo, quando: n.quando, modulos: [] }); });
  }

  var api = { NIVEIS: NIVEIS };
  if (node) { module.exports = api; } else { QA.estruturaCtfl = api; }
})(typeof window !== 'undefined' ? window : globalThis);

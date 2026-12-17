(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var cat = usar('catalogo', '../../trilhas/catalogo');

  // Os seis níveis do CT-GenAI. Os módulos entram pelos arquivos aula-*.js.
  var NIVEIS = [
    { id: 0, titulo: 'Antes de começar', quando: 'Antes de tudo: entenda a certificação, o exame e como estudar.' },
    { id: 1, titulo: 'Fundamentos da IA generativa', quando: 'Quando precisa entender o que são LLMs e onde ajudam no teste.' },
    { id: 2, titulo: 'Engenharia de prompts para teste', quando: 'Quando vai escrever, aplicar e avaliar prompts em tarefas de teste.' },
    { id: 3, titulo: 'Riscos da IA generativa', quando: 'Quando precisa controlar erros, privacidade, segurança, energia e regras.' },
    { id: 4, titulo: 'Infraestrutura com LLM', quando: 'Quando vai entender RAG, agentes, ajuste fino e operação de modelos.' },
    { id: 5, titulo: 'Adoção e mudança', quando: 'Quando precisa levar a IA generativa para a organização de teste.' }
  ];

  var trilha = cat.TRILHAS.filter(function (t) { return t.id === 'genai'; })[0];
  if (!trilha.niveis.length) {
    NIVEIS.forEach(function (n) { trilha.niveis.push({ id: n.id, titulo: n.titulo, quando: n.quando, modulos: [] }); });
  }

  var api = { NIVEIS: NIVEIS };
  if (node) { module.exports = api; } else { QA.estruturaGenai = api; }
})(typeof window !== 'undefined' ? window : globalThis);

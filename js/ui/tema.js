(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var nomes = usar('eventosNomes', '../nucleo/eventos-nomes');
  var eventos = usar('eventos', '../nucleo/eventos');
  var CHAVE = 'global.tema';

  var TEMAS = [
    { id: 'dark-saas', nome: 'Dark SaaS Moderno' },
    { id: 'light-suave', nome: 'Light Mode Suave' },
    { id: 'dark-glass', nome: 'Dark Glassmorphism' },
    { id: 'dark-blueprint', nome: 'Dark Blueprint Técnico' },
    { id: 'neon', nome: 'Futurista Neon' }
  ];

  function existe(id) {
    return TEMAS.some(function (t) { return t.id === id; });
  }

  // Sem escolha salva, segue o sistema (mq = prefers-color-scheme: light).
  function padrao(mq) {
    return mq && mq.matches ? 'light-suave' : 'dark-saas';
  }

  function aplicar(doc, id) {
    doc.documentElement.setAttribute('data-tema', id);
  }

  function iniciar(doc, store, mq) {
    var id = store.ler(CHAVE, null, existe) || padrao(mq);
    aplicar(doc, id);
    return id;
  }

  function alterar(doc, store, id) {
    if (!existe(id)) { return false; }
    store.gravar(CHAVE, id);
    aplicar(doc, id);
    eventos.global.emit(nomes.TEMA_ALTERADO, { tema: id });
    return true;
  }

  var api = { TEMAS: TEMAS, existe: existe, padrao: padrao, aplicar: aplicar, iniciar: iniciar, alterar: alterar };
  if (node) { module.exports = api; } else { QA.tema = api; }
})(typeof window !== 'undefined' ? window : globalThis);

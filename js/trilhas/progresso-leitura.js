(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var nomes = usar('eventosNomes', '../nucleo/eventos-nomes');

  function chave(trilha, nivel) { return trilha + '.leitura.' + nivel; }

  function lida(store, trilha, nivel) {
    return store.ler(chave(trilha, nivel), false, function (v) { return v === true; }) === true;
  }

  // Marca a leitura uma única vez e emite o evento uma única vez.
  function concluir(store, bus, trilha, nivel) {
    if (lida(store, trilha, nivel)) { return false; }
    store.gravar(chave(trilha, nivel), true);
    bus.emit(nomes.NIVEL_CONCLUIDO, { trilha: trilha, nivel: nivel });
    return true;
  }

  var api = { chave: chave, lida: lida, concluir: concluir };
  if (node) { module.exports = api; } else { QA.progressoLeitura = api; }
})(typeof window !== 'undefined' ? window : globalThis);

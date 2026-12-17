(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var armaz = usar('armazenamento', './armazenamento');
  var sinc = usar('sincronia', './sincronia');

  var MAX_TEXTO = 1000000;
  var MAX_ITENS = 500;

  function dois(n) { return (n < 10 ? '0' : '') + n; }

  // Arquivo de backup: JSON com todos os itens gravados (valor e carimbo).
  function gerar(store, agora) {
    var d = new Date(agora);
    var nome = 'backup-treinamento-' + d.getFullYear() + '-' + dois(d.getMonth() + 1) + '-' + dois(d.getDate()) + '.json';
    return { nome: nome, texto: JSON.stringify({ app: 'qa', ver: 1, gerado: agora, itens: store.exportar() }) };
  }

  // Valida o arquivo inteiro antes de gravar qualquer coisa.
  function ler(texto) {
    if (typeof texto !== 'string' || texto.length > MAX_TEXTO) { return { ok: false, motivo: 'tamanho' }; }
    var o;
    try { o = JSON.parse(texto); } catch (e) { return { ok: false, motivo: 'ilegivel' }; }
    if (!o || o.app !== 'qa' || o.ver !== 1 || !o.itens || typeof o.itens !== 'object' || Array.isArray(o.itens)) {
      return { ok: false, motivo: 'formato' };
    }
    var chaves = Object.keys(o.itens);
    if (chaves.length > MAX_ITENS) { return { ok: false, motivo: 'tamanho' }; }
    for (var i = 0; i < chaves.length; i++) {
      var it = o.itens[chaves[i]];
      if (!armaz.chaveValida(chaves[i]) || !it || typeof it.t !== 'number' || !isFinite(it.t) || it.t < 0 || !('v' in it)) {
        return { ok: false, motivo: 'item' };
      }
    }
    return { ok: true, itens: o.itens };
  }

  var MOTIVOS = { tamanho: 'O arquivo é grande demais.', ilegivel: 'Não consegui ler o arquivo.', formato: 'Este não parece um backup deste treinamento.', item: 'O backup tem dados inválidos e não foi aplicado.' };

  // Mantém o valor mais recente de cada chave (mesma regra da sincronia).
  function restaurar(store, itens) { return sinc.aplicar(store, itens); }

  var api = { MOTIVOS: MOTIVOS, gerar: gerar, ler: ler, restaurar: restaurar };
  if (node) { module.exports = api; } else { QA.backup = api; }
})(typeof window !== 'undefined' ? window : globalThis);

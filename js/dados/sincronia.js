(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var armaz = usar('armazenamento', './armazenamento');
  var urlmod = usar('url', '../nucleo/url');
  var MAX_ITENS = 200;
  var MAX_PACOTE = 6000;

  function montarPacote(store) {
    var txt = encodeURIComponent(JSON.stringify({ ver: 1, itens: store.exportar() }));
    return txt.length > MAX_PACOTE ? '' : txt;
  }

  // Valida o pacote inteiro antes de qualquer gravação.
  function lerPacote(txt) {
    var o;
    try { o = JSON.parse(decodeURIComponent(String(txt))); } catch (e) { return { ok: false, motivo: 'ilegivel' }; }
    if (!o || o.ver !== 1 || !o.itens || typeof o.itens !== 'object' || Array.isArray(o.itens)) {
      return { ok: false, motivo: 'formato' };
    }
    var chaves = Object.keys(o.itens);
    if (chaves.length > MAX_ITENS) { return { ok: false, motivo: 'tamanho' }; }
    for (var i = 0; i < chaves.length; i++) {
      var it = o.itens[chaves[i]];
      if (!armaz.chaveValida(chaves[i]) || !it || typeof it.t !== 'number' ||
          !isFinite(it.t) || it.t < 0 || !('v' in it)) {
        return { ok: false, motivo: 'item' };
      }
    }
    return { ok: true, itens: o.itens };
  }

  // Fica com o valor mais recente de cada chave.
  function aplicar(store, itens) {
    var n = 0;
    Object.keys(itens).forEach(function (c) {
      var atual = store.carimbo(c);
      if (atual == null || itens[c].t > atual) {
        if (store.gravar(c, itens[c].v, itens[c].t)) { n++; }
      }
    });
    return n;
  }

  function interno(href) {
    return typeof href === 'string' && /^[^:#?]+\.html(\?[^#]*)?(#.*)?$/i.test(href);
  }

  function anexar(href, pacote) {
    if (!pacote || !interno(href)) { return href; }
    var h = href.indexOf('#');
    var base = h < 0 ? href : href.slice(0, h);
    var ancora = h < 0 ? '' : href.slice(h);
    base = base.replace(/([?&])qa=[^&]*&?/, '$1').replace(/[?&]$/, '');
    return base + (base.indexOf('?') < 0 ? '?' : '&') + 'qa=' + pacote + ancora;
  }

  // Ao abrir a página: aceita o pacote só em file://; sempre limpa o endereço.
  function iniciar(win, store) {
    var loc = win.location;
    var pacote = urlmod.ler(loc.search, 'qa');
    if (pacote == null) { return { aplicados: 0, recusado: false }; }
    var r = { aplicados: 0, recusado: false };
    if (loc.protocol === 'file:') {
      var p = lerPacote(pacote);
      if (p.ok) { r.aplicados = aplicar(store, p.itens); } else { r.recusado = true; }
    }
    var nova = loc.pathname + urlmod.remover(loc.search, 'qa') + (loc.hash || '');
    if (win.history && win.history.replaceState) { win.history.replaceState(null, '', nova); }
    return r;
  }

  // Em file://, cada clique em link interno leva o progresso junto.
  function ligarLinks(doc, win, store) {
    if (win.location.protocol !== 'file:') { return; }
    doc.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a') : null;
      if (!a) { return; }
      var href = a.getAttribute('href');
      var novo = anexar(href, montarPacote(store));
      if (novo !== href) { a.setAttribute('href', novo); }
    });
  }

  var api = {
    montarPacote: montarPacote, lerPacote: lerPacote, aplicar: aplicar,
    anexar: anexar, iniciar: iniciar, ligarLinks: ligarLinks
  };
  if (node) { module.exports = api; } else { QA.sincronia = api; }
})(typeof window !== 'undefined' ? window : globalThis);

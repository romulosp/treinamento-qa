(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');

  var INTERVALO = 4500;

  // Divide o roteiro em cenas, uma por frase.
  function cenas(roteiro) {
    return String(roteiro || '').split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
  }

  // Animação em cenas: texto sempre disponível, controle manual e reprodução opcional (nunca automática).
  function montar(doc, roteiro, titulo, win) {
    var lista = cenas(roteiro);
    if (!lista.length) { return null; }
    var janela = win || doc.defaultView || g;
    var atual = 0; var timer = null;
    var palco = D.el(doc, 'div', { class: 'palco' });
    var estado = D.el(doc, 'p', { class: 'suave', role: 'status', 'aria-live': 'polite' });
    var barra = D.el(doc, 'progress', { max: lista.length, value: 1, 'aria-label': 'Progresso da animação' });
    var itens = lista.map(function (t, i) {
      var c = D.el(doc, 'p', { class: 'cena', 'data-cena': i + 1, hidden: i !== 0 }, [D.el(doc, 'span', { class: 'cena-n', 'aria-hidden': 'true', texto: (i + 1) + ' ' }), t]);
      palco.appendChild(c);
      return c;
    });
    var ant = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Anterior' });
    var tocar = D.el(doc, 'button', { type: 'button', class: 'botao', 'aria-pressed': 'false', texto: 'Reproduzir' });
    var prox = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Próxima' });

    function mostrar(i) {
      atual = Math.max(0, Math.min(lista.length - 1, i));
      itens.forEach(function (c, k) { if (k === atual) { c.removeAttribute('hidden'); } else { c.setAttribute('hidden', ''); } });
      estado.textContent = 'Cena ' + (atual + 1) + ' de ' + lista.length;
      barra.setAttribute('value', atual + 1);
    }
    function parar() {
      if (timer !== null) { janela.clearInterval(timer); timer = null; }
      tocar.textContent = 'Reproduzir'; tocar.setAttribute('aria-pressed', 'false');
    }
    function passo() { if (atual >= lista.length - 1) { parar(); } else { mostrar(atual + 1); } }
    ant.addEventListener('click', function () { parar(); mostrar(atual - 1); });
    prox.addEventListener('click', function () { parar(); mostrar(atual + 1); });
    tocar.addEventListener('click', function () {
      if (timer !== null) { parar(); return; }
      if (atual >= lista.length - 1) { mostrar(0); }
      timer = janela.setInterval(passo, INTERVALO);
      tocar.textContent = 'Pausar'; tocar.setAttribute('aria-pressed', 'true');
    });
    mostrar(0);
    var el = D.el(doc, 'section', { class: 'animacao', 'aria-label': 'Animação: ' + (titulo || 'resumo da aula') }, [
      D.el(doc, 'h3', { texto: 'Veja em movimento' }), palco, barra, estado, D.el(doc, 'p', {}, [ant, tocar, prox])]);
    return { el: el, mostrar: mostrar, atual: function () { return atual; }, total: lista.length };
  }

  var api = { montar: montar, cenas: cenas, INTERVALO: INTERVALO };
  if (node) { module.exports = api; } else { QA.animacaoUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

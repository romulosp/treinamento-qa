(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');

  var RITMO = 1100; // ms entre um passo e o próximo

  function milhar(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function tom(t) { return t ? ' tom-' + t : ''; }

  // Fluxo: nós numerados ligados por setas, com faixas que agrupam passos.
  function fluxo(doc, e) {
    var n = e.passos.length;
    var nos = e.passos.map(function (p, i) {
      return D.el(doc, 'li', { class: 'no' + tom(p.tom), style: '--i:' + i }, [
        D.el(doc, 'span', { class: 'no-n', 'aria-hidden': 'true', texto: String(i + 1) }),
        D.el(doc, 'strong', { texto: p.rotulo }), D.el(doc, 'span', { class: 'no-texto', texto: p.texto })]);
    });
    var faixas = (e.faixas || []).map(function (f) {
      return { ate: f.ate, el: D.el(doc, 'li', { class: 'faixa' + tom(f.tom), style: 'grid-column:' + f.de + ' / ' + (f.ate + 1),
        texto: f.rotulo }) };
    });
    var corpo = [D.el(doc, 'ol', { class: 'fluxo', style: '--n:' + n }, nos)];
    if (faixas.length) {
      corpo.push(D.el(doc, 'ul', { class: 'faixas', style: '--n:' + n, 'aria-label': 'Grupos' }, faixas.map(function (f) { return f.el; })));
    }
    return {
      corpo: corpo, total: n,
      passo: function (k) {
        nos.forEach(function (no, i) { no.setAttribute('data-visivel', i < k ? 'sim' : 'nao'); });
        faixas.forEach(function (f) { f.el.setAttribute('data-visivel', f.ate <= k ? 'sim' : 'nao'); });
        return k > 0 ? e.passos[k - 1].rotulo + ': ' + e.passos[k - 1].texto : '';
      }
    };
  }

  // Contador: cada campo novo dobra (ou multiplica) as combinações.
  function contador(doc, e) {
    var maior = e.marcos[e.marcos.length - 1];
    var campos = []; for (var i = 0; i < maior; i++) { campos.push(D.el(doc, 'span', { class: 'campo-bit' })); }
    var numero = D.el(doc, 'strong', { class: 'contador-numero' });
    var rotulo = D.el(doc, 'span', { class: 'contador-rotulo' });
    function texto(m) { return m + (m === 1 ? ' campo' : ' campos') + ' de ' + e.base + ' opções: ' + milhar(Math.pow(e.base, m)) + ' combinações'; }
    return {
      corpo: [D.el(doc, 'div', { class: 'campos-bits', 'aria-hidden': 'true' }, campos),
        D.el(doc, 'p', { class: 'contador' }, [numero, rotulo])],
      total: e.marcos.length,
      passo: function (k) {
        var m = k > 0 ? e.marcos[k - 1] : 0;
        campos.forEach(function (c, i) { c.setAttribute('data-visivel', i < m ? 'sim' : 'nao'); });
        numero.textContent = milhar(Math.pow(e.base, m));
        rotulo.textContent = ' combinações com ' + m + (m === 1 ? ' campo' : ' campos');
        return m ? texto(m) : '';
      }
    };
  }

  // Grade: os defeitos caem nos módulos e depois os mais carregados se destacam.
  function grade(doc, e) {
    var ordem = e.modulos.map(function (v, i) { return i; }).sort(function (a, b) { return e.modulos[b] - e.modulos[a]; });
    var topo = ordem.slice(0, e.destaque);
    var total = e.modulos.reduce(function (a, b) { return a + b; }, 0);
    var caixas = e.modulos.map(function (v, i) {
      var pts = []; for (var k = 0; k < v; k++) { pts.push(D.el(doc, 'span', { class: 'ponto', style: '--i:' + k })); }
      return D.el(doc, 'li', { class: 'caixa' + (topo.indexOf(i) >= 0 ? ' topo' : ''), title: v + ' defeitos' }, pts);
    });
    var soma = topo.reduce(function (a, i) { return a + e.modulos[i]; }, 0);
    var el = D.el(doc, 'ol', { class: 'grade-defeitos', 'aria-label': e.modulos.length + ' módulos, ' + total + ' defeitos; ' +
      e.destaque + ' módulos concentram ' + soma }, caixas);
    return {
      corpo: [el], total: e.etapas.length,
      passo: function (k) { el.setAttribute('data-passo', String(k)); return k > 0 ? e.etapas[k - 1] : ''; }
    };
  }

  var TIPOS = { fluxo: fluxo, contador: contador, grade: grade };

  // Mostra o quadro final parado; o botão reconstrói passo a passo (nunca sozinho).
  function montar(doc, e, win) {
    var janela = win || doc.defaultView || g;
    var t = TIPOS[e.tipo](doc, e);
    var timer = null;
    var legenda = D.el(doc, 'p', { class: 'esquema-legenda', role: 'status', 'aria-live': 'polite', texto: e.legenda });
    var botao = D.el(doc, 'button', { type: 'button', class: 'botao secundario esquema-tocar', texto: '▶ Ver animação' });
    var fig = D.el(doc, 'figure', { class: 'esquema esquema-' + e.tipo, 'data-estado': 'final' }, [
      D.el(doc, 'figcaption', { class: 'esquema-titulo', texto: e.titulo })].concat(t.corpo, [legenda, botao]));
    function ir(k) {
      var txt = t.passo(k);
      if (k >= t.total) { legenda.textContent = e.legenda; fig.setAttribute('data-estado', 'final'); }
      else { legenda.textContent = txt; }
    }
    function parar() { if (timer !== null) { janela.clearTimeout(timer); timer = null; } botao.textContent = '↻ Ver de novo'; }
    function seguir(k) {
      ir(k);
      if (k >= t.total) { parar(); return; }
      timer = janela.setTimeout(function () { seguir(k + 1); }, RITMO);
    }
    botao.addEventListener('click', function () {
      parar();
      var calmo = janela.matchMedia && janela.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (calmo) { ir(t.total); return; }
      fig.setAttribute('data-estado', 'tocando');
      botao.textContent = 'Animando…';
      seguir(1);
    });
    ir(t.total);
    return { el: fig, ir: ir, total: t.total };
  }

  var api = { montar: montar, milhar: milhar, RITMO: RITMO, TIPOS: Object.keys(TIPOS) };
  if (node) { module.exports = api; } else { QA.esquemaUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

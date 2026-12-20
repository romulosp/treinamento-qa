(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var icones = usar('icones', './icones');

  function icone(doc, nome, px) { return icones ? icones.criar(doc, nome, px) : null; }

  // Change 00024: passos numerados com linha de progresso, um por vez, com Voltar e Próximo.
  // passos: [{ titulo, el, cabeca }]; cabeca é o título que recebe o foco ao trocar de passo.
  function montar(doc, passos, rotulo) {
    var n = passos.length;
    var atual = -1;
    var itens = passos.map(function (p, i) {
      var botao = D.el(doc, 'button', { type: 'button', class: 'stepper-passo' }, [
        D.el(doc, 'span', { class: 'stepper-n', 'aria-hidden': 'true' }, [
          D.el(doc, 'span', { class: 'stepper-num', texto: String(i + 1) }), icone(doc, 'check', 14)]),
        D.el(doc, 'span', { class: 'stepper-rotulo', texto: p.titulo })]);
      botao.addEventListener('click', function () { ir(i, true); });
      return { li: D.el(doc, 'li', { class: 'stepper-item' }, [botao]), botao: botao };
    });
    var trilho = D.el(doc, 'ol', { class: 'stepper-trilho', 'aria-label': rotulo || 'Passos' },
      itens.map(function (x) { return x.li; }));
    var barra = D.el(doc, 'span', { class: 'stepper-barra' });
    var voltar = D.el(doc, 'button', { type: 'button', class: 'botao secundario stepper-voltar' },
      [icone(doc, 'arrow-left', 15), 'Voltar']);
    var proximo = D.el(doc, 'button', { type: 'button', class: 'botao stepper-proximo' },
      ['Próximo', icone(doc, 'arrow-right', 15)]);
    var recomecar = D.el(doc, 'button', { type: 'button', class: 'botao secundario stepper-recomecar', texto: 'Recomeçar' });
    var conta = D.el(doc, 'p', { class: 'stepper-conta suave', 'aria-live': 'polite' });
    voltar.addEventListener('click', function () { ir(atual - 1, true); });
    proximo.addEventListener('click', function () { ir(atual + 1, true); });
    recomecar.addEventListener('click', function () { ir(0, true); });
    var raiz = D.el(doc, 'div', { class: n > 8 ? 'stepper longo' : 'stepper', style: '--n:' + n }, [trilho,
      D.el(doc, 'div', { class: 'stepper-progresso', 'aria-hidden': 'true' }, [barra]),
      D.el(doc, 'div', { class: 'stepper-paineis' }, passos.map(function (p) { return p.el; })),
      D.el(doc, 'div', { class: 'stepper-acoes' }, [voltar, conta, proximo, recomecar])]);

    function ir(i, foco) {
      if (i < 0 || i >= n || i === atual) { return false; }
      atual = i;
      passos.forEach(function (p, k) {
        if (k === i) { p.el.removeAttribute('hidden'); } else { p.el.setAttribute('hidden', ''); }
        itens[k].li.setAttribute('data-estado', k < i ? 'feito' : (k === i ? 'atual' : 'futuro'));
        if (k === i) { itens[k].botao.setAttribute('aria-current', 'step'); } else { itens[k].botao.removeAttribute('aria-current'); }
      });
      barra.setAttribute('style', 'width:' + (n > 1 ? Math.round(i / (n - 1) * 100) : 100) + '%');
      if (i === 0) { voltar.setAttribute('disabled', ''); } else { voltar.removeAttribute('disabled'); }
      if (i === n - 1) { proximo.setAttribute('hidden', ''); recomecar.removeAttribute('hidden'); } else { proximo.removeAttribute('hidden'); recomecar.setAttribute('hidden', ''); }
      conta.textContent = 'Passo ' + (i + 1) + ' de ' + n;
      // Trilho que rola de lado (muitos passos no celular): mantém o passo atual à vista.
      var li = itens[i].li;
      if (typeof li.offsetLeft === 'number' && trilho.clientWidth) { trilho.scrollLeft = li.offsetLeft - trilho.clientWidth / 2; }
      var h = passos[i].cabeca;
      if (foco && h) { h.setAttribute('tabindex', '-1'); if (h.focus) { h.focus({ preventScroll: true }); } }
      return true;
    }

    ir(0, false);
    return { el: raiz, ir: function (i) { return ir(i, true); }, atual: function () { return atual; } };
  }

  // Cartão de passos dentro de uma seção da aula: { titulo, passos: [{ titulo, texto }] }.
  function cartao(doc, def) {
    var passos = def.passos.map(function (p, i) {
      var cabeca = D.el(doc, 'h4', { class: 'stepper-titulo-passo' }, [
        D.el(doc, 'span', { class: 'stepper-etapa', texto: 'Passo ' + (i + 1) }), p.titulo]);
      return { titulo: p.titulo, cabeca: cabeca,
        el: D.el(doc, 'div', { class: 'stepper-painel' }, [cabeca, D.el(doc, 'p', { texto: p.texto })]) };
    });
    var r = montar(doc, passos, def.titulo);
    return { stepper: r, el: D.el(doc, 'aside', { class: 'stepper-cartao', 'aria-label': def.titulo }, [
      D.el(doc, 'p', { class: 'stepper-cartao-titulo' }, [icone(doc, 'list-checks', 15), ' ' + def.titulo]), r.el]) };
  }

  // Cartões que viram ao clicar: termo e definição na frente, analogia atrás.
  function cartoesVirar(doc, conceitos) {
    var cartoes = conceitos.map(function (c) {
      var b = D.el(doc, 'button', { type: 'button', class: 'virar', 'aria-pressed': 'false' }, [
        D.el(doc, 'span', { class: 'virar-frente' }, [D.el(doc, 'strong', { class: 'virar-termo', texto: c.termo }),
          D.el(doc, 'span', { class: 'virar-texto', texto: c.oque }),
          D.el(doc, 'span', { class: 'virar-dica', texto: 'Toque para ver a analogia' })]),
        D.el(doc, 'span', { class: 'virar-verso' }, [D.el(doc, 'strong', { class: 'virar-termo', texto: c.termo }),
          D.el(doc, 'span', { class: 'virar-rotulo', texto: 'Pense assim' }),
          D.el(doc, 'span', { class: 'virar-texto', texto: c.analogia }),
          D.el(doc, 'span', { class: 'virar-dica', texto: 'Toque para voltar' })])]);
      b.addEventListener('click', function () {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      });
      return D.el(doc, 'li', {}, [b]);
    });
    return D.el(doc, 'ul', { class: 'cartoes-virar', 'aria-label': 'Conceitos' }, cartoes);
  }

  var api = { montar: montar, cartao: cartao, cartoesVirar: cartoesVirar };
  if (node) { module.exports = api; } else { QA.stepperUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

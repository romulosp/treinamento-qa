(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');

  function rotulo(doc, input, texto, indice) {
    return D.el(doc, 'label', { class: 'opcao' }, [input, indice == null ? null : D.el(doc, 'span', { class: 'letra mono', texto: String.fromCharCode(65 + indice) }), D.el(doc, 'span', { texto: texto })]);
  }

  function selecao(doc, q, ordem, ind, est, mudou) {
    var vf = q.formato === 'vf';
    var opcoes = vf ? [{ v: true, t: 'Verdadeiro' }, { v: false, t: 'Falso' }]
      : ordem.map(function (o) { return { v: o, t: q.alternativas[o].texto }; });
    return opcoes.map(function (o, idx) {
      var r = D.el(doc, 'input', { type: 'radio', name: 'q' + ind, value: String(o.v) });
      r.addEventListener('change', function () { est.r = o.v; mudou(); });
      return rotulo(doc, r, o.t, vf ? null : idx);
    });
  }

  function multi(doc, q, ordem, ind, est, mudou) {
    est.r = [];
    return ordem.map(function (o, idx) {
      var c = D.el(doc, 'input', { type: 'checkbox', name: 'q' + ind, value: String(o) });
      c.addEventListener('change', function () {
        est.r = est.r.filter(function (x) { return x !== o; });
        if (c.checked) { est.r.push(o); }
        mudou();
      });
      return rotulo(doc, c, q.alternativas[o].texto, idx);
    });
  }

  function ordenar(doc, q, ordem, ind, est, mudou) {
    var lista = ordem.slice();
    var ol = D.el(doc, 'ol', { class: 'ordenar' });
    function desenhar(destino, subindo) {
      ol.textContent = '';
      lista.forEach(function (o, p) {
        var t = q.itens[o].texto;
        var sobe = D.el(doc, 'button', { type: 'button', texto: '↑', 'aria-label': 'Subir: ' + t, disabled: p === 0 });
        var desce = D.el(doc, 'button', { type: 'button', texto: '↓', 'aria-label': 'Descer: ' + t, disabled: p === lista.length - 1 });
        sobe.addEventListener('click', function () { troca(p, p - 1); });
        desce.addEventListener('click', function () { troca(p, p + 1); });
        ol.appendChild(D.el(doc, 'li', {}, [D.el(doc, 'span', { texto: t }), sobe, desce]));
        if (p === destino && sobe.focus) { ((subindo && p > 0) || p === lista.length - 1 ? sobe : desce).focus(); }
      });
    }
    function troca(a, b) {
      var t = lista[a]; lista[a] = lista[b]; lista[b] = t;
      est.r = undefined; aviso.textContent = '';
      desenhar(b, b < a); mudou();
    }
    var confirmar = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Confirmar esta ordem' });
    var aviso = D.el(doc, 'span', { class: 'ordem-ok', role: 'status' });
    confirmar.addEventListener('click', function () { est.r = lista.slice(); aviso.textContent = ' ✔ Ordem confirmada'; mudou(); });
    desenhar();
    return [ol, confirmar, aviso];
  }

  function associar(doc, q, ordem, ind, est, mudou) {
    est.r = [];
    var nPares = q.pares.length; var distr = q.distratores || [];
    var textoDireita = function (o) { return o < nPares ? q.pares[o].direita : distr[o - nPares]; };
    return q.pares.map(function (par, i) {
      var opts = [D.el(doc, 'option', { value: '', texto: 'Escolha…' })].concat(ordem.map(function (o) {
        return D.el(doc, 'option', { value: String(o), texto: textoDireita(o) });
      }));
      var sel = D.el(doc, 'select', { id: 'q' + ind + '-p' + i, 'aria-label': 'Par de: ' + par.esquerda }, opts);
      sel.addEventListener('change', function () { est.r[i] = sel.value === '' ? undefined : Number(sel.value); mudou(); });
      return D.el(doc, 'p', {}, [par.esquerda + ' → ', sel]);
    });
  }

  function lacunas(doc, q, ordem, ind, est, mudou) {
    est.r = [];
    var partes = q.texto.split(/\{(\d+)\}/);
    var filhos = [];
    partes.forEach(function (t, i) {
      if (i % 2 === 0) { filhos.push(t); return; }
      var n = Number(t) - 1;
      var opts = [D.el(doc, 'option', { value: '', texto: '…' })].concat(ordem.map(function (o) {
        return D.el(doc, 'option', { value: q.banco[o], texto: q.banco[o] });
      }));
      var sel = D.el(doc, 'select', { id: 'q' + ind + '-l' + n, 'aria-label': 'Lacuna ' + (n + 1) }, opts);
      sel.addEventListener('change', function () { est.r[n] = sel.value === '' ? undefined : sel.value; mudou(); });
      filhos.push(sel);
    });
    return [D.el(doc, 'p', {}, filhos)];
  }

  function escrever(doc, q, ordem, ind, est, mudou) {
    var dica = q.formato === 'numerica' ? 'Digite um número' + (q.unidade ? ' (' + q.unidade + ')' : '') : 'Digite a resposta';
    var campo = D.el(doc, 'input', { type: 'text', id: 'q' + ind + '-r', autocomplete: 'off', inputmode: q.formato === 'numerica' ? 'decimal' : 'text' });
    var h = function () { est.r = campo.value; mudou(); };
    campo.addEventListener('input', h); campo.addEventListener('change', h);
    var unidade = q.formato === 'numerica' && q.unidade ? D.el(doc, 'span', { class: 'mono', texto: q.unidade, 'aria-hidden': 'true' }) : null;
    var filhos = [D.el(doc, 'label', { for: 'q' + ind + '-r', texto: dica + ': ' }),
      D.el(doc, 'div', { class: 'resposta-escrita' }, [campo, unidade])];
    if (q.formula && q.formato === 'numerica') { filhos.push(D.el(doc, 'p', { class: 'suave mono', texto: q.formula })); }
    return filhos;
  }

  var CONSTRUTORES = { unica: selecao, cenario: selecao, vf: selecao, multi: multi, ordenar: ordenar,
    associar: associar, lacunas: lacunas, numerica: escrever, curta: escrever };

  // Devolve { el, obter(), respondida() }. As respostas usam os índices originais.
  function montar(doc, q, ordem, ind, aoMudar) {
    var est = { r: undefined };
    var partes = [D.el(doc, 'legend', { texto: (ind + 1) + '. ' + q.enunciado })];
    if (q.cenario) { partes.push(D.el(doc, 'p', { class: 'cenario', texto: q.cenario })); }
    if (q.formato === 'multi') { partes.push(D.el(doc, 'p', { class: 'chip azul', texto: 'Selecione todas as corretas' })); }
    CONSTRUTORES[q.formato](doc, q, ordem || [], ind, est, aoMudar).forEach(function (n) { partes.push(n); });
    var el = D.el(doc, 'fieldset', { id: 'q-' + (ind + 1), class: 'questao questao-' + q.formato }, partes);
    return {
      el: el,
      obter: function () { return est.r; },
      respondida: function () {
        var r = est.r;
        if (r === undefined || r === null) { return false; }
        if (q.formato === 'multi') { return r.length > 0; }
        if (q.formato === 'associar') { return q.pares.every(function (x, i) { return r[i] !== undefined; }); }
        if (q.formato === 'lacunas') { return q.lacunas.every(function (x, i) { return r[i] !== undefined; }); }
        if (q.formato === 'numerica' || q.formato === 'curta') { return String(r).trim() !== ''; }
        return true;
      }
    };
  }

  var api = { montar: montar };
  if (node) { module.exports = api; } else { QA.questaoUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

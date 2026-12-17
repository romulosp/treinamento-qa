(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  var D = node ? require('../nucleo/dom') : QA.dom;
  var minimo = (node ? require('../avaliacao/resultado') : QA.resultado).MINIMO;
  var tipos = { unica: 'Escolha única', cenario: 'Cenário', vf: 'Verdadeiro ou falso', multi: 'Múltipla seleção',
    ordenar: 'Ordenação', associar: 'Associação', lacunas: 'Lacunas', numerica: 'Cálculo', curta: 'Resposta curta' };

  function numero(n) { return String(n).padStart(2, '0'); }
  function visivel(el, sim) { if (sim) { el.removeAttribute('hidden'); } else { el.setAttribute('hidden', ''); } }
  function foco(el) { if (el.focus) { el.focus(); } }

  // Conservamos os controles de cada questão para reter valores, índices e ordem.
  function montar(doc, pv, itens, relogio, finalizar, store) {
    var i = 0; var filtro = 0; var total = itens.length; var marcado = new Set();
    var simulado = pv.etapa.id === 'simulado';
    function el(tag, classe, filhos, attrs) { return D.el(doc, tag, Object.assign({ class: classe }, attrs), filhos); }
    function icone(nome) { return QA && QA.icones ? QA.icones.criar(doc, nome, 15) : null; }
    function botao(classe, filhos, acao, attrs) {
      var b = el('button', classe, filhos, Object.assign({ type: 'button' }, attrs));
      b.addEventListener('click', acao);
      return b;
    }
    var progresso = el('span');
    var contagem = el('span', 'contador mono', [], { role: 'status', 'aria-live': 'polite' });
    var topo = el('div', 'prova-topo bento linha', [
      el('h1', 'mono', [pv.trilha.titulo + ' · ' + pv.etapa.titulo]),
      el('div', 'prova-progresso', [contagem, el('div', 'barra', [progresso])]),
      el('span', 'prova-tempo', [icone('clock'), relogio]),
      pv.sessao.estendido ? el('span', 'chip', ['+20% acess.'], { title: 'Tempo estendido para acessibilidade' }) : null, finalizar
    ]);
    var titulo = el('h2', 'rotulo', [], { tabindex: '-1' });
    var flag = botao('botao secundario sinalizar', [icone('flag'), 'Revisar'], marcar);
    var rotuloMarca = el('span');
    var marca = botao('botao secundario sinalizar', [icone('flag'), rotuloMarca], marcar);
    var ant = botao('botao secundario', [icone('arrow-left'), 'Anterior'], function () { ir(i - 1); });
    var prox = botao('botao', ['Próxima', icone('arrow-right')], function () { ir(i + 1); });
    var atalhos = el('span', 'atalhos-prova suave', ['Atalhos: ', el('kbd', '', ['←']), ' Anterior ', el('kbd', '', ['→']),
      ' Próxima ', el('kbd', '', ['R']), ' Revisar']);
    var cartao = el('section', 'bento prova-cartao', [
      el('div', 'entre prova-cab', [titulo, flag]),
      el('div', 'prova', itens.map(function (x) { return x.el; })),
      el('div', 'linha prova-rod', [ant, marca, atalhos, prox])
    ]);

    var contadores = ['respondidas', 'pendentes', 'revisar', 'minimo'].map(function (k) { return el('strong', 'mono qtd-' + k); });
    contadores[3].textContent = minimo + '%';
    var status = el('section', 'bento prova-status', [
      el('h2', '', [simulado ? 'Status do simulado' : 'Status da prova']),
      el('div', 'prova-metricas', ['Respondidas', 'Pendentes', 'Revisar', 'Mín. aprovação'].map(function (n, p) {
        return el('div', '', [contadores[p], el('span', 'suave', [n])]);
      }))
    ]);
    var qtd = el('span', 'mono suave');
    var ajuda = el('button', 'prova-ajuda', ['?'], { type: 'button', 'data-tour': '2', 'aria-label': 'Ajuda sobre a matriz de questões' });
    var filtros = ['Todas', 'Pendentes', 'Revisar'].map(function (texto, p) {
      return botao('matriz-filtro', [texto], function () { filtro = p; atualizar(); });
    });
    var celulas = itens.map(function (_, p) {
      return botao('matriz-item', [numero(p + 1)], function () { ir(p); });
    });
    var vazio = el('p', 'suave', [], { role: 'status' });
    var legenda = ['Respondida', 'Atual', 'Revisar', 'Pendente'].map(function (k) {
      return el('span', 'leg-' + k.toLowerCase(), [k]);
    });
    var matriz = el('section', 'bento prova-matriz', [
      el('div', 'linha', [el('h2', '', ['Questões 01–' + numero(total)]), ajuda, qtd]),
      el('div', 'linha matriz-filtros', filtros, { role: 'group', 'aria-label': 'Filtrar questões' }),
      el('div', 'matriz-grade', celulas), vazio, el('div', 'matriz-legenda linha', legenda),
      el('div', 'somente-local matriz-local', [icone('save'), store.emMemoria()
        ? 'Progresso somente nesta aba' : 'Progresso salvo neste navegador · Login Google opcional para backup'])
    ], { id: 'matriz-questoes' });
    var abrir = botao('botao secundario matriz-abrir', ['Mostrar matriz'], function () {
      expandir(abrir.getAttribute('aria-expanded') !== 'true');
    }, { 'aria-controls': 'matriz-questoes', 'aria-expanded': 'false' });
    function expandir(sim) {
      abrir.setAttribute('aria-expanded', String(sim));
      abrir.textContent = sim ? 'Ocultar matriz' : 'Mostrar matriz';
      matriz.setAttribute('data-aberta', String(sim));
    }
    function marcar() {
      if (marcado.has(i)) { marcado.delete(i); } else { marcado.add(i); }
      atualizar();
    }
    function ir(p) {
      if (p < 0 || p >= total) { return; }
      i = p;
      expandir(false); atualizar(); foco(titulo);
    }
    function atualizar() {
      var n = 0; var visiveis = 0;
      itens.forEach(function (x, p) {
        var ok = x.respondida(); var revisar = marcado.has(p); var b = celulas[p];
        if (ok) { n++; }
        visivel(x.el, p === i);
        var incluir = filtro === 0 || (filtro === 1 ? !ok : revisar);
        visivel(b, incluir);
        if (incluir) { visiveis++; }
        b.setAttribute('class', 'matriz-item mono' + (ok ? ' feita' : '') + (revisar ? ' marcada' : ''));
        b.setAttribute('aria-current', p === i ? 'step' : 'false');
        b.setAttribute('aria-label', 'Questão ' + (p + 1) + (ok ? ', respondida' : ', pendente') + (revisar ? ', revisar' : ''));
      });
      filtros.forEach(function (b, p) { b.setAttribute('aria-pressed', String(p === filtro)); });
      vazio.textContent = visiveis ? '' : (filtro === 1 ? 'Todas respondidas.' : 'Nenhuma marcada para revisão.');
      titulo.textContent = 'Questão ' + numero(i + 1) + ' de ' + total + ' · ' + tipos[pv.questoes[i].formato];
      ant.disabled = i === 0; prox.disabled = i === total - 1;
      flag.setAttribute('aria-pressed', String(marcado.has(i)));
      marca.setAttribute('aria-pressed', String(marcado.has(i)));
      rotuloMarca.textContent = marcado.has(i) ? 'Desmarcar revisão' : 'Marcar revisão';
      contadores[0].textContent = numero(n); contadores[1].textContent = numero(total - n);
      contadores[2].textContent = numero(marcado.size);
      var pct = Math.round(n * 100 / total) + '%';
      var texto = n + ' de ' + total + ' respondidas (' + pct + ')';
      if (contagem.textContent !== texto) { contagem.textContent = texto; }
      progresso.setAttribute('style', 'width:' + pct);
      qtd.textContent = n + ' / ' + total;
      return total - n;
    }
    var conteudo = el('div', 'prova-layout', [status, abrir, matriz, cartao]);
    var tela = el('div', 'prova-tela', [topo, conteudo]);
    function tecla(ev) {
      if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey || ev.shiftKey || ev.isComposing) { return; }
      var alvo = ev.target || {};
      if (alvo.isContentEditable || /^(input|textarea|select)$/i.test(alvo.tagName || alvo.tag)) { return; }
      if (ev.key === 'ArrowLeft') { ir(i - 1); }
      else if (ev.key === 'ArrowRight') { ir(i + 1); }
      else if (/^r$/i.test(ev.key)) { marcar(); }
      else { return; }
      ev.preventDefault();
    }
    doc.addEventListener('keydown', tecla);
    atualizar();
    return { tela: tela, atualizar: atualizar, ativar: function () { foco(titulo); },
      fechar: function () { if (doc.removeEventListener) { doc.removeEventListener('keydown', tecla); } } };
  }

  var api = { montar: montar };
  if (node) { module.exports = api; } else { QA.matrizUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

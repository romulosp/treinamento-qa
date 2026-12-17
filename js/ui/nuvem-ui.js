(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var sessao = usar('sessao', './sessao');
  function icone(doc, nome) {
    return QA && QA.icones ? QA.icones.criar(doc, nome, 16) : null;
  }
  function observar(win, conta, fn) {
    var soltar = conta.observar(fn);
    if (win.addEventListener) {
      win.addEventListener('qa:trocar-pagina', soltar, { once: true });
      if (win.parent !== win) { win.addEventListener('pagehide', soltar, { once: true }); }
    }
  }

  // Central e menu usam o mesmo controlador. Nenhum dado é enviado ao abrir o menu.
  function montar(doc, win, ponto, store, opc) {
    opc = opc || {};
    var conta = sessao.obter(win, store, opc);
    var estado = D.el(doc, 'p', { class: 'conta-aviso', role: 'status', 'aria-live': 'polite' });
    var acoes = D.el(doc, 'div', { class: 'conta-acoes' });
    function botao(texto, fn) {
      var b = D.el(doc, 'button', { type: 'button', class: 'botao secundario', texto: texto });
      b.addEventListener('click', fn);
      return b;
    }
    var entrar = botao('Entrar com o Google', conta.entrar);
    var salvar = botao('Salvar na nuvem', conta.salvar);
    var restaurar = botao('Restaurar da nuvem', conta.restaurar);
    var sair = botao('Sair do Google', conta.sair);
    entrar.setAttribute('class', 'botao secundario google-entrar');
    var anterior;
    observar(win, conta, function (s, mudou) {
      var botoes = s.conectado ? [salvar, restaurar, sair] : [entrar];
      if (s.conectado !== anterior) {
        var foco = [entrar, salvar, restaurar, sair].indexOf(doc.activeElement) >= 0;
        acoes.textContent = '';
        botoes.forEach(function (b) { acoes.appendChild(b); });
        anterior = s.conectado;
        if (foco) { botoes[0].focus(); }
      }
      botoes.forEach(function (b) { b.disabled = b !== sair && (s.ocupado || !!s.indisponivel); });
      estado.textContent = s.mensagem || s.indisponivel;
      if (mudou && opc.atualizar) { opc.atualizar(); }
    });
    ponto.appendChild(acoes);
    ponto.appendChild(estado);
    return { entrar: entrar, salvar: salvar, restaurar: restaurar, sair: sair, estado: estado };
  }

  function cabecalho(doc, win, ponto, store, atualizar, opc) {
    if (!ponto) { return null; }
    var conta = sessao.obter(win, store, opc);
    var abrir = D.el(doc, 'button', { type: 'button', 'aria-expanded': 'false', 'aria-controls': 'menu-conta' });
    var menu = D.el(doc, 'div', { id: 'menu-conta', class: 'bento menu-conta', hidden: true });
    var titulo = D.el(doc, 'strong', {});
    var nota = D.el(doc, 'p', { class: 'suave' });
    var painel = D.el(doc, 'div', {});
    var link = D.el(doc, 'a', { href: 'privacidade.html', texto: 'Privacidade e backup' });
    var notificar = D.el(doc, 'span', { role: 'status', class: 'sr-only' });
    var aberto = false;
    function mostrar(valor) {
      aberto = valor;
      if (valor) { menu.removeAttribute('hidden'); } else { menu.setAttribute('hidden', ''); }
      abrir.setAttribute('aria-expanded', String(valor));
    }
    abrir.addEventListener('click', function () { mostrar(!aberto); });
    doc.addEventListener('keydown', function (ev) {
      if (aberto && ev.key === 'Escape') { mostrar(false); abrir.focus(); }
    });
    doc.addEventListener('click', function (ev) {
      if (!ev.target || !ev.target.closest) { return; }
      if (ev.target.closest('[data-conectar]')) {
        mostrar(true);
        abrir.focus();
        if (!conta.ler().indisponivel) { conta.entrar(); }
      } else if (aberto && !ponto.contains(ev.target)) { mostrar(false); }
    });
    doc.addEventListener('focusin', function (ev) {
      if (aberto && !ponto.contains(ev.target)) { mostrar(false); }
    });
    observar(win, conta, function (s) {
      doc.documentElement.setAttribute('data-conectado', s.conectado ? 'sim' : 'nao');
      abrir.textContent = '';
      var nome = s.conectado ? 'Google conectado' : 'Modo local · Conectar Google (opcional)';
      abrir.setAttribute('aria-label', nome);
      abrir.setAttribute('title', nome);
      abrir.setAttribute('class', s.conectado ? 'conta-avatar' : 'conta-local');
      var ico = icone(doc, s.conectado ? 'user-round' : 'globe');
      if (ico) { abrir.appendChild(ico); }
      if (!s.conectado) { abrir.appendChild(D.el(doc, 'span', { texto: nome })); }
      titulo.textContent = s.conectado ? 'Google conectado' : 'Modo local';
      nota.textContent = s.conectado ? (s.salvo === null ? 'Nenhum backup enviado nesta sessão.' :
        'Último backup nesta sessão em ' + new Date(s.salvo).toLocaleString('pt-BR') + '.') :
        (store.emMemoria() ? 'Progresso somente nesta aba.' : 'Seus dados ficam neste navegador.');
      notificar.textContent = aberto ? '' : s.mensagem;
    });
    menu.appendChild(titulo); menu.appendChild(nota); menu.appendChild(painel); menu.appendChild(link);
    ponto.appendChild(abrir); ponto.appendChild(menu); ponto.appendChild(notificar);
    var controle = montar(doc, win, painel, store, { atualizar: atualizar });
    return { abrir: abrir, menu: menu, controle: controle };
  }

  var api = { montar: montar, cabecalho: cabecalho, observar: observar };
  if (node) { module.exports = api; } else { QA.nuvemUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

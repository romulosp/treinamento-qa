(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var bk = usar('backup', '../dados/backup');
  var nv = usar('nuvem', '../nuvem/google');
  var config = usar('googleConfig', '../config/google-config');
  var sessoes = new WeakMap();

  // O token permanece privado nesta função. Os componentes só recebem estado e operações.
  function criar(win, store, opc) {
    opc = opc || {};
    var cfg = opc.config || config;
    var agora = opc.agora || Date.now;
    var http = opc.http || nv.cliente(win);
    var token = null, limite = null, salvo = null, timer = null;
    var mensagem = '', ocupado = false;
    var assinantes = new Set();
    function motivo() {
      if (!nv.configurado(cfg)) { return 'O login do Google ainda não foi configurado neste site.'; }
      if (win.location.protocol !== 'https:') { return 'Para conectar o Google, abra o site em HTTPS. O backup local continua disponível.'; }
      if (win.navigator && win.navigator.onLine === false) { return 'Sem conexão. Continue estudando em modo local.'; }
      return '';
    }
    function ler() {
      return { conectado: !!token, ocupado: ocupado, mensagem: mensagem, salvo: salvo, indisponivel: motivo() };
    }
    function avisar(texto, emCurso, mudou) {
      mensagem = texto; ocupado = !!emCurso;
      assinantes.forEach(function (fn) { fn(ler(), mudou); });
    }
    function observar(fn) {
      assinantes.add(fn); fn(ler());
      return function () { assinantes.delete(fn); };
    }
    function limpar(texto) {
      if (timer !== null) { win.clearTimeout(timer); }
      timer = token = limite = salvo = null;
      avisar(texto);
    }
    function expirar() {
      if (limite && agora() >= limite) { limpar('Sessão expirada. Entre de novo para usar o Drive.'); }
    }
    function entrar() {
      if (token || ocupado) { return; }
      if (motivo()) { avisar(motivo()); return; }
      avisar('Abrindo o login do Google…', true);
      (opc.carregar || nv.carregarGsi)(win.document, win, function (e) {
        if (e) { avisar(e); return; }
        (opc.entrar || nv.entrar)(win, cfg, function (erro, valor, segundos) {
          if (erro || !valor) { avisar(erro || 'O Google não liberou o acesso.'); return; }
          token = valor;
          if (segundos > 0) {
            limite = agora() + segundos * 1000;
            timer = win.setTimeout(expirar, segundos * 1000);
          }
          avisar('Conectado. Escolha salvar ou restaurar.');
        });
      });
    }
    function usarDrive(operacao) {
      expirar();
      if (!token || ocupado) { return; }
      if (motivo()) { avisar(motivo()); return; }
      var atual = token;
      function concluido(erro, texto) {
        if (!token || token !== atual) { return; }
        if (erro) {
          if (/sessão expirada/i.test(erro)) { limpar(erro); } else { avisar(erro); }
          return;
        }
        if (operacao === 'salvar') {
          salvo = agora();
          avisar('Progresso salvo na sua pasta privada do Google Drive.');
        } else if (texto === null) {
          avisar('Ainda não há backup na nuvem.');
        } else {
          var r = bk.ler(texto);
          if (!r.ok) { avisar(bk.MOTIVOS[r.motivo]); return; }
          var n = bk.restaurar(store, r.itens);
          avisar('Restaurado: ' + n + ' item(ns) atualizado(s).', false, true);
        }
      }
      if (operacao === 'salvar') {
        avisar('Salvando…', true);
        nv.salvar(http, token, bk.gerar(store, agora()).texto, concluido);
      } else {
        avisar('Buscando…', true);
        nv.baixar(http, token, concluido);
      }
    }
    function sair() {
      var valor = token;
      limpar('Você saiu do Google.');
      if (valor) { (opc.sair || nv.sair)(win, valor, function () {}); }
    }
    if (win.addEventListener) {
      win.addEventListener('online', function () { avisar('', ocupado); });
      win.addEventListener('offline', function () { avisar(motivo(), ocupado); });
      win.addEventListener('pageshow', expirar);
    }
    return { ler: ler, observar: observar, entrar: entrar, sair: sair,
      salvar: function () { usarDrive('salvar'); }, restaurar: function () { usarDrive('restaurar'); } };
  }

  // Apenas links das páginas conhecidas no mesmo diretório e origem entram no quadro.
  var ROTAS = /^(index|caderno|certificado|creditos|desafio|guias|laboratorio|nivel|novidades|privacidade|progresso|quiz|simulado|trilha)\.html$/;
  function destino(win, ev) {
    if (ev.defaultPrevented || ev.button || ev.altKey || ev.shiftKey || ev.ctrlKey || ev.metaKey) { return null; }
    var a = ev.target && ev.target.closest && ev.target.closest('a');
    if (!a || a.getAttribute('target') || a.getAttribute('download') !== null) { return null; }
    var href = a.getAttribute('href') || '';
    if (!ROTAS.test(href.split(/[?#]/)[0])) { return null; }
    var alvo = new win.URL(href, win.location.href);
    if (alvo.origin !== win.location.origin || alvo.protocol !== 'https:') { return null; }
    return alvo.href;
  }

  // Após a conexão, o documento principal guarda a sessão. Cada navegação troca
  // o quadro inteiro para liberar relógios, scripts e demais ouvintes da tela anterior.
  function hospedar(win, store, conta) {
    var doc = win.document, quadro = null;
    // A mesma URL pode aparecer em várias posições do histórico.
    var posicoes = new Map(), entrada = 0, sequencia = 0;
    function exibir(url, adicionar) {
      var anterior = quadro ? quadro.contentWindow : win;
      if (anterior) { posicoes.set(entrada, anterior.scrollY || 0); }
      if (adicionar) {
        entrada = ++sequencia;
        win.history.pushState({ qaPagina: true, entrada: entrada }, '', url);
      } else {
        entrada = (win.history.state && win.history.state.entrada) || 0;
      }
      var restaurar = posicoes.get(entrada);
      if (!quadro) {
        win.dispatchEvent(new win.Event('qa:trocar-pagina'));
        doc.body.replaceChildren();
        doc.body.setAttribute('class', 'qa-hospedeiro');
      } else { quadro.remove(); }
      quadro = doc.createElement('iframe');
      quadro.title = 'QA Lab';
      quadro.src = url;
      var atual = quadro;
      quadro.addEventListener('load', function () {
        if (atual !== quadro) { return; }
        doc.title = quadro.contentDocument ? quadro.contentDocument.title : 'QA Lab';
        quadro.focus();
        if (restaurar !== undefined && !new win.URL(url).hash) {
          quadro.contentWindow.scrollTo(0, restaurar);
        }
      });
      doc.body.appendChild(quadro);
    }
    function ligar(w) {
      w.document.addEventListener('click', function (ev) {
        if (!conta.ler().conectado && !quadro) { return; }
        var url = destino(w, ev);
        if (!url) { return; }
        ev.preventDefault();
        exibir(url, true);
      });
    }
    ligar(win);
    win.addEventListener('popstate', function () {
      if (quadro) { exibir(win.location.href, false); }
    });
    return function (w) {
      if (!quadro || quadro.contentWindow !== w) { return null; }
      return { conta: conta, store: store, ligar: ligar };
    };
  }

  function pai(win) {
    try {
      if (win.parent && win.parent !== win && win.parent.location.origin === win.location.origin && win.parent.QA) {
        return win.parent.QA.sessao.filho(win);
      }
    } catch (e) { return null; }
    return null;
  }
  function loja(win, outra) { var origem = pai(win); return origem ? origem.store : outra; }
  function filho(w) {
    var s = sessoes.get(g);
    return s && s.aceitar ? s.aceitar(w) : null;
  }
  function obter(win, store, opc) {
    if (!sessoes.has(win)) {
      var origem = pai(win);
      var conta = origem ? origem.conta : criar(win, store, opc);
      var aceitar = null;
      if (origem) { origem.ligar(win); }
      else if (win.addEventListener && win.location.protocol === 'https:' && win.parent === win) {
        aceitar = hospedar(win, store, conta);
      }
      sessoes.set(win, { conta: conta, aceitar: aceitar });
    }
    return sessoes.get(win).conta;
  }

  var api = { criar: criar, obter: obter, loja: loja, filho: filho, destino: destino };
  if (node) { module.exports = api; } else { QA.sessao = api; }
})(typeof window !== 'undefined' ? window : globalThis);

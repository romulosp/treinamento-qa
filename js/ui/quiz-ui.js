(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var urlmod = usar('url', '../nucleo/url');
  var plano = usar('plano', '../avaliacao/plano');
  var prova = usar('prova', '../avaliacao/prova');
  var banco = usar('banco', '../avaliacao/banco');
  var cron = usar('cronometro', '../avaliacao/cronometro');
  var qui = usar('questaoUi', './questao-ui');
  var matriz = usar('matrizUi', './matriz-ui');
  var rui = usar('resultadoUi', './resultado-ui');
  var tui = usar('trilhaUi', './trilha-ui');

  function href(t, id) { return 'quiz.html?trilha=' + t.id + (id ? '&prova=' + id : ''); }

  function painel(doc, ponto, t, pl, est, store) {
    ponto.appendChild(D.el(doc, 'h1', { class: 'titulo-pagina', texto: 'Avaliações da trilha ' + t.titulo }));
    pl.forEach(function (e, i) {
      var s = est[i];
      var partes = [D.el(doc, 'h2', { texto: e.titulo }),
        D.el(doc, 'p', { class: 'estado estado-' + s.estado }, [D.el(doc, 'span', { 'aria-hidden': 'true', texto: s.icone + ' ' }), D.el(doc, 'strong', { texto: s.texto })]),
        D.el(doc, 'p', { class: 'suave', texto: 'Melhor nota: ' + (s.melhor === null ? '—' : s.melhor + '%') + ' · Tentativas: ' + s.tentativas })];
      if (s.motivo) { partes.push(D.el(doc, 'p', { class: 'motivo', texto: s.motivo })); }
      if (s.estado !== 'bloqueada') { partes.push(D.el(doc, 'a', { class: 'botao', href: href(t, e.id), texto: s.estado === 'aprovada' ? 'Fazer de novo' : 'Fazer a prova' })); }
      ponto.appendChild(D.el(doc, 'article', { class: 'cartao bento etapa-prova', 'data-etapa': e.id }, partes));
    });
    var sim = plano.simulado(t); var reg = prova.lerRegistro(store, t.id, sim.id);
    ponto.appendChild(D.el(doc, 'article', { class: 'cartao bento etapa-prova', 'data-etapa': sim.id }, [D.el(doc, 'h2', { texto: sim.titulo }),
      D.el(doc, 'p', { texto: 'Treino no formato do exame: questões de todos os módulos, com relógio. Livre, não trava nem libera nada.' }),
      D.el(doc, 'p', { class: 'suave', texto: 'Melhor nota: ' + (reg.melhor === null ? '—' : reg.melhor + '%') + ' · Tentativas: ' + reg.tentativas }),
      D.el(doc, 'a', { class: 'botao', href: href(t, sim.id), texto: 'Fazer o simulado' })]));
    return 'painel';
  }

  function tela(doc, ponto, titulo, texto, link) {
    var f = [D.el(doc, 'h1', { texto: titulo }), D.el(doc, 'p', { texto: texto })];
    if (link) { f.push(D.el(doc, 'a', { class: 'botao', href: link.href, texto: link.texto })); }
    ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, f));
  }

  function minutos(seg) { return Math.round(seg / 60); }

  // Tela antes de começar: tempo total e tempo estendido (o relógio só inicia no clique).
  function inicio(doc, ponto, ctx, t, e, bancoQ, comecar) {
    var estendido = false;
    var p = prova.previa(ctx.store, t, e, bancoQ, false);
    var texto = D.el(doc, 'p', { role: 'status', texto: p.questoes.length + ' questões em ' + minutos(p.total) + ' minutos. Nota mínima: 70%.' });
    var caixa = D.el(doc, 'input', { type: 'checkbox', id: 'estendido' });
    caixa.addEventListener('change', function () {
      estendido = !!caixa.checked;
      texto.textContent = p.questoes.length + ' questões em ' + minutos(prova.previa(ctx.store, t, e, bancoQ, estendido).total) + ' minutos. Nota mínima: 70%.';
    });
    var ir = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Começar a prova →' });
    ir.addEventListener('click', function () { ponto.textContent = ''; comecar(estendido); });
    ponto.appendChild(D.el(doc, 'section', { class: 'bento previa-prova pilha' }, [D.el(doc, 'span', { class: 'rotulo', texto: t.titulo }), D.el(doc, 'h1', { texto: e.titulo }), texto,
      D.el(doc, 'p', {}, [caixa, D.el(doc, 'label', { for: 'estendido', texto: ' Usar tempo estendido (+20%), por acessibilidade. A nota não muda.' })]),
      D.el(doc, 'p', { class: 'suave', texto: 'Você pode voltar e marcar questões. Se sair ou recarregar, o relógio continua e as respostas e marcações são perdidas.' }), ir]));
  }

  function aplicar(doc, win, ponto, ctx, t, e, pl, estendido) {
    var agora = ctx.agora || Date.now;
    var pv = prova.iniciar(ctx.store, t, e, ctx.bancoQ, { agora: agora, estendido: estendido });
    var relogio = D.el(doc, 'span', { class: 'relogio mono' });
    var corrigir = D.el(doc, 'button', { type: 'button', class: 'botao secundario',
      texto: e.id === 'simulado' ? 'Finalizar simulado' : 'Corrigir' });
    var timer = null; var enviado = false;
    var itens = pv.questoes.map(function (q, i) {
      return qui.montar(doc, q, pv.ordens[i], i, function () { painelProva.atualizar(); });
    });
    var painelProva = matriz.montar(doc, pv, itens, relogio, corrigir, ctx.store);

    function encerrar() {
      if (timer !== null) { win.clearInterval(timer); timer = null; }
      painelProva.fechar();
      if (win.removeEventListener) { win.removeEventListener('qa:trocar-pagina', encerrar); }
    }

    function enviar(esgotado) {
      if (enviado) { return; }
      enviado = true;
      encerrar();
      var r = prova.enviar(ctx.store, ctx.bus, pv, itens.map(function (x) { return x.obter(); }), esgotado);
      ponto.textContent = '';
      var est = plano.estados(pl, prova.resultadosDe(ctx.store, t.id, pl));
      var i = pl.map(function (x) { return x.id; }).indexOf(e.id);
      rui.mostrar(doc, ponto, t, r, { proxima: pl[i + 1] || null, refazer: function () { ponto.textContent = ''; ctx.refazer(); } });
      if (ctx.avisos) { ctx.avisos.anunciar('Prova corrigida: ' + r.nota + '%, ' + (r.aprovado ? 'aprovado.' : 'não atingiu a nota mínima.')); }
      return est;
    }

    corrigir.addEventListener('click', function () {
      var falta = painelProva.atualizar();
      if (falta > 0) { if (ctx.avisos) { ctx.avisos.anunciar('Responda todas as questões (faltam ' + falta + ').'); } return; }
      enviar(false);
    });

    function tick() {
      var resto = cron.restante(pv.sessao.inicio, agora(), pv.total);
      cron.avisos(ctx.ultimo === undefined ? resto + 1 : ctx.ultimo, resto).forEach(function (l) {
        if (ctx.avisos) { ctx.avisos.anunciar(l === 300 ? 'Faltam 5 minutos.' : 'Falta 1 minuto.'); }
      });
      ctx.ultimo = resto;
      relogio.textContent = 'Tempo restante: ' + cron.formatar(resto);
      relogio.setAttribute('data-urgente', String(resto <= 300));
      if (resto === 0) { enviar(true); }
    }

    ponto.appendChild(painelProva.tela);
    painelProva.ativar();
    ctx.ultimo = cron.restante(pv.sessao.inicio, agora(), pv.total);
    tick();
    if (enviado) { return 'esgotado'; }
    if (win.addEventListener) { win.addEventListener('qa:trocar-pagina', encerrar, { once: true }); }
    timer = win.setInterval(tick, 1000);
    ctx.tick = tick; ctx.enviar = enviar;
    return 'prova';
  }

  function carregar(doc, win, ponto, ctx, t, e, pl) {
    ponto.textContent = '';
    var aviso = D.el(doc, 'p', { role: 'status', texto: 'Carregando as questões…' });
    ponto.appendChild(aviso);
    banco.carregar(doc, t.id, e.modulos, function (erro) {
      ponto.textContent = '';
      if (erro) {
        var tentar = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Tentar novamente' });
        tentar.addEventListener('click', function () { carregar(doc, win, ponto, ctx, t, e, pl); });
        ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, [D.el(doc, 'h2', { texto: 'Não foi possível carregar a prova' }), D.el(doc, 'p', { texto: erro }), tentar]));
        return;
      }
      ctx.bancoQ = banco.banco(t.id, e.modulos);
      ctx.refazer = function () { carregar(doc, win, ponto, ctx, t, e, pl); };
      var sessao = prova.retomavel(ctx.store, t.id, e.id);
      if (sessao) { aplicar(doc, win, ponto, ctx, t, e, pl, sessao.estendido); return; }
      inicio(doc, ponto, ctx, t, e, ctx.bancoQ, function (estendido) { aplicar(doc, win, ponto, ctx, t, e, pl, estendido); });
    });
  }

  function paginaQuiz(doc, win, ctx) {
    var ponto = doc.getElementById('aula');
    if (!ponto) { return null; }
    var r = tui.resolver(doc, ponto, win, ctx);
    if (r.fim) { return r.fim; }
    var t = r.trilha;
    var pl = plano.montarPlano(t);
    var est = plano.estados(pl, prova.resultadosDe(ctx.store, t.id, pl));
    var pedido = urlmod.ler(win.location.search, 'prova');
    if (pedido === null) { return painel(doc, ponto, t, pl, est, ctx.store); }
    var e = pedido === 'simulado' ? plano.simulado(t) : plano.porId(pl, pedido);
    if (pedido === 'simulado') {
      carregar(doc, win, ponto, ctx, t, e, pl.concat([e]));
      return 'carregando';
    }
    if (!e) { tela(doc, ponto, 'Avaliação não encontrada', 'Essa avaliação não existe nesta trilha.', { href: href(t), texto: 'Ver as avaliações' }); return 'inexistente'; }
    var s = est[pl.indexOf(e)];
    if (s.estado === 'bloqueada') {
      tela(doc, ponto, '🔒 Avaliação bloqueada', 'Esta avaliação ainda está bloqueada. ' + s.motivo, { href: href(t), texto: 'Ver as avaliações' });
      return 'bloqueada';
    }
    carregar(doc, win, ponto, ctx, t, e, pl);
    return 'carregando';
  }

  var api = { paginaQuiz: paginaQuiz, painel: painel };
  if (node) { module.exports = api; } else { QA.quizUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

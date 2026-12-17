(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var A = usar('aleatorio', '../nucleo/aleatorio');
  var urlmod = usar('url', '../nucleo/url');
  var desafio = usar('desafio', '../avaliacao/desafio');
  var caderno = usar('caderno', '../avaliacao/caderno');
  var banco = usar('banco', '../avaliacao/banco');
  var correcao = usar('correcao', '../avaliacao/correcao');
  var sorteio = usar('sorteio', '../avaliacao/sorteio');
  var modelo = usar('modelo', '../trilhas/modelo');
  var qui = usar('questaoUi', './questao-ui');
  var rui = usar('resultadoUi', './resultado-ui');
  var tui = usar('trilhaUi', './trilha-ui');
  var prog = usar('progresso', '../avaliacao/progresso');

  function tela(doc, ponto, titulo, texto, link) {
    var f = [D.el(doc, 'h2', { texto: titulo }), D.el(doc, 'p', { texto: texto })];
    if (link) { f.push(D.el(doc, 'a', { class: 'botao', href: link.href, texto: link.texto })); }
    ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, f));
  }

  function semana(store, id, agora) {
    var historico = desafio.ler(store, id);
    var dias = []; var feitos = 0; var acertos = 0;
    for (var i = 6; i >= 0; i--) {
      var data = new Date(agora);
      data.setDate(data.getDate() - i);
      var dia = desafio.dia(data);
      var valor = historico[dia];
      if (valor !== undefined) { feitos++; acertos += valor; }
      dias.push({ dia: dia, nome: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][data.getDay()], valor: valor });
    }
    return { dias: dias, feitos: feitos, xp: acertos * prog.POR_REVISAO,
      taxa: feitos ? Math.round(acertos * 100 / (feitos * desafio.QUESTOES)) + '%' : '—' };
  }

  function inicio(doc, ponto, ctx, agora) {
    function el(tag, classe, texto, filhos) { return D.el(doc, tag, { class: classe, texto: texto }, filhos); }
    function ic(nome) { return QA && QA.icones ? QA.icones.criar(doc, nome, 18) : null; }
    var hoje = desafio.dia(agora);
    var livres = ctx.itens.filter(function (t) { return t.estado === 'liberado' || t.estado === 'concluido'; });
    var total = desafio.QUESTOES;
    var topo = el('div', 'entre', null, [el('div', 'des-intro', null, [el('h1', 'titulo-pagina', 'Desafio do dia'),
      el('p', 'suave', total + ' questões diárias sorteadas da trilha. Os erros vão para o Caderno de erros.')])]);
    ponto.appendChild(topo);
    if (!livres.length) {
      tela(doc, ponto, 'Nenhuma trilha liberada', 'Libere uma trilha para receber o desafio do dia.', { href: 'index.html', texto: 'Ver as trilhas' });
      return 'vazio';
    }
    var area = el('div', 'divisao des-paineis');
    if (livres.length > 1) {
      var escolha = D.el(doc, 'select', { 'aria-label': 'Trilha do desafio' }, livres.map(function (t, i) {
        return D.el(doc, 'option', { value: i, texto: t.titulo });
      }));
      escolha.addEventListener('change', function () { mostrar(livres[escolha.value]); });
      topo.appendChild(escolha);
    }
    ponto.appendChild(area);
    function mostrar(t) {
      area.textContent = '';
      var acertos = desafio.feito(ctx.store, t.id, hoje);
      var pendente = acertos === null;
      var seq = desafio.sequencia(ctx.store, t.id, agora);
      var resumo = semana(ctx.store, t.id, agora);
      var titulo = el('div', 'entre des-titulo', null, [el('span', 'rotulo', 'Desafio de hoje · ' + t.titulo), el('span', 'chip', total + ' questões')]);
      var meta = el('div', 'des-meta', null, [
        el('div', 'linha', null, [ic('clock'), 'Status', el('strong', pendente ? 'ambar' : 'verde',
          pendente ? 'Pendente' : 'Concluído · ' + acertos + ' de ' + total + ' certas')]),
        el('div', 'linha', null, [ic('check'), 'Meta', el('strong', '', total + ' de ' + total + ' corretas')]),
        el('div', 'linha', null, [ic('flame'), 'Recompensa', el('strong', '', (pendente ? 'Até ' : '') + '+' +
          (pendente ? total : acertos) * prog.POR_REVISAO + ' XP')])]);
      var acao = D.el(doc, 'a', { class: 'botao', href: 'desafio.html?trilha=' + t.id },
        [pendente ? 'Fazer o desafio de hoje' : 'Ver de novo', ic('arrow-right')]);
      area.appendChild(D.el(doc, 'article', { class: 'bento cartao des-principal', 'data-trilha': t.id }, [
        titulo, el('h2', '', 'Desafio diário · ' + t.titulo + (t.certificacao ? ' ' + t.certificacao : '')),
        el('p', 'suave', 'Pratique com questões de toda a trilha. Tempo estimado de 5 minutos.'),
        meta, acao, el('p', 'suave', pendente ? 'Cada acerto na primeira conclusão do dia vale +' + prog.POR_REVISAO + ' XP.' :
          'Repetir o desafio ajuda a estudar, mas não soma pontos novamente.')]));
      var calendario = el('ol', 'des-calendario');
      var grafico = D.el(doc, 'div', { class: 'des-grafico', 'aria-hidden': 'true' });
      resumo.dias.forEach(function (d) {
        var feito = d.valor !== undefined; var atual = d.dia === hoje;
        var descricao = d.dia + ' · ' + (feito ? d.valor + ' acertos · ' + d.valor * prog.POR_REVISAO + ' XP' : 'Sem atividade');
        calendario.appendChild(D.el(doc, 'li', { class: (feito ? 'des-feito' : '') + (atual ? ' des-hoje' : ''), title: descricao },
          [d.nome, el('span', 'des-circulo', feito ? '✓' : ''), el('span', 'sr-only', descricao), atual ? 'Hoje' : '']));
        grafico.appendChild(el('div', '', null, [D.el(doc, 'i', { class: feito ? 'des-barra' : 'des-falta',
          style: feito ? 'height:' + d.valor * 100 / total + '%' : null }), d.nome]));
      });
      var sequencia = el('section', 'bento des-seq', null, [
        el('div', 'entre', null, [el('h2', '', 'Sequência atual'), el('strong', 'linha ambar', null,
          [ic('flame'), seq + (seq === 1 ? ' dia' : ' dias')])]),
        el('p', 'suave', 'Últimos 7 dias'), calendario, el('p', 'suave', 'Conclua o desafio de hoje para manter sua sequência.')]);
      var desempenho = el('section', 'bento des-semana', null, [
        el('h2', '', 'Desempenho da semana'), el('div', 'des-numeros', null, [
          el('div', '', null, [el('span', 'suave', 'Desafios concluídos'), el('strong', 'mono', resumo.feitos + '/7')]),
          el('div', '', null, [el('span', 'suave', 'Taxa de acertos'), el('strong', 'mono', resumo.taxa)])]),
        el('div', 'entre des-xp', null, [el('div', '', null, [el('span', 'suave', 'XP nos desafios'), el('strong', 'mono', '+' + resumo.xp + ' XP')]), grafico])]);
      area.appendChild(el('aside', 'pilha', null, [sequencia, desempenho]));
    }
    mostrar(livres[0]); return 'lista';
  }

  function sessao(doc, ponto, ctx, t, agora) {
    var hoje = desafio.dia(agora);
    var fila = desafio.escolher(banco.banco(t.id, modelo.modulosDe(t).map(function (m) { return m.id; })), t.id, hoje);
    var pos = 0; var acertos = 0;
    var cab = D.el(doc, 'p', { role: 'status', 'aria-live': 'polite' });
    var area = D.el(doc, 'div', { class: 'revisao' });
    ponto.appendChild(D.el(doc, 'h1', { class: 'titulo-pagina', texto: 'Desafio do dia: ' + t.titulo }));
    ponto.appendChild(cab); ponto.appendChild(area);

    function fim() {
      area.textContent = ''; cab.textContent = '';
      var novo = desafio.registrar(ctx.store, t.id, hoje, acertos);
      for (var i = 0; novo && i < acertos; i++) { prog.revisao(ctx.store); }
      tela(doc, area, 'Desafio concluído', acertos + ' de ' + fila.length + ' certas.' + (novo ? ' Pontos de experiência somados.' : ' Os pontos do dia já tinham sido somados.'), { href: 'desafio.html', texto: 'Voltar aos desafios' });
    }

    function proxima() {
      area.textContent = '';
      if (pos >= fila.length) { fim(); return; }
      var q = fila[pos];
      cab.textContent = 'Questão ' + (pos + 1) + ' de ' + fila.length;
      var ordem = sorteio.ordens(q, A.criar(A.hash(q.id + '|' + hoje)));
      var conferir = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Conferir' });
      var item = qui.montar(doc, q, ordem, pos, function () {});
      conferir.addEventListener('click', function () {
        if (!item.respondida()) { if (ctx.avisos) { ctx.avisos.anunciar('Responda antes de conferir.'); } return; }
        var c = correcao.corrigir(q, item.obter());
        if (c.certo) { acertos++; } else { caderno.registrarErros(ctx.store, t.id, [q.id], agora); }
        area.textContent = '';
        var seguinte = D.el(doc, 'button', { type: 'button', class: 'botao', texto: pos + 1 >= fila.length ? 'Ver resultado' : 'Próxima questão' });
        seguinte.addEventListener('click', function () { pos++; proxima(); });
        area.appendChild(D.el(doc, 'h3', { texto: c.certo ? '✔ Certa' : '✖ Errada' }));
        area.appendChild(D.el(doc, 'p', { texto: q.enunciado }));
        rui.detalhes(doc, q, item.obter()).forEach(function (n) { area.appendChild(n); });
        area.appendChild(D.el(doc, 'p', { texto: 'Explicação: ' + q.explicacao }));
        area.appendChild(seguinte);
      });
      area.appendChild(item.el); area.appendChild(conferir);
    }
    proxima();
    return 'sessao';
  }

  function carregar(doc, ponto, ctx, t, agora) {
    var ids = modelo.modulosDe(t).map(function (m) { return m.id; });
    ponto.appendChild(D.el(doc, 'p', { role: 'status', texto: 'Carregando as questões…' }));
    banco.carregar(doc, t.id, ids, function (erro) {
      ponto.textContent = '';
      if (erro) {
        var tentar = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Tentar novamente' });
        tentar.addEventListener('click', function () { ponto.textContent = ''; carregar(doc, ponto, ctx, t, agora); });
        ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, [D.el(doc, 'h2', { texto: 'Não foi possível carregar o desafio' }), D.el(doc, 'p', { texto: erro }), tentar]));
        return;
      }
      sessao(doc, ponto, ctx, t, agora);
    });
    return 'carregando';
  }

  function paginaDesafio(doc, win, ctx) {
    var ponto = doc.getElementById('aula');
    if (!ponto) { return null; }
    var agora = (ctx.agora || Date.now)();
    if (urlmod.ler(win.location.search, 'trilha') === null) { return inicio(doc, ponto, ctx, agora); }
    var r = tui.resolver(doc, ponto, win, ctx);
    if (r.fim) { return r.fim; }
    return carregar(doc, ponto, ctx, r.trilha, agora);
  }

  var api = { paginaDesafio: paginaDesafio };
  if (node) { module.exports = api; } else { QA.desafioUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

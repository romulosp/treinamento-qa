(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var A = usar('aleatorio', '../nucleo/aleatorio');
  var urlmod = usar('url', '../nucleo/url');
  var caderno = usar('caderno', '../avaliacao/caderno');
  var banco = usar('banco', '../avaliacao/banco');
  var correcao = usar('correcao', '../avaliacao/correcao');
  var sorteio = usar('sorteio', '../avaliacao/sorteio');
  var qui = usar('questaoUi', './questao-ui');
  var rui = usar('resultadoUi', './resultado-ui');
  var tui = usar('trilhaUi', './trilha-ui');
  var prog = usar('progresso', '../avaliacao/progresso');

  var POR_SESSAO = 10;

  function dias(ms, agora) {
    var n = Math.max(1, Math.ceil((ms - agora) / caderno.DIA));
    return 'daqui a ' + n + (n === 1 ? ' dia' : ' dias');
  }

  function tela(doc, ponto, titulo, texto, link) {
    var f = [D.el(doc, 'h2', { texto: titulo }), D.el(doc, 'p', { texto: texto })];
    if (link) { f.push(D.el(doc, 'a', { class: 'botao', href: link.href, texto: link.texto })); }
    ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, f));
  }

  function lista(doc, ponto, ctx, agora) {
    function el(tag, classe, texto, filhos) { return D.el(doc, tag, { class: classe, texto: texto }, filhos); }
    function ic(nome) { return QA && QA.icones ? QA.icones.criar(doc, nome, 17) : null; }
    function botao(texto, nome, acao) {
      var b = D.el(doc, 'button', { class: 'botao secundario', type: 'button' }, [ic(nome), texto]);
      b.addEventListener('click', acao); return b;
    }
    var totais = [0, 0, 0, 0]; var futuras = [null, null, null, null];
    var itens = []; var total = 0; var dominadas = 0;
    var trilhas = ctx.itens.filter(function (t) { return t.estado === 'liberado' || t.estado === 'concluido'; });
    trilhas.forEach(function (t) {
      var c = caderno.ler(ctx.store, t.id);
      Object.keys(c.itens).forEach(function (id) {
        var d = c.itens[id]; total++;
        if (d.dominada) { dominadas++; return; }
        if (d.proxima > agora) {
          var i = Math.min(3, 1 + d.passo);
          totais[i]++; futuras[i] = Math.min(futuras[i] || Infinity, d.proxima);
        }
      });
      var fila = caderno.devidas(ctx.store, t.id, agora);
      totais[0] += fila.length;
      fila.forEach(function (d) {
        var item = c.itens[d.id];
        itens.push({ trilha: t, d: d, passo: item.passo, data: item.proxima });
      });
    });
    itens.sort(function (a, b) { return a.data - b.data; });
    var ajuda = D.el(doc, 'p', { hidden: true, class: 'bento', id: 'ajuda-caderno',
      texto: 'Você revisa até 10 questões da mesma trilha por sessão. Cada erro reinicia a sequência. O filtro Urgente mostra atrasos de pelo menos um dia.' });
    var como = botao('Como funciona', 'circle-help', function () {
      var abrir = ajuda.getAttribute('hidden') !== null;
      if (abrir) { ajuda.removeAttribute('hidden'); } else { ajuda.setAttribute('hidden', ''); }
      como.setAttribute('aria-expanded', String(abrir));
    });
    como.setAttribute('aria-expanded', 'false'); como.setAttribute('aria-controls', 'ajuda-caderno');
    var backup = botao('Backup local', 'hard-drive', function () {
      var a = D.el(doc, 'a', { href: 'privacidade.html#dados', texto: 'Abrir os dados' });
      ponto.appendChild(a); a.click(); a.remove();
    });
    ponto.appendChild(el('div', 'entre cad-topo', null, [
      el('div', 'cad-intro', null, [el('h1', 'titulo-pagina', 'Caderno de erros'),
        el('p', 'suave', 'As questões voltam em 1, 3 e 7 dias. Acerte três vezes seguidas para dominar uma questão. +' + prog.POR_REVISAO + ' XP por acerto.')]),
      el('div', 'linha', null, [como, backup])]));
    ponto.appendChild(ajuda);
    ponto.appendChild(el('div', 'cad-contagens', null, totais.map(function (n, i) {
      var diasFila = caderno.INTERVALOS[i - 1];
      var nome = i ? 'Fila ' + diasFila + (i === 1 ? ' dia' : ' dias') : 'Para revisar hoje';
      var desc = !n ? 'Nenhuma pendente' : i ? 'Próxima revisão ' + dias(futuras[i], agora) : 'Aguardando revisão';
      return el('section', 'bento', null, [
        el('h2', 'linha cad-legenda ' + (n ? 'ambar' : 'verde'), null, [ic(i ? 'calendar-days' : 'clock'), nome]),
        el('strong', 'mono cad-numero', n), el('span', 'suave', desc)]);
    })));
    var listaItens = el('div', 'cad-itens');
    var filtros = el('div', 'linha cad-filtros'); var filtro = 'Todos'; var grupo = '';
    var sessao = el('section', 'bento cad-sessao');
    var resumo = D.el(doc, 'p', { class: 'suave', role: 'status' });
    var escolha = D.el(doc, 'select', { 'aria-label': 'Filtrar por trilha', hidden: true },
      [D.el(doc, 'option', { value: '', texto: 'Todas as trilhas' })].concat(trilhas.map(function (t) {
        return D.el(doc, 'option', { value: t.id, texto: t.titulo });
      })));
    escolha.addEventListener('change', function () { grupo = escolha.value; desenhar(); });
    var botoes = ['Todos', 'Urgente', 'Por trilha'].map(function (nome) {
      var b = D.el(doc, 'button', { type: 'button', texto: nome === 'Todos' ? 'Todos (' + itens.length + ')' : nome });
      b.addEventListener('click', function () {
        filtro = nome;
        if (nome === 'Por trilha') { escolha.removeAttribute('hidden'); }
        else { escolha.setAttribute('hidden', ''); }
        desenhar();
      });
      filtros.appendChild(b); return { nome: nome, b: b };
    });
    filtros.appendChild(escolha);
    function cartao(x) {
      var nivel = (x.trilha.niveis || []).find(function (n) { return n.modulos.some(function (m) { return m.id === x.d.modulo; }); });
      var tema = el('span', 'chip', x.d.modulo);
      var enunciado = el('p', 'cad-enunciado', 'Carregando enunciado…');
      x.ler = function (erro) {
        enunciado.textContent = '';
        if (erro) {
          enunciado.appendChild(botao('Tentar novamente', 'circle-help', function () {
            banco.carregar(doc, x.trilha.id, [x.d.modulo], x.ler);
          }));
          return;
        }
        var q = achar(x.trilha.id, x.d);
        tema.textContent = q ? q.tema : x.d.modulo;
        enunciado.textContent = q ? q.enunciado : 'Questão indisponível neste banco.';
      };
      var dominio = el('div', 'cad-dominio', null, [el('span', 'suave', 'Domínio ' + x.passo + '/3'),
        D.el(doc, 'span', { class: 'cad-pontos', 'aria-hidden': 'true' }, [1, 2, 3].map(function (n) {
          return el('i', n <= x.passo ? 'dominado' : '');
        }))]);
      return el('article', 'cad-item', null, [el('div', 'cad-info', null, [
        el('div', 'linha', null, [el('span', 'chip', x.trilha.titulo + (nivel ? ' · Nível ' + nivel.id : '')), tema]), enunciado]),
        dominio, el('span', 'chip ambar', agora - x.data >= caderno.DIA ? 'Em atraso' : 'Retorno hoje')]);
    }
    function desenhar() {
      listaItens.textContent = ''; sessao.textContent = '';
      botoes.forEach(function (x) { x.b.setAttribute('aria-pressed', String(x.nome === filtro)); });
      var visiveis = itens.filter(function (x) {
        if (filtro === 'Urgente') { return agora - x.data >= caderno.DIA; }
        return filtro !== 'Por trilha' || !grupo || x.trilha.id === grupo;
      });
      resumo.textContent = visiveis.length + ' para revisar hoje · ' + dominadas + ' dominadas';
      visiveis.forEach(function (x) { listaItens.appendChild(cartao(x)); });
      if (!visiveis.length) {
        listaItens.appendChild(el('p', 'cad-vazio suave', !total ? 'Nada por aqui ainda. Os erros das provas aparecem aqui.' :
          itens.length ? 'Nenhuma questão atende ao filtro.' : 'Tudo em dia! Continue praticando nas trilhas.'));
      }
      sessao.appendChild(el('h2', '', 'Iniciar sessão de revisão'));
      sessao.appendChild(el('p', 'suave', itens.length ? 'Recupere pontos e pratique com gabarito comentado.' : 'Você não tem revisões para hoje.'));
      trilhas.forEach(function (t) {
        var fila = visiveis.filter(function (x) { return x.trilha === t; });
        if (!fila.length) { return; }
        sessao.appendChild(D.el(doc, 'a', { class: 'botao', href: 'caderno.html?trilha=' + t.id + (filtro === 'Urgente' ? '&urgente=1' : '') },
          ['Começar revisão · ' + t.titulo + ' (' + Math.min(POR_SESSAO, fila.length) + ')', ic('arrow-right')]));
        var modulos = Array.from(new Set(fila.map(function (x) { return x.d.modulo; })));
        modulos.forEach(function (m) {
          banco.carregar(doc, t.id, [m], function (erro) {
            fila.forEach(function (x) { if (x.d.modulo === m) { x.ler(erro); } });
          });
        });
      });
    }
    var painel = el('section', 'bento', null, [el('div', 'entre', null, [el('h2', '', 'Itens para revisão'), filtros]), resumo, listaItens]);
    var local = el('section', 'bento somente-local cad-local', null, [el('h2', '', 'Armazenamento local'),
      el('p', 'suave', 'Use o Google se quiser guardar uma cópia do progresso no Drive.'),
      D.el(doc, 'button', { type: 'button', class: 'botao secundario', 'data-conectar': '1', texto: 'Conectar Google (opcional)' })]);
    ponto.appendChild(el('div', 'divisao cad-paineis', null, [painel, el('aside', 'pilha', null, [sessao, local])]));
    desenhar(); return total ? 'lista' : 'vazio';
  }

  function achar(trilhaId, d) {
    var q = (banco.obter(trilhaId, d.modulo) || []).filter(function (x) { return x.id === d.id; })[0];
    return q || null;
  }

  function sessao(doc, ponto, ctx, t, agora, fila) {
    var posicao = 0; var acertos = 0;
    var cab = D.el(doc, 'p', { role: 'status', 'aria-live': 'polite' });
    var area = D.el(doc, 'div', { class: 'revisao' });
    ponto.appendChild(D.el(doc, 'h1', { class: 'titulo-pagina', texto: 'Revisão: ' + t.titulo }));
    ponto.appendChild(cab); ponto.appendChild(area);

    function fim() {
      area.textContent = ''; cab.textContent = '';
      tela(doc, area, 'Revisão concluída', acertos + ' de ' + fila.length + ' certas. As erradas voltam amanhã.', { href: 'caderno.html', texto: 'Voltar ao caderno' });
    }

    function proxima() {
      area.textContent = '';
      if (posicao >= fila.length) { fim(); return; }
      var d = fila[posicao]; var q = achar(t.id, d);
      cab.textContent = 'Questão ' + (posicao + 1) + ' de ' + fila.length;
      if (!q) { posicao++; proxima(); return; }
      var ordem = sorteio.ordens(q, A.criar(A.hash(q.id + '|' + Math.floor(agora / caderno.DIA))));
      var conferir = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Conferir' });
      var item = qui.montar(doc, q, ordem, posicao, function () {});
      conferir.addEventListener('click', function () {
        if (!item.respondida()) { if (ctx.avisos) { ctx.avisos.anunciar('Responda antes de conferir.'); } return; }
        var c = correcao.corrigir(q, item.obter());
        if (c.certo) { acertos++; prog.revisao(ctx.store); }
        caderno.responder(ctx.store, t.id, q.id, c.certo, agora);
        area.textContent = '';
        var seguinte = D.el(doc, 'button', { type: 'button', class: 'botao', texto: posicao + 1 >= fila.length ? 'Ver resultado' : 'Próxima questão' });
        seguinte.addEventListener('click', function () { posicao++; proxima(); });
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

  function carregar(doc, ponto, ctx, t, agora, urgente) {
    var devidas = caderno.devidas(ctx.store, t.id, urgente ? agora - caderno.DIA : agora);
    if (!devidas.length) {
      tela(doc, ponto, 'Nada para revisar hoje', 'Volte quando houver revisões agendadas.', { href: 'caderno.html', texto: 'Voltar ao caderno' });
      return 'vazio-hoje';
    }
    var modulos = []; devidas.slice(0, POR_SESSAO).forEach(function (d) { if (modulos.indexOf(d.modulo) < 0) { modulos.push(d.modulo); } });
    ponto.appendChild(D.el(doc, 'p', { role: 'status', texto: 'Carregando as questões…' }));
    banco.carregar(doc, t.id, modulos, function (erro) {
      ponto.textContent = '';
      if (erro) {
        var tentar = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Tentar novamente' });
        tentar.addEventListener('click', function () { ponto.textContent = ''; carregar(doc, ponto, ctx, t, agora, urgente); });
        ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, [D.el(doc, 'h2', { texto: 'Não foi possível carregar a revisão' }), D.el(doc, 'p', { texto: erro }), tentar]));
        return;
      }
      sessao(doc, ponto, ctx, t, agora, devidas.slice(0, POR_SESSAO));
    });
    return 'carregando';
  }

  function paginaCaderno(doc, win, ctx) {
    var ponto = doc.getElementById('aula');
    if (!ponto) { return null; }
    var agora = (ctx.agora || Date.now)();
    if (urlmod.ler(win.location.search, 'trilha') === null) { return lista(doc, ponto, ctx, agora); }
    var r = tui.resolver(doc, ponto, win, ctx);
    if (r.fim) { return r.fim; }
    return carregar(doc, ponto, ctx, r.trilha, agora, urlmod.ler(win.location.search, 'urgente') === '1');
  }

  var api = { paginaCaderno: paginaCaderno, dias: dias, POR_SESSAO: POR_SESSAO };
  if (node) { module.exports = api; } else { QA.cadernoUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

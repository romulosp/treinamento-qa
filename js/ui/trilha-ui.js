(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var urlmod = usar('url', '../nucleo/url');
  var niveis = usar('niveis', '../trilhas/niveis');
  var leitura = usar('leitura', '../trilhas/leitura');
  var prog = usar('progressoLeitura', '../trilhas/progresso-leitura');
  var aula = usar('aulaUi', './aula-ui');
  var cui = usar('catalogoUi', './catalogo-ui');
  var plano = usar('plano', '../avaliacao/plano');
  var prova = usar('prova', '../avaliacao/prova');

  var LIVRE = { liberado: true, concluido: true };

  // ctx: { trilhas, itens (trilha + estado), notas, store, bus, avisos }
  function resolver(doc, ponto, win, ctx) {
    var pedido = urlmod.ler(win.location.search, 'trilha');
    var item = ctx.itens.filter(function (i) { return i.id === pedido; })[0];
    if (!item || !LIVRE[item.estado]) {
      return { fim: cui.tela(doc, ponto, ctx.itens, pedido == null ? '' : pedido) };
    }
    return { item: item, trilha: item };
  }

  function link(doc, t, n, texto, classe) {
    return D.el(doc, 'a', { class: classe || null, href: 'nivel.html?trilha=' + t.id + '&n=' + n.id, texto: texto });
  }

  function paginaTrilha(doc, win, ctx) {
    var ponto = doc.getElementById('aula');
    if (!ponto) { return null; }
    var r = resolver(doc, ponto, win, ctx);
    if (r.fim) { return r.fim; }
    var t = r.trilha;
    var estados = niveis.estadoNiveis(t, ctx.notas, true);
    var atual = niveis.atual(estados);
    function el(tag,attrs,filhos){ return D.el(doc,tag,attrs,filhos); }
    var I=usar('icones','./icones').criar;
    var dados=cui.resumo(t,ctx.notas);
    ponto.appendChild(el('div',{class:'migalhas'},[el('a',{href:'index.html',texto:'Trilhas'}),'  /  '+t.titulo]));
    ponto.appendChild(el('div',{class:'entre mapa-topo'},[
      el('div',{},[el('h1',{texto:t.titulo+' · '+t.certificacao}),
        el('a',{href:'quiz.html?trilha='+t.id},[I(doc,'file-text'),' Avaliações desta trilha'])]),
      el('div',{class:'linha mapa-resumo'},[el('span',{class:'verde',texto:dados.pct+'% concluído'}),
        dados.feitos+'/'+dados.total+' módulos',el('span',{class:'azul',texto:'Nota mínima 70%'})])
    ]));
    var lista=el('div',{class:'pilha mapa-lista'});
    t.niveis.forEach(function(n,i){
      var e=estados[i], emCurso=e.estado==='liberado' && atual===n.id;
      var partes=[el('div',{class:'entre'},[el('h2',{texto:'Nível '+n.id+': '+n.titulo}),cui.selo(doc,e,emCurso)]),
        el('p',{texto:n.quando})];
      var rodape=[];
      if(n.modulos.length){rodape.push(el('span',{class:'suave'},[I(doc,'clock',14),' ≈ '+leitura.totalNivel(n)+' min de leitura no total']));}
      if(e.motivo){rodape.push(el('span',{class:'suave',texto:e.motivo}));}
      if(LIVRE[e.estado]){rodape.push(link(doc,t,n,emCurso?'Continuar no nível '+n.id:'Ler o nível '+n.id,emCurso?'botao':'botao secundario'));}
      partes.push(el('div',{class:'linha mapa-acoes'},rodape));
      lista.appendChild(el('article',{class:'bento etapa '+e.estado,'data-nivel':n.id},partes));
    });
    var proximas=ctx.itens.filter(function(x){return x.id!==t.id;}).map(function(x){
      return el(LIVRE[x.estado]?'a':'div',{class:'outra-trilha',href:LIVRE[x.estado]?'trilha.html?trilha='+x.id:null},[
        el('strong',{texto:x.titulo+' · '+(x.certificacao||'')}),el('span',{class:'suave'},[I(doc,LIVRE[x.estado]?'arrow-right':'lock',13),' '+x.texto])
      ]);
    });
    var lateral=el('aside',{class:'pilha'},[
      el('section',{class:'bento'},[el('h2',{texto:'Informações da trilha'}),
        el('p',{texto:'Preparatório não oficial para certificações BSTQB/ISTQB.'}),
        el('p',{texto:'Progresso geral: '+dados.feitos+' de '+dados.total+' módulos aprovados.'}),
        el('p',{texto:'Aprove os testes de cada nível com pelo menos 70% para abrir o próximo nível.'})]),
      el('section',{class:'bento'},[el('h2',{texto:'Outras trilhas'})].concat(proximas)),
      el('small',{class:'somente-local suave',texto:'Salvo neste navegador · Login Google opcional para backup'})
    ]);
    ponto.appendChild(el('div',{class:'divisao mapa'},[lista,lateral]));
    return 'trilha';
  }

  function listaLivres(doc, ponto, t, estados, titulo) {
    var lis = [];
    estados.forEach(function (e, i) {
      if (LIVRE[e.estado]) { lis.push(D.el(doc, 'li', {}, [link(doc, t, t.niveis[i], 'Nível ' + t.niveis[i].id + ': ' + t.niveis[i].titulo)])); }
    });
    ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, [D.el(doc, 'h2', { texto: titulo }),
      D.el(doc, 'ul', {}, lis.length ? lis : [D.el(doc, 'li', { texto: 'Nenhum nível liberado ainda.' })])]));
  }

  function navegacao(doc, t, id, estados) {
    var v = niveis.vizinhos(t, id);
    var partes = [];
    if (v.anterior) { partes.push(link(doc, t, v.anterior, '← Nível ' + v.anterior.id)); }
    if (v.proximo) {
      var e = estados.filter(function (x) { return x.id === v.proximo.id; })[0];
      partes.push(LIVRE[e.estado] ? link(doc, t, v.proximo, 'Nível ' + v.proximo.id + ' →')
        : D.el(doc, 'span', { class: 'cadeado', texto: '🔒 Nível ' + v.proximo.id + ' bloqueado. ' + e.motivo }));
    }
    return D.el(doc, 'nav', { class: 'navegacao', 'aria-label': 'Níveis' }, partes);
  }

  // Testes dos módulos do nível, com link direto para cada avaliação liberada.
  function testes(doc, ctx, t, n) {
    var pl = plano.montarPlano(t);
    var est = plano.estados(pl, prova.resultadosDe(ctx.store, t.id, pl));
    var comTeste = n.modulos.filter(function (m) { return !m.semTeste; });
    if (!comTeste.length) {
      return D.el(doc, 'section', { class: 'testes-nivel', 'aria-label': 'Conclusão do nível' }, [
        D.el(doc, 'h3', { texto: 'Conclua a leitura do nível ' + n.id }),
        D.el(doc, 'p', { texto: 'Este nível não tem teste. Toque em "Concluí a leitura" para liberar o próximo nível.' })]);
    }
    var itens = comTeste.map(function (m) {
      var i = pl.map(function (e) { return e.id; }).indexOf('teste-' + m.id);
      var e = pl[i]; var s = est[i];
      var rotulo = s.icone + ' ' + e.titulo + ' · ' + s.texto + (s.melhor === null ? '' : ' (melhor nota ' + s.melhor + '%)');
      return D.el(doc, 'li', {}, s.estado === 'bloqueada'
        ? [D.el(doc, 'span', { texto: rotulo + '. ' + s.motivo })]
        : [D.el(doc, 'a', { href: 'quiz.html?trilha=' + t.id + '&prova=' + e.id, texto: rotulo })]);
    });
    return D.el(doc, 'section', { class: 'testes-nivel', 'aria-label': 'Testes do nível' }, [
      D.el(doc, 'h3', { texto: 'Teste para concluir o nível ' + n.id }),
      D.el(doc, 'p', { texto: 'Aprove o teste de cada módulo (nota mínima 70%) para liberar o próximo nível.' }),
      D.el(doc, 'ul', {}, itens)]);
  }

  function botaoLeitura(doc, ctx, t, n, win) {
    var caixa = D.el(doc, 'p', { class: 'leitura' });
    function estado() {
      caixa.textContent = '';
      if (prog.lida(ctx.store, t.id, n.id)) {
        caixa.appendChild(D.el(doc, 'strong', { texto: '✔ Leitura concluída' }));
        return;
      }
      var b = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Concluí a leitura' });
      b.addEventListener('click', function () {
        if (prog.concluir(ctx.store, ctx.bus, t.id, n.id) && ctx.avisos) { ctx.avisos.anunciar('Leitura do nível ' + n.id + ' concluída.'); }
        estado();
        // Nível sem teste: a leitura libera o próximo nível, então a página recarrega para refletir isso.
        if (n.modulos.some(function (m) { return m.semTeste; }) && win && win.location && typeof win.location.reload === 'function') { win.location.reload(); }
      });
      caixa.appendChild(b);
    }
    estado();
    return caixa;
  }

  function paginaNivel(doc, win, ctx) {
    var ponto = doc.getElementById('aula');
    if (!ponto) { return null; }
    var r = resolver(doc, ponto, win, ctx);
    if (r.fim) { return r.fim; }
    var t = r.trilha;
    var estados = niveis.estadoNiveis(t, ctx.notas, true);
    var ids = t.niveis.map(function (n) { return n.id; });
    var id = ids.length ? urlmod.inteiro(urlmod.ler(win.location.search, 'n'), ids[0], ids[ids.length - 1]) : null;
    if (id == null) { listaLivres(doc, ponto, t, estados, 'Nível não encontrado'); return 'inexistente'; }
    var n = niveis.porId(t, id);
    var e = estados[ids.indexOf(id)];
    if (e.estado === 'bloqueado') {
      ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, [D.el(doc, 'h2', { texto: '🔒 Nível ' + id + ' bloqueado' }),
        D.el(doc, 'p', { texto: e.motivo }), D.el(doc, 'p', { texto: 'Mudar o número no endereço não libera o conteúdo.' }),
        D.el(doc, 'a', { class: 'botao', href: 'trilha.html?trilha=' + t.id, texto: 'Ver os níveis da trilha' })]));
      return 'bloqueado';
    }
    if (e.estado === 'embreve') {
      ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, [D.el(doc, 'h2', { texto: 'Nível ' + id + ': ' + n.titulo }),
        D.el(doc, 'p', { texto: '◷ Em breve. ' + e.motivo })]));
      return 'embreve';
    }
    ponto.appendChild(D.el(doc, 'h2', { texto: 'Nível ' + id + ': ' + n.titulo }));
    ponto.appendChild(D.el(doc, 'p', { class: 'suave', texto: n.quando + ' · ≈ ' + leitura.totalNivel(n) + ' min de leitura no total' }));
    var corpo = D.el(doc, 'div', { class: 'aula' });
    var itens = [];
    n.modulos.forEach(function (m) { itens = itens.concat(aula.modulo(doc, corpo, m)); });
    // Sumário fixo ao lado do conteúdo em telas largas.
    var layout = D.el(doc, 'div', { class: 'aula-layout' });
    aula.sumario(doc, layout, itens);
    layout.appendChild(corpo);
    ponto.appendChild(layout);
    ponto.appendChild(botaoLeitura(doc, ctx, t, n, win));
    ponto.appendChild(testes(doc, ctx, t, n));
    ponto.appendChild(navegacao(doc, t, id, estados));
    return 'aula';
  }

  var api = { paginaTrilha: paginaTrilha, paginaNivel: paginaNivel, resolver: resolver };
  if (node) { module.exports = api; } else { QA.trilhaUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

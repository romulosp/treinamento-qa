(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var urlmod = usar('url', '../nucleo/url');
  var labs = usar('labs', '../labs/registro');
  var tui = usar('trilhaUi', './trilha-ui');
  var nomes = usar('eventosNomes', '../nucleo/eventos-nomes');

  function chave(trilha, id) { return trilha + '.lab.' + id; }
  function feito(store, trilha, id) { return store.ler(chave(trilha, id), 0, function (v) { return typeof v === 'number'; }) > 0; }

  function tela(doc, ponto, titulo, texto, link) {
    var f = [D.el(doc, 'h2', { texto: titulo }), D.el(doc, 'p', { texto: texto })];
    if (link) { f.push(D.el(doc, 'a', { class: 'botao', href: link.href, texto: link.texto })); }
    ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, f));
  }

  function inicio(doc, ponto, ctx) {
    ponto.appendChild(D.el(doc, 'h2', { texto: 'Laboratórios' }));
    ponto.appendChild(D.el(doc, 'p', { texto: 'Pratique as técnicas com exemplos seus: digite números ou textos e veja o resultado passo a passo. Nada sai do seu navegador.' }));
    var n = 0;
    ctx.itens.forEach(function (t) {
      var l = labs.lista(t.id);
      if (!l.length) { return; }
      n++;
      var livre = t.estado === 'liberado' || t.estado === 'concluido';
      var partes = [D.el(doc, 'h3', { texto: t.titulo }), D.el(doc, 'p', { texto: l.length + ' laboratórios' })];
      partes.push(livre ? D.el(doc, 'a', { class: 'botao', href: 'laboratorio.html?trilha=' + t.id, texto: 'Abrir laboratórios' })
        : D.el(doc, 'p', { class: 'motivo', texto: '🔒 Disponível quando a trilha for liberada.' }));
      ponto.appendChild(D.el(doc, 'article', { class: 'cartao', 'data-trilha': t.id }, partes));
    });
    if (!n) { tela(doc, ponto, 'Nada por aqui ainda', 'Os laboratórios ainda não foram carregados.', { href: 'index.html', texto: 'Ver as trilhas' }); }
    return n ? 'lista' : 'vazio';
  }

  function listaTrilha(doc, ponto, ctx, t) {
    ponto.appendChild(D.el(doc, 'h2', { texto: 'Laboratórios: ' + t.titulo }));
    var l = labs.lista(t.id);
    if (!l.length) { tela(doc, ponto, 'Sem laboratórios', 'Esta trilha ainda não tem laboratórios.', { href: 'laboratorio.html', texto: 'Voltar' }); return 'vazio'; }
    l.forEach(function (x) {
      var ok = feito(ctx.store, t.id, x.id);
      ponto.appendChild(D.el(doc, 'article', { class: 'cartao', 'data-lab': x.id }, [
        D.el(doc, 'h3', { texto: (ok ? '✔ ' : '') + x.titulo }), D.el(doc, 'p', { texto: x.intro }),
        D.el(doc, 'a', { class: 'botao', href: 'laboratorio.html?trilha=' + t.id + '&lab=' + x.id, texto: ok ? 'Praticar de novo' : 'Praticar' })]));
    });
    return 'trilha';
  }

  function campo(doc, c) {
    var id = 'campo-' + c.id; var el;
    if (c.tipo === 'area') { el = D.el(doc, 'textarea', { id: id, rows: 8, texto: c.valor == null ? '' : c.valor }); }
    else if (c.tipo === 'selecao') {
      el = D.el(doc, 'select', { id: id }, (c.opcoes || []).map(function (o) { return D.el(doc, 'option', { value: o, texto: o, selected: o === c.valor }); }));
    } else { el = D.el(doc, 'input', { id: id, type: 'text', inputmode: c.tipo === 'numero' ? 'decimal' : null, value: c.valor == null ? '' : c.valor }); }
    return { el: el, bloco: D.el(doc, 'p', {}, [D.el(doc, 'label', { 'for': id, texto: c.rotulo }), el]) };
  }

  function formulario(doc, ponto, ctx, t, lab) {
    var particao = t.id === 'ctfl' && lab.id === 'particao';
    var esquerda = D.el(doc,'section',{class:'bento'},[D.el(doc,'h2',{texto:lab.titulo}),D.el(doc,'p',{texto:lab.intro})]);
    var cs = lab.campos.map(function (c) { return { c: c, f: campo(doc, c) }; });
    var saida = D.el(doc, 'ul', { class: 'resultado-lab', role: 'status', 'aria-live': 'polite' });
    var avulso = particao ? campo(doc,{id:'avulso',tipo:'numero',rotulo:'Testar valor avulso (opcional)'}) : null;
    var grafico = D.el(doc,'div',{class:'particoes'});
    var btn = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Executar' });
    function executar(gravar) {
      var v = {};
      cs.forEach(function (x) { v[x.c.id] = typeof x.f.el.value === 'string' ? x.f.el.value : x.c.valor; });
      var r = labs.rodar(lab, v);
      saida.textContent = '';
      grafico.textContent = '';
      if (particao && r.ok) {
        var min = labs.num(v.min), max = labs.num(v.max);
        ['Inválida (< ' + min + ')','Válida (' + min + ' a ' + max + ')','Inválida (> ' + max + ')'].forEach(function(txt,i){
          grafico.appendChild(D.el(doc,'span',{class:i===1?'valida':'invalida',texto:txt}));
        });
        var teste = avulso.el.value;
        if (teste && teste.trim()) {
          var n = labs.num(teste);
          saida.appendChild(D.el(doc,'li',{texto:!Number.isInteger(n)?'Informe um número inteiro.':n >= min && n <= max ? 'Valor avulso válido: '+n : 'Valor avulso inválido: '+n}));
        }
      }
      r.linhas.forEach(function (ln) { saida.appendChild(D.el(doc, 'li', { texto: ln })); });
      if (gravar && r.ok && !feito(ctx.store, t.id, lab.id)) {
        ctx.store.gravar(chave(t.id, lab.id), (ctx.agora || Date.now)());
        if (ctx.bus) { ctx.bus.emit(nomes.LAB_CONCLUIDO, { trilha: t.id, lab: lab.id }); }
      }
    }
    btn.addEventListener('click',function(){ executar(true); });
    var campos = cs.map(function(x){return x.f.bloco;});
    if(avulso){campos.push(avulso.bloco);}
    var f = D.el(doc, 'form', { class: 'lab' }, campos.concat([btn]));
    if(particao){f.addEventListener('input',function(){ executar(false); });}
    f.addEventListener('submit', function (e) { if (e && e.preventDefault) { e.preventDefault(); } });
    esquerda.appendChild(f);
    ponto.appendChild(D.el(doc,'div',{class:'grade'},[esquerda,D.el(doc,'section',{class:'bento',id:'resultado-lab'},[D.el(doc,'h2',{texto:particao?'Resultado das partições':'Resultado'}),grafico,saida])]));
    if(particao){executar(false);}
    ponto.appendChild(D.el(doc, 'p', {}, [D.el(doc, 'a', { href: 'laboratorio.html?trilha=' + t.id, texto: 'Voltar aos laboratórios' })]));
    return 'lab';
  }

  function paginaLaboratorio(doc, win, ctx) {
    var ponto = doc.getElementById('aula');
    if (!ponto) { return null; }
    if (urlmod.ler(win.location.search, 'trilha') === null) { return inicio(doc, ponto, ctx); }
    var r = tui.resolver(doc, ponto, win, ctx);
    if (r.fim) { return r.fim; }
    var id = urlmod.ler(win.location.search, 'lab');
    if (id === null) { return listaTrilha(doc, ponto, ctx, r.trilha); }
    var lab = labs.obter(r.trilha.id, id);
    if (!lab) { tela(doc, ponto, 'Laboratório não encontrado', 'Escolha um da lista.', { href: 'laboratorio.html?trilha=' + r.trilha.id, texto: 'Ver laboratórios' }); return 'inexistente'; }
    return formulario(doc, ponto, ctx, r.trilha, lab);
  }

  var api = { paginaLaboratorio: paginaLaboratorio, feito: feito, chave: chave };
  if (node) { module.exports = api; } else { QA.labUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

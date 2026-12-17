(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var urlmod = usar('url', '../nucleo/url');
  var prog = usar('progresso', '../avaliacao/progresso');

  function dataBr(ms) {
    var d = new Date(ms);
    function dois(n) { return (n < 10 ? '0' : '') + n; }
    return dois(d.getDate()) + '/' + dois(d.getMonth() + 1) + '/' + d.getFullYear();
  }

  var cui=usar('catalogoUi','./catalogo-ui');
  var I=usar('icones','./icones').criar;
  function paginaProgresso(doc, win, ctx) {
    var ponto=doc.getElementById('aula');
    if(!ponto){return null;}
    function el(tag,attrs,filhos){return D.el(doc,tag,attrs,filhos);}
    var xp=prog.total(ctx.store), f=prog.faixa(xp);
    ponto.appendChild(el('div',{class:'migalhas',texto:'Trilhas  /  Progresso  /  Visão geral'}));
    ponto.appendChild(el('h1',{texto:'Meu progresso'}));
    ponto.appendChild(el('p',{class:'subtitulo',texto:'Acompanhe seu desempenho, conquistas e evolução nas trilhas de certificação.'}));
    ponto.appendChild(el('section',{class:'bento grade faixa-geral','data-bloco':'faixa'},[
      el('div',{},[el('h2',{},[I(doc,'trophy',18),' '+f.atual.nome]),
        el('div',{class:'entre'},[el('strong',{class:'mono xp-grande',texto:xp+' XP'}),el('span',{class:'suave',texto:f.pct+'% concluído'})]),
        el('progress',{value:f.pct,max:100,'aria-label':'Progresso até a próxima faixa'}),
        el('small',{class:'suave',texto:f.proxima?'Faltam '+f.falta+' XP para a '+f.proxima.nome.toLowerCase()+'.':'Você chegou à faixa máxima.'})]),
      el('div',{},[el('h2',{texto:'Como ganhar XP'}),el('ul',{class:'mono regras-xp'},[
        el('li',{texto:'+100 XP pela primeira aprovação em cada prova'}),
        el('li',{texto:'+50 XP de bônus por atingir nota de 90% ou mais'}),
        el('li',{texto:'+5 XP por acerto em revisões e no primeiro desafio do dia'})])])
    ]));
    var grade=el('div',{class:'grade'});
    ctx.itens.forEach(function(t){
      var a=cui.resumo(t,ctx.notas);
      var partes=[el('div',{class:'entre'},[el('h2',{texto:t.titulo}),cui.selo(doc,t)]),
        el('p',{class:'cert suave',texto:t.certificacao||''}),
        el('div',{class:'entre'},[el('strong',{texto:a.feitos+' de '+a.total+' módulos aprovados'}),el('span',{class:'suave',texto:a.pct+'%'})]),
        el('progress',{value:a.pct,max:100,'aria-label':t.titulo})];
      if(t.estado==='concluido'){
        partes.push(el('a',{class:'botao',href:'certificado.html?trilha='+t.id,texto:'Ver certificado'}));
      }else if(t.estado==='liberado'){
        partes.push(el('a',{class:'botao',href:'trilha.html?trilha='+t.id,texto:'Continuar trilha →'}));
      }else{partes.push(el('small',{class:'suave',texto:t.motivo}));}
      grade.appendChild(el('article',{class:'bento evolucao','data-trilha':t.id},partes));
    });
    ponto.appendChild(grade);
    return 'progresso';
  }

  function paginaCertificado(doc, win, ctx) {
    var ponto = doc.getElementById('aula');
    if (!ponto) { return null; }
    var pedido = urlmod.ler(win.location.search, 'trilha');
    var t = ctx.itens.filter(function (i) { return i.id === pedido; })[0];
    if (!t || t.estado !== 'concluido') {
      ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, [D.el(doc, 'h2', { texto: 'Certificado indisponível' }),
        D.el(doc, 'p', { texto: 'O certificado aparece quando você conclui a trilha, com todos os testes de módulo aprovados.' }),
        D.el(doc, 'a', { class: 'botao', href: 'progresso.html', texto: 'Ver meu progresso' })]));
      return 'indisponivel';
    }
    var agora = (ctx.agora || Date.now)();
    var data = prog.conclusao(ctx.store, t.id, agora);
    var quem = D.el(doc, 'p', { class: 'certificado-nome', texto: prog.nome(ctx.store) || 'Nome do aluno' });
    var campo = D.el(doc, 'input', { id: 'nome-aluno', type: 'text', maxlength: 60, autocomplete: 'name' });
    var salvar = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Salvar nome' });
    salvar.addEventListener('click', function () {
      var n = prog.gravarNome(ctx.store, campo.value || '');
      quem.textContent = n || 'Nome do aluno';
    });
    var imprimir = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Imprimir' });
    imprimir.addEventListener('click', function () { win.print(); });
    ponto.appendChild(D.el(doc, 'div', { class: 'sem-impressao' }, [D.el(doc, 'label', { for: 'nome-aluno', texto: 'Seu nome no certificado' }), campo, salvar, imprimir]));
    ponto.appendChild(D.el(doc, 'article', { class: 'certificado', 'data-trilha': t.id }, [
      D.el(doc, 'h2', { texto: 'Certificado de conclusão do treinamento' }), D.el(doc, 'p', { texto: 'Certificamos que' }), quem,
      D.el(doc, 'p', { texto: 'concluiu a trilha ' + t.titulo + ': ' + t.certificacao + ', com aprovação em todos os testes de módulo.' }),
      D.el(doc, 'p', { texto: 'Concluído em ' + dataBr(data) + '.' }),
      D.el(doc, 'p', { class: 'suave', texto: 'Este é um certificado de conclusão de um treinamento preparatório não oficial. Não é a certificação oficial BSTQB/ISTQB.' })
    ]));
    return 'certificado';
  }

  var api = { paginaProgresso: paginaProgresso, paginaCertificado: paginaCertificado, dataBr: dataBr };
  if (node) { module.exports = api; } else { QA.progressoUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

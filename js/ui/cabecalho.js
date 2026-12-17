(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');

  var MENU = [
    { pagina: 'index', href: 'index.html', texto: 'Trilhas' },
    { pagina: 'caderno', href: 'caderno.html', texto: 'Caderno de erros' },
    { pagina: 'simulado', href: 'simulado.html', texto: 'Simulados' },
    { pagina: 'desafio', href: 'desafio.html', texto: 'Desafio do dia' },
    { pagina: 'guias', href: 'guias.html', texto: 'Guias' },
    { pagina: 'laboratorio', href: 'laboratorio.html', texto: 'Laboratórios' },
    { pagina: 'progresso', href: 'progresso.html', texto: 'Progresso' },
    { pagina: 'novidades', href: 'novidades.html', texto: 'Novidades' },
    { pagina: 'privacidade', href: 'privacidade.html', texto: 'Privacidade' }
  ];

  var I = usar('icones', './icones').criar;
  var Rod = usar('rodape', './rodape');
  var cfg = usar('rodapeConfig', '../config/rodape-config');
  var versao = usar('versao', '../config/versao');

  function montar(doc, ponto, opc) {
    function el(tag, attrs, filhos) { return D.el(doc, tag, attrs, filhos); }
    function botao(nome, classe, filhos) {
      return el('button',{type:'button',class:classe,'aria-label':nome,title:nome},filhos);
    }
    var navAtual = ({trilha:'index',nivel:'index',quiz:'simulado',certificado:'progresso'})[opc.pagina] || opc.pagina;
    var itens = MENU.map(function(m) {
      return el('li',{class:m.pagina==='novidades'?'aba-novidades':null},[
        el('a',{href:m.href,texto:m.texto,'aria-current':m.pagina===navAtual?'page':null})
      ]);
    });
    var sobre = botao('Sobre','abrir-sobre',['Sobre']);
    var ajuda = botao('Tour guiado','ajuda-topo',[I(doc,'circle-help',18)]);
    ajuda.setAttribute('data-tour','1');
    itens.push(el('li',{},[sobre]),el('li',{},[ajuda]));
    var menu = el('ul',{id:'menu-principal',class:'menu'},itens);
    var abrir = botao('Menu principal','abre-menu',[I(doc,'menu',22)]);
    abrir.setAttribute('aria-controls','menu-principal');
    var nav = el('nav',{'aria-label':'Principal'},[abrir,menu]);
    function expandir(v) {
      abrir.setAttribute('aria-expanded',String(v));
      menu.setAttribute('data-aberto',String(v));
    }
    expandir(false);
    abrir.addEventListener('click',function(){ expandir(abrir.getAttribute('aria-expanded')!=='true'); });
    function fecharMenu() {
      if (abrir.getAttribute('aria-expanded')==='true') {
        expandir(false);
        abrir.focus();
      }
    }
    var fechar = botao('Fechar','fechar-sobre',[I(doc,'x',19)]);
    var modal = el('dialog',{id:'sobre','aria-labelledby':'sobre-titulo'},[
      el('div',{class:'entre'},[el('h2',{id:'sobre-titulo',texto:'Sobre'}),fechar]),
      el('div',{class:'assinatura'},[I(doc,'check-check',32),'QA Lab'])
    ]);
    Rod.montar(doc,modal,cfg,versao);
    sobre.setAttribute('aria-haspopup','dialog');
    sobre.addEventListener('click',function(){ fecharMenu(); modal.showModal(); });
    fechar.addEventListener('click',function(){ modal.close(); });
    modal.addEventListener('click',function(ev){
      if (ev.target===modal) {
        var b=modal.getBoundingClientRect();
        if(ev.clientX<b.left || ev.clientX>b.right || ev.clientY<b.top || ev.clientY>b.bottom){modal.close();}
      }
    });
    var seletor = el('select',{id:'seletor-tema','aria-label':'Todos os temas'},opc.temas.map(function(t){
      return el('option',{value:t.id,texto:t.nome,selected:t.id===opc.temaAtual});
    }));
    var rapido = botao('Alternar tema claro e escuro','rapido',[]);
    function trocar(id) {
      var claro = id==='light-suave';
      rapido.textContent='';
      rapido.appendChild(I(doc,claro?'sun':'moon',15));
      rapido.appendChild(el('span',{texto:claro?'Claro':'Escuro'}));
      rapido.setAttribute('aria-pressed',String(claro));
      seletor.value=id;
    }
    trocar(opc.temaAtual);
    seletor.addEventListener('change',function(){ trocar(seletor.value); opc.aoTema(seletor.value); });
    rapido.addEventListener('click',function(){
      trocar(seletor.value==='light-suave'?'dark-saas':'light-suave');
      opc.aoTema(seletor.value);
    });
    var tema=el('div',{class:'tema'},[rapido,el('label',{class:'todos-temas',title:'Todos os temas'},[I(doc,'chevron-down',14),seletor])]);
    var nome = el('span',{class:'nome-faixa'});
    var total = el('span',{class:'mono'});
    var medidor = el('progress',{max:100,'aria-label':'Progresso até a próxima faixa'});
    var xp=el('a',{class:'xp-topo',href:'progresso.html'},[el('span',{},[nome,total]),medidor]);
    function atualizarXP(pontos, faixa) {
      nome.textContent=faixa.atual.nome+' · ';
      total.textContent=pontos+' XP';
      medidor.setAttribute('value',faixa.pct);
      xp.setAttribute('title',faixa.atual.nome+' · '+pontos+' XP');
    }
    var marca=el('a',{class:'marca',href:'index.html'},[I(doc,'check-check',27),'QA Lab']);
    var conta=el('div',{id:'conta'});
    ponto.appendChild(el('div',{class:'cabecalho-int'},[marca,nav,xp,tema,conta]));
    ponto.appendChild(modal);
    doc.addEventListener('keydown',function(e){ if(e.key==='Escape'){fecharMenu();} });
    doc.addEventListener('click',function(e){
      if(e.target && (!nav.contains(e.target) || ajuda.contains(e.target))){expandir(false);}
    });
    return {seletor:seletor,rapido:rapido,atualizarXP:atualizarXP,conta:conta,modal:modal,abrir:abrir};
  }

  var api = { MENU: MENU, montar: montar };
  if (node) { module.exports = api; } else { QA.cabecalho = api; }
})(typeof window !== 'undefined' ? window : globalThis);

(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('../nucleo/dom') : g.QA.dom;
  var PASSOS = [
    ['Trilhas','Conclua os testes dos módulos para liberar a próxima trilha.','como-funciona'],
    ['Matriz de questões','Selecione uma posição para navegar. A bandeira permite voltar para revisar.','matriz-questoes'],
    ['Do sintoma à solução','Busque um sintoma para encontrar a técnica de teste e seu laboratório.','atalhos-guias'],
    ['Laboratórios','Altere os valores e confira como os casos de teste são derivados.','resultado-lab'],
    ['Meu progresso','Veja sua faixa, os módulos aprovados e os certificados.','aula']
  ];
  function visto(store) { return !!store.ler('tour',0,function(v){return v===1 || v===true;}); }
  function intro(doc,ponto) {
    if (!ponto) { return; }
    ponto.appendChild(D.el(doc,'details',{class:'intro-bento',open:true},[
      D.el(doc,'summary',{texto:'Como funciona'}),
      D.el(doc,'p',{texto:'Leia as aulas, acompanhe as animações e faça os testes com nota mínima de 70%. As questões erradas voltam para revisão em 1, 3 e 7 dias.'})
    ]));
  }
  function ligar(doc,win,ponto,store,pagina) {
    var caixa=D.el(doc,'section',{class:'bento tour-painel',role:'region','aria-label':'Tour guiado',hidden:true,tabindex:'-1'});
    var origem=null;
    ponto.appendChild(caixa);
    function fechar() {
      store.gravar('tour',1);
      caixa.setAttribute('hidden','');
      if (origem && origem.focus) { origem.focus(); }
    }
    function mostrar(i) {
      var passo=PASSOS[i];
      var ancora=(i!==4 || pagina==='progresso') && doc.getElementById(passo[2]);
      (ancora || ponto).appendChild(caixa);
      caixa.textContent='';
      caixa.removeAttribute('hidden');
      caixa.appendChild(D.el(doc,'span',{class:'rotulo',texto:'Tour · '+(i+1)+' de 5'}));
      caixa.appendChild(D.el(doc,'h2',{texto:passo[0]}));
      caixa.appendChild(D.el(doc,'p',{texto:passo[1]}));
      if(i===1 && !ancora){
        var demo=D.el(doc,'div',{class:'tour-demo','aria-label':'Prévia da matriz'});
        for(var n=1;n<=5;n+=1){
          var b=D.el(doc,'button',{type:'button',texto:'0'+n,'aria-pressed':'false'});
          demo.appendChild(b);
          b.addEventListener('click',function(ev){
            Array.from(demo.children).forEach(function(item){item.setAttribute('aria-pressed',String(item===ev.currentTarget));});
          });
        }
        caixa.appendChild(demo);
      }
      var pular=D.el(doc,'button',{type:'button',class:'botao secundario',texto:'Pular tour'});
      var ir=D.el(doc,'button',{type:'button',class:'botao',texto:i===4?'Concluir':'Próximo →'});
      pular.addEventListener('click',fechar);
      ir.addEventListener('click',function(){if(i===4){fechar();}else{mostrar(i+1);}});
      caixa.appendChild(D.el(doc,'div',{class:'entre'},[pular,ir]));
      if (caixa.focus) { caixa.focus(); }
    }
    doc.addEventListener('click',function(ev){
      var b=ev.target && ev.target.closest && ev.target.closest('[data-tour]');
      if(b){origem=b; mostrar(Number(b.getAttribute('data-tour'))-1);}
    });
    doc.addEventListener('keydown',function(ev){if(ev.key==='Escape' && caixa.getAttribute('hidden')===null){fechar();}});
    if(pagina==='index' && !visto(store) && win.location.search===''){mostrar(0);}
    return caixa;
  }
  var api={ligar:ligar,intro:intro,visto:visto,PASSOS:PASSOS};
  if(node){module.exports=api;}else{g.QA.tourUi=api;}
})(typeof window !== 'undefined' ? window : globalThis);

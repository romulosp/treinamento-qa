'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {Doc,janela,storageFalso}=require('./fakedom');
const central=require('../js/ui/central-ui');
const S=require('../js/dados/armazenamento');
const sessao=require('../js/ui/sessao');
const loja=()=>S.criar({storage:storageFalso()});

test('central mostra histórico e controles em ambas as rotas',()=>{
  for(const nome of ['privacidade','novidades']){
    const doc=new Doc(nome);
    const painel=doc.ponto('central-dados');
    central.montar(doc,janela(doc,'file:'),loja());
    assert.match(painel.textContent,/Versão 0\.20\.0/);
    assert.match(painel.textContent,/0\.19\.0/);
    assert.match(painel.textContent,/Apagar meus dados/);
    assert.match(painel.textContent,/Modo local/);
  }
});

test('sessão conectada preserva o documento pai e navega por rotas internas',()=>{
  const doc=new Doc('index');
  const win=janela(doc,'https:');
  const eventos={}, visitados=[];
  win.parent=win;
  win.URL=URL;
  win.scrollY=125;
  win.Event=Event;
  win.dispatchEvent=e=>visitados.push(e.type);
  win.addEventListener=(k,fn)=>eventos[k]=fn;
  win.location.href='https://qa.example/index.html';
  win.location.origin='https://qa.example';
  win.history.pushState=(s,t,url)=>visitados.push(url);
  const create=doc.createElement.bind(doc);
  doc.createElement=t=>{
    const el=create(t);
    el.remove=()=>{doc.body.filhos=doc.body.filhos.filter(f=>f!==el);};
    el.focus=()=>{};
    return el;
  };
  doc.body.replaceChildren=()=>{doc.body.textContent='';};
  const conta=sessao.obter(win,loja(),{
    config:{clientId:'123-abc.apps.googleusercontent.com'},
    carregar:(d,w,cb)=>cb(null),
    entrar:(w,c,cb)=>cb(null,'fake'),
    sair:(w,t,cb)=>cb()
  });
  const link=doc.createElement('a');
  link.setAttribute('href','simulado.html');
  const click={target:link,preventDefault(){}};
  doc.disparar('click',click);
  assert.equal(visitados.length,0);
  conta.entrar();
  doc.disparar('click',click);
  assert.equal(doc.body.filhos[0].src,'https://qa.example/simulado.html');
  doc.body.filhos[0].disparar('load');
  const anterior=doc.body.filhos[0];
  anterior.contentWindow={scrollY:270};
  eventos.popstate();
  const volta=doc.body.filhos[0];
  const posicoes=[];
  volta.contentWindow={scrollY:0,scrollTo:(x,y)=>posicoes.push(y)};
  anterior.disparar('load');
  volta.disparar('load');
  assert.deepEqual(posicoes,[125]);
  win.history.state={entrada:1};
  eventos.popstate();
  doc.body.filhos[0].contentWindow=volta.contentWindow;
  doc.body.filhos[0].disparar('load');
  assert.deepEqual(posicoes,[125,270]);
  win.location.href+='#parte';
  eventos.popstate();
  doc.body.filhos[0].disparar('load');
  assert.deepEqual(posicoes,[125,270]);
  assert.equal(doc.body.filhos[0].src,win.location.href);
  conta.sair();
  assert.equal(conta.ler().conectado,false);
  link.setAttribute('href','../outro.html');
  assert.equal(sessao.destino(win,click),null);
});

'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Doc } = require('./fakedom');
const An = require('../js/ui/animacao-ui');
const Tour = require('../js/ui/tour-ui');
const Aula = require('../js/ui/aula-ui');
const F = require('./fixtures');
const S = require('../js/dados/armazenamento');

const ROTEIRO = 'Um detetive passa a lupa. O erro vira defeito! Ele vira falha visível? Sete cartas são viradas.';
const botao = (el, t) => el.achar((n) => n.tag === 'button' && n.textContent === t)[0];
const visiveis = (el) => el.porClasse('cena').filter((c) => !('hidden' in c.attrs));

function janelaFalsa() {
  const w = { fns: [], limpos: 0 };
  w.setInterval = (fn) => { w.fns.push(fn); return w.fns.length; };
  w.clearInterval = () => { w.limpos++; };
  return w;
}

test('cenas: uma por frase; vazio devolve nulo', () => {
  assert.strictEqual(An.cenas(ROTEIRO).length, 4);
  assert.deepStrictEqual(An.cenas(''), []);
  assert.strictEqual(An.montar(new Doc(), '', 't'), null);
});

test('animação: navegação manual mostra uma cena por vez e respeita os limites', () => {
  const a = An.montar(new Doc(), ROTEIRO, 'Módulo', janelaFalsa());
  assert.strictEqual(a.total, 4);
  assert.strictEqual(visiveis(a.el).length, 1);
  assert.match(a.el.textContent, /Cena 1 de 4/);
  botao(a.el, 'Próxima').disparar('click');
  assert.strictEqual(a.atual(), 1);
  botao(a.el, 'Anterior').disparar('click'); botao(a.el, 'Anterior').disparar('click');
  assert.strictEqual(a.atual(), 0);
  a.mostrar(99);
  assert.strictEqual(a.atual(), 3);
  assert.match(a.el.textContent, /Cena 4 de 4/);
  assert.match(a.el.attrs['aria-label'], /Módulo/);
  assert.match(An.montar(new Doc(), ROTEIRO).el.attrs['aria-label'], /resumo da aula/);
});

test('animação: reproduzir avança sozinho, pausa e termina na última cena', () => {
  const w = janelaFalsa();
  const a = An.montar(new Doc(), ROTEIRO, 'x', w);
  const tocar = botao(a.el, 'Reproduzir');
  tocar.disparar('click');
  assert.strictEqual(w.fns.length, 1);
  assert.strictEqual(tocar.textContent, 'Pausar');
  w.fns[0](); assert.strictEqual(a.atual(), 1);
  tocar.disparar('click');
  assert.strictEqual(tocar.textContent, 'Reproduzir');
  tocar.disparar('click');
  w.fns[1](); w.fns[1](); w.fns[1]();
  assert.strictEqual(a.atual(), 3);
  w.fns[1]();
  assert.strictEqual(tocar.textContent, 'Reproduzir');
  tocar.disparar('click');
  assert.strictEqual(a.atual(), 0);
  botao(a.el, 'Próxima').disparar('click');
  assert.ok(w.limpos >= 3);
});

test('aula mostra a animação quando há roteiro', () => {
  const doc = new Doc(); const ponto = doc.ponto('aula');
  Aula.modulo(doc, ponto, F.modulo('m1', { roteiro: ROTEIRO }));
  assert.strictEqual(ponto.porClasse('animacao').length, 1);
  const d2 = new Doc(); const p2 = d2.ponto('aula');
  Aula.modulo(d2, p2, F.modulo('m2'));
  assert.strictEqual(p2.porClasse('animacao').length, 0);
});

test('tour conclui, pula e registra a preferência anterior', () => {
  const st = S.criar({ storage: null });
  const doc = new Doc();
  const win = { location: { search: '' } };
  const caixa = Tour.ligar(doc,win,doc.ponto('principal'),st,'index');
  assert.match(caixa.textContent,/Tour · 1 de 5/);
  for(let i=0;i<4;i+=1){botao(caixa,'Próximo →').disparar('click');}
  botao(caixa,'Concluir').disparar('click');
  assert.equal(Tour.visto(st),true);
  assert.equal(Tour.ligar(doc,win,doc.ponto('volta'),st,'index').getAttribute('hidden'),'');
  doc.disparar('click',{target:{closest:()=>({getAttribute:()=> '2'})}});
  doc.disparar('keydown',{key:'Escape'});
  assert.equal(caixa.getAttribute('hidden'),'');
});

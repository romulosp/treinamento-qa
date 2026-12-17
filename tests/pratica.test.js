'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { Doc, janela } = require('./fakedom');
const S = require('../js/dados/armazenamento');
const F = require('./fixtures');
const C = require('../js/avaliacao/caderno');
const B = require('../js/avaliacao/banco');
const De = require('../js/avaliacao/desafio');
const DU = require('../js/ui/desafio-ui');
const CU = require('../js/ui/caderno-ui');
const agora = new Date(2026, 11, 16, 11).getTime();
function montar() {
  B.limpar();
  const doc = new Doc();
  const ponto = doc.ponto('aula');
  const itens = ['ctfl', 'att'].map(id => ({ ...F.trilha(id, [{ id: 1, modulos: ['m1'] }]), estado: 'liberado' }));
  const store = S.criar({ storage: null });
  return { doc, ponto, w: janela(doc), ctx: { itens, store, agora: () => agora, trilhas: itens }, store };
}
test('Caderno separa retorno de hoje, atraso e filas futuras e permite filtrar por trilha', () => {
  const { doc, ponto, w, ctx, store } = montar();
  C.registrarErros(store, 'ctfl', ['m1-q1'], agora - 2 * C.DIA);
  C.registrarErros(store, 'ctfl', ['m1-q2'], agora - C.DIA);
  C.registrarErros(store, 'att', ['m1-q1'], agora - C.DIA);
  C.registrarErros(store, 'att', ['m1-q2','m1-q3','m1-q4','m1-q5'], agora);
  for (let i = 3; i <= 5; i++) {
    for (let j = 0; j < i - 2; j++) C.responder(store, 'att', 'm1-q' + i, true, agora);
  }
  for (const t of ctx.itens) B.registrar(t.id, 'm1', F.bancoModulo('m1'), t.niveis[0].modulos[0]);
  CU.paginaCaderno(doc, w, ctx);
  assert.deepEqual(ponto.porClasse('cad-numero').map(n => n.textContent), ['3', '1', '1', '1']);
  assert.match(ponto.textContent, /1 dominadas/);
  assert.match(ponto.textContent, /Enunciado m1-q1/);
  const clicar = nome => ponto.porTag('button').find(n => n.textContent === nome).disparar('click');
  clicar('Como funciona'); clicar('Como funciona');
  clicar('Urgente');
  assert.equal(ponto.porClasse('cad-item').length, 1);
  assert.match(ponto.porTag('a')[0].attrs.href, /urgente=1/);
  clicar('Por trilha');
  const select = ponto.porTag('select')[0];
  select.value = 'att'; select.disparar('change');
  assert.equal(ponto.porClasse('cad-item').length, 1);
  assert.match(ponto.porTag('a')[0].attrs.href, /trilha=att/);
  clicar('Todos (3)');
  assert.equal(ponto.porClasse('cad-item').length, 3);
});
test('Caderno permite nova tentativa ao falhar a carga de enunciado', () => {
  const { doc, ponto, w, ctx, store } = montar();
  C.registrarErros(store, 'ctfl', ['m1-q1'], agora - C.DIA);
  CU.paginaCaderno(doc, w, ctx);
  doc.body.porTag('script')[0].onerror();
  ponto.porTag('button').find(n => n.textContent === 'Tentar novamente').disparar('click');
  assert.equal(doc.body.porTag('script').length, 2);
});
test('Desafio distingue um dia sem acertos de um dia sem atividade', () => {
  const { doc, ponto, w, ctx, store } = montar();
  De.registrar(store, 'ctfl', De.dia(agora), 0);
  De.registrar(store, 'ctfl', De.dia(agora - 6 * C.DIA), 5);
  De.registrar(store, 'ctfl', De.dia(agora - 7 * C.DIA), 5);
  DU.paginaDesafio(doc, w, ctx);
  assert.equal(ponto.porClasse('des-feito').length, 2);
  assert.match(ponto.textContent, /50%/);
  assert.match(ponto.textContent, /\+25 XP/);
  const select = ponto.porTag('select')[0];
  select.value = '1'; select.disparar('change');
  assert.equal(ponto.porClasse('des-feito').length, 0);
  assert.match(ponto.textContent, /0\/7/);
});

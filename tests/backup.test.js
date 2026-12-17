'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Doc, janela } = require('./fakedom');
const B = require('../js/dados/backup');
const DU = require('../js/ui/dados-ui');
const P = require('../js/ui/pagina');
const S = require('../js/dados/armazenamento');

const loja = () => S.criar({ storage: null });

test('gerar e ler: ida e volta com nome do arquivo', () => {
  const a = loja(); a.gravar('ctfl.nota.m1', 80, 100); a.gravar('xp', { etapas: {}, revisoes: 1 }, 200);
  const b = B.gerar(a, new Date(2026, 0, 5).getTime());
  assert.strictEqual(b.nome, 'backup-treinamento-2026-01-05.json');
  const r = B.ler(b.texto);
  assert.ok(r.ok);
  const c = loja();
  assert.strictEqual(B.restaurar(c, r.itens), 2);
  assert.strictEqual(c.ler('ctfl.nota.m1', null), 80);
  assert.strictEqual(B.restaurar(c, r.itens), 0);
});

test('ler recusa arquivo inválido sem gravar nada', () => {
  const ok = (o) => JSON.stringify(Object.assign({ app: 'qa', ver: 1, itens: {} }, o));
  assert.strictEqual(B.ler(5).motivo, 'tamanho');
  assert.strictEqual(B.ler('x'.repeat(1000001)).motivo, 'tamanho');
  assert.strictEqual(B.ler('{').motivo, 'ilegivel');
  assert.strictEqual(B.ler('null').motivo, 'formato');
  assert.strictEqual(B.ler(ok({ app: 'outro' })).motivo, 'formato');
  assert.strictEqual(B.ler(ok({ itens: [] })).motivo, 'formato');
  assert.strictEqual(B.ler(ok({ itens: { 'Chave Ruim': { v: 1, t: 1 } } })).motivo, 'item');
  assert.strictEqual(B.ler(ok({ itens: { a: { v: 1, t: -1 } } })).motivo, 'item');
  assert.strictEqual(B.ler(ok({ itens: { a: { t: 1 } } })).motivo, 'item');
  const muitos = {}; for (let i = 0; i < 501; i++) { muitos['k' + i] = { v: 1, t: 1 }; }
  assert.strictEqual(B.ler(ok({ itens: muitos })).motivo, 'tamanho');
});

function montar() {
  const doc = new Doc('privacidade');
  const criar = doc.createElement.bind(doc);
  let cliques = 0; let removidos = 0;
  doc.createElement = (t) => { const n = criar(t); if (t === 'a') { n.click = () => { cliques++; }; } return n; };
  doc.body.removeChild = () => { removidos++; };
  const ponto = doc.ponto('dados');
  const w = janela(doc, 'https:', '');
  const revogadas = [];
  w.Blob = function (partes, o) { this.partes = partes; this.tipo = o.type; };
  w.URL = { createObjectURL: () => 'blob:x', revokeObjectURL: (u) => revogadas.push(u) };
  w.FileReader = function () { this.readAsText = (f) => { if (f.erro) { this.onerror(); } else { this.result = f.texto; this.onload(); } }; };
  const st = loja();
  const c = DU.montar(doc, w, ponto, st, () => new Date(2026, 5, 1).getTime());
  return { doc, ponto, w, st, c, cliques: () => cliques, removidos: () => removidos, revogadas };
}
const msg = (m) => m.ponto.achar((n) => n.attrs.role === 'status')[0].textContent;

test('baixar gera arquivo e avisa', () => {
  const m = montar();
  m.c.baixar.disparar('click');
  assert.match(msg(m), /backup-treinamento-2026-06-01\.json/);
  assert.strictEqual(m.cliques(), 1); assert.strictEqual(m.removidos(), 1);
  assert.deepStrictEqual(m.revogadas, ['blob:x']);
});

test('restaurar: sem arquivo, com erro, inválido e válido', () => {
  const m = montar();
  m.c.arquivo.files = [];
  m.c.arquivo.disparar('change');
  assert.strictEqual(msg(m), '');
  m.c.arquivo.files = [{ erro: true }]; m.c.arquivo.disparar('change');
  assert.match(msg(m), /Não consegui ler/);
  m.c.arquivo.files = [{ texto: '{"app":"x"}' }]; m.c.arquivo.disparar('change');
  assert.match(msg(m), /não parece um backup/);
  const origem = loja(); origem.gravar('nome', 'Ana');
  m.c.arquivo.files = [{ texto: B.gerar(origem, 1).texto }]; m.c.arquivo.disparar('change');
  assert.match(msg(m), /1 item/);
  assert.strictEqual(m.st.ler('nome', ''), 'Ana');
});

test('apagar pede confirmação antes de apagar', () => {
  const m = montar();
  m.st.gravar('nome', 'Ana');
  m.c.apagar.disparar('click');
  assert.match(msg(m), /não tem volta/);
  assert.strictEqual(m.st.ler('nome', ''), 'Ana');
  m.c.apagar.disparar('click');
  assert.strictEqual(m.st.ler('nome', ''), '');
  assert.match(msg(m), /apagados/);
  assert.strictEqual(m.c.apagar.textContent, 'Apagar meus dados');
});

test('pagina.iniciar monta os controles na privacidade', () => {
  const doc = new Doc('privacidade'); doc.ponto('dados'); doc.ponto('cabecalho'); doc.ponto('rodape'); doc.ponto('conteudo');
  const w = janela(doc, 'https:', '');
  assert.strictEqual(P.iniciar(w, { store: loja() }).resultado, 'privacidade');
});

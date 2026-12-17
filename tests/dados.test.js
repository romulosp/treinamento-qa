'use strict';
const test = require('node:test');
const assert = require('node:assert');
const S = require('../js/dados/armazenamento');
const Sinc = require('../js/dados/sincronia');
const { Doc, janela, storageFalso } = require('./fakedom');

test('AC-05: grava, lê e isola trilhas', () => {
  const st = S.criar({ storage: storageFalso(), agora: () => 1000 });
  assert.ok(st.gravar('ctfl.nota.m01', 80));
  assert.ok(st.gravar('act.nota.m01', 50));
  assert.strictEqual(st.ler('ctfl.nota.m01', null), 80);
  assert.strictEqual(st.ler('act.nota.m01', null), 50);
  assert.strictEqual(st.carimbo('ctfl.nota.m01'), 1000);
  assert.strictEqual(st.ler('att.nota.m01', 'padrao'), 'padrao');
  assert.deepStrictEqual(st.chaves(), ['act.nota.m01', 'ctfl.nota.m01']);
  st.remover('act.nota.m01');
  assert.strictEqual(st.ler('act.nota.m01', null), null);
});

test('AC-05: localStorage indisponível funciona em memória', () => {
  const st = S.criar({ storage: null });
  assert.ok(st.gravar('global.tema', 'neon'));
  assert.strictEqual(st.ler('global.tema', null), 'neon');
  assert.ok(st.emMemoria());
  assert.ok(Object.keys(st.exportar()).includes('global.tema'));
  st.apagarTudo();
  assert.strictEqual(st.ler('global.tema', null), null);
});

test('AC-05: armazenamento cheio cai para memória sem erro', () => {
  const st = S.criar({ storage: storageFalso({ cheio: true }) });
  assert.ok(st.gravar('a.b', 1));
  assert.strictEqual(st.ler('a.b', null), 1);
  assert.ok(st.emMemoria());
});

test('AC-05: valor adulterado é descartado', () => {
  const f = storageFalso();
  const st = S.criar({ storage: f });
  f.setItem('qa.v1.a.b', '{"v":1,"t":"x"}');
  f.setItem('qa.v1.c.d', 'não é json');
  f.setItem('qa.v1.e.f', JSON.stringify({ v: 5, t: 1 }));
  f.setItem('qa.v1.g.h', 'x'.repeat(100001));
  assert.strictEqual(st.ler('a.b', 'pad'), 'pad');
  assert.strictEqual(st.ler('c.d', 'pad'), 'pad');
  assert.strictEqual(st.ler('g.h', 'pad'), 'pad');
  assert.strictEqual(st.ler('e.f', 'pad', (v) => v > 10), 'pad');
  assert.strictEqual(st.ler('e.f', 'pad', (v) => v < 10), 5);
  assert.strictEqual(st.carimbo('a.b'), null);
});

test('chaves inválidas e valores impossíveis são recusados', () => {
  const st = S.criar({ storage: storageFalso() });
  assert.strictEqual(st.gravar('../x', 1), false);
  assert.strictEqual(st.gravar('A', 1), false);
  assert.strictEqual(st.gravar('ok', undefined), false);
  assert.strictEqual(st.gravar('ok', 'x'.repeat(100001)), false);
  const circ = {}; circ.c = circ;
  assert.strictEqual(st.gravar('ok', circ), false);
  assert.strictEqual(st.ler('../x', 'p'), 'p');
  st.remover('../x');
  assert.strictEqual(S.chaveValida(5), false);
});

test('padrao devolve sempre a mesma instância', () => {
  assert.strictEqual(S.padrao(), S.padrao());
});

test('pacote: monta, lê e aplica só o mais recente', () => {
  const a = S.criar({ storage: null, agora: () => 500 });
  a.gravar('ctfl.nota.m01', 90);
  a.gravar('global.tema', 'neon', 100);
  const b = S.criar({ storage: null, agora: () => 1 });
  b.gravar('global.tema', 'dark-saas', 900);
  const p = Sinc.lerPacote(Sinc.montarPacote(a));
  assert.ok(p.ok);
  assert.strictEqual(Sinc.aplicar(b, p.itens), 1);
  assert.strictEqual(b.ler('ctfl.nota.m01', null), 90);
  assert.strictEqual(b.ler('global.tema', null), 'dark-saas');
});

test('AC-15: pacote adulterado é recusado sem gravar nada', () => {
  const enc = (o) => encodeURIComponent(JSON.stringify(o));
  const ruins = [
    'lixo', enc({ ver: 2, itens: {} }), enc({ ver: 1, itens: [] }), enc({ ver: 1 }),
    enc({ ver: 1, itens: { 'CHAVE RUIM': { v: 1, t: 1 } } }),
    enc({ ver: 1, itens: { ok: { v: 1, t: 'x' } } }),
    enc({ ver: 1, itens: { ok: { t: 1 } } }),
    enc({ ver: 1, itens: { ok: { v: 1, t: -5 } } })
  ];
  ruins.forEach((r) => assert.strictEqual(Sinc.lerPacote(r).ok, false, r));
  const muitos = {};
  for (let i = 0; i < 201; i++) { muitos['k' + i] = { v: 1, t: 1 }; }
  assert.strictEqual(Sinc.lerPacote(enc({ ver: 1, itens: muitos })).motivo, 'tamanho');
});

test('pacote grande demais não é montado', () => {
  const st = S.criar({ storage: null });
  st.gravar('x.y', 'a'.repeat(7000));
  assert.strictEqual(Sinc.montarPacote(st), '');
});

test('anexar só mexe em links internos .html', () => {
  assert.strictEqual(Sinc.anexar('novidades.html', 'P'), 'novidades.html?qa=P');
  assert.strictEqual(Sinc.anexar('index.html?trilha=act#x', 'P'), 'index.html?trilha=act&qa=P#x');
  assert.strictEqual(Sinc.anexar('index.html?qa=velho', 'P'), 'index.html?qa=P');
  assert.strictEqual(Sinc.anexar('https://x.com/a.html', 'P'), 'https://x.com/a.html');
  assert.strictEqual(Sinc.anexar('#topo', 'P'), '#topo');
  assert.strictEqual(Sinc.anexar('novidades.html', ''), 'novidades.html');
});

test('iniciar: file:// aplica e limpa o endereço', () => {
  const origem = S.criar({ storage: null }); origem.gravar('global.tema', 'neon', 50);
  const destino = S.criar({ storage: null });
  const w = janela(new Doc(), 'file:', '?trilha=act&qa=' + Sinc.montarPacote(origem));
  const r = Sinc.iniciar(w, destino);
  assert.strictEqual(r.aplicados, 1);
  assert.strictEqual(destino.ler('global.tema', null), 'neon');
  assert.deepStrictEqual(w.historico, ['/index.html?trilha=act']);
});

test('iniciar: https ignora o pacote e remove do endereço', () => {
  const origem = S.criar({ storage: null }); origem.gravar('global.tema', 'neon', 50);
  const destino = S.criar({ storage: null });
  const w = janela(new Doc(), 'https:', '?qa=' + Sinc.montarPacote(origem));
  const r = Sinc.iniciar(w, destino);
  assert.strictEqual(r.aplicados, 0);
  assert.strictEqual(destino.ler('global.tema', null), null);
  assert.deepStrictEqual(w.historico, ['/index.html']);
});

test('iniciar: pacote inválido em file:// é recusado; sem pacote nada muda', () => {
  const destino = S.criar({ storage: null });
  const w = janela(new Doc(), 'file:', '?qa=lixo', '#a');
  assert.strictEqual(Sinc.iniciar(w, destino).recusado, true);
  assert.deepStrictEqual(destino.chaves(), []);
  assert.strictEqual(w.historico[0], '/index.html#a');
  const w2 = janela(new Doc(), 'file:', '?trilha=act');
  assert.deepStrictEqual(Sinc.iniciar(w2, destino), { aplicados: 0, recusado: false });
  const w3 = janela(new Doc(), 'file:', '?qa=lixo'); w3.history = null;
  assert.strictEqual(Sinc.iniciar(w3, destino).recusado, true);
});

test('ligarLinks leva o pacote no clique, só em file://', () => {
  const st = S.criar({ storage: null }); st.gravar('global.tema', 'neon', 5);
  const doc = new Doc(); const w = janela(doc, 'file:');
  Sinc.ligarLinks(doc, w, st);
  const a = doc.createElement('a'); a.setAttribute('href', 'novidades.html');
  const span = doc.createElement('span'); a.appendChild(span);
  doc.disparar('click', { target: span });
  assert.ok(a.getAttribute('href').startsWith('novidades.html?qa='));
  doc.disparar('click', { target: doc.createElement('div') });
  doc.disparar('click', {});
  const b = doc.createElement('a'); b.setAttribute('href', 'https://x.com');
  doc.disparar('click', { target: b });
  assert.strictEqual(b.getAttribute('href'), 'https://x.com');
  const doc2 = new Doc(); Sinc.ligarLinks(doc2, janela(doc2, 'https:'), st);
  assert.deepStrictEqual(doc2.ouvintes, {});
});

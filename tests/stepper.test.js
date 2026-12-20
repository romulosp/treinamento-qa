'use strict';
// Change 00024: passos (stepper) em pontos da aula e conceitos em cartões que viram.
const test = require('node:test');
const assert = require('node:assert');
const { Doc } = require('./fakedom');
const F = require('./fixtures');
const M = require('../js/trilhas/modelo');
const S = require('../js/ui/stepper-ui');
const Aula = require('../js/ui/aula-ui');
const m00 = require('../js/conteudo/ctfl/aula-m00');

const DEF = { titulo: 'Roteiro', passos: [{ titulo: 'Um', texto: 'primeiro' }, { titulo: 'Dois', texto: 'segundo' }, { titulo: 'Três', texto: 'terceiro' }] };
const vis = (r) => r.el.porClasse('stepper-painel').map((p) => (p.getAttribute('hidden') === null ? 'sim' : 'nao'));
const estados = (r) => r.el.porClasse('stepper-item').map((li) => li.attrs['data-estado']);

test('RF-12 / AC-12: o cartão começa no passo 1 e mostra um passo por vez', () => {
  const doc = new Doc();
  const c = S.cartao(doc, DEF);
  assert.strictEqual(c.el.tag, 'aside');
  assert.strictEqual(c.el.attrs['aria-label'], 'Roteiro');
  assert.strictEqual(c.stepper.atual(), 0);
  assert.deepStrictEqual(vis(c), ['sim', 'nao', 'nao']);
  assert.deepStrictEqual(estados(c), ['atual', 'futuro', 'futuro']);
  assert.strictEqual(c.el.porClasse('stepper-passo')[0].attrs['aria-current'], 'step');
  assert.ok('disabled' in c.el.porClasse('stepper-voltar')[0].attrs);
  assert.ok('hidden' in c.el.porClasse('stepper-recomecar')[0].attrs);
  assert.strictEqual(c.el.porClasse('stepper-conta')[0].textContent, 'Passo 1 de 3');
  assert.strictEqual(c.el.porClasse('stepper-barra')[0].attrs.style, 'width:0%');
  assert.match(c.el.porClasse('stepper-painel')[1].textContent, /Passo 2Dois/);
});

test('RF-12 / AC-12: Próximo, Voltar, clique no trilho e Recomeçar', () => {
  const doc = new Doc();
  const c = S.cartao(doc, DEF); const el = c.el;
  const prox = el.porClasse('stepper-proximo')[0]; const volt = el.porClasse('stepper-voltar')[0];
  const rec = el.porClasse('stepper-recomecar')[0];
  const h = el.porClasse('stepper-titulo-passo')[1]; h.focus = (o) => { h.focado = o; };
  prox.disparar('click');
  assert.strictEqual(c.stepper.atual(), 1);
  assert.deepStrictEqual(estados(c), ['feito', 'atual', 'futuro']);
  assert.deepStrictEqual(h.focado, { preventScroll: true });
  assert.strictEqual(h.attrs.tabindex, '-1');
  assert.ok(!('disabled' in volt.attrs));
  prox.disparar('click');
  assert.ok('hidden' in prox.attrs);
  assert.ok(!('hidden' in rec.attrs));
  assert.strictEqual(el.porClasse('stepper-barra')[0].attrs.style, 'width:100%');
  prox.disparar('click');
  assert.strictEqual(c.stepper.atual(), 2, 'não passa do último');
  volt.disparar('click');
  assert.strictEqual(c.stepper.atual(), 1);
  el.porClasse('stepper-passo')[2].disparar('click');
  rec.disparar('click');
  assert.strictEqual(c.stepper.atual(), 0);
  assert.strictEqual(c.stepper.ir(0), false);
  assert.strictEqual(c.stepper.ir(9), false);
  const um = S.montar(doc, [{ titulo: 'Só', el: doc.createElement('div') }]);
  assert.strictEqual(um.el.porClasse('stepper-barra')[0].attrs.style, 'width:100%');
  assert.strictEqual(um.el.porClasse('stepper-trilho')[0].attrs['aria-label'], 'Passos');
});

test('RF-13: cartões que viram mostram a analogia no verso', () => {
  const doc = new Doc();
  const ul = S.cartoesVirar(doc, [{ termo: 'Syllabus', oque: 'O roteiro.', analogia: 'O edital.' }]);
  const b = ul.porClasse('virar')[0];
  assert.strictEqual(b.tag, 'button');
  assert.strictEqual(b.attrs['aria-pressed'], 'false');
  assert.match(ul.porClasse('virar-frente')[0].textContent, /SyllabusO roteiro\./);
  assert.match(ul.porClasse('virar-verso')[0].textContent, /O edital\./);
  b.disparar('click');
  assert.strictEqual(b.attrs['aria-pressed'], 'true');
  b.disparar('click');
  assert.strictEqual(b.attrs['aria-pressed'], 'false');
});

test('RF-14 / AC-14: validação e piloto só no m00 do CTFL', () => {
  [DEF, { titulo: 'x', passos: DEF.passos.slice(0, 2) }].forEach((d) => assert.ok(M.passosOk(d)));
  const ruins = [null, [], { titulo: 'x' }, { titulo: '<b>', passos: DEF.passos }, { titulo: 'x', passos: DEF.passos.slice(0, 1) },
    { titulo: 'x', passos: Array(9).fill(DEF.passos[0]) }, { titulo: 'x', passos: [DEF.passos[0], { titulo: 'a' }] },
    { titulo: 'x', passos: [DEF.passos[0], { titulo: 'a', texto: 'b', extra: 1 }] }, { titulo: 'x', passos: DEF.passos, extra: 1 }, { titulo: 'x', passos: [null, DEF.passos[0]] }];
  ruins.forEach((d) => assert.strictEqual(M.passosOk(d), false, JSON.stringify(d)));
  assert.ok(M.validarModulo(F.modulo('m1', { passos: { analogia: DEF } })).ok);
  assert.match(M.validarModulo(F.modulo('m1', { passos: { revisao: DEF } })).problemas.join(), /inexistente "revisao"/);
  assert.match(M.validarModulo(F.modulo('m1', { passos: { nada: DEF } })).problemas.join(), /inexistente "nada"/);
  assert.match(M.validarModulo(F.modulo('m1', { passos: { analogia: ruins[2] } })).problemas.join(), /inválidos/);
  assert.match(M.validarModulo(F.modulo('m1', { passos: [DEF] })).problemas.join(), /Passos inválidos/);
  assert.match(M.validarModulo(F.modulo('m1', { conceitosVirar: true })).problemas.join(), /conceitosVirar só vale/);
  assert.ok(M.validarModulo(Object.assign(F.intro('i1'), { conceitosVirar: true })).ok);
  assert.match(M.validarModulo(Object.assign(F.intro('i1'), { conceitosVirar: 'sim' })).problemas.join(), /conceitosVirar só vale/);

  const m = m00.modulo;
  assert.ok(m00.resultado.ok);
  assert.strictEqual(m.passos.analogia.passos.length, 8);
  assert.strictEqual(m.passos.conceitos.passos.length, 5);
  const doc = new Doc(); const ponto = doc.createElement('div');
  Aula.modulo(doc, ponto, m);
  assert.strictEqual(ponto.porClasse('stepper-cartao').length, 2);
  assert.strictEqual(ponto.porClasse('virar').length, m.conceitos.length);
  assert.strictEqual(ponto.porTag('table').length, 0, 'a tabela de conceitos virou cartões');
  ['analogia', 'conceitos', 'ideias'].forEach((k) => {
    const sec = ponto.achar((n) => n.attrs.id === 'm00-' + k)[0];
    assert.strictEqual(sec.porClasse('confira').length, 1, 'checagem no fim de ' + k);
  });
  const outro = doc.createElement('div');
  Aula.modulo(doc, outro, F.modulo('m1'));
  assert.strictEqual(outro.porClasse('stepper-cartao').length + outro.porClasse('virar').length, 0, 'INV-03');
  const intro = doc.createElement('div');
  Aula.modulo(doc, intro, F.intro('i2'));
  assert.strictEqual(intro.porTag('table').length, 1, 'intro sem conceitosVirar mantém a tabela');
});

test('RF-15 / AC-15: revisão em passos, um cartão por vez (todas as aulas; aqui o m00)', () => {
  const m = m00.modulo;
  const doc = new Doc(); const ponto = doc.createElement('div');
  Aula.modulo(doc, ponto, m);
  const sec = ponto.achar((n) => n.attrs.id === 'm00-revisao')[0];
  const st = sec.porClasse('stepper')[0];
  assert.ok(/\blongo\b/.test(st.attrs.class));
  assert.strictEqual(st.porClasse('stepper-passo').length, m.revisao.length);
  const cards = st.porClasse('cartao-revisao');
  assert.strictEqual(cards.length, m.revisao.length);
  assert.strictEqual(st.porClasse('revisao-passo').filter((p) => !('hidden' in p.attrs)).length, 1);
  assert.strictEqual(sec.porClasse('abrir-todas').length, 0);
  assert.ok(cards.every((c) => 'open' in c.attrs), 'cartões já abertos');
  assert.match(sec.textContent, /confira logo abaixo/);
  const s = cards[1].porTag('summary')[0]; s.focus = () => { s.focado = true; };
  st.porClasse('stepper-proximo')[0].disparar('click');
  assert.ok(s.focado);
  assert.ok(!('hidden' in st.porClasse('revisao-passo')[1].attrs));
});

test('RF-15: trilho que rola mantém o passo atual à vista', () => {
  const doc = new Doc();
  const ps = Array.from({ length: 10 }, (_, i) => ({ titulo: 'c' + i, el: doc.createElement('div') }));
  const r = S.montar(doc, ps);
  const trilho = r.el.porClasse('stepper-trilho')[0];
  trilho.clientWidth = 200;
  r.el.porClasse('stepper-item').forEach((li, i) => { li.offsetLeft = i * 40; });
  r.ir(6);
  assert.strictEqual(trilho.scrollLeft, 140);
});

test('RF-15: todas as aulas de todas as trilhas mostram a revisão em passos', () => {
  const fs = require('node:fs'); const path = require('node:path');
  let modulos = 0;
  ['ctfl', 'act', 'att', 'genai'].forEach((t) => {
    const dir = path.join(__dirname, '../js/conteudo', t);
    fs.readdirSync(dir).filter((f) => /^aula-.*\.js$/.test(f)).forEach((f) => {
      const m = require(path.join(dir, f)).modulo;
      if (!Array.isArray(m.revisao) || !m.revisao.length) { return; }
      const doc = new Doc(); const ponto = doc.createElement('div');
      Aula.modulo(doc, ponto, m);
      const sec = ponto.achar((n) => n.attrs.id === m.id + '-revisao')[0];
      assert.strictEqual(sec.porClasse('revisao-passo').length, m.revisao.length, t + ' ' + m.id);
      assert.strictEqual(sec.porClasse('abrir-todas').length, 0);
      modulos++;
    });
  });
  assert.ok(modulos >= 38, 'módulos com revisão: ' + modulos);
});

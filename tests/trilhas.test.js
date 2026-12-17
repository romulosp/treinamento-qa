'use strict';
const test = require('node:test');
const assert = require('node:assert');
const C = require('../js/trilhas/catalogo');
const E = require('../js/trilhas/estado');

function com(modulos) {
  return C.TRILHAS.map((t) => Object.assign({}, t, { previstos: modulos.length, modulos: modulos.map((id) => ({ id })) }));
}
const estados = (r) => r.map((x) => x.estado);

test('catálogo: quatro trilhas na ordem obrigatória', () => {
  assert.deepStrictEqual(C.ids(), ['ctfl', 'act', 'att', 'genai']);
  assert.deepStrictEqual(C.ids(com([])), ['ctfl', 'act', 'att', 'genai']);
});

test('AC-09: catálogo real sem módulos: CTFL em breve, demais bloqueadas com motivo', () => {
  const r = E.calcular(C.TRILHAS, {});
  assert.deepStrictEqual(estados(r), ['embreve', 'bloqueado', 'bloqueado', 'bloqueado']);
  assert.match(r[1].motivo, /Conclua a trilha CTFL 4\.0 antes/);
  assert.strictEqual(r[0].icone, '◷');
  assert.strictEqual(r[1].icone, '🔒');
});

test('AC-09: com módulos e sem notas, só a CTFL está liberada', () => {
  const r = E.calcular(com(['m1', 'm2']), {});
  assert.deepStrictEqual(estados(r), ['liberado', 'bloqueado', 'bloqueado', 'bloqueado']);
  assert.strictEqual(r[0].texto, 'Liberado');
  assert.strictEqual(E.atual(r), 'ctfl');
});

test('AC-09: nota abaixo de 70 não conclui; 70 conclui e libera a próxima', () => {
  const t = com(['m1', 'm2']);
  let r = E.calcular(t, { ctfl: { m1: 100, m2: 69 } });
  assert.strictEqual(r[0].estado, 'liberado');
  r = E.calcular(t, { ctfl: { m1: 100, m2: 70 } });
  assert.deepStrictEqual(estados(r), ['concluido', 'liberado', 'bloqueado', 'bloqueado']);
  assert.strictEqual(r[0].icone, '✔');
  assert.strictEqual(E.atual(r), 'act');
});

test('conclusão pode ser total; atual vira null', () => {
  const t = com(['m1']);
  const notas = {}; C.ids().forEach((id) => { notas[id] = { m1: 90 }; });
  const r = E.calcular(t, notas);
  assert.deepStrictEqual(estados(r), ['concluido', 'concluido', 'concluido', 'concluido']);
  assert.strictEqual(E.atual(r), null);
});

test('trilha anterior em breve bloqueia as seguintes; notas inválidas não contam', () => {
  const t = com(['m1']); t[0].modulos = [];
  assert.deepStrictEqual(estados(E.calcular(t, {})), ['embreve', 'bloqueado', 'bloqueado', 'bloqueado']);
  const r = E.calcular(com(['m1']), { ctfl: { m1: 'cem' } });
  assert.strictEqual(r[0].estado, 'liberado');
});

test('o estado é calculado e nunca gravado: entrada não muda', () => {
  const t = com(['m1']); const copia = JSON.stringify(t);
  E.calcular(t, {});
  assert.strictEqual(JSON.stringify(t), copia);
});

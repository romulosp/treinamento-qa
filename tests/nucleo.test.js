'use strict';
const test = require('node:test');
const assert = require('node:assert');
const A = require('../js/nucleo/aleatorio');
const U = require('../js/nucleo/url');
const D = require('../js/nucleo/dom');
const E = require('../js/nucleo/eventos');
const N = require('../js/nucleo/eventos-nomes');
const QA = require('../js/nucleo/qa');
const { Doc } = require('./fakedom');

test('AC-04: mesma semente gera a mesma sequência', () => {
  const a = A.criar(42); const b = A.criar(42); const c = A.criar(43);
  const sa = Array.from({ length: 100 }, a); const sb = Array.from({ length: 100 }, b);
  const sc = Array.from({ length: 100 }, c);
  assert.deepStrictEqual(sa, sb);
  assert.notDeepStrictEqual(sa, sc);
  assert.ok(sa.every((x) => x >= 0 && x < 1));
});

test('inteiro, embaralhar e hash são determinísticos', () => {
  const r = A.criar(7);
  const n = A.inteiro(r, 3, 5);
  assert.ok(n >= 3 && n <= 5);
  const lista = [1, 2, 3, 4, 5, 6];
  const e1 = A.embaralhar(A.criar(1), lista); const e2 = A.embaralhar(A.criar(1), lista);
  assert.deepStrictEqual(e1, e2);
  assert.deepStrictEqual([...e1].sort(), lista);
  assert.deepStrictEqual(lista, [1, 2, 3, 4, 5, 6]);
  assert.strictEqual(A.hash('abc'), A.hash('abc'));
  assert.notStrictEqual(A.hash('abc'), A.hash('abd'));
});

test('AC-06: leitor de URL rejeita valores inválidos', () => {
  assert.strictEqual(U.inteiro('abc', 0, 8), null);
  assert.strictEqual(U.inteiro('-1', 0, 8), null);
  assert.strictEqual(U.inteiro('999', 0, 8), null);
  assert.strictEqual(U.inteiro('3', 0, 8), 3);
  assert.strictEqual(U.inteiro(undefined, 0, 8), null);
  assert.strictEqual(U.opcao('xyz', ['ctfl', 'act']), null);
  assert.strictEqual(U.opcao('act', ['ctfl', 'act']), 'act');
  assert.strictEqual(U.opcao(3, ['ctfl']), null);
});

test('parse, ler e remover parâmetros', () => {
  assert.deepStrictEqual(U.parse(''), {});
  assert.deepStrictEqual(U.parse('?a=1&b=x%20y&c'), { a: '1', b: 'x y', c: '' });
  assert.deepStrictEqual(U.parse('?a=1&a=2&&%E0%A4%A=3'), { a: '1' });
  assert.strictEqual(U.ler('?trilha=act', 'trilha'), 'act');
  assert.strictEqual(U.ler('?trilha=act', 'constructor'), null);
  assert.strictEqual(U.remover('?qa=1&trilha=act', 'qa'), '?trilha=act');
  assert.strictEqual(U.remover('?qa=1', 'qa'), '');
});

test('AC-07: texto perigoso entra como texto e o nome é limpo', () => {
  const doc = new Doc();
  const e = D.el(doc, 'p', { texto: '<script>alert(1)</script>', onclick: 'x()', href: 'javascript:alert(1)' },
    ['<img onerror=x>', null]);
  assert.strictEqual(e.textContent, '<script>alert(1)</script><img onerror=x>');
  assert.strictEqual(e.getAttribute('onclick'), null);
  assert.strictEqual(e.getAttribute('href'), null);
  const a = D.el(doc, 'a', { href: 'x.html', 'aria-hidden': true, vazio: false, nulo: null });
  assert.strictEqual(a.getAttribute('href'), 'x.html');
  assert.strictEqual(a.getAttribute('aria-hidden'), '');
  assert.strictEqual(D.limparNome('<b>Ana</b>\u0007'.padEnd(90, 'x')).length, 60);
  assert.strictEqual(D.limparNome('<b>Ana</b>'), 'bAna/b');
  assert.strictEqual(D.limparNome(null), '');
});

test('AC-08: ouvinte com erro não impede os demais', () => {
  const erros = [];
  const bus = E.criar((e, nome) => erros.push(nome));
  const vistos = [];
  bus.on('x', () => { throw new Error('falha'); });
  bus.on('x', (d) => vistos.push(d));
  assert.strictEqual(bus.emit('x', 1), 2);
  assert.deepStrictEqual(vistos, [1]);
  assert.deepStrictEqual(erros, ['x']);
  assert.strictEqual(bus.emit('sem-ouvinte'), 0);
});

test('off e retorno de on removem o ouvinte', () => {
  const bus = E.criar();
  let n = 0;
  const f = () => { n++; };
  const parar = bus.on('y', f);
  bus.emit('y'); parar(); bus.emit('y');
  bus.on('y', f); bus.off('y', f); bus.emit('y');
  assert.strictEqual(n, 1);
});

test('erro de ouvinte sem manipulador vai para o console', () => {
  const orig = console.error; let visto = 0;
  console.error = () => { visto++; };
  try {
    const bus = E.criar();
    bus.on('z', () => { throw new Error('x'); });
    bus.emit('z');
  } finally { console.error = orig; }
  assert.strictEqual(visto, 1);
});

test('nomes de eventos e namespace', () => {
  assert.strictEqual(N.TEMA_ALTERADO, 'tema:alterado');
  assert.strictEqual(N.NIVEL_CONCLUIDO, 'nivel:concluido');
  assert.strictEqual(QA.PREFIXO, 'qa.v1.');
  assert.ok(E.global.emit);
});

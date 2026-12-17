'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const css = fs.readFileSync(path.join(__dirname, '..', 'css', 'temas.css'), 'utf8');

function temas() {
  const out = {};
  const re = /\[data-tema="([a-z-]+)"\]\s*\{([^}]*)\}/g;
  let m;
  while ((m = re.exec(css))) {
    const vars = {};
    for (const v of m[2].matchAll(/--([a-z-]+):\s*(#[0-9a-fA-F]{6})\b/g)) { vars[v[1]] = v[2]; }
    out[m[1]] = vars;
  }
  return out;
}

function lum(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function razao(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

const ESPERADOS = ['dark-saas', 'light-suave', 'dark-glass', 'dark-blueprint', 'neon'];

test('os cinco temas existem', () => {
  assert.deepStrictEqual(Object.keys(temas()).sort(), [...ESPERADOS].sort());
});

test('AC-13: contraste AA em cada tema (4,5 para texto, 3 para componentes)', () => {
  const t = temas();
  ESPERADOS.forEach((id) => {
    const v = t[id];
    const texto = [['texto', 'fundo'], ['texto', 'superficie'], ['texto-suave', 'fundo'],
      ['texto-suave', 'superficie'], ['acento-texto', 'acento'], ['acento', 'fundo'], ['acento', 'superficie']];
    texto.forEach(([a, b]) => {
      assert.ok(razao(v[a], v[b]) >= 4.5, `${id}: ${a} sobre ${b} = ${razao(v[a], v[b]).toFixed(2)}`);
    });
    [['borda', 'fundo'], ['borda', 'superficie']].forEach(([a, b]) => {
      assert.ok(razao(v[a], v[b]) >= 3, `${id}: ${a} sobre ${b} = ${razao(v[a], v[b]).toFixed(2)}`);
    });
  });
});

test('o tema padrão do :root é o dark-saas', () => {
  assert.match(css, /:root,\s*\n\[data-tema="dark-saas"\]/);
});

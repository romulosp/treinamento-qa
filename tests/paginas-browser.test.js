'use strict';
// Carrega cada página como o navegador faz: só os scripts listados no HTML, na ordem, sem require.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { Doc, janela } = require('./fakedom');

const RAIZ = path.join(__dirname, '..');
const PAGINAS = fs.readdirSync(RAIZ).filter((f) => f.endsWith('.html'));

function abrir(pagina, search) {
  const html = fs.readFileSync(path.join(RAIZ, pagina), 'utf8');
  const srcs = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  const doc = new Doc();
  doc.body.setAttribute('data-pagina', /data-pagina="([^"]+)"/.exec(html)[1]);
  ['cabecalho', 'rodape', 'conteudo', 'aula', 'catalogo', 'central-dados', 'como-funciona'].forEach((i) => { if (html.includes('id="' + i + '"')) { doc.ponto(i); } });
  const win = janela(doc, 'file:', search || '');
  win.setInterval = () => 1; win.clearInterval = () => {};
  const ctx = vm.createContext(win);
  ctx.window = ctx; ctx.globalThis = ctx;
  const prontos = [];
  doc.addEventListener = (n, fn) => { if (n === 'DOMContentLoaded') { prontos.push(fn); } };
  const erros = [];
  srcs.forEach((s) => {
    try { vm.runInContext(fs.readFileSync(path.join(RAIZ, s), 'utf8'), ctx, { filename: s }); } catch (e) { erros.push(s + ': ' + e.message); }
  });
  prontos.forEach((fn) => { try { fn(); } catch (e) { erros.push('iniciar: ' + e.message); } });
  return { erros, doc, texto: (doc.getElementById('aula') || doc.getElementById('catalogo') || { textContent: '' }).textContent };
}

test('toda página carrega sozinha, sem erro, só com os scripts do seu HTML', () => {
  PAGINAS.forEach((p) => { const r = abrir(p); assert.deepStrictEqual(r.erros, [], p); });
});

test('as páginas de prática mostram conteúdo de verdade', () => {
  const esperado = { 'desafio.html': /Desafio do dia/, 'guias.html': /Do sintoma à solução/, 'laboratorio.html': /Laboratórios/,
    'simulado.html': /Simulados no formato/, 'caderno.html': /Caderno de erros/, 'progresso.html': /XP/ };
  Object.keys(esperado).forEach((p) => assert.match(abrir(p).texto, esperado[p], p));
  assert.match(abrir('laboratorio.html', '?trilha=ctfl').texto, /Partição de equivalência/);
  assert.match(abrir('quiz.html', '?trilha=ctfl').texto, /Simulado completo/);
  const n0 = abrir('nivel.html', '?trilha=ctfl&n=0').texto;
  assert.match(n0, /Conclua a leitura do nível 0/);
  assert.doesNotMatch(n0, /Teste para concluir o nível 0/);
});

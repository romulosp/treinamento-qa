'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const RAIZ = path.join(__dirname, '..');
function listar(dir, ext) {
  const out = [];
  for (const e of fs.readdirSync(path.join(RAIZ, dir), { withFileTypes: true })) {
    const rel = path.posix.join(dir, e.name);
    if (e.isDirectory()) { out.push(...listar(rel, ext)); } else if (e.name.endsWith(ext)) { out.push(rel); }
  }
  return out;
}
const ler = (rel) => fs.readFileSync(path.join(RAIZ, rel), 'utf8');
const js = listar('js', '.js');
const css = listar('css', '.css');
const html = fs.readdirSync(RAIZ).filter((f) => f.endsWith('.html'));

test('AC-02: nenhum arquivo de js/ ou css/ passa de 300 linhas', () => {
  [...js, ...css, ...listar('tests', '.js')].forEach((f) => {
    const n = ler(f).split('\n').length;
    assert.ok(n <= 300, `${f} tem ${n} linhas`);
  });
});

test('AC-02: js/ não usa termos proibidos', () => {
  const proibidos = [/\bimport\s+[\w{*]/, /\bimport\s*[{*(]/, /\bexport\s+(default|const|function|\{)/, /\bfetch\s*\(/, /XMLHttpRequest/,
    /\beval\s*\(/, /new\s+Function/, /innerHTML/, /outerHTML/, /insertAdjacentHTML/, /document\.write/,
    /Math\.random/, /WebSocket/, /sendBeacon/];
  js.forEach((f) => {
    const t = ler(f);
    if (f === 'js/nuvem/google.js') { return; } // único módulo com rede, coberto pelos testes de nuvem
    proibidos.forEach((re) => assert.ok(!re.test(t), `${f} contém ${re}`));
  });
});

test('só o módulo de armazenamento acessa localStorage', () => {
  js.filter((f) => f !== 'js/dados/armazenamento.js').forEach((f) => {
    assert.ok(!/localStorage|sessionStorage|indexedDB|document\.cookie/.test(ler(f)), f);
  });
});

test('js/nuvem/google.js é o único com rede e só fala com o Google', () => {
  const comRede = js.filter((f) => /https?:\/\/|\bfetch\s*\(/.test(ler(f)));
  assert.deepStrictEqual(comRede, ['js/nuvem/google.js']);
  const urls = ler('js/nuvem/google.js').match(/https:\/\/[a-z.]+/g);
  assert.deepStrictEqual([...new Set(urls)].sort(), ['https://accounts.google.com', 'https://www.googleapis.com']);
});

test('nenhuma URL externa em js, css e html', () => {
  [...js, ...css, ...html].filter((f) => f !== 'js/nuvem/google.js').forEach((f) => {
    assert.ok(!/https?:\/\//i.test(ler(f)), `${f} contém URL externa`);
  });
});

test('links e recursos usam caminhos relativos (file:// e GitHub Pages)', () => {
  const absoluto = /file:\/\/\/|\b[A-Za-z]:[\\/][^\s'"]*|(?:href|src)\s*[=:]\s*["']\/(?!\/)|url\(\s*["']?\//;
  [...js, ...css, ...html].forEach((f) => assert.ok(!absoluto.test(ler(f)), `${f} contém caminho absoluto`));
  const cfg = require('../js/config/rodape-config');
  [cfg.licencaUrl, cfg.pixQr].forEach((u) => assert.ok(!/^(\/|[a-z]+:)/i.test(u), u));
});

test('AC-03: cada arquivo de js/ carrega no Node e exporta sua API', () => {
  js.forEach((f) => {
    const api = require(path.join(RAIZ, f));
    assert.ok(api && (typeof api === 'object' || typeof api === 'function'), f);
    assert.ok(/module\.exports/.test(ler(f)), `${f} sem UMD`);
  });
});

test('páginas: scripts clássicos existentes, sem módulos, com marcos e link de pular', () => {
  assert.deepStrictEqual(html.sort(), ['caderno.html', 'certificado.html', 'creditos.html', 'desafio.html', 'guias.html', 'index.html', 'laboratorio.html', 'nivel.html', 'novidades.html', 'privacidade.html', 'progresso.html', 'quiz.html', 'simulado.html', 'trilha.html']);
  html.forEach((f) => {
    const t = ler(f);
    assert.ok(!/type\s*=\s*["']module/.test(t), f);
    assert.ok(/<header id="cabecalho"/.test(t) && /<main id="conteudo"/.test(t) && /<footer id="rodape"/.test(t), f);
    assert.ok(/class="pular" href="#conteudo"/.test(t), f);
    assert.ok(/<html lang="pt-BR"/.test(t), f);
    const srcs = [...t.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
    srcs.forEach((s) => assert.ok(fs.existsSync(path.join(RAIZ, s)), `${f}: falta ${s}`));
    const cab = t.indexOf('js/ui/tema-inicial.js');
    assert.ok(cab > 0 && cab < t.indexOf('</head>'), `${f}: tema fora do head`);
  });
});

test('versão única: versao.js e novidades.html coincidem', () => {
  const v = require('../js/config/versao');
  assert.match(ler('novidades.html'), new RegExp('Versão ' + v.numero.replace(/\./g, '\\.')));
});

test('o arquivo de chaves privadas não é versionado nem referenciado', () => {
  assert.match(ler('.gitignore'), /configuracao\.properties/);
  [...js, ...html].forEach((f) => assert.ok(!/chave_des|configuracao\.properties/.test(ler(f)), f));
});

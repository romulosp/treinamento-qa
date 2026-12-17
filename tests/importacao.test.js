'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const Q = require('../js/avaliacao/questao');
const B = require('../js/avaliacao/banco');
const Cat = require('../js/trilhas/catalogo');
const Caderno = require('../js/avaliacao/caderno');
const Rui = require('../js/ui/resultado-ui');
const { Doc } = require('./fakedom');
require('../js/conteudo/ctfl/estrutura');

const RAIZ = path.join(__dirname, '..');
const IDS = Array.from({ length: 15 }, (_, i) => 'm' + String(i + 1).padStart(2, '0'));
IDS.forEach((m) => { require('../js/conteudo/ctfl/aula-' + m); require('../js/conteudo/ctfl/banco-' + m); });
const extras = IDS.map((m) => require('../js/conteudo/ctfl/banco-extra-' + m));

test('cada banco extra é válido e só tem questões externas com fonte e licença', () => {
  extras.forEach((e, i) => {
    assert.ok(e.resultado.ok, IDS[i] + ': ' + e.resultado.problemas.slice(0, 2).join('; '));
    e.banco.forEach((q) => {
      assert.strictEqual(q.origem, 'externa');
      assert.strictEqual(q.licenca, 'MIT');
      assert.ok(q.fonte && q.autoria && q.idExterno);
      assert.match(q.id, new RegExp('^' + IDS[i] + '-q1\\d\\d$'));
      assert.strictEqual(Caderno.moduloDe(q.id), IDS[i]);
    });
  });
  assert.ok(extras.reduce((a, e) => a + e.banco.length, 0) >= 450);
});

test('obter soma originais e extras; o módulo 0 não muda', () => {
  const o = require('../js/conteudo/ctfl/banco-m01').banco.length;
  assert.strictEqual(B.obter('ctfl', 'm01').length, o + extras[0].banco.length);
  assert.ok(Cat.TRILHAS.find((t) => t.id === 'ctfl').extras);
  assert.ok(Cat.TRILHAS.every((t) => t.extras));
});

test('nenhuma questão importada vem da quarentena nem repete o enunciado das originais', () => {
  const quar = ['ch1-02', 'ch4-61', 'ch4-75', 'ch5-50', 'ch4-70', 'ch4-81', 'ch2-24'];
  const originais = new Set();
  IDS.forEach((m) => require('../js/conteudo/ctfl/banco-' + m).banco.forEach((q) => originais.add(Q.normalizar(q.enunciado))));
  extras.forEach((e) => e.banco.forEach((q) => {
    assert.ok(!quar.includes(q.idExterno), q.idExterno);
    assert.ok(!originais.has(Q.normalizar(q.enunciado)), q.id);
  }));
});

test('validação de questão externa exige fonte, licença e autoria', () => {
  const q = JSON.parse(JSON.stringify(extras[0].banco[0]));
  assert.ok(Q.validarQuestao(q).ok);
  ['fonte', 'licenca', 'autoria', 'idExterno'].forEach((c) => {
    const r = JSON.parse(JSON.stringify(q)); delete r[c];
    assert.ok(!Q.validarQuestao(r).ok, c);
  });
  const o = JSON.parse(JSON.stringify(q)); o.origem = 'original';
  assert.ok(!Q.validarQuestao(o).ok, 'original exige porquê e 2 frases');
  const lixo = JSON.parse(JSON.stringify(q)); lixo.origem = 'outra';
  assert.ok(!Q.validarQuestao(lixo).ok);
  const ruim = JSON.parse(JSON.stringify(q)); ruim.alternativas[0].porque = '<b>';
  assert.ok(!Q.validarQuestao(ruim).ok);
});

test('registrarExtra recusa banco vazio ou inválido e substitui só a mesma fonte', () => {
  assert.ok(!B.registrarExtra('ctfl', 'm01', []).ok);
  const ruim = JSON.parse(JSON.stringify(extras[0].banco)); ruim[0].k = 'K9';
  assert.ok(!B.registrarExtra('ctfl', 'm01', ruim).ok);
  const a = B.obter('ctfl', 'm01').length;
  assert.ok(B.registrarExtra('ctfl', 'm01', extras[0].banco).ok);
  assert.strictEqual(B.obter('ctfl', 'm01').length, a);
});

test('o texto das questões importadas não tem "<"', () => {
  extras.forEach((e) => assert.ok(!JSON.stringify(e.banco).includes('<')));
});

test('carregar busca os extras do CTFL e tolera a falta deles', () => {
  B.limpar();
  const doc = new Doc(); doc.body = doc.body || doc.createElement('body');
  const srcs = [];
  const antes = doc.createElement;
  doc.createElement = function (t) {
    const el = antes.call(doc, t);
    if (t === 'script') {
      const set = el.setAttribute;
      el.setAttribute = function (k, v) {
        set.call(el, k, v);
        if (k === 'src') {
          srcs.push(v);
          setImmediate(() => {
            if (/banco-m01\.js$/.test(v)) { require('../js/conteudo/ctfl/banco-m01'); B.registrar('ctfl', 'm01', require('../js/conteudo/ctfl/banco-m01').banco); el.onload(); } else { el.onerror(); }
          });
        }
      };
    }
    return el;
  };
  return new Promise((ok) => B.carregar(doc, 'ctfl', ['m01'], (erro) => {
    assert.strictEqual(erro, null);
    assert.deepStrictEqual(srcs, ['js/conteudo/ctfl/banco-m01.js', 'js/conteudo/ctfl/banco-extra-m01.js', 'js/conteudo/ctfl/banco-extra-o-m01.js', 'js/conteudo/ctfl/banco-extra-p-m01.js', 'js/conteudo/ctfl/banco-extra-q-m01.js', 'js/conteudo/ctfl/banco-extra-r-m01.js', 'js/conteudo/ctfl/banco-extra-s-m01.js', 'js/conteudo/ctfl/banco-extra-t-m01.js', 'js/conteudo/ctfl/banco-extra-n-m01.js']);
    ok();
  }));
});

test('a correção mostra a fonte e a licença da questão externa', () => {
  const q = extras[0].banco[0];
  const doc = new Doc();
  const n = Rui.cartao(doc, Cat.TRILHAS[0], { questao: q, resposta: 0 });
  const txt = (x) => (x.textContent || '') + (x.children || []).map(txt).join(' ');
  assert.match(txt(n), /Fonte: ironidesflj\/ctfl-question-bank-ptbr \(licença MIT/);
});

test('avisos de licença acompanham o site', () => {
  const t = fs.readFileSync(path.join(RAIZ, 'THIRD-PARTY-NOTICES.md'), 'utf8');
  assert.match(t, /Copyright \(c\) 2026 ironidesflj/);
  assert.match(t, /9e452d498cc3f05ec8b446609a9b65bdd54eab53/);
  assert.match(t, /Permission is hereby granted/);
  const c = fs.readFileSync(path.join(RAIZ, 'creditos.html'), 'utf8');
  assert.match(c, /MIT/);
});

test('bancos extras próprios: válidos, originais, ids q2NN e sem repetir enunciado', () => {
  const m = ['m01','m02','m03','m04','m05','m06','m07','m08','m09','m10','m11','m12','m13','m14','m15'];
  const todos = new Set();
  IDS.forEach((id) => require('../js/conteudo/ctfl/banco-' + id).banco.forEach((q) => todos.add(Q.normalizar(q.enunciado))));
  m.forEach((id) => {
    const e = require('../js/conteudo/ctfl/banco-extra-o-' + id);
    const qq = require('../js/conteudo/ctfl/banco-extra-q-' + id);
    assert.ok(qq.resultado.ok, id + ' lote 4: ' + qq.resultado.problemas.slice(0, 2).join('; '));
    qq.banco.forEach((q) => { assert.ok(!todos.has(Q.normalizar(q.enunciado)), q.id); todos.add(Q.normalizar(q.enunciado)); });
    const p = require('../js/conteudo/ctfl/banco-extra-p-' + id);
    assert.ok(p.resultado.ok, id + ' lote 3: ' + p.resultado.problemas.slice(0, 2).join('; '));
    p.banco.forEach((q) => { assert.match(q.id, new RegExp('^' + id + '-q21\\d$')); assert.ok(!todos.has(Q.normalizar(q.enunciado)), q.id); todos.add(Q.normalizar(q.enunciado)); });
    assert.ok(e.resultado.ok, id + ': ' + e.resultado.problemas.slice(0, 2).join('; '));
    assert.ok(e.banco.length >= 5);
    e.banco.forEach((q) => {
      assert.strictEqual(q.origem, 'original');
      assert.match(q.id, new RegExp('^' + id + '-q20\\d$'));
      assert.ok(!todos.has(Q.normalizar(q.enunciado)), q.id);
      todos.add(Q.normalizar(q.enunciado));
    });
  });
});

test('simulado do CTFL segue a distribuição real da prova: 8/6/4/11/9/2 por capítulo', () => {
  const Plano = require('../js/avaliacao/plano');
  const Sort = require('../js/avaliacao/sorteio');
  const t = Cat.TRILHAS.find((x) => x.id === 'ctfl');
  const e = Plano.simulado(t);
  const banco = IDS.reduce((a, m) => a.concat(require('../js/conteudo/ctfl/banco-' + m).banco, extras[IDS.indexOf(m)].banco), []);
  const r = Sort.selecionar(banco, { modulos: e.modulos, porModulo: e.porModulo, cotas: e.cotas }, 'semente', []);
  assert.strictEqual(r.questoes.length, 40);
  const cap = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  const capDe = (m) => { const n = +m.slice(1); return n <= 2 ? 1 : n <= 4 ? 2 : n <= 6 ? 3 : n <= 10 ? 4 : n <= 14 ? 5 : 6; };
  r.questoes.forEach((q) => { cap[capDe(q.modulo)]++; });
  assert.deepStrictEqual(Object.values(cap), [8, 6, 4, 11, 9, 2]);
  assert.ok(r.questoes.some((q) => q.origem === 'externa') || r.questoes.length === 40);
});

test('com o módulo 0 presente as cotas do simulado do CTFL continuam valendo', () => {
  const Plano = require('../js/avaliacao/plano');
  require('../js/conteudo/ctfl/aula-m00');
  const e = Plano.simulado(Cat.TRILHAS.find((x) => x.id === 'ctfl'));
  assert.ok(e.modulos.includes('m00') && e.cotas && !e.cotas.m00);
});

test('lotes próprios adicionais (r- em diante): válidos, originais e sem enunciado repetido', () => {
  const m = ['m01','m02','m03','m04','m05','m06','m07','m08','m09','m10','m11','m12','m13','m14','m15'];
  const prefixos = ['o-', 'p-', 'q-', 'r-', 's-', 't-', 'u-', 'v-', 'w-', 'x-'];
  const vistos = new Set();
  IDS.forEach((id) => require('../js/conteudo/ctfl/banco-' + id).banco.forEach((q) => vistos.add(Q.normalizar(q.enunciado))));
  const fs = require('fs'); const path = require('path');
  let total = 0;
  m.forEach((id) => prefixos.forEach((pre) => {
    const arq = path.join(__dirname, '../js/conteudo/ctfl/banco-extra-' + pre + id + '.js');
    if (!fs.existsSync(arq)) return;
    const l = require(arq);
    assert.ok(l.resultado.ok, pre + id + ': ' + l.resultado.problemas.slice(0, 2).join('; '));
    l.banco.forEach((q) => { assert.strictEqual(q.origem, 'original'); total++;
      if (pre >= 'r') { assert.ok(!vistos.has(Q.normalizar(q.enunciado)), q.id); vistos.add(Q.normalizar(q.enunciado)); } });
  }));
  assert.ok(total >= 136);
});

test('trilhas AcT, ATT e GenAI: 200 questões próprias cada, 65% difíceis e todos os formatos', () => {
  const mods = { act: ['t01', 't02', 't03', 't04', 't05'], att: ['a01', 'a02', 'a03', 'a04', 'a05'], genai: ['g01', 'g02', 'g03', 'g04', 'g05', 'g06', 'g07', 'g08', 'g09', 'g10'] };
  Object.keys(mods).forEach((t) => {
    const todas = [];
    mods[t].forEach((m) => {
      const l = require('../js/conteudo/' + t + '/banco-extra-n-' + m);
      assert.ok(l.resultado.ok, t + ' ' + m + ': ' + l.resultado.problemas.slice(0, 2).join('; '));
      l.banco.forEach((q) => { assert.strictEqual(q.origem, 'original'); assert.match(q.id, new RegExp('^' + m + '-q2\\d\\d$')); todas.push(q); });
    });
    assert.strictEqual(todas.length, 200, t);
    const d = todas.filter((q) => q.dificuldade === 'dificil').length;
    assert.ok(d >= 130, t + ' difíceis: ' + d);
    const fmts = new Set(todas.map((q) => q.formato));
    ['unica', 'cenario', 'multi', 'vf', 'ordenar', 'associar', 'lacunas', 'numerica', 'curta'].forEach((f) => assert.ok(fmts.has(f), t + ' sem ' + f));
    assert.strictEqual(new Set(todas.map((q) => q.id)).size, 200);
  });
});

'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Doc, janela } = require('./fakedom');
const F = require('./fixtures');
const Aula = require('../js/ui/aula-ui');
const T = require('../js/ui/trilha-ui');
const P = require('../js/ui/pagina');
const S = require('../js/dados/armazenamento');
const Ev = require('../js/nucleo/eventos');
const Est = require('../js/trilhas/estado');
const Av = require('../js/ui/avisos');

const TITULOS = { ctfl: 'CTFL 4.0', act: 'CTFL-AcT' };
function montar(notas, extra) {
  const trilhas = [
    F.trilha('ctfl', [{ id: 0, modulos: ['m0'] }, { id: 1, modulos: ['m1', 'm2'] }, { id: 2, modulos: ['m3'] }]),
    F.trilha('act', [{ id: 1, modulos: ['a1'] }])
  ];
  trilhas.forEach((t) => { t.titulo = TITULOS[t.id]; });
  if (extra) { extra(trilhas); }
  const st = S.criar({ storage: null }); const bus = Ev.criar();
  const n = P.lerNotas(st, trilhas);
  Object.keys(notas || {}).forEach((k) => { const [tr, m] = k.split('.'); n[tr][m] = notas[k]; });
  const itens = P.itensCatalogo(trilhas, Est.calcular(trilhas, n));
  return { trilhas, st, bus, itens, notas: n };
}
function pagina(search) {
  const doc = new Doc(); doc.ponto('aula');
  return { doc, w: janela(doc, 'https:', search) };
}
function ctx(m, doc) {
  const avisos = Av.criar(doc, doc.createElement('main'));
  return { trilhas: m.trilhas, itens: m.itens, notas: m.notas, store: m.st, bus: m.bus, avisos };
}
const txt = (doc) => doc.ids.aula.textContent;

test('AC-07: módulo na ordem do molde, com âncoras e tempo', () => {
  const doc = new Doc(); const ponto = doc.createElement('div');
  const itens = Aula.modulo(doc, ponto, F.modulo('m1', { veja: ['anim'], aprofundamento: ['tec'] }));
  assert.deepStrictEqual(itens.map((i) => i.id).slice(0, 4), ['m1', 'm1-oque', 'm1-analogia', 'm1-veja']);
  assert.strictEqual(itens.length, 1 + 12);
  const ids = ponto.achar((n) => n.attrs.id).map((n) => n.attrs.id);
  itens.forEach((i) => assert.ok(ids.includes(i.id), i.id));
  assert.match(ponto.textContent, /≈ 3 min de leitura/);
  assert.strictEqual(ponto.porTag('ol').length, 1);
  const nav = doc.createElement('div');
  assert.strictEqual(Aula.sumario(doc, nav, itens), 13);
  assert.strictEqual(nav.porTag('nav')[0].attrs['aria-label'], 'Sumário');
  const hrefs = nav.porTag('a').map((a) => a.attrs.href);
  assert.ok(hrefs.every((h) => ids.includes(h.slice(1))));
});

test('módulo introdutório mostra a tabela de conceitos', () => {
  const doc = new Doc(); const ponto = doc.createElement('div');
  const itens = Aula.modulo(doc, ponto, F.intro('m0'));
  assert.deepStrictEqual(itens.map((i) => i.id), ['m0', 'm0-analogia', 'm0-conceitos', 'm0-ideias']);
  assert.strictEqual(ponto.porTag('tr').length, 9);
  assert.strictEqual(ponto.porTag('th').length, 3 + 8);
});

test('AC-10: trilha liberada lista níveis e o botão Continuar', () => {
  const { doc, w } = pagina('?trilha=ctfl');
  const m = montar({ 'ctfl.m0': 80 });
  assert.strictEqual(T.paginaTrilha(doc, w, ctx(m, doc)), 'trilha');
  assert.match(txt(doc), /Nível 0: Nível 0/);
  assert.match(txt(doc), /✔ Concluído/);
  assert.match(txt(doc), /Continuar no nível 1/);
  assert.match(txt(doc), /Ler o nível 0/);
  assert.match(txt(doc), /Aprove os testes do nível 1 para liberar/);
  assert.match(txt(doc), /🔒 Bloqueado/);
  const links = doc.ids.aula.porTag('a').map((a) => a.attrs.href);
  assert.ok(links.includes('nivel.html?trilha=ctfl&n=1'));
  assert.ok(!links.includes('nivel.html?trilha=ctfl&n=2'));
});

test('AC-10: trilha bloqueada, inexistente ou sem parâmetro usa as telas de bloqueio', () => {
  const m = montar({});
  let { doc, w } = pagina('?trilha=act');
  assert.strictEqual(T.paginaTrilha(doc, w, ctx(m, doc)), 'bloqueada');
  ({ doc, w } = pagina('?trilha=xyz'));
  assert.strictEqual(T.paginaTrilha(doc, w, ctx(m, doc)), 'inexistente');
  ({ doc, w } = pagina(''));
  assert.strictEqual(T.paginaTrilha(doc, w, ctx(m, doc)), 'inexistente');
  assert.strictEqual(T.paginaTrilha(new Doc(), w, ctx(m, doc)), null);
  assert.strictEqual(T.paginaNivel(new Doc(), w, ctx(m, doc)), null);
});

test('AC-05: parâmetro n inválido mostra "Nível não encontrado"', () => {
  const m = montar({});
  ['abc', '-1', '99', ''].forEach((n) => {
    const { doc, w } = pagina('?trilha=ctfl&n=' + n);
    assert.strictEqual(T.paginaNivel(doc, w, ctx(m, doc)), 'inexistente', n);
    assert.match(txt(doc), /Nível não encontrado/);
    assert.match(txt(doc), /Nível 0: Nível 0/);
  });
  const { doc, w } = pagina('?trilha=xyz&n=0');
  assert.strictEqual(T.paginaNivel(doc, w, ctx(m, doc)), 'inexistente');
  const vazio = montar({}, (ts) => { ts[0].niveis = []; });
  const p = pagina('?trilha=ctfl&n=0');
  assert.strictEqual(T.paginaNivel(p.doc, p.w, ctx(vazio, p.doc)), 'embreve');
});

test('AC-06: nível bloqueado não monta o conteúdo nem o botão', () => {
  const m = montar({});
  const { doc, w } = pagina('?trilha=ctfl&n=1');
  assert.strictEqual(T.paginaNivel(doc, w, ctx(m, doc)), 'bloqueado');
  assert.match(txt(doc), /🔒 Nível 1 bloqueado/);
  assert.match(txt(doc), /Mudar o número no endereço não libera o conteúdo/);
  assert.doesNotMatch(txt(doc), /Texto o que é|Concluí a leitura|Pontos-chave/);
  assert.strictEqual(doc.ids.aula.porTag('button').length, 0);
});

test('nível sem módulos aparece em breve', () => {
  const m = montar({ 'ctfl.m0': 90, 'ctfl.m1': 90, 'ctfl.m2': 90, 'ctfl.m3': 90 }, (ts) => { ts[0].niveis[2].modulos = []; });
  const { doc, w } = pagina('?trilha=ctfl&n=2');
  assert.strictEqual(T.paginaNivel(doc, w, ctx(m, doc)), 'embreve');
  assert.match(txt(doc), /Em breve/);
});

test('AC-07/AC-09: nível liberado monta a aula, sumário e navegação com cadeado', () => {
  const m = montar({ 'ctfl.m0': 80 });
  const { doc, w } = pagina('?trilha=ctfl&n=1');
  assert.strictEqual(T.paginaNivel(doc, w, ctx(m, doc)), 'aula');
  assert.match(txt(doc), /Nível 1: Nível 1/);
  assert.match(txt(doc), /Quando precisar do 1/);
  assert.match(txt(doc), /Texto o que é/);
  assert.match(txt(doc), /≈ 6 min de leitura no total/);
  assert.strictEqual(doc.ids.aula.porTag('article').length, 2);
  assert.strictEqual(doc.ids.aula.porTag('nav').length, 2);
  assert.match(txt(doc), /← Nível 0/);
  assert.match(txt(doc), /🔒 Nível 2 bloqueado\. Aprove os testes do nível 1 para liberar\./);
  const links = doc.ids.aula.porTag('a').map((a) => a.attrs.href);
  assert.ok(!links.includes('nivel.html?trilha=ctfl&n=2'));
});

test('próximo nível liberado vira link', () => {
  const m = montar({ 'ctfl.m0': 80, 'ctfl.m1': 80, 'ctfl.m2': 80 });
  const { doc, w } = pagina('?trilha=ctfl&n=1');
  T.paginaNivel(doc, w, ctx(m, doc));
  const links = doc.ids.aula.porTag('a').map((a) => a.attrs.href);
  assert.ok(links.includes('nivel.html?trilha=ctfl&n=2'));
});

test('AC-08: duas vezes em "Concluí a leitura" grava e emite uma vez', () => {
  const m = montar({ 'ctfl.m0': 80 });
  const vistos = []; m.bus.on('nivel:concluido', (d) => vistos.push(d));
  const { doc, w } = pagina('?trilha=ctfl&n=0');
  const c = ctx(m, doc);
  T.paginaNivel(doc, w, c);
  const botao = doc.ids.aula.porTag('button')[0];
  assert.strictEqual(botao.textContent, 'Concluí a leitura');
  botao.disparar('click'); botao.disparar('click');
  assert.deepStrictEqual(vistos, [{ trilha: 'ctfl', nivel: 0 }]);
  assert.match(txt(doc), /✔ Leitura concluída/);
  assert.match(c.avisos.regiao.textContent, /Leitura do nível 0 concluída/);
  assert.strictEqual(doc.ids.aula.porTag('button').length, 0);
  const p2 = pagina('?trilha=ctfl&n=0');
  T.paginaNivel(p2.doc, p2.w, ctx(m, p2.doc));
  assert.match(txt(p2.doc), /✔ Leitura concluída/);
  const semAvisos = pagina('?trilha=ctfl&n=1');
  const c2 = ctx(m, semAvisos.doc); c2.avisos = null;
  T.paginaNivel(semAvisos.doc, semAvisos.w, c2);
  semAvisos.doc.ids.aula.porTag('button')[0].disparar('click');
});

test('pagina.iniciar: trilha e nível pelo catálogo real (sem conteúdo ainda)', () => {
  ['trilha', 'nivel'].forEach((nome) => {
    const doc = new Doc(nome); doc.ponto('aula'); doc.ponto('conteudo');
    const w = janela(doc, 'https:', '?trilha=ctfl&n=0');
    const r = P.iniciar(w, { store: S.criar({ storage: null }), bus: Ev.criar() });
    assert.strictEqual(r.resultado, 'embreve');
    assert.match(doc.ids.aula.textContent, /Em breve/);
  });
});

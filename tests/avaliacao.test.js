'use strict';
const test = require('node:test');
const assert = require('node:assert');
const Q = require('../js/avaliacao/questao');
const C = require('../js/avaliacao/correcao');
const So = require('../js/avaliacao/sorteio');
const Pl = require('../js/avaliacao/plano');
const Cr = require('../js/avaliacao/cronometro');
const F = require('./fixtures');
const A = require('../js/nucleo/aleatorio');

const FORMATOS = ['unica', 'cenario', 'vf', 'multi', 'ordenar', 'associar', 'lacunas', 'numerica', 'curta'];

test('AC-01: uma questão válida de cada formato', () => {
  FORMATOS.forEach((f) => {
    const r = Q.validarQuestao(F.questao(f, 'q1', 'm1', 'media'));
    assert.deepStrictEqual(r.problemas, [], f);
  });
});

test('AC-01: questões inválidas são recusadas com mensagem', () => {
  const ruim = (extra, f) => Q.validarQuestao(F.questao(f || 'unica', 'q1', 'm1', 'media', null, extra));
  assert.match(ruim({ alternativas: F.alts(4, [1]).map((a, i) => i === 2 ? { texto: 'x', correta: false } : a) }).problemas.join(' '), /sem porquê/);
  assert.match(ruim({ alternativas: F.alts(4, [1, 2]) }).problemas.join(' '), /exatamente 1 correta/);
  assert.match(ruim({ alternativas: F.alts(2, [1]) }).problemas.join(' '), /3 a 6/);
  assert.strictEqual(ruim({ enunciado: 'a <b>' }).ok, false);
  assert.match(ruim({ explicacao: 'Só uma frase.' }).problemas.join(' '), /duas frases/);
  assert.strictEqual(ruim({ dificuldade: 'x', origem: 'concurso', objetivo: 'xx', k: 'K9' }).problemas.length, 4);
  assert.strictEqual(ruim({ animacao: '' }).ok, false);
  assert.strictEqual(ruim({ id: 'Q 1' }).ok, false);
  assert.strictEqual(ruim({ cenario: undefined }, 'cenario').ok, false);
  assert.strictEqual(ruim({ alternativas: F.alts(5, [0, 1, 2, 3, 4]) }, 'multi').ok, false);
  assert.strictEqual(ruim({ alternativas: F.alts(5, [0]) }, 'multi').ok, false);
  assert.strictEqual(ruim({ correta: 'sim' }, 'vf').ok, false);
  assert.strictEqual(ruim({ porques: { v: 'a' } }, 'vf').ok, false);
  assert.strictEqual(ruim({ itens: [{ texto: 'a', porque: 'b' }] }, 'ordenar').ok, false);
  assert.strictEqual(ruim({ pares: [] }, 'associar').ok, false);
  assert.strictEqual(ruim({ distratores: [1] }, 'associar').ok, false);
  assert.match(ruim({ texto: 'A {1}.' }, 'lacunas').problemas.join(' '), /marcador \{2\}/);
  assert.match(ruim({ banco: ['um'] }, 'lacunas').problemas.join(' '), /banco de palavras/);
  assert.strictEqual(ruim({ lacunas: [] }, 'lacunas').ok, false);
  assert.strictEqual(ruim({ resposta: 'x', tolerancia: -1, passos: [] }, 'numerica').problemas.length, 3);
  assert.strictEqual(ruim({ aceitas: [], porque: '' }, 'curta').problemas.length, 2);
  assert.strictEqual(Q.validarQuestao({ formato: 'xx' }).ok, false);
  assert.strictEqual(Q.validarQuestao(null).ok, false);
});

test('AC-01: banco com questão inválida ou de outro módulo é recusado por inteiro', () => {
  const m = F.modulo('m1');
  assert.ok(Q.validarBanco('m1', F.bancoModulo('m1'), m).ok);
  const b = F.bancoModulo('m1'); b[3] = F.questao('unica', 'm1-q4', 'm1', 'media', null, { enunciado: '' });
  assert.strictEqual(Q.validarBanco('m1', b, m).ok, false);
  assert.match(Q.validarBanco('m2', F.bancoModulo('m1'), m).problemas.join(' '), /outro módulo/);
  const dup = F.bancoModulo('m1'); dup[1] = dup[0];
  assert.match(Q.validarBanco('m1', dup, m).problemas.join(' '), /repetida/);
  assert.match(Q.validarBanco('m1', F.bancoModulo('m1', ['inexistente']), m).problemas.join(' '), /não existe no módulo/);
  assert.strictEqual(Q.validarBanco('m1', [], m).ok, false);
  assert.ok(Q.validarBanco('m1', F.bancoModulo('m1')).ok);
  assert.strictEqual(Q.validarBanco('m1', [null], m).ok, false);
});

test('AC-02: tabela de correção por formato', () => {
  const q = (f, e) => F.questao(f, 'q', 'm', 'media', null, e);
  assert.strictEqual(C.corrigir(q('unica'), 1).pontos, 1);
  assert.strictEqual(C.corrigir(q('unica'), 0).pontos, 0);
  assert.strictEqual(C.corrigir(q('unica'), 9).pontos, 0);
  assert.strictEqual(C.corrigir(q('cenario'), 2).certo, true);
  assert.strictEqual(C.corrigir(q('vf'), true).certo, true);
  assert.strictEqual(C.corrigir(q('vf'), false).pontos, 0);
  assert.strictEqual(C.corrigir(q('multi'), [0, 2, 4]).pontos, 1);
  assert.strictEqual(C.corrigir(q('multi'), [0, 2]).pontos, 2 / 3);
  assert.strictEqual(C.corrigir(q('multi'), [0, 2, 1]).pontos, 1 / 3);
  assert.strictEqual(C.corrigir(q('multi'), [1, 3]).pontos, 0);
  assert.strictEqual(C.corrigir(q('multi'), [0, 9]).pontos, 0);
  assert.strictEqual(C.corrigir(q('ordenar'), [0, 1, 2, 3]).pontos, 1);
  assert.strictEqual(C.corrigir(q('ordenar'), [0, 1, 3, 2]).pontos, 0.5);
  assert.strictEqual(C.corrigir(q('associar'), [0, 1, 2]).certo, true);
  assert.strictEqual(C.corrigir(q('associar'), [0, 2, 1]).pontos, 1 / 3);
  assert.strictEqual(C.corrigir(q('lacunas'), ['um', 'dois']).certo, true);
  assert.strictEqual(C.corrigir(q('lacunas'), ['um', 'tres']).pontos, 0.5);
  assert.strictEqual(C.corrigir(q('numerica'), '10').certo, true);
  assert.strictEqual(C.corrigir(q('numerica'), '10,4').certo, true);
  assert.strictEqual(C.corrigir(q('numerica'), 10.5).certo, true);
  assert.strictEqual(C.corrigir(q('numerica'), '11').certo, false);
  assert.strictEqual(C.corrigir(q('numerica'), 'abc').pontos, 0);
  assert.strictEqual(C.corrigir(q('numerica', { resposta: 0, tolerancia: 0 }), '0').certo, true);
  assert.strictEqual(C.corrigir(q('curta'), '  TESTE  ').certo, true);
  assert.strictEqual(C.corrigir(q('curta', { aceitas: ['Validação'] }), 'validacao').certo, true);
  assert.strictEqual(C.corrigir(q('curta'), 'outro').pontos, 0);
  assert.strictEqual(C.numero('1,5'), 1.5);
});

test('AC-02: resposta ausente conta como em branco e vale 0', () => {
  const casos = { unica: [undefined, null], multi: [undefined, null, []], ordenar: [undefined, []],
    curta: [undefined, null, '', '  '], numerica: [undefined, ''] };
  Object.keys(casos).forEach((f) => {
    casos[f].forEach((r) => {
      const c = C.corrigir(F.questao(f, 'q', 'm', 'media'), r);
      assert.strictEqual(c.pontos, 0); assert.strictEqual(c.emBranco, true);
    });
  });
  assert.strictEqual(C.corrigir(F.questao('vf', 'q', 'm', 'media'), false).emBranco, false);
});

const ids = (r) => r.questoes.map((q) => q.id);

test('AC-03: quotas 35/65 e prova de 15 do módulo', () => {
  assert.deepStrictEqual(So.quotas(15), { facil: 2, media: 3, dificil: 10 });
  assert.deepStrictEqual(So.quotas(9), { facil: 1, media: 2, dificil: 6 });
  assert.deepStrictEqual(So.quotas(30), { facil: 5, media: 6, dificil: 19 });
  const r = So.selecionar(F.bancoModulo('m1'), { modulos: ['m1'], porModulo: 15 }, 7, []);
  assert.strictEqual(r.questoes.length, 15);
  assert.deepStrictEqual(r.distribuicao, { facil: 2, media: 3, dificil: 10 });
  assert.strictEqual(r.degradado, false);
});

test('AC-03: mesma semente, mesma prova; outra semente, outra ordem', () => {
  const banco = F.bancoModulo('m1');
  const a = ids(So.selecionar(banco, { modulos: ['m1'], porModulo: 15 }, 7, []));
  const b = ids(So.selecionar(banco.slice().reverse(), { modulos: ['m1'], porModulo: 15 }, 7, []));
  const c = ids(So.selecionar(banco, { modulos: ['m1'], porModulo: 15 }, 8, []));
  assert.deepStrictEqual(a, b);
  assert.notDeepStrictEqual(a, c);
});

test('AC-03: prova de 9 com três módulos equilibra os módulos e as dificuldades', () => {
  const banco = ['m1', 'm2', 'm3'].flatMap((m) => F.bancoModulo(m));
  const r = So.selecionar(banco, { modulos: ['m1', 'm2', 'm3'], porModulo: 3 }, 3, []);
  assert.deepStrictEqual(r.distribuicao, { facil: 1, media: 2, dificil: 6 });
  ['m1', 'm2', 'm3'].forEach((m) => assert.strictEqual(r.questoes.filter((q) => q.modulo === m).length, 3));
});

function grande(mod) {
  const fs = ['unica', 'unica', 'cenario', 'vf', 'multi', 'ordenar', 'associar', 'lacunas', 'numerica', 'curta'];
  return Array.from({ length: 60 }, (_, i) => F.questao(fs[i % fs.length], mod + '-g' + i, mod,
    i % 20 < 3 ? 'facil' : i % 20 < 7 ? 'media' : 'dificil', 'grupo-' + (i % 40)));
}

test('AC-04: sem grupo repetido, teto de formato e categorias exigidas', () => {
  for (let semente = 1; semente <= 20; semente++) {
    const r = So.selecionar(grande('m1'), { modulos: ['m1'], porModulo: 15 }, semente, []);
    assert.strictEqual(r.questoes.length, 15);
    const grupos = r.questoes.map((q) => q.grupo);
    assert.strictEqual(new Set(grupos).size, 15);
    const cont = {}; r.questoes.forEach((q) => { cont[q.formato] = (cont[q.formato] || 0) + 1; });
    assert.ok(Math.max(...Object.values(cont)) <= 6, JSON.stringify(cont));
    const cats = new Set(r.questoes.map((q) => Q.FORMATOS[q.formato].cat));
    ['arrastar', 'escrever', 'multi'].forEach((c) => assert.ok(cats.has(c), c + ' na semente ' + semente));
  }
});

test('AC-04: troca para garantir a categoria exigida', () => {
  const banco = grande('m1').filter((q) => q.formato === 'unica' || q.formato === 'cenario' || q.formato === 'vf');
  const extras = ['multi', 'ordenar', 'curta'].map((f, i) => F.questao(f, 'm1-x' + i, 'm1', 'dificil', 'gx' + i));
  const r = So.selecionar(banco.concat(extras), { modulos: ['m1'], porModulo: 15 }, 5, []);
  const cats = new Set(r.questoes.map((q) => Q.FORMATOS[q.formato].cat));
  ['arrastar', 'escrever', 'multi'].forEach((c) => assert.ok(cats.has(c), c));
});

test('AC-04: banco pequeno degrada de forma determinística e informa', () => {
  const pouco = F.bancoModulo('m1').slice(0, 3);
  const a = So.selecionar(pouco, { modulos: ['m1'], porModulo: 15 }, 1, []);
  const b = So.selecionar(pouco, { modulos: ['m1'], porModulo: 15 }, 1, []);
  assert.strictEqual(a.questoes.length, 3);
  assert.strictEqual(a.degradado, true);
  assert.deepStrictEqual(ids(a), ids(b));
  const sem = F.bancoModulo('m1').filter((q) => q.dificuldade !== 'facil');
  const c = So.selecionar(sem, { modulos: ['m1'], porModulo: 15 }, 1, []);
  assert.strictEqual(c.degradado, true);
  assert.strictEqual(c.questoes.length, 13);
  const sem2 = ['m1', 'm2'].flatMap((m) => F.bancoModulo(m)).filter((q) => q.modulo === 'm1' || q.dificuldade === 'dificil');
  const d = So.selecionar(sem2, { modulos: ['m1', 'm2'], porModulo: 3 }, 1, []);
  assert.ok(d.questoes.length >= 5);
});

test('AC-04: evita as questões da tentativa anterior quando há reserva', () => {
  const banco = grande('m1');
  const a = So.selecionar(banco, { modulos: ['m1'], porModulo: 15 }, 1, []);
  const b = So.selecionar(banco, { modulos: ['m1'], porModulo: 15 }, 2, ids(a));
  assert.strictEqual(ids(b).filter((i) => ids(a).includes(i)).length, 0);
  const todas = F.bancoModulo('m1');
  const c = So.selecionar(todas, { modulos: ['m1'], porModulo: 15 }, 2, todas.map((q) => q.id));
  assert.strictEqual(c.questoes.length, 15);
});

test('AC-05: ordens sorteadas são permutações; V/F e curtas não embaralham', () => {
  const rng = A.criar(3);
  const o = So.ordens(F.questao('unica', 'q', 'm', 'media'), rng);
  assert.deepStrictEqual([...o].sort(), [0, 1, 2, 3]);
  assert.strictEqual(So.ordens(F.questao('vf', 'q', 'm', 'media'), rng), null);
  assert.strictEqual(So.ordens(F.questao('curta', 'q', 'm', 'media'), rng), null);
  assert.strictEqual(So.ordens(F.questao('associar', 'q', 'm', 'media'), rng).length, 4);
  assert.strictEqual(So.ordens(F.questao('lacunas', 'q', 'm', 'media'), rng).length, 3);
  assert.strictEqual(So.ordens(F.questao('ordenar', 'q', 'm', 'media'), rng).length, 4);
  assert.strictEqual(So.ordens(F.questao('multi', 'q', 'm', 'media'), rng).length, 5);
});

function trilhaCom(n) {
  const mods = Array.from({ length: n }, (_, i) => 'm' + String(i + 1).padStart(2, '0'));
  return F.trilha('t', [{ id: 0, modulos: mods }]);
}

test('AC-06: plano de 15 módulos', () => {
  const p = Pl.montarPlano(trilhaCom(15));
  const tipos = {}; p.forEach((e) => { tipos[e.tipo] = (tipos[e.tipo] || 0) + 1; });
  assert.deepStrictEqual(tipos, { teste: 15, prova3: 5, prova6: 2, metade: 1, final: 1 });
  assert.strictEqual(Pl.porId(p, 'metade').modulos.length, 8);
  assert.strictEqual(Pl.porId(p, 'metade').porModulo, 2);
  assert.strictEqual(Pl.porId(p, 'final').modulos.length, 15);
  assert.strictEqual(Pl.porId(p, 'prova3-3').porModulo, 3);
  assert.strictEqual(Pl.porId(p, 'teste-m01').porModulo, 15);
  assert.strictEqual(p[0].id, 'teste-m01');
  assert.strictEqual(p[p.length - 1].id, 'final');
  assert.strictEqual(Pl.porId(p, 'xyz'), null);
});

test('AC-06: plano de 6 módulos funde provas que cobrem os mesmos módulos', () => {
  const p = Pl.montarPlano(trilhaCom(6));
  const ids6 = p.filter((e) => e.tipo !== 'teste').map((e) => e.id);
  assert.deepStrictEqual(ids6, ['metade', 'prova3-6', 'final']);
  assert.strictEqual(Pl.montarPlano(trilhaCom(1)).length, 1);
  assert.strictEqual(Pl.montarPlano(trilhaCom(13)).filter((e) => e.tipo === 'prova6').length, 2);
  assert.strictEqual(Pl.montarPlano(trilhaCom(11)).filter((e) => e.tipo === 'prova6').length, 0);
});

test('AC-07: etapas abrem em ordem e a aprovação libera a próxima', () => {
  const p = Pl.montarPlano(trilhaCom(3));
  let e = Pl.estados(p, {});
  assert.deepStrictEqual(e.map((x) => x.estado).slice(0, 3), ['liberada', 'bloqueada', 'bloqueada']);
  assert.match(e[1].motivo, /Antes, aprove: Teste do módulo Módulo m01\./);
  e = Pl.estados(p, { 'teste-m01': { aprovada: true, melhor: 80, tentativas: 2 } });
  assert.deepStrictEqual(e.map((x) => x.estado).slice(0, 3), ['aprovada', 'liberada', 'bloqueada']);
  assert.strictEqual(e[0].melhor, 80); assert.strictEqual(e[0].tentativas, 2); assert.strictEqual(e[0].icone, '✔');
  assert.strictEqual(e[2].icone, '🔒');
});

test('AC-08: cronômetro por formato, tempo estendido e avisos', () => {
  const b = F.bancoModulo('m1');
  assert.strictEqual(Cr.total(b, false), 900);
  assert.strictEqual(Cr.total(b, true), 1080);
  assert.strictEqual(Cr.total([F.questao('curta', 'q', 'm', 'media')], false), 60);
  assert.strictEqual(Cr.restante(1000, 11000, 900), 890);
  assert.strictEqual(Cr.restante(1000, 9999999, 900), 0);
  assert.deepStrictEqual(Cr.avisos(400, 299), [300]);
  assert.deepStrictEqual(Cr.avisos(301, 300), [300]);
  assert.deepStrictEqual(Cr.avisos(299, 50), [60]);
  assert.deepStrictEqual(Cr.avisos(400, 50), [300, 60]);
  assert.deepStrictEqual(Cr.avisos(500, 400), []);
  assert.strictEqual(Cr.formatar(75), '01:15');
  assert.strictEqual(Cr.formatar(600), '10:00');
});

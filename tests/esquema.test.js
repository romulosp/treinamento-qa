'use strict';
// Change 00023: esquemas animados na aula (fluxo, contador e grade).
const test = require('node:test');
const assert = require('node:assert');
const { Doc } = require('./fakedom');
const F = require('./fixtures');
const M = require('../js/trilhas/modelo');
const E = require('../js/ui/esquema-ui');
const Aula = require('../js/ui/aula-ui');

const FLUXO = { tipo: 'fluxo', titulo: 'Corrente', legenda: 'Final.', passos: [{ rotulo: 'Erro', texto: 'pessoa', tom: 'ambar' },
  { rotulo: 'Defeito', texto: 'código' }, { rotulo: 'Falha', texto: 'tela', tom: 'vermelho' }],
  faixas: [{ rotulo: 'Escondido', de: 1, ate: 2, tom: 'ambar' }] };
const CONTADOR = { tipo: 'contador', titulo: 'Exaustivo', legenda: 'Bilhão.', base: 2, marcos: [1, 4, 30] };
const GRADE = { tipo: 'grade', titulo: 'Agrupam', legenda: 'Pareto.', modulos: [1, 9, 2, 8], destaque: 2, etapas: ['Caem.', 'Concentram.'] };

function relogio() {
  const fila = [];
  return { fila, setTimeout: (fn) => { fila.push(fn); return fila.length; }, clearTimeout: () => { fila.length = 0; },
    matchMedia: () => ({ matches: false }), rodar() { while (fila.length) { fila.shift()(); } } };
}

test('AC-09: esquemas válidos passam e apontam para seções da aula', () => {
  [FLUXO, CONTADOR, GRADE].forEach((e) => assert.ok(M.esquemaOk(e), e.tipo));
  assert.ok(M.validarModulo(F.modulo('m1', { esquemas: { analogia: FLUXO, casos: GRADE, pontos: CONTADOR } })).ok);
  const ruins = [null, { tipo: 'outro', titulo: 't', legenda: 'l' }, Object.assign({}, FLUXO, { passos: FLUXO.passos.slice(0, 1) }),
    Object.assign({}, FLUXO, { faixas: [{ rotulo: 'x', de: 2, ate: 9 }] }), Object.assign({}, FLUXO, { passos: [{ rotulo: 'a', texto: 'b', tom: 'rosa' }, FLUXO.passos[1]] }),
    Object.assign({}, FLUXO, { extra: 1 }), Object.assign({}, CONTADOR, { marcos: [4, 2] }), Object.assign({}, CONTADOR, { base: 1 }),
    Object.assign({}, GRADE, { destaque: 4 }), Object.assign({}, GRADE, { etapas: ['só uma'] }), Object.assign({}, GRADE, { titulo: '<b>' })];
  ruins.forEach((e) => assert.strictEqual(M.esquemaOk(e), false, JSON.stringify(e)));
  assert.match(M.validarModulo(F.modulo('m1', { esquemas: { veja: FLUXO } })).problemas.join(), /seção inexistente "veja"/);
  assert.match(M.validarModulo(F.modulo('m1', { esquemas: { revisao: FLUXO } })).problemas.join(), /inexistente/);
  assert.match(M.validarModulo(F.modulo('m1', { esquemas: { casos: ruins[1] } })).problemas.join(), /inválido/);
  assert.match(M.validarModulo(F.modulo('m1', { esquemas: [FLUXO] })).problemas.join(), /Esquemas animados inválidos/);
});

test('AC-10: o quadro começa completo e o botão reconstrói passo a passo', () => {
  const doc = new Doc(); const w = relogio();
  const r = E.montar(doc, FLUXO, w);
  const nos = r.el.porClasse('no');
  assert.strictEqual(nos.length, 3);
  assert.ok(nos.every((n) => n.attrs['data-visivel'] === 'sim'));
  assert.strictEqual(r.el.porClasse('faixa')[0].attrs.style, 'grid-column:1 / 3');
  assert.match(r.el.textContent, /Final\./);
  const botao = r.el.porClasse('esquema-tocar')[0];
  botao.disparar('click');
  assert.strictEqual(r.el.attrs['data-estado'], 'tocando');
  assert.deepStrictEqual(nos.map((n) => n.attrs['data-visivel']), ['sim', 'nao', 'nao']);
  assert.strictEqual(r.el.porClasse('faixa')[0].attrs['data-visivel'], 'nao');
  assert.match(r.el.porClasse('esquema-legenda')[0].textContent, /Erro: pessoa/);
  w.fila.shift()();
  assert.strictEqual(r.el.porClasse('faixa')[0].attrs['data-visivel'], 'sim');
  w.rodar();
  assert.strictEqual(r.el.attrs['data-estado'], 'final');
  assert.strictEqual(botao.textContent, '↻ Ver de novo');
  assert.match(r.el.porClasse('esquema-legenda')[0].textContent, /Final\./);
  botao.disparar('click'); botao.disparar('click');
  assert.strictEqual(w.fila.length, 1, 'clicar de novo reinicia sem acumular timers');
});

test('AC-10: contador e grade mostram números e destaque', () => {
  const doc = new Doc(); const w = relogio();
  const c = E.montar(doc, CONTADOR, w);
  assert.strictEqual(c.el.porClasse('campo-bit').length, 30);
  assert.strictEqual(c.el.porClasse('contador-numero')[0].textContent, '1.073.741.824');
  c.ir(1);
  assert.match(c.el.porClasse('esquema-legenda')[0].textContent, /1 campo de 2 opções: 2 combinações/);
  assert.strictEqual(c.el.porClasse('campo-bit').filter((b) => b.attrs['data-visivel'] === 'sim').length, 1);
  c.ir(2);
  assert.match(c.el.textContent, /16 combinações com 4 campos/);
  const g = E.montar(doc, GRADE, w);
  assert.strictEqual(g.el.porClasse('caixa').length, 4);
  assert.strictEqual(g.el.porClasse('ponto').length, 20);
  assert.strictEqual(g.el.porClasse('topo').length, 2);
  assert.strictEqual(g.el.porTag('ol')[0].attrs['data-passo'], '2');
  assert.match(g.el.porTag('ol')[0].attrs['aria-label'], /4 módulos, 20 defeitos; 2 módulos concentram 17/);
  g.ir(1);
  assert.match(g.el.textContent, /Caem\./);
  assert.strictEqual(E.milhar(31104000), '31.104.000');
});

test('AC-10: com movimento reduzido, o botão mostra o quadro final na hora', () => {
  const doc = new Doc(); const w = relogio(); w.matchMedia = () => ({ matches: true });
  const r = E.montar(doc, FLUXO, w);
  r.el.porClasse('esquema-tocar')[0].disparar('click');
  assert.strictEqual(w.fila.length, 0);
  assert.ok(r.el.porClasse('no').every((n) => n.attrs['data-visivel'] === 'sim'));
});

test('AC-09: a aula põe o esquema no fim da seção, antes do "Confira se entendeu"', () => {
  const doc = new Doc(); const ponto = doc.createElement('div');
  const RICO = { pergunta: 'P?', resposta: 'R.', confira: 'analogia' };
  Aula.modulo(doc, ponto, F.modulo('m1', { esquemas: { analogia: FLUXO }, revisao: [RICO] }));
  const sec = ponto.achar((n) => n.attrs.id === 'm1-analogia')[0];
  const classes = sec.filhos.map((f) => f.attrs && f.attrs.class).filter(Boolean);
  assert.deepStrictEqual(classes.slice(-2), ['esquema esquema-fluxo', 'confira']);
  assert.strictEqual(ponto.porClasse('esquema').length, 1);
});

test('RF-11: a M01 tem cinco esquemas, com os números do syllabus', () => {
  const mod = require('../js/conteudo/ctfl/aula-m01').modulo;
  assert.deepStrictEqual(Object.keys(mod.esquemas).sort(), ['analogia', 'aprofundamento', 'casos', 'oque', 'pontos']);
  const g = mod.esquemas.casos.modulos;
  assert.strictEqual(g.length, 26);
  assert.strictEqual(g.reduce((a, b) => a + b, 0), 140);
  assert.strictEqual([...g].sort((a, b) => b - a).slice(0, 4).reduce((a, b) => a + b, 0), 82);
});

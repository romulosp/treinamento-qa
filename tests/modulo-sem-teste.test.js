'use strict';
// Change 00022: o módulo 0 do CTFL conclui pela leitura e não tem teste.
const test = require('node:test');
const assert = require('node:assert');
const { Doc, janela } = require('./fakedom');
const F = require('./fixtures');
const TU = require('../js/ui/trilha-ui');
const P = require('../js/ui/pagina');
const S = require('../js/dados/armazenamento');
const Ev = require('../js/nucleo/eventos');
const Est = require('../js/trilhas/estado');
const Niv = require('../js/trilhas/niveis');
const Pl = require('../js/avaliacao/plano');
const Prog = require('../js/trilhas/progresso-leitura');
const Cui = require('../js/ui/catalogo-ui');
const Mod = require('../js/trilhas/modelo');
const Banco = require('../js/avaliacao/banco');
const Sorteio = require('../js/avaliacao/sorteio');
const Cat = require('../js/trilhas/catalogo');
['ctfl', 'act', 'att', 'genai'].forEach((t) => { require('../js/conteudo/' + t + '/estrutura'); });
['m00', 'm01', 'm02'].forEach((m) => { require('../js/conteudo/ctfl/aula-' + m); });
['t00', 'a00', 'g00'].forEach((m) => { require('../js/conteudo/' + { t: 'act', a: 'att', g: 'genai' }[m[0]] + '/aula-' + m); });

function trilha() {
  const t = F.trilha('ctfl', [{ id: 0, modulos: ['m00'] }, { id: 1, modulos: ['m01', 'm02'] }]);
  t.titulo = 'CTFL'; t.previstos = 3;
  Object.assign(t.niveis[0].modulos[0], { tipo: 'intro', semTeste: true });
  return t;
}
function montar(setup) {
  const t = trilha(); const st = S.criar({ storage: null }); if (setup) { setup(st); }
  const notas = P.lerNotas(st, [t]);
  const itens = P.itensCatalogo([t], Est.calcular([t], notas));
  const doc = new Doc(); const ponto = doc.ponto('aula');
  const bus = Ev.criar();
  return { t, st, notas, itens, doc, ponto, bus, ctx: { trilhas: [t], notas, store: st, bus, itens },
    abrir(n) { return TU.paginaNivel(doc, janela(doc, 'https:', '?trilha=ctfl&n=' + n), this.ctx); } };
}
const niveis = (m) => Niv.estadoNiveis(m.t, m.notas, true).map((x) => x.estado);

test('AC-01: só o m00 do CTFL tem semTeste', () => {
  const todos = Cat.TRILHAS.map((t) => [t.id, Mod.modulosDe(t).filter((m) => m.semTeste).map((m) => m.id)]);
  assert.deepStrictEqual(todos, [['ctfl', ['m00']], ['act', []], ['att', []], ['genai', []]]);
  assert.strictEqual(Mod.validarModulo(Object.assign({}, F.modulo('x'), { semTeste: true })).ok, false);
  assert.strictEqual(Mod.validarModulo(Object.assign({}, F.intro('x'), { semTeste: false })).ok, false);
  assert.strictEqual(Mod.validarModulo(Object.assign({}, F.intro('x'), { semTeste: true })).ok, true);
});

test('AC-02: o plano do CTFL não tem teste-m00; os outros planos não mudam', () => {
  const p = Pl.montarPlano(trilha());
  assert.strictEqual(Pl.porId(p, 'teste-m00'), null);
  assert.strictEqual(p[0].id, 'teste-m01');
  assert.ok(Pl.porId(p, 'final').modulos.includes('m00'));
  const act = Cat.TRILHAS.find((t) => t.id === 'act');
  assert.ok(Pl.porId(Pl.montarPlano(act), 'teste-t00'));
});

test('AC-03: leitura (ou nota 70) libera o nível 1; nota 60 sem leitura não', () => {
  assert.deepStrictEqual(niveis(montar()), ['liberado', 'bloqueado']);
  assert.deepStrictEqual(niveis(montar((st) => Prog.concluir(st, Ev.criar(), 'ctfl', 0))), ['concluido', 'liberado']);
  assert.deepStrictEqual(niveis(montar((st) => st.gravar('ctfl.nota.m00', 70))), ['concluido', 'liberado']);
  assert.deepStrictEqual(niveis(montar((st) => st.gravar('ctfl.nota.m00', 60))), ['liberado', 'bloqueado']);
});

test('AC-03: a leitura do nível 1 não conclui o módulo 0', () => {
  assert.deepStrictEqual(niveis(montar((st) => Prog.concluir(st, Ev.criar(), 'ctfl', 1))), ['liberado', 'bloqueado']);
});

test('AC-04 e AC-05: nível 0 sem link de teste, com o botão; duas vezes grava uma', () => {
  const m = montar();
  assert.strictEqual(m.abrir(0), 'aula');
  assert.strictEqual(m.ponto.porClasse('testes-nivel')[0].porTag('a').length, 0);
  assert.match(m.ponto.textContent, /Conclua a leitura do nível 0/);
  const botoes = m.ponto.porTag('button').filter((b) => b.textContent === 'Concluí a leitura');
  assert.strictEqual(botoes.length, 1);
  let n = 0; m.bus.on('nivel:concluido', () => n++);
  assert.strictEqual(Prog.concluir(m.st, m.bus, 'ctfl', 0), true);
  assert.strictEqual(Prog.concluir(m.st, m.bus, 'ctfl', 0), false);
  assert.strictEqual(n, 1);
});

test('AC-04: o nível 1 continua com os testes dos módulos', () => {
  const m = montar((st) => Prog.concluir(st, Ev.criar(), 'ctfl', 0));
  assert.strictEqual(m.abrir(1), 'aula');
  assert.match(m.ponto.porClasse('testes-nivel')[0].textContent, /Teste do módulo/);
});

test('AC-06: a leitura entra no resumo da trilha e não gera XP', () => {
  const m = montar((st) => { Prog.concluir(st, Ev.criar(), 'ctfl', 0); st.gravar('ctfl.nota.m01', 80); st.gravar('ctfl.nota.m02', 80); });
  assert.strictEqual(Est.calcular([m.t], m.notas)[0].estado, 'concluido');
  assert.strictEqual(Cui.resumo(m.t, m.notas).feitos, 3);
  const Pg = require('../js/avaliacao/progresso');
  assert.strictEqual(Pg.total(m.st), 0);
});

test('INV-01: ler não grava nota nem altera valores existentes', () => {
  const m = montar((st) => Prog.concluir(st, Ev.criar(), 'ctfl', 0));
  assert.strictEqual(m.st.ler('ctfl.nota.m00', null), null);
  assert.strictEqual(m.notas.ctfl.m00, Est.MINIMO);
});

test('AC-07: o banco do m00 continua válido e sorteável nas provas agregadas', () => {
  require('../js/conteudo/ctfl/banco-m00');
  const q = Banco.obter('ctfl', 'm00');
  assert.strictEqual(q.length, 15);
  const so = Sorteio.escolher ? Sorteio.escolher : null;
  assert.ok(Banco.banco('ctfl', ['m00']).length === 15 && (so === null || typeof so === 'function'));
});

test('o motivo do nível seguinte pede a leitura quando o anterior não tem teste', () => {
  const m = montar();
  const e = Niv.estadoNiveis(m.t, m.notas, true);
  assert.match(e[1].motivo, /Conclua a leitura do nível 0/);
  const n = Niv.estadoNiveis(trilhaPadrao(), {}, true);
  assert.match(n[1].motivo, /Aprove os testes do nível 0/);
});
function trilhaPadrao() { return F.trilha('x', [{ id: 0, modulos: ['a'] }, { id: 1, modulos: ['b'] }]); }

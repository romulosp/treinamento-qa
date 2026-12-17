'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('../js/trilhas/modelo');
const L = require('../js/trilhas/leitura');
const Ni = require('../js/trilhas/niveis');
const Pr = require('../js/trilhas/progresso-leitura');
const S = require('../js/dados/armazenamento');
const Ev = require('../js/nucleo/eventos');
const F = require('./fixtures');

test('AC-01: módulo completo é aceito, intro também', () => {
  assert.deepStrictEqual(M.validarModulo(F.modulo('m1')), { ok: true, problemas: [] });
  assert.ok(M.validarModulo(F.intro('m0')).ok);
  const comOpcionais = F.modulo('m2', { veja: ['animação'], aprofundamento: ['técnico'], roteiro: 'ref-1' });
  assert.ok(M.validarModulo(comOpcionais).ok);
});

test('AC-01: módulo incompleto ou com HTML é recusado com mensagem', () => {
  const sem = F.modulo('m1'); delete sem.armadilhas;
  let r = M.validarModulo(sem);
  assert.strictEqual(r.ok, false);
  assert.match(r.problemas[0], /Falta a seção "Armadilhas e confusões comuns"/);
  r = M.validarModulo(F.modulo('m1', { pontos: ['a', 'b'] }));
  assert.match(r.problemas[0], /Pontos-chave.*incompleta/);
  r = M.validarModulo(F.modulo('m1', { oque: ['<script>x</script>'] }));
  assert.strictEqual(r.ok, false);
  r = M.validarModulo(F.modulo('m1', { casos: [1, 2].map(() => ({ situacao: 's', problema: 'p', solucao: 's', resultado: 'r' })) }));
  assert.strictEqual(r.ok, false);
  r = M.validarModulo(F.modulo('m1', { caso: { situacao: 's' } }));
  assert.strictEqual(r.ok, false);
  r = M.validarModulo(F.modulo('M 1', { tipo: 'x', extra: 1, roteiro: '' }));
  assert.ok(r.problemas.length >= 4);
  assert.strictEqual(M.validarModulo(null).ok, false);
  const i = F.intro('m0'); i.conceitos.pop();
  assert.strictEqual(M.validarModulo(i).ok, false);
});

test('AC-02: validação de trilha e registro', () => {
  const t = F.trilha('ctfl', [{ id: 0, modulos: ['m0'] }, { id: 1, modulos: ['m1'] }]);
  assert.ok(M.validarTrilha(t).ok);
  assert.ok(M.validarTrilha({ id: 'x', modulos: [] }).ok);
  const rep = F.trilha('ctfl', [{ id: 0, modulos: ['m0'] }, { id: 0, modulos: [] }]);
  assert.match(M.validarTrilha(rep).problemas.join(' '), /sequenciais/);
  const salto = F.trilha('ctfl', [{ id: 0, modulos: [] }, { id: 2, modulos: [] }]);
  assert.strictEqual(M.validarTrilha(salto).ok, false);
  const dup = F.trilha('ctfl', [{ id: 0, modulos: ['m0'] }, { id: 1, modulos: ['m0'] }]);
  assert.match(M.validarTrilha(dup).problemas.join(' '), /repetido/);
  const ruim = F.trilha('ctfl', [{ id: 0, modulos: [] }]); ruim.niveis[0].titulo = ''; ruim.niveis[0].quando = '';
  ruim.niveis.push({ id: -1, titulo: 'x', quando: 'y', modulos: [{ id: 'bad' }] });
  assert.ok(M.validarTrilha(ruim).problemas.length >= 4);
  assert.strictEqual(M.validarTrilha({ niveis: [{ id: 0, titulo: 't', quando: 'q', modulos: [null] }] }).ok, false);
});

test('registrar: só entra o módulo válido, no nível certo, sem repetir', () => {
  const t = F.trilha('ctfl', [{ id: 0, modulos: [] }]);
  assert.ok(M.registrar(t, 0, F.modulo('m1')).ok);
  assert.strictEqual(M.modulosDe(t).length, 1);
  assert.strictEqual(M.registrar(t, 0, F.modulo('m1')).ok, false);
  assert.strictEqual(M.registrar(t, 7, F.modulo('m2')).ok, false);
  const ruim = F.modulo('m3'); delete ruim.oque;
  assert.strictEqual(M.registrar(t, 0, ruim).ok, false);
  assert.strictEqual(M.modulosDe(t).length, 1);
  assert.deepStrictEqual(M.modulosDe({ modulos: [{ id: 'a' }] }), [{ id: 'a' }]);
  assert.deepStrictEqual(M.modulosDe({}), []);
});

test('AC-03: previsão de leitura ⌈palavras ÷ 200 + 2⌉', () => {
  const m = { id: 'x', oque: [F.palavras(400)] };
  assert.strictEqual(L.palavras(m), 400);
  assert.strictEqual(L.minutos(m), 4);
  assert.strictEqual(L.minutos({ oque: [F.palavras(401)] }), 5);
  assert.strictEqual(L.minutos({}), 2);
  const tec = { id: 'um dois', tipo: 'padrao', versao: '1', roteiro: 'a b c', testes: ['x y'], lab: 'l m', oque: ['a b'] };
  assert.strictEqual(L.palavras(tec), 2);
  assert.strictEqual(L.palavras({ oque: ['  ', 'a'], n: 5, o: null }), 1);
  const nivel = { modulos: [{ oque: [F.palavras(400)] }, { oque: [F.palavras(200)] }] };
  assert.strictEqual(L.totalNivel(nivel), 4 + 3);
});

test('AC-04: estado dos níveis a partir das notas, sem gravar', () => {
  const t = F.trilha('ctfl', [{ id: 0, modulos: ['m0'] }, { id: 1, modulos: ['m1'] }, { id: 2, modulos: [] }]);
  const copia = JSON.stringify(t);
  let r = Ni.estadoNiveis(t, {}, true);
  assert.deepStrictEqual(r.map((x) => x.estado), ['liberado', 'bloqueado', 'bloqueado']);
  assert.strictEqual(r[1].motivo, 'Aprove os testes do nível 0 para liberar.');
  r = Ni.estadoNiveis(t, { ctfl: { m0: 69 } }, true);
  assert.strictEqual(r[0].estado, 'liberado');
  r = Ni.estadoNiveis(t, { ctfl: { m0: 70 } }, true);
  assert.deepStrictEqual(r.map((x) => x.estado), ['concluido', 'liberado', 'bloqueado']);
  assert.strictEqual(Ni.atual(r), 1);
  r = Ni.estadoNiveis(t, { ctfl: { m0: 80, m1: 90 } }, true);
  assert.deepStrictEqual(r.map((x) => x.estado), ['concluido', 'concluido', 'embreve']);
  assert.strictEqual(Ni.atual(Ni.estadoNiveis(F.trilha('a', [{ id: 0, modulos: ['m'] }]), { a: { m: 100 } }, true)), null);
  r = Ni.estadoNiveis(t, { ctfl: { m0: 100 } }, false);
  assert.ok(r.every((x) => x.estado === 'bloqueado'));
  assert.match(r[0].motivo, /Libere a trilha CTFL antes/);
  assert.strictEqual(JSON.stringify(t), copia);
  assert.deepStrictEqual(Ni.estadoNiveis({ id: 'x' }, {}, true), []);
});

test('vizinhos e busca de nível', () => {
  const t = F.trilha('ctfl', [{ id: 0, modulos: [] }, { id: 1, modulos: [] }, { id: 2, modulos: [] }]);
  assert.strictEqual(Ni.vizinhos(t, 0).anterior, null);
  assert.strictEqual(Ni.vizinhos(t, 1).anterior.id, 0);
  assert.strictEqual(Ni.vizinhos(t, 1).proximo.id, 2);
  assert.strictEqual(Ni.vizinhos(t, 2).proximo, null);
  assert.deepStrictEqual(Ni.vizinhos(t, 9), { anterior: null, proximo: null });
  assert.strictEqual(Ni.porId(t, 2).id, 2);
  assert.strictEqual(Ni.porId(t, 5), null);
  assert.deepStrictEqual(Ni.vizinhos({}, 0), { anterior: null, proximo: null });
});

test('AC-08: leitura concluída grava e emite uma única vez', () => {
  const st = S.criar({ storage: null }); const bus = Ev.criar(); const vistos = [];
  bus.on('nivel:concluido', (d) => vistos.push(d));
  assert.strictEqual(Pr.lida(st, 'ctfl', 1), false);
  assert.strictEqual(Pr.concluir(st, bus, 'ctfl', 1), true);
  assert.strictEqual(Pr.concluir(st, bus, 'ctfl', 1), false);
  assert.strictEqual(Pr.lida(st, 'ctfl', 1), true);
  assert.strictEqual(Pr.lida(st, 'ctfl', 2), false);
  assert.deepStrictEqual(vistos, [{ trilha: 'ctfl', nivel: 1 }]);
  assert.strictEqual(Pr.chave('act', 3), 'act.leitura.3');
});

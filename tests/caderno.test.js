'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Doc, janela } = require('./fakedom');
const F = require('./fixtures');
const C = require('../js/avaliacao/caderno');
const CU = require('../js/ui/caderno-ui');
const P = require('../js/ui/pagina');
const S = require('../js/dados/armazenamento');
const Ev = require('../js/nucleo/eventos');
const N = require('../js/nucleo/eventos-nomes');
const Est = require('../js/trilhas/estado');
const Av = require('../js/ui/avisos');
const B = require('../js/avaliacao/banco');

const D = C.DIA;
const loja = () => S.criar({ storage: null });

test('registrarErros cria a escada, ignora ids inválidos e conta repetições', () => {
  const st = loja();
  assert.strictEqual(C.registrarErros(st, 'ctfl', ['m1-q1', 'lixo', 'm2-q3'], 1000), 2);
  assert.strictEqual(C.registrarErros(st, 'ctfl', null, 1000), 0);
  C.registrarErros(st, 'ctfl', ['m1-q1'], 5000);
  const c = C.ler(st, 'ctfl');
  assert.strictEqual(c.itens['m1-q1'].erros, 2);
  assert.strictEqual(c.itens['m1-q1'].proxima, 5000 + D);
  assert.strictEqual(c.itens['m2-q3'].modulo, 'm2');
  assert.strictEqual(C.moduloDe('x'), null);
});

test('três acertos seguidos dominam; erro volta ao início', () => {
  const st = loja();
  C.registrarErros(st, 'ctfl', ['m1-q1'], 0);
  assert.strictEqual(C.responder(st, 'ctfl', 'nada', true, 0), null);
  assert.strictEqual(C.responder(st, 'ctfl', 'm1-q1', true, D).proxima, D + 3 * D);
  assert.strictEqual(C.responder(st, 'ctfl', 'm1-q1', true, 4 * D).proxima, 4 * D + 7 * D);
  let i = C.responder(st, 'ctfl', 'm1-q1', false, 11 * D);
  assert.strictEqual(i.passo, 0); assert.strictEqual(i.erros, 2);
  C.responder(st, 'ctfl', 'm1-q1', true, 12 * D); C.responder(st, 'ctfl', 'm1-q1', true, 15 * D);
  i = C.responder(st, 'ctfl', 'm1-q1', true, 22 * D);
  assert.strictEqual(i.dominada, true);
  assert.strictEqual(C.devidas(st, 'ctfl', 99 * D).length, 0);
});

test('devidas ordena por data e resumo conta tudo', () => {
  const st = loja();
  C.registrarErros(st, 'ctfl', ['m2-q1'], 0); C.registrarErros(st, 'ctfl', ['m1-q1', 'm1-q2'], 10);
  assert.deepStrictEqual(C.devidas(st, 'ctfl', D).map((x) => x.id), ['m2-q1']);
  assert.deepStrictEqual(C.devidas(st, 'ctfl', 2 * D).map((x) => x.id), ['m2-q1', 'm1-q1', 'm1-q2']);
  const r = C.resumo(st, 'ctfl', D);
  assert.deepStrictEqual([r.total, r.ativas, r.dominadas, r.devidas, r.proxima], [3, 3, 0, 1, D + 10]);
  assert.strictEqual(C.resumo(st, 'outra', 0).proxima, null);
});

test('dado corrompido é ignorado', () => {
  const st = loja();
  st.gravar('ctfl.caderno', { itens: { 'm1-q1': { modulo: 1 } } });
  assert.strictEqual(C.resumo(st, 'ctfl', 0).total, 0);
});

test('ligar registra erros dos eventos de prova e desliga', () => {
  const st = loja(); const bus = Ev.criar();
  const off = C.ligar(bus, st, () => 0);
  bus.emit(N.TESTE_REPROVADO, { trilha: 'ctfl', etapa: 'x', nota: 10, erradas: ['m1-q1'] });
  bus.emit(N.TESTE_APROVADO, { trilha: 'ctfl', etapa: 'x', nota: 90, erradas: ['m1-q2'] });
  bus.emit(N.TESTE_APROVADO, {});
  assert.strictEqual(C.resumo(st, 'ctfl', 0).total, 2);
  off(); bus.emit(N.TESTE_REPROVADO, { trilha: 'ctfl', erradas: ['m1-q3'] });
  assert.strictEqual(C.resumo(st, 'ctfl', 0).total, 2);
  C.ligar(Ev.criar(), st);
});

// ---- UI ----
function montar(search, preparar) {
  B.limpar();
  const trilhas = [F.trilha('ctfl', [{ id: 1, modulos: ['m1', 'm2'] }])];
  trilhas[0].titulo = 'CTFL 4.0';
  const st = loja(); const bus = Ev.criar();
  const n = P.lerNotas(st, trilhas);
  const itens = P.itensCatalogo(trilhas, Est.calcular(trilhas, n));
  const doc = new Doc(); const ponto = doc.ponto('aula');
  const avisos = Av.criar(doc, doc.ponto('conteudo'));
  const w = janela(doc, 'https:', search);
  const relogio = { t: 10 * D };
  const ctx = { trilhas, notas: n, store: st, bus, avisos, itens, agora: () => relogio.t };
  if (preparar) { preparar(st); }
  return { doc, ponto, w, ctx, st };
}
const botao = (m, t) => m.ponto.achar((n) => n.tag === 'button' && n.textContent.startsWith(t))[0];
const scripts = (m) => m.doc.body.filhos.filter((f) => f.tag === 'script');
const erros = (st, ids, t) => C.registrarErros(st, 'ctfl', ids, t);

test('dias formata singular e plural', () => {
  assert.strictEqual(CU.dias(D, 0), 'daqui a 1 dia');
  assert.strictEqual(CU.dias(3 * D, 0), 'daqui a 3 dias');
});

test('sem ?trilha: vazio, depois lista com revisar e próxima data', () => {
  let m = montar('');
  assert.strictEqual(CU.paginaCaderno(m.doc, m.w, m.ctx), 'vazio');
  assert.match(m.ponto.textContent, /Nada por aqui/);
  m = montar('', (st) => erros(st, ['m1-q1'], 0));
  assert.strictEqual(CU.paginaCaderno(m.doc, m.w, m.ctx), 'lista');
  assert.match(m.ponto.textContent, /1 para revisar hoje/);
  assert.strictEqual(m.ponto.porTag('a')[0].attrs.href, 'caderno.html?trilha=ctfl');
  m = montar('', (st) => erros(st, ['m1-q1'], 10 * D));
  CU.paginaCaderno(m.doc, m.w, m.ctx);
  assert.match(m.ponto.textContent, /Próxima revisão daqui a 1 dia/);
  assert.strictEqual(m.ponto.porTag('a').length, 0);
});

test('página sem ponto e trilha desconhecida', () => {
  const m = montar('?trilha=xyz');
  assert.ok(CU.paginaCaderno(m.doc, m.w, m.ctx));
  assert.strictEqual(CU.paginaCaderno(new Doc(), m.w, m.ctx), null);
});

test('nada devido hoje', () => {
  const m = montar('?trilha=ctfl', (st) => erros(st, ['m1-q1'], 10 * D));
  assert.strictEqual(CU.paginaCaderno(m.doc, m.w, m.ctx), 'vazio-hoje');
});

test('falha de carga oferece tentar novamente', () => {
  const m = montar('?trilha=ctfl', (st) => erros(st, ['m1-q1'], 0));
  assert.strictEqual(CU.paginaCaderno(m.doc, m.w, m.ctx), 'carregando');
  scripts(m)[0].onerror();
  assert.match(m.ponto.textContent, /Não foi possível carregar a revisão/);
  botao(m, 'Tentar novamente').disparar('click');
  assert.strictEqual(scripts(m).length, 2);
});

function responderCerto(m, q) {
  const g = F.gabarito(q);
  const campo = m.ponto.porTag('fieldset')[0];
  const r = campo.achar((n) => n.attrs.type === 'radio' && n.attrs.value === String(g))[0];
  r.disparar('change');
}

test('sessão: conferir sem responder avisa; acerto avança a escada; erro volta; fim', () => {
  const m = montar('?trilha=ctfl', (st) => erros(st, ['m1-q1', 'm1-q2'], 0));
  B.registrar('ctfl', 'm1', F.bancoModulo('m1'), m1de(m));
  assert.strictEqual(CU.paginaCaderno(m.doc, m.w, m.ctx), 'carregando');
  assert.match(m.ponto.textContent, /Revisão: CTFL 4.0/);
  assert.match(m.ponto.textContent, /Questão 1 de 2/);
  botao(m, 'Conferir').disparar('click');
  assert.strictEqual(m.st.ler('ctfl.caderno', null).itens['m1-q1'].passo, 0);
  const q1 = B.obter('ctfl', 'm1').find((q) => q.id === 'm1-q1');
  responderCerto(m, q1);
  botao(m, 'Conferir').disparar('click');
  assert.match(m.ponto.textContent, /Certa/);
  assert.strictEqual(m.st.ler('ctfl.caderno', null).itens['m1-q1'].passo, 1);
  botao(m, 'Próxima questão').disparar('click');
  botao(m, 'Conferir');
  responderErrado(m);
  botao(m, 'Conferir').disparar('click');
  assert.match(m.ponto.textContent, /Errada/);
  botao(m, 'Ver resultado').disparar('click');
  assert.match(m.ponto.textContent, /Revisão concluída/);
  assert.match(m.ponto.textContent, /1 de 2 certas/);
});

function responderErrado(m) {
  const campo = m.ponto.porTag('fieldset')[0];
  const rs = campo.achar((n) => n.attrs.type === 'radio');
  rs[0].disparar('change');
}
function m1de(m) { return m.ctx.trilhas[0].niveis[0].modulos.find((x) => x.id === 'm1'); }

test('questão que não existe mais é pulada', () => {
  const m = montar('?trilha=ctfl', (st) => erros(st, ['m1-q99'], 0));
  B.registrar('ctfl', 'm1', F.bancoModulo('m1'), m1de(m));
  CU.paginaCaderno(m.doc, m.w, m.ctx);
  assert.match(m.ponto.textContent, /Revisão concluída/);
});

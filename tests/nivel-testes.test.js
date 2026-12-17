'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Doc, janela } = require('./fakedom');
const F = require('./fixtures');
const TU = require('../js/ui/trilha-ui');
const P = require('../js/ui/pagina');
const S = require('../js/dados/armazenamento');
const Ev = require('../js/nucleo/eventos');
const Est = require('../js/trilhas/estado');

function montar(notas) {
  const trilhas = [F.trilha('ctfl', [{ id: 1, modulos: ['m1', 'm2'] }, { id: 2, modulos: ['m3'] }])];
  trilhas[0].titulo = 'CTFL';
  const st = S.criar({ storage: null });
  Object.keys(notas || {}).forEach((m) => st.gravar('ctfl.nota.' + m, notas[m]));
  const n = P.lerNotas(st, trilhas);
  const itens = P.itensCatalogo(trilhas, Est.calcular(trilhas, n));
  const doc = new Doc(); const ponto = doc.ponto('aula');
  const w = janela(doc, 'https:', '?trilha=ctfl&n=1');
  return { doc, ponto, w, ctx: { trilhas, notas: n, store: st, bus: Ev.criar(), itens } };
}

test('o fim do nível mostra o teste de cada módulo, com link só quando liberado', () => {
  const m = montar();
  assert.strictEqual(TU.paginaNivel(m.doc, m.w, m.ctx), 'aula');
  const sec = m.ponto.porClasse('testes-nivel')[0];
  const links = sec.porTag('a');
  assert.strictEqual(links.length, 1);
  assert.strictEqual(links[0].attrs.href, 'quiz.html?trilha=ctfl&prova=teste-m1');
  assert.match(sec.textContent, /Antes, aprove/);
});

test('depois de aprovar o primeiro, o segundo teste libera e mostra a nota', () => {
  const m = montar({ m1: 85 });
  m.ctx.store.gravar('ctfl.prova.teste-m1', { melhor: 85, tentativas: 1, aprovada: true, ultima: 85, ids: [] });
  TU.paginaNivel(m.doc, m.w, m.ctx);
  const sec = m.ponto.porClasse('testes-nivel')[0];
  assert.strictEqual(sec.porTag('a').length, 2);
  assert.match(sec.textContent, /melhor nota 85%/);
});

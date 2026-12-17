'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { Doc } = require('./fakedom');
const resultado = require('../js/ui/resultado-ui');

test('A barra decorativa acompanha a nota sem mudar a leitura do resultado', () => {
  for (const nota of [0, 72, 100]) {
    const doc = new Doc();
    const grupo = { acertos: 0, total: 1, pontos: 0 };
    resultado.mostrar(doc, doc.body, {}, {
      nota, aprovado: nota >= 70, itens: [], revisar: [], acertos: 0, total: 2,
      desempenho: { facilMedia: grupo, dificil: grupo }
    }, {});
    const barras = doc.body.achar(el => el.tag === 'progress');
    assert.equal(barras.length, 1);
    assert.equal(barras[0].attrs.max, '100');
    assert.equal(barras[0].attrs.value, String(nota));
    assert.equal(barras[0].pai.attrs['aria-hidden'], 'true');
    assert.ok(doc.body.textContent.includes(nota + '%'));
  }
});

test('Versão, data e histórico sem JavaScript acompanham a entrega', () => {
  const versao = require('../js/config/versao');
  const ler = f => require('node:fs').readFileSync(require('node:path').join(__dirname, '..', f), 'utf8');
  const data = versao.data.split('-').reverse().join('/');
  const historico = ler('js/ui/central-ui.js');
  assert.ok(historico.includes(versao.numero + ' · ' + data));
  assert.ok(historico.indexOf(versao.numero) < historico.indexOf('0.19.0'));
  for (const pagina of ['novidades.html', 'privacidade.html']) {
    assert.ok(ler(pagina).includes('<noscript>Versão ' + versao.numero));
  }
});

test('Retorno, âncora e quadro preservam a posição na primeira pintura', () => {
  const iniciar = require('../js/ui/tema-inicial').rodar;
  for (const modo of ['navigate', 'back_forward', 'ancora', 'quadro']) {
    const w = {
      document: new Doc(), location: { hash: modo === 'ancora' ? '#m00' : '' },
      performance: { getEntriesByType: () => [{ type: modo }] },
      QA: { tema: { iniciar() {} }, armazenamento: { padrao() {} } }
    };
    w.parent = modo === 'quadro' ? {} : w;
    iniciar(w);
    assert.equal(w.document.documentElement.getAttribute('data-restaurar') !== null, modo !== 'navigate');
  }
});

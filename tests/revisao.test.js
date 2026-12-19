'use strict';
// Change 00021: revisão em cartões, tempo de leitura e sumário agrupado.
const test = require('node:test');
const assert = require('node:assert');
const { Doc } = require('./fakedom');
const F = require('./fixtures');
const M = require('../js/trilhas/modelo');
const L = require('../js/trilhas/leitura');
const Aula = require('../js/ui/aula-ui');

const CARTOES = [
  { grupo: '1.1 Objetivos', tipo: 'escolha', pergunta: 'Qual é o objetivo?', resposta: 'Informar decisões.', porque: 'É da lista.' },
  { grupo: '1.1 Objetivos', tipo: 'ordem', pergunta: 'Qual é a ordem?', resposta: ['Reproduzir', 'Diagnosticar', 'Corrigir'] },
  { grupo: '1.3 Princípios', tipo: 'associacao', pergunta: 'Associe.', pares: [['Nada achado', 'Presença'], ['Tudo é inviável', 'Exaustivo']] },
  'Qual atividade corrige o defeito? Depuração. O teste só revela.',
  'Falso: o teste estático não reproduz falhas.'
];

test('AC-03: cartões estruturados e itens em texto passam na validação', () => {
  assert.ok(M.validarModulo(F.modulo('m1', { revisao: CARTOES })).ok);
  assert.ok(M.validarModulo(F.modulo('m1', { revisao: ['só texto'] })).ok);
});

test('AC-03: cartões inválidos reprovam o módulo', () => {
  const ruins = [
    { pergunta: 'Sem resposta?' },
    { pergunta: 'Formato?', resposta: 'x', tipo: 'desconhecido' },
    { pergunta: 'Campo extra?', resposta: 'x', nota: 'y' },
    { pergunta: 'Resposta vazia?', resposta: [] },
    { pergunta: 'Par torto?', pares: [['só um']] },
    { pergunta: 'Pares e resposta ruim?', resposta: 3, pares: [['a', 'b'], ['c', 'd']] },
    { pergunta: 'Grupo ruim?', resposta: 'x', grupo: '<b>' },
    { pergunta: '', resposta: 'x' },
    ['lista'], null, 7
  ];
  ruins.forEach((c) => {
    assert.strictEqual(M.cartaoOk(c), false, JSON.stringify(c));
    assert.strictEqual(M.validarModulo(F.modulo('m1', { revisao: [c] })).ok, false);
  });
  assert.strictEqual(M.validarModulo(F.modulo('m1', { revisao: [] })).ok, false);
});

test('AC-04: a revisão fica fora do tempo de leitura e tem estimativa própria', () => {
  const sem = F.modulo('m1');
  const com = F.modulo('m1', { revisao: CARTOES });
  assert.strictEqual(L.minutos(com), L.minutos(sem));
  assert.strictEqual(L.minutosRevisao(sem), 0);
  assert.strictEqual(L.minutosRevisao(com), 1);
  const longa = F.modulo('m1', { revisao: Array.from({ length: 40 }, () => 'palavra '.repeat(40)) });
  assert.strictEqual(L.minutosRevisao(longa), 10);
});

test('AC-03: cartões viram details com selo, grupo, ordem, pares e justificativa', () => {
  const doc = new Doc(); const ponto = doc.createElement('div');
  Aula.modulo(doc, ponto, F.modulo('m1', { revisao: CARTOES }));
  const secao = ponto.achar((n) => n.attrs.id === 'm1-revisao')[0];
  assert.ok(secao);
  assert.strictEqual(secao.porTag('details').length, 4);
  assert.strictEqual(secao.porClasse('afirmacao').length, 1);
  assert.deepStrictEqual(secao.porTag('h4').map((h) => h.textContent), ['1.1 Objetivos 2', '1.3 Princípios 1']);
  assert.deepStrictEqual(secao.porClasse('selo-formato').map((s) => s.textContent), ['Conceito', 'Ordem', 'Associação']);
  assert.strictEqual(secao.porTag('ol').length, 1);
  assert.strictEqual(secao.porClasse('pares')[0].porTag('li').length, 2);
  assert.match(secao.textContent, /Por quê: É da lista\./);
  assert.match(secao.textContent, /5 cartões · ≈ 1 min/);
  const perguntas = secao.porClasse('pergunta-revisao').map((p) => p.textContent);
  assert.ok(perguntas.includes('Qual atividade corrige o defeito?'));
  assert.match(ponto.textContent, /revisão com 5 cartões/);
});

test('AC-03: o botão abre e fecha todas as respostas', () => {
  const doc = new Doc(); const ponto = doc.createElement('div');
  Aula.modulo(doc, ponto, F.modulo('m1', { revisao: CARTOES }));
  const botao = ponto.porClasse('abrir-todas')[0];
  const cartoes = ponto.porTag('details');
  botao.disparar('click');
  assert.ok(cartoes.every((c) => 'open' in c.attrs));
  assert.strictEqual(botao.attrs['aria-pressed'], 'true');
  assert.strictEqual(botao.textContent, 'Fechar todas as respostas');
  botao.disparar('click');
  assert.ok(cartoes.every((c) => !('open' in c.attrs)));
  assert.strictEqual(botao.textContent, 'Abrir todas as respostas');
});

test('revisão só com afirmações não mostra o botão e usa o singular', () => {
  const doc = new Doc(); const ponto = doc.createElement('div');
  Aula.modulo(doc, ponto, F.modulo('m1', { revisao: ['Falso: nada a revelar.'] }));
  assert.strictEqual(ponto.porClasse('abrir-todas').length, 0);
  assert.match(ponto.textContent, /1 cartão · ≈ 1 min/);
  assert.match(ponto.textContent, /revisão com 1 cartão(?!s)/);
});

test('dividir separa a pergunta só quando o ponto de interrogação está no começo', () => {
  assert.deepStrictEqual(Aula.dividir('Qual é o termo? Defeito.'), { pergunta: 'Qual é o termo?', resposta: 'Defeito.' });
  assert.deepStrictEqual(Aula.dividir('Curto? x'), { pergunta: 'Curto? x' });
  assert.deepStrictEqual(Aula.dividir('Sem pergunta alguma.'), { pergunta: 'Sem pergunta alguma.' });
});

test('RF-01: termo inicial em negrito, ícone e destaque por seção', () => {
  const doc = new Doc(); const ponto = doc.createElement('div');
  Aula.modulo(doc, ponto, F.modulo('m1', { armadilhas: ['Confundir teste com QA: são coisas diferentes.', 'b', 'c'] }));
  const arm = ponto.achar((n) => n.attrs.id === 'm1-armadilhas')[0];
  assert.match(arm.attrs.class, /destaque destaque-alerta/);
  assert.strictEqual(arm.porTag('strong')[0].textContent, 'Confundir teste com QA:');
  assert.strictEqual(arm.porTag('h3')[0].porClasse('icone')[0].attrs['data-icone'], 'triangle-alert');
});

test('RF-02: sumário agrupa as seções sob cada módulo', () => {
  const doc = new Doc(); const corpo = doc.createElement('div');
  const itens = Aula.modulo(doc, corpo, F.modulo('m1')).concat(Aula.modulo(doc, corpo, F.modulo('m2')));
  const nav = doc.createElement('div');
  assert.strictEqual(Aula.sumario(doc, nav, itens), itens.length);
  const grupos = nav.porClasse('sumario-modulo');
  assert.strictEqual(grupos.length, 2);
  assert.strictEqual(grupos[0].porClasse('sumario-secoes')[0].porTag('a').length, itens.length / 2 - 1);
  assert.strictEqual(nav.porTag('a').length, itens.length);
  const semModulo = doc.createElement('div');
  Aula.sumario(doc, semModulo, [{ id: 'x', titulo: 'Solta' }]);
  assert.strictEqual(semModulo.porClasse('sumario-modulo').length, 1);
});

test('RF-05: a M01 usa cartões estruturados e pontos-chave curtos', () => {
  const mod = require('../js/conteudo/ctfl/aula-m01').modulo;
  assert.ok(M.validarModulo(mod).ok);
  assert.ok(mod.revisao.length >= 40 && mod.revisao.length <= 50, String(mod.revisao.length));
  mod.revisao.forEach((c) => {
    assert.strictEqual(typeof c, 'object');
    assert.ok(c.grupo && c.tipo, c.pergunta);
  });
  assert.deepStrictEqual([...new Set(mod.revisao.map((c) => c.grupo.slice(0, 3)))], ['1.1', '1.2', '1.3']);
  mod.pontos.forEach((p) => assert.ok(p.length <= 200, p));
});

// Change 00023: cartões enriquecidos e "Confira se entendeu" ao longo da aula.
const RICO = { grupo: '1.1 Objetivos', tipo: 'escolha', pergunta: 'O que é objeto de teste?', resposta: 'O item testado.',
  porque: 'Qualquer produto de trabalho.', exemplo: 'O manual também.', armadilha: 'Só o código.', rever: 'oque', confira: 'oque' };

test('AC-06: exemplo, armadilha, rever e confira são válidos e apontam para seções da aula', () => {
  assert.ok(M.cartaoOk(RICO));
  assert.ok(M.validarModulo(F.modulo('m1', { revisao: [RICO] })).ok);
  [{ exemplo: '<b>' }, { armadilha: 3 }, { rever: 'Oque' }, { confira: '' }].forEach((x) => {
    assert.strictEqual(M.cartaoOk(Object.assign({}, RICO, x)), false, JSON.stringify(x));
  });
  ['revisao', 'inexistente', 'veja'].forEach((chave) => {
    const r = M.validarModulo(F.modulo('m1', { revisao: [Object.assign({}, RICO, { rever: chave })] }));
    assert.strictEqual(r.ok, false, chave);
    assert.match(r.problemas.join(' '), /aponta para a seção inexistente/);
    assert.strictEqual(M.validarModulo(F.modulo('m1', { revisao: [Object.assign({}, RICO, { confira: chave })] })).ok, false, chave);
  });
  const demais = Array.from({ length: M.MAX_CONFIRA + 1 }, () => RICO);
  assert.match(M.validarModulo(F.modulo('m1', { revisao: demais })).problemas.join(' '), /mais de 3 cartões/);
  assert.ok(M.validarModulo(F.modulo('m1', { revisao: [null].concat([RICO]) })).ok === false);
});

test('AC-06: o cartão mostra exemplo, armadilha e o link para a seção da aula', () => {
  const doc = new Doc(); const ponto = doc.createElement('div');
  Aula.modulo(doc, ponto, F.modulo('m1', { revisao: [RICO, CARTOES[0]] }));
  const secao = ponto.achar((n) => n.attrs.id === 'm1-revisao')[0];
  assert.match(secao.textContent, /No dia a dia: O manual também\./);
  assert.match(secao.textContent, /Armadilha da prova: Só o código\./);
  const link = secao.porClasse('rever-na-aula')[0].porTag('a')[0];
  assert.strictEqual(link.attrs.href, '#m1-oque');
  assert.ok(ponto.achar((n) => n.attrs.id === 'm1-oque').length);
  assert.match(link.textContent, /Rever na aula: O que é/);
  assert.strictEqual(secao.porClasse('rever-na-aula').length, 1);
  assert.strictEqual(secao.porClasse('nota-revisao').length, 2);
});

test('AC-07: o cartão também aparece em "Confira se entendeu", logo depois da seção, sem o link', () => {
  const doc = new Doc(); const ponto = doc.createElement('div');
  Aula.modulo(doc, ponto, F.modulo('m1', { revisao: [RICO, CARTOES[0]] }));
  const oque = ponto.achar((n) => n.attrs.id === 'm1-oque')[0];
  const bloco = oque.porClasse('confira');
  assert.strictEqual(bloco.length, 1);
  assert.match(bloco[0].textContent, /Confira se entendeu/);
  assert.strictEqual(bloco[0].porTag('details').length, 1);
  assert.match(bloco[0].textContent, /Armadilha da prova/);
  assert.strictEqual(bloco[0].porClasse('rever-na-aula').length, 0);
  assert.strictEqual(ponto.porClasse('confira').length, 1);
  assert.strictEqual(ponto.achar((n) => n.attrs.id === 'm1-revisao')[0].porTag('details').length, 2);
  const botao = ponto.porClasse('abrir-todas')[0];
  botao.disparar('click');
  assert.ok(!('open' in bloco[0].porTag('details')[0].attrs), 'o botão da revisão não abre os cartões da aula');
});

test('RF-08: na M01 todo cartão tem exemplo, armadilha e rever, com 2 ou 3 cartões por parada', () => {
  const mod = require('../js/conteudo/ctfl/aula-m01').modulo;
  assert.ok(M.validarModulo(mod).ok);
  mod.revisao.forEach((c) => {
    assert.ok(c.exemplo && c.armadilha && c.rever, c.pergunta);
    assert.ok(c.exemplo.length <= 220 && c.armadilha.length <= 220, c.pergunta);
  });
  const por = {};
  mod.revisao.forEach((c) => { if (c.confira) { por[c.confira] = (por[c.confira] || 0) + 1; } });
  assert.ok(Object.keys(por).length >= 5, JSON.stringify(por));
  Object.values(por).forEach((n) => assert.ok(n >= 2 && n <= 3, JSON.stringify(por)));
});

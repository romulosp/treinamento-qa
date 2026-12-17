'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Doc, janela } = require('./fakedom');
const F = require('./fixtures');
const Q = require('../js/ui/quiz-ui');
const QU = require('../js/ui/questao-ui');
const RU = require('../js/ui/resultado-ui');
const P = require('../js/ui/pagina');
const S = require('../js/dados/armazenamento');
const Ev = require('../js/nucleo/eventos');
const Est = require('../js/trilhas/estado');
const Av = require('../js/ui/avisos');
const B = require('../js/avaliacao/banco');
const Pr = require('../js/avaliacao/prova');

function montar(search, opc) {
  B.limpar();
  const trilhas = [F.trilha('ctfl', [{ id: 1, modulos: ['m1', 'm2'] }])];
  trilhas[0].titulo = 'CTFL 4.0';
  const st = S.criar({ storage: null }); const bus = Ev.criar();
  const n = P.lerNotas(st, trilhas);
  const itens = P.itensCatalogo(trilhas, Est.calcular(trilhas, n));
  const doc = new Doc(); const ponto = doc.ponto('aula');
  const reg = doc.ponto('conteudo');
  const avisos = Av.criar(doc, reg);
  const w = janela(doc, 'https:', search);
  const timers = []; w.setInterval = (fn) => { timers.push(fn); return timers.length; };
  w.clearInterval = (id) => { timers[id - 1] = null; };
  const relogio = { t: 1000 };
  const ctx = Object.assign({ trilhas, notas: n, store: st, bus, avisos, itens, agora: () => relogio.t }, opc || {});
  return { doc, ponto, w, ctx, st, bus, avisos, relogio, timers, trilhas };
}
const scripts = (m) => m.doc.body.filhos.filter((f) => f.tag === 'script');
function bancoOk(m, id) { return B.registrar('ctfl', id, F.bancoModulo(id), m.trilhas[0].niveis[0].modulos.find((x) => x.id === id)); }
const botao = (m, txt) => m.ponto.achar((n) => n.tag === 'button' && n.textContent.startsWith(txt))[0];
const tem = (m, re) => re.test(m.ponto.textContent);

test('painel mostra as etapas com estado e links; só a primeira está liberada', () => {
  const m = montar('?trilha=ctfl');
  assert.strictEqual(Q.paginaQuiz(m.doc, m.w, m.ctx), 'painel');
  const cartoes = m.ponto.porClasse('cartao');
  assert.ok(cartoes.length >= 3);
  assert.match(cartoes[0].textContent, /Fazer a prova/);
  assert.match(cartoes[1].textContent, /Melhor nota: —/);
  assert.strictEqual(cartoes[1].porTag('a').length, 0);
});

test('avaliação inexistente e bloqueada mostram aviso com link', () => {
  let m = montar('?trilha=ctfl&prova=nada');
  assert.strictEqual(Q.paginaQuiz(m.doc, m.w, m.ctx), 'inexistente');
  assert.match(m.ponto.textContent, /não encontrada/);
  m = montar('?trilha=ctfl&prova=teste-m2');
  assert.strictEqual(Q.paginaQuiz(m.doc, m.w, m.ctx), 'bloqueada');
  assert.match(m.ponto.textContent, /bloqueada/);
});

test('trilha desconhecida e página sem ponto', () => {
  const m = montar('?trilha=xyz');
  assert.ok(Q.paginaQuiz(m.doc, m.w, m.ctx));
  const doc = new Doc();
  assert.strictEqual(Q.paginaQuiz(doc, m.w, m.ctx), null);
});

test('falha ao carregar o banco oferece "Tentar novamente" e recupera', () => {
  const m = montar('?trilha=ctfl&prova=teste-m1');
  assert.strictEqual(Q.paginaQuiz(m.doc, m.w, m.ctx), 'carregando');
  assert.match(m.ponto.textContent, /Carregando/);
  scripts(m)[0].onerror();
  assert.match(m.ponto.textContent, /Não foi possível carregar a prova/);
  botao(m, 'Tentar novamente').disparar('click');
  assert.strictEqual(scripts(m).length, 2);
  bancoOk(m, 'm1');
  scripts(m)[1].onload();
  assert.ok(botao(m, 'Começar a prova'));
});

function iniciar(m, estendido) {
  Q.paginaQuiz(m.doc, m.w, m.ctx);
  bancoOk(m, 'm1');
  scripts(m)[0].onload();
  if (estendido) {
    const c = m.ponto.achar((n) => n.tag === 'input' && n.attrs.type === 'checkbox')[0];
    c.checked = true; c.disparar('change');
  }
  botao(m, 'Começar a prova').disparar('click');
}

function responder(m, ind, q) {
  const campo = m.ponto.achar((n) => n.attrs.id === 'q-' + (ind + 1))[0];
  const g = F.gabarito(q);
  const f = q.formato;
  if (f === 'unica' || f === 'cenario' || f === 'vf') {
    const r = campo.achar((n) => n.attrs.type === 'radio' && n.attrs.value === String(g))[0];
    r.disparar('change');
  } else if (f === 'multi') {
    g.forEach((o) => {
      const c = campo.achar((n) => n.attrs.type === 'checkbox' && n.attrs.value === String(o))[0];
      c.checked = true; c.disparar('change');
    });
    const extra = campo.achar((n) => n.attrs.type === 'checkbox' && n.attrs.value === '1')[0];
    extra.checked = true; extra.disparar('change'); extra.checked = false; extra.disparar('change');
  } else if (f === 'ordenar') {
    for (let k = 0; k < 30; k++) {
      const lis = campo.porTag('li');
      const txt = lis.map((l) => l.filhos[0].textContent.trim());
      const p = txt.findIndex((t, i) => i > 0 && t < txt[i - 1]);
      if (p < 0) { break; }
      lis[p].porTag('button')[0].disparar('click');
    }
    campo.achar((n) => n.tag === 'button' && /Confirmar/.test(n.textContent))[0].disparar('click');
  } else if (f === 'associar') {
    g.forEach((v, i) => { const s = campo.achar((n) => n.attrs.id === 'q' + ind + '-p' + i)[0]; s.value = String(v); s.disparar('change'); });
  } else if (f === 'lacunas') {
    g.forEach((v, i) => { const s = campo.achar((n) => n.attrs.id === 'q' + ind + '-l' + i)[0]; s.value = v; s.disparar('change'); });
  } else {
    const i = campo.achar((n) => n.attrs.id === 'q' + ind + '-r')[0]; i.value = g; i.disparar('input');
  }
}

function questoesNaTela(m) {
  const banco = F.bancoModulo('m1');
  return m.ponto.porTag('fieldset').map((fs, i) => {
    const t = fs.porTag('legend')[0].textContent;
    return banco.find((q) => t === (i + 1) + '. ' + q.enunciado);
  });
}

test('início mostra tempo; +20% muda o tempo e o relógio só começa no clique', () => {
  const m = montar('?trilha=ctfl&prova=teste-m1');
  Q.paginaQuiz(m.doc, m.w, m.ctx);
  bancoOk(m, 'm1');
  scripts(m)[0].onload();
  assert.match(m.ponto.textContent, /15 questões em 15 minutos/);
  assert.strictEqual(m.st.ler(Pr.chaveSessao('ctfl', 'teste-m1'), null), null);
  const c = m.ponto.achar((n) => n.tag === 'input')[0];
  c.checked = true; c.disparar('change');
  assert.match(m.ponto.textContent, /em 18 minutos/);
  c.checked = false; c.disparar('change');
  assert.match(m.ponto.textContent, /em 15 minutos/);
});

test('responder tudo, corrigir e ver resultado com explicações e links', () => {
  const m = montar('?trilha=ctfl&prova=teste-m1');
  iniciar(m, false);
  assert.match(m.ponto.textContent, /Tempo restante: 15:00/);
  assert.match(m.ponto.textContent, /0 de 15 respondidas/);
  botao(m, 'Corrigir').disparar('click');
  assert.match(m.avisos.regiao.textContent, /faltam 15/);
  const qs = questoesNaTela(m);
  assert.strictEqual(qs.length, 15);
  qs.forEach((q, i) => { if (i !== 3) { responder(m, i, q); } });
  assert.match(m.ponto.textContent, /14 de 15 respondidas/);
  botao(m, 'Corrigir').disparar('click');
  assert.match(m.avisos.regiao.textContent, /faltam 1/);
  responder(m, 3, qs[3]);
  assert.match(m.ponto.textContent, /15 de 15 respondidas/);
  botao(m, 'Corrigir').disparar('click');
  assert.match(m.ponto.textContent, /100%/);
  assert.match(m.ponto.textContent, /✔ Aprovado/);
  assert.match(m.avisos.regiao.textContent, /aprovado/);
  assert.strictEqual(m.st.ler('ctfl.nota.m1', null), 100);
  assert.ok(m.ponto.porTag('details').length === 1);
  const links = m.ponto.porTag('a').filter((a) => /Revisar/.test(a.textContent));
  assert.strictEqual(links.length, 15);
  assert.strictEqual(links[0].attrs.href, 'nivel.html?trilha=ctfl&n=1#m1-oque');
  assert.ok(m.ponto.porTag('a').some((a) => /Próxima etapa/.test(a.textContent)));
  botao(m, 'Refazer').disparar('click');
  assert.match(m.ponto.textContent, /Carregando|Começar/);
});

test('recarregar durante a prova retoma o mesmo relógio', () => {
  const m = montar('?trilha=ctfl&prova=teste-m1');
  iniciar(m, true);
  assert.match(m.ponto.textContent, /Tempo restante: 18:00/);
  m.relogio.t = 1000 + 61 * 1000;
  const m2 = montar('?trilha=ctfl&prova=teste-m1', { store: m.st, agora: () => m.relogio.t });
  Q.paginaQuiz(m2.doc, m2.w, m2.ctx);
  bancoOk(m2, 'm1');
  scripts(m2)[0].onload();
  assert.match(m2.ponto.textContent, /Tempo restante: 16:59/);
});

test('avisos de 5 e 1 minuto e envio automático ao esgotar o tempo', () => {
  const m = montar('?trilha=ctfl&prova=teste-m1');
  iniciar(m, false);
  const tick = () => m.timers.find(Boolean)();
  m.relogio.t = 1000 + (15 * 60 - 300) * 1000; tick();
  assert.match(m.avisos.regiao.textContent, /5 minutos/);
  m.relogio.t = 1000 + (15 * 60 - 60) * 1000; tick();
  assert.match(m.avisos.regiao.textContent, /1 minuto/);
  const qs = questoesNaTela(m);
  responder(m, 0, qs[0]);
  m.relogio.t = 1000 + 15 * 60 * 1000; tick();
  assert.match(m.ponto.textContent, /O tempo acabou/);
  assert.match(m.ponto.textContent, /em branco contaram como erradas/);
  assert.match(m.ponto.textContent, /Explicações das questões erradas/);
  assert.match(m.ponto.textContent, /Por quê/);
  assert.strictEqual(m.timers.find(Boolean), undefined);
});

test('abrir a prova depois de esgotado o tempo envia na hora', () => {
  const m = montar('?trilha=ctfl&prova=teste-m1');
  iniciar(m, false);
  const m2 = montar('?trilha=ctfl&prova=teste-m1', { store: m.st, agora: () => 1000 + 16 * 60 * 1000 });
  Q.paginaQuiz(m2.doc, m2.w, m2.ctx);
  bancoOk(m2, 'm1');
  scripts(m2)[0].onload();
  assert.match(m2.ponto.textContent, /O tempo acabou/);
});

test('questões em branco e respostas erradas aparecem na correção de cada formato', () => {
  const banco = F.bancoModulo('m1');
  const doc = new Doc();
  banco.forEach((q) => {
    [undefined, F.gabarito(q)].forEach((r) => {
      const n = RU.detalhes(doc, q, r);
      assert.ok(n.length >= 1, q.formato);
    });
  });
  const vf = banco.find((q) => q.formato === 'vf');
  assert.match(RU.detalhes(doc, vf, false)[0].textContent, /Por quê: seria falso/);
  const mu = banco.find((q) => q.formato === 'multi');
  assert.ok(RU.detalhes(doc, mu, 'x')[0].textContent.length > 0);
  const ord = banco.find((q) => q.formato === 'ordenar');
  assert.match(RU.detalhes(doc, ord, [1, 0, 2, 3])[0].textContent, /b → a/);
  const num = banco.find((q) => q.formato === 'numerica');
  assert.match(RU.detalhes(doc, num, '')[0].textContent, /sem resposta/);
  assert.strictEqual(RU.hrefSecao({ id: 't', niveis: [] }, { modulo: 'x', secao: 'y' }), 'nivel.html?trilha=t&n=0#x-y');
});

test('resultado reprovado com tópicos a revisar e sem próxima etapa', () => {
  const m = montar('?trilha=ctfl&prova=teste-m1');
  const banco = F.bancoModulo('m1', ['oque', 'quando']);
  B.registrar('ctfl', 'm1', banco, m.trilhas[0].niveis[0].modulos[0]);
  const pv = Pr.iniciar(m.st, m.trilhas[0], require('../js/avaliacao/plano').montarPlano(m.trilhas[0])[0], banco, { agora: () => 1000 });
  const r = Pr.enviar(m.st, m.bus, pv, [], false);
  RU.mostrar(m.doc, m.ponto, m.trilhas[0], r, { proxima: { id: 'x' }, refazer: () => {} });
  assert.match(m.ponto.textContent, /✖ Não atingiu/);
  assert.match(m.ponto.textContent, /O que revisar/);
  assert.ok(!m.ponto.porTag('a').some((a) => /Próxima etapa/.test(a.textContent)));
});

test('ordenar pode ser reorganizado, mudar a ordem invalida a confirmação', () => {
  const doc = new Doc();
  const q = F.questao('ordenar', 'o1', 'm1');
  let avisos = 0;
  const it = QU.montar(doc, q, [0, 1, 2, 3], 0, () => { avisos++; });
  assert.strictEqual(it.respondida(), false);
  it.el.achar((n) => n.tag === 'button' && n.textContent === 'Confirmar esta ordem')[0].disparar('click');
  assert.deepStrictEqual(it.obter(), [0, 1, 2, 3]);
  it.el.porTag('li')[0].porTag('button')[1].disparar('click');
  assert.strictEqual(it.respondida(), false);
  it.el.porTag('li')[2].porTag('button')[0].disparar('click');
  assert.ok(avisos >= 3);
});

test('numérica e curta: espaços em branco não contam como resposta', () => {
  const doc = new Doc();
  const it = QU.montar(doc, F.questao('numerica', 'n1', 'm1'), [], 0, () => {});
  const campo = it.el.porTag('input')[0];
  campo.value = '  '; campo.disparar('change');
  assert.strictEqual(it.respondida(), false);
  campo.value = '10'; campo.disparar('change');
  assert.strictEqual(it.respondida(), true);
  assert.match(it.el.textContent, /casos/);
});

test('página de avaliações pelo iniciador usa o armazenamento e o catálogo', () => {
  const doc = new Doc(); doc.body.setAttribute('data-pagina', 'quiz'); doc.ponto('aula'); doc.ponto('conteudo');
  const w = janela(doc, 'https:', '?trilha=ctfl');
  w.localStorage = null;
  const r = P.iniciar(w, { store: S.criar({ storage: null }), bus: Ev.criar() });
  assert.strictEqual(r.pagina, 'quiz');
  assert.ok(r.resultado);
});

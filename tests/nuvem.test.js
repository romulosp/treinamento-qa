'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Doc, janela } = require('./fakedom');
const NV = require('../js/nuvem/google');
const NU = require('../js/ui/nuvem-ui');
const Cfg = require('../js/config/google-config');
const Bk = require('../js/dados/backup');
const P = require('../js/ui/pagina');
const S = require('../js/dados/armazenamento');

const CFG = { clientId: '123-abc.apps.googleusercontent.com' };

// Drive falso: guarda um arquivo e registra os pedidos.
function drive(opc = {}) {
  const e = { arquivo: opc.arquivo === undefined ? null : opc.arquivo, pedidos: [] };
  e.http = (m, url, cab, corpo, cb) => {
    e.pedidos.push({ m, url, cab, corpo });
    if (opc.rede) { cb('Sem conexão com o Google.'); return; }
    if (opc.status) { cb(null, { status: opc.status, texto: '' }); return; }
    if (m === 'GET' && url.includes('spaces=appDataFolder')) { cb(null, { status: 200, texto: opc.lixo ? 'x' : JSON.stringify({ files: e.arquivo === null ? [] : [{ id: 'f1' }] }) }); return; }
    if (m === 'GET') { cb(null, { status: 200, texto: e.arquivo }); return; }
    e.arquivo = m === 'POST' ? corpo.split('\r\n\r\n')[2].split('\r\n--')[0] : corpo; cb(null, { status: 200, texto: '{}' });
  };
  return e;
}

test('config: o client ID tem formato válido e os testes exigem o formato', () => {
  assert.strictEqual(NV.configurado(Cfg), true);
  assert.strictEqual(NV.configurado({ clientId: 'DEFINIR' }), false);
  assert.strictEqual(NV.configurado(null), false);
  assert.strictEqual(NV.ESCOPO.endsWith('drive.appdata'), true);
});

test('salvar cria o arquivo na pasta appData e depois atualiza', () => {
  const d = drive();
  let r; NV.salvar(d.http, 'tok', '{"a":1}', (e) => { r = e; });
  assert.strictEqual(r, null);
  assert.strictEqual(d.pedidos[1].m, 'POST');
  assert.ok(d.pedidos[1].corpo.includes('appDataFolder'));
  assert.strictEqual(d.pedidos[1].cab.Authorization, 'Bearer tok');
  d.arquivo = '{"a":1}';
  NV.salvar(d.http, 'tok', '{"a":2}', (e) => { r = e; });
  assert.strictEqual(d.pedidos[d.pedidos.length - 1].m, 'PATCH');
  assert.strictEqual(d.arquivo, '{"a":2}');
  NV.salvar(d.http, 'tok', 'x'.repeat(1048577), (e) => { r = e; });
  assert.match(r, /grande demais/);
  NV.salvar(d.http, 'tok', 5, (e) => { r = e; });
  assert.match(r, /grande demais/);
});

test('baixar: sem backup devolve nulo; com backup devolve o texto; erros viram mensagem', () => {
  let r;
  NV.baixar(drive().http, 't', (e, t) => { r = [e, t]; });
  assert.deepStrictEqual(r, [null, null]);
  NV.baixar(drive({ arquivo: 'dados' }).http, 't', (e, t) => { r = [e, t]; });
  assert.deepStrictEqual(r, [null, 'dados']);
  NV.baixar(drive({ status: 401 }).http, 't', (e) => { r = e; });
  assert.match(r, /expirada/);
  NV.baixar(drive({ status: 500 }).http, 't', (e) => { r = e; });
  assert.match(r, /erro 500/);
  NV.baixar(drive({ rede: true }).http, 't', (e) => { r = e; });
  assert.match(r, /Sem conexão/);
  NV.baixar(drive({ lixo: true }).http, 't', (e) => { r = e; });
  assert.match(r, /inesperada/);
  const so = drive({ arquivo: 'z' }); let falhou = null;
  const http = (m, u, c, b, cb) => (m === 'GET' && u.includes('alt=media') ? cb('quebrou') : so.http(m, u, c, b, cb));
  NV.baixar(http, 't', (e) => { falhou = e; });
  assert.strictEqual(falhou, 'quebrou');
  NV.salvar(drive({ status: 403 }).http, 't', '{}', (e) => { r = e; });
  assert.match(r, /expirada/);
  const sem = (m, u, c, b, cb) => (m === 'GET' ? cb(null, { status: 200, texto: JSON.stringify({ files: [] }) }) : cb(null, { status: 500, texto: '' }));
  NV.salvar(sem, 't', '{}', (e) => { r = e; });
  assert.match(r, /500/);
});

test('cliente padrão usa fetch da janela', () => {
  const w = { fetch: (url, o) => Promise.resolve({ status: 200, text: () => Promise.resolve('ok:' + o.method) }) };
  let r; NV.cliente(w)('GET', 'u', {}, null, (e, x) => { r = x; });
  return Promise.resolve().then(() => Promise.resolve()).then(() => Promise.resolve()).then(() => {
    assert.deepStrictEqual(r, { status: 200, texto: 'ok:GET' });
    const w2 = { fetch: () => Promise.reject(new Error('x')) };
    let e2; NV.cliente(w2)('GET', 'u', {}, null, (e) => { e2 = e; });
    return Promise.resolve().then(() => Promise.resolve()).then(() => assert.match(e2, /Sem conexão/));
  });
});

test('login: carrega o script, entra e sai; erros e janela fechada', () => {
  const doc = new Doc(); let r;
  NV.carregarGsi(doc, { google: { accounts: { oauth2: {} } } }, (e) => { r = e; });
  assert.strictEqual(r, null);
  const w = {};
  NV.carregarGsi(doc, w, (e) => { r = e; });
  const s = doc.body.filhos[0];
  s.onerror(); assert.match(r, /Não foi possível/);
  s.onload(); assert.match(r, /não respondeu/);
  w.google = { accounts: {} }; s.onload(); assert.strictEqual(r, null);

  let cbs;
  const mk = (resposta, fecha) => ({ google: { accounts: { oauth2: {
    initTokenClient: (o) => { cbs = o; return { requestAccessToken: () => { if (fecha) { o.error_callback(); } else { o.callback(resposta); } o.callback({ access_token: 'dup' }); } }; },
    revoke: (t, f) => f()
  } } } });
  NV.entrar(mk({ access_token: 'T' }), CFG, (e, t) => { r = [e, t]; });
  assert.deepStrictEqual(r, [null, 'T']);
  assert.strictEqual(cbs.scope, NV.ESCOPO);
  NV.entrar(mk({ error: 'x' }), CFG, (e) => { r = e; });
  assert.match(r, /não liberou/);
  NV.entrar(mk(null, true), CFG, (e) => { r = e; });
  assert.match(r, /fechada/);
  NV.entrar({}, CFG, (e) => { r = e; });
  assert.match(r, /iniciar o login/);
  let saiu = 0;
  NV.sair(mk(), 'T', () => saiu++); NV.sair({}, 'T', () => saiu++);
  assert.strictEqual(saiu, 2);
});

function montar(opc) {
  const doc = new Doc(); const ponto = doc.ponto('nuvem');
  const st = S.criar({ storage: null }); st.gravar('xp', { etapas: {}, revisoes: 2 });
  const w = janela(doc, 'https:');
  const m = NU.montar(doc, w, ponto, st, opc);
  return { doc, ponto, st, m };
}
const ok = { carregar: (d, w, cb) => cb(null), entrar: (w, c, cb) => cb(null, 'T'), sair: (w, t, cb) => cb() };

test('ui: sem configuração avisa; com login mostra salvar, restaurar e sair', () => {
  const a = montar({ config: { clientId: 'DEFINIR' } });
  a.m.entrar.disparar('click');
  assert.match(a.m.estado.textContent, /não foi configurado/);
  const d = drive();
  const b = montar(Object.assign({ config: CFG, http: d.http, agora: () => 1000 }, ok));
  assert.strictEqual(b.ponto.porTag('button').length, 1);
  b.m.restaurar.disparar('click');
  b.m.entrar.disparar('click');
  assert.strictEqual(b.ponto.porTag('button').length, 3);
  b.m.restaurar.disparar('click');
  assert.match(b.m.estado.textContent, /Ainda não há backup/);
  b.m.salvar.disparar('click');
  assert.match(b.m.estado.textContent, /salvo/);
  assert.ok(Bk.ler(d.arquivo).ok);
  const c = montar(Object.assign({ config: CFG, http: d.http }, ok));
  c.m.entrar.disparar('click');
  c.m.restaurar.disparar('click');
  assert.match(c.m.estado.textContent, /Restaurado: \d+ item/);
  d.arquivo = 'lixo';
  c.m.restaurar.disparar('click');
  assert.ok(c.m.estado.textContent.length > 5);
  c.m.sair.disparar('click');
  assert.match(c.m.estado.textContent, /saiu/);
  assert.strictEqual(c.ponto.porTag('button').length, 1);
});

test('ui: erros de carga, de login e de rede são mostrados', () => {
  const a = montar({ config: CFG, carregar: (d, w, cb) => cb('falha script') });
  a.m.entrar.disparar('click'); assert.strictEqual(a.m.estado.textContent, 'falha script');
  const b = montar({ config: CFG, carregar: ok.carregar, entrar: (w, c, cb) => cb('negado') });
  b.m.entrar.disparar('click'); assert.strictEqual(b.m.estado.textContent, 'negado');
  const c = montar(Object.assign({ config: CFG, http: drive({ rede: true }).http }, ok));
  c.m.entrar.disparar('click'); c.m.salvar.disparar('click');
  assert.match(c.m.estado.textContent, /Sem conexão/);
  c.m.restaurar.disparar('click');
  assert.match(c.m.estado.textContent, /Sem conexão/);
  const dd = montar({ config: CFG, sair: ok.sair });
  dd.m.sair.disparar('click');
  assert.match(dd.m.estado.textContent, /saiu/);
});

test('página de privacidade monta a nuvem quando há o ponto', () => {
  const doc = new Doc(); doc.ponto('nuvem'); doc.ponto('dados'); doc.ponto('cabecalho'); doc.ponto('rodape'); doc.ponto('conteudo');
  doc.body.setAttribute('data-pagina', 'privacidade');
  const r = P.iniciar(janela(doc, 'https:'), { store: S.criar({ storage: null }) });
  assert.strictEqual(r.resultado, 'privacidade');
  assert.ok(doc.getElementById('nuvem').porTag('button').length >= 1);
});

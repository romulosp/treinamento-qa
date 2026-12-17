'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Doc, janela, storageFalso } = require('./fakedom');
const S = require('../js/dados/armazenamento');
const T = require('../js/ui/tema');
const TI = require('../js/ui/tema-inicial');
const Cab = require('../js/ui/cabecalho');
const Rod = require('../js/ui/rodape');
const Av = require('../js/ui/avisos');
const Cui = require('../js/ui/catalogo-ui');
const P = require('../js/ui/pagina');
const C = require('../js/trilhas/catalogo');
const Ev = require('../js/nucleo/eventos');

const store = () => S.criar({ storage: storageFalso() });

test('AC-12: tema escolhido persiste; sem escolha segue o sistema', () => {
  const doc = new Doc(); const st = store();
  assert.strictEqual(T.iniciar(doc, st, { matches: false }), 'dark-saas');
  assert.strictEqual(doc.documentElement.getAttribute('data-tema'), 'dark-saas');
  assert.strictEqual(T.iniciar(doc, st, { matches: true }), 'light-suave');
  assert.strictEqual(T.iniciar(doc, st, null), 'dark-saas');
  assert.ok(T.alterar(doc, st, 'neon'));
  assert.strictEqual(doc.documentElement.getAttribute('data-tema'), 'neon');
  assert.strictEqual(T.iniciar(new Doc(), st, { matches: true }), 'neon');
  assert.strictEqual(T.alterar(doc, st, 'inexistente'), false);
  assert.strictEqual(T.TEMAS.length, 5);
});

test('alterar tema emite tema:alterado', () => {
  const vistos = []; const Eventos = Ev.global;
  Eventos.on('tema:alterado', (d) => vistos.push(d.tema));
  T.alterar(new Doc(), store(), 'dark-glass');
  assert.deepStrictEqual(vistos, ['dark-glass']);
});

test('tema-inicial aplica o tema antes da pintura', () => {
  assert.strictEqual(TI.rodar(null), null);
  assert.strictEqual(TI.rodar({ document: new Doc() }), null);
  const doc = new Doc();
  const w = { document: doc, QA: { tema: T, armazenamento: { padrao: () => store() } }, matchMedia: () => ({ matches: true }) };
  assert.strictEqual(TI.rodar(w), 'light-suave');
  delete w.matchMedia;
  assert.strictEqual(TI.rodar(w), 'dark-saas');
});

test('AC-11: rodapé completo e com DEFINIR some a linha', () => {
  const doc = new Doc(); const ponto = doc.createElement('footer');
  const cfg = { autor: 'Ana', pix: '123', licenca: 'MIT', licencaUrl: 'LICENSE.txt' };
  assert.strictEqual(Rod.montar(doc, ponto, cfg, { numero: '1.2.3' }), 4);
  const t = ponto.textContent;
  assert.match(t, /Desenvolvido por: Ana/);
  assert.match(t, /Versão 1\.2\.3/);
  assert.match(t, /Privacidade/);
  assert.match(t, /Ajude a manter este projeto vivo\./);
  assert.match(t, /Contribua via Pix: 123/);
  assert.match(t, /Licença MIT/);
  const p2 = doc.createElement('footer');
  assert.strictEqual(Rod.montar(doc, p2, Object.assign({}, cfg, { autor: 'DEFINIR', pix: ' ' }), { numero: '1' }), 2);
  assert.doesNotMatch(p2.textContent, /Desenvolvido|Pix|Ajude/);
  assert.strictEqual(Rod.ativo(5), false);
});

test('Sobre mostra o QR Code e o Pix Copia e Cola, como o Contribua', () => {
  const doc = new Doc(); const ponto = doc.createElement('dialog');
  const cfg = require('../js/config/rodape-config');
  Rod.montar(doc, ponto, cfg, { numero: '1' });
  assert.strictEqual(ponto.porTag('img')[0].attrs.src, cfg.pixQr);
  assert.strictEqual(ponto.porTag('textarea')[0].value, cfg.pixCodigo);
  assert.match(ponto.textContent, /Copiar código Pix/);
});

test('cabeçalho: menu com página atual, seletor de temas e aviso', () => {
  const doc = new Doc(); const ponto = doc.createElement('header'); const escolhas = [];
  const r = Cab.montar(doc, ponto, { pagina: 'novidades', temas: T.TEMAS, temaAtual: 'neon', aoTema: (id) => escolhas.push(id) });
  const atuais = ponto.achar((n) => n.attrs['aria-current'] === 'page');
  assert.strictEqual(atuais.length, 1);
  assert.strictEqual(atuais[0].textContent, 'Novidades');
  assert.strictEqual(ponto.porTag('option').length, 5);
  assert.strictEqual(ponto.achar((n) => n.tag === 'nav')[0].attrs['aria-label'], 'Principal');
  r.seletor.value = 'neon'; r.seletor.disparar('change');
  assert.deepStrictEqual(escolhas, ['neon']);
  const sel = ponto.porTag('option').filter((o) => 'selected' in o.attrs);
  assert.strictEqual(sel[0].attrs.value, 'neon');
});

test('avisos: região de status anuncia mensagens', () => {
  const doc = new Doc(); const ponto = doc.createElement('main');
  const a = Av.criar(doc, ponto);
  assert.strictEqual(a.regiao.attrs.role, 'status');
  assert.strictEqual(a.regiao.attrs['aria-live'], 'polite');
  a.anunciar('oi'); assert.strictEqual(a.regiao.textContent, 'oi');
  a.limpar(); assert.strictEqual(a.regiao.textContent, '');
});

function itens(estados) {
  return C.TRILHAS.map((t, i) => Object.assign({}, t, estados[i]));
}
const E1 = { estado: 'liberado', icone: '▶', texto: 'Liberado', motivo: '' };
const E2 = { estado: 'bloqueado', icone: '🔒', texto: 'Bloqueado', motivo: 'Conclua a trilha CTFL 4.0 antes.' };

test('catálogo: ícone e texto, motivo do bloqueio e botão só se liberada', () => {
  const doc = new Doc(); const ponto = doc.createElement('section');
  assert.strictEqual(Cui.catalogo(doc, ponto, itens([E1, E2, E2, E2]), 'ctfl'), 4);
  const cartoes = ponto.porTag('article');
  assert.match(cartoes[0].textContent, /▶ Liberado/);
  assert.match(cartoes[0].textContent, /Continuar na trilha CTFL 4\.0/);
  assert.match(cartoes[1].textContent, /🔒 Bloqueado/);
  assert.match(cartoes[1].textContent, /Conclua a trilha CTFL 4\.0 antes/);
  assert.strictEqual(cartoes[1].porTag('a').length, 0);
  const p2 = doc.createElement('section');
  Cui.catalogo(doc, p2, itens([E1, E1, E2, E2]), 'ctfl');
  assert.match(p2.porTag('article')[1].textContent, /Abrir a trilha CTFL-AcT/);
});

test('AC-10: tela de trilha bloqueada, inexistente e liberada', () => {
  const it = itens([E1, E2, E2, E2]);
  let doc = new Doc(); let ponto = doc.createElement('main');
  assert.strictEqual(Cui.tela(doc, ponto, it, 'att'), 'bloqueada');
  assert.match(ponto.textContent, /Trilha CTAL-ATT bloqueada/);
  assert.match(ponto.textContent, /Mudar o endereço não libera o conteúdo/);
  ponto = doc.createElement('main');
  assert.strictEqual(Cui.tela(doc, ponto, it, 'xyz'), 'inexistente');
  assert.match(ponto.textContent, /Trilha não encontrada/);
  assert.match(ponto.textContent, /CTFL 4\.0/);
  ponto = doc.createElement('main');
  assert.strictEqual(Cui.tela(doc, ponto, itens([E2, E2, E2, E2]), 'xyz'), 'inexistente');
  assert.match(ponto.textContent, /Nenhuma ainda/);
  ponto = doc.createElement('main');
  assert.strictEqual(Cui.tela(doc, ponto, it, 'ctfl'), 'liberado');
  ponto = doc.createElement('main');
  const em = { estado: 'embreve', icone: '◷', texto: 'Em breve', motivo: 'Conteúdo em preparação.' };
  assert.strictEqual(Cui.tela(doc, ponto, itens([em, E2, E2, E2]), 'ctfl'), 'embreve');
  assert.match(ponto.textContent, /Em breve\. Conteúdo em preparação/);
  ponto = doc.createElement('main');
  const sem = Object.assign({}, E1, { motivo: '' });
  Cui.tela(doc, ponto, itens([sem, E2, E2, E2]), 'ctfl');
  assert.match(ponto.textContent, /chegam nas próximas versões/);
});

function montarPagina(pagina, search, protocolo, st) {
  const doc = new Doc(pagina);
  doc.ponto('cabecalho'); doc.ponto('rodape'); doc.ponto('conteudo'); doc.ponto('catalogo');
  const w = janela(doc, protocolo || 'https:', search);
  return { doc, w, r: P.iniciar(w, { store: st || store() }) };
}

test('AC-01/AC-11: página inicial monta cabeçalho, rodapé e catálogo', () => {
  const { doc, r } = montarPagina('index', '');
  assert.strictEqual(r.resultado, 'catalogo');
  assert.strictEqual(doc.ids.catalogo.porTag('article').length, 4);
  assert.match(doc.ids.rodape.textContent, new RegExp('Versão ' + require('../js/config/versao').numero.replace(/\./g, '\\.')));
  assert.strictEqual(doc.ids.cabecalho.porTag('select').length, 1);
  assert.match(doc.ids.catalogo.textContent, /Em breve/);
  assert.match(doc.ids.catalogo.textContent, /Bloqueado/);
});

test('AC-10: ?trilha= bloqueada e ?trilha= inválida', () => {
  let { doc, r } = montarPagina('index', '?trilha=att');
  assert.strictEqual(r.resultado, 'bloqueada');
  assert.match(doc.ids.catalogo.textContent, /Mudar o endereço não libera/);
  ({ doc, r } = montarPagina('index', '?trilha=../../x'));
  assert.strictEqual(r.resultado, 'inexistente');
});

test('páginas sem catálogo e sem pontos montados', () => {
  const { r } = montarPagina('novidades', '');
  assert.strictEqual(r.resultado, null);
  const doc = new Doc('index');
  const w = janela(doc, 'https:', '');
  assert.strictEqual(P.iniciar(w, { store: store() }).resultado, null);
});

test('aviso quando o armazenamento do navegador está indisponível', () => {
  const { r } = montarPagina('novidades', '', 'https:', S.criar({ storage: null }));
  assert.match(r.avisos.regiao.textContent, /indisponível/);
});

test('notas gravadas liberam a próxima trilha (catálogo com módulos)', () => {
  const st = store();
  const trilhas = C.TRILHAS.map((t) => Object.assign({}, t, { modulos: [{ id: 'm1' }] }));
  st.gravar('ctfl.nota.m1', 85); st.gravar('act.nota.m1', 'x'); st.gravar('att.nota.m1', 101);
  const notas = P.lerNotas(st, trilhas);
  assert.deepStrictEqual(notas.ctfl, { m1: 85 });
  assert.strictEqual(notas.act.m1, null);
  assert.strictEqual(notas.att.m1, null);
});

test('Contribua segue a licença, abre modal e devolve o foco', () => {
  const doc = new Doc();
  const ponto = doc.ponto('rodape');
  const cfg = {pix:'035.395.061.01',licenca:'MIT',licencaUrl:'LICENSE.txt'};
  Rod.compacto(doc,ponto,cfg,{numero:'1'});
  const botao = ponto.porClasse('abrir-contribua')[0];
  const modal = ponto.porTag('dialog')[0];
  assert.equal(botao.pai.filhos.at(-2).textContent,'Licença MIT');
  assert.match(modal.textContent,/Ajude a manter este projeto vivo/);
  assert.match(modal.textContent,/035\.395\.061\.01/);
  let aberto = false, focado = false;
  modal.showModal = () => { aberto = true; };
  modal.close = () => { aberto = false; modal.disparar('close'); };
  modal.getBoundingClientRect = () => ({left:10,right:20,top:10,bottom:20});
  botao.focus = () => { focado = true; };
  botao.disparar('click');
  assert.equal(aberto,true);
  modal.disparar('click',{target:modal,clientX:15,clientY:15});
  assert.equal(aberto,true);
  modal.disparar('click',{target:modal,clientX:2,clientY:2});
  assert.equal(aberto,false);
  assert.equal(focado,true);
  botao.disparar('click');
  modal.porTag('button')[0].disparar('click');
  assert.equal(aberto,false);
  const inativo=doc.ponto('inativo');
  Rod.compacto(doc,inativo,{...cfg,pix:'DEFINIR'},{numero:'1'});
  assert.equal(inativo.porTag('dialog').length,0);
});

test('Pix Copia e Cola usa o código do QR, sem valor fixo, e oferece seleção manual', async () => {
  const cfg = require('../js/config/rodape-config');
  const codigo = cfg.pixCodigo;
  const campos = {};
  for (let i=0; i<codigo.length;) {
    const tamanho=Number(codigo.slice(i+2,i+4));
    campos[codigo.slice(i,i+2)]=codigo.slice(i+4,i+4+tamanho);
    i+=4+tamanho;
  }
  assert.equal(campos['26'],'0014br.gov.bcb.pix011103539506101');
  assert.equal(campos['60'],'CEILANDIA');
  assert.equal(campos['54'],undefined);
  let crc=65535;
  for(const ch of codigo.slice(0,-4)){
    crc^=ch.charCodeAt(0)<<8;
    for(let i=0;i<8;i++)crc=((crc<<1)^((crc&32768)?4129:0))&65535;
  }
  assert.equal(campos['63'],crc.toString(16).toUpperCase().padStart(4,'0'));
  const doc=new Doc(), ponto=doc.ponto('rodape');
  Rod.compacto(doc,ponto,cfg,{numero:'1'});
  assert.equal(ponto.porTag('img')[0].attrs.src,cfg.pixQr);
  const png = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', cfg.pixQr));
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  const input=ponto.porTag('textarea')[0], copiar=ponto.porTag('button').find(b=>b.textContent==='Copiar código Pix');
  assert.equal(input.value,codigo);
  input.focus=()=>{};
  let selecao=0, copiado;
  input.select=()=>{selecao++;};
  copiar.disparar('click');
  assert.equal(selecao,1);
  doc.defaultView={navigator:{clipboard:{writeText:async valor=>{copiado=valor;}}}};
  copiar.disparar('click');
  await Promise.resolve();
  assert.equal(copiado,codigo);
  assert.match(ponto.textContent,/Código Pix copiado/);
  doc.defaultView.navigator.clipboard.writeText=()=>Promise.reject(new Error('bloqueada'));
  copiar.disparar('click');
  await Promise.resolve();
  assert.equal(selecao,2);
});

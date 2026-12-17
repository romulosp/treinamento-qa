(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var guias = usar('guias', '../conteudo/guias');

  function livre(ctx, id) {
    return ctx.itens.some(function (t) { return t.id === id && (t.estado === 'liberado' || t.estado === 'concluido'); });
  }

  var TECNICAS = {
    'bug-em-faixa': 'Análise de valor limite', 'testes-demais': 'Partição de equivalência',
    'regras-combinadas': 'Tabela de decisão', 'defeito-no-fim': 'Teste estático',
    'prazo-estourado': 'Estimativa de três pontos', 'o-que-testar-primeiro': 'Teste baseado em risco',
    'automacao-lenta': 'Automação de testes', 'criterio-vago': 'Critérios de aceite',
    'fluxo-com-regras': 'Modelagem de decisões', 'lento-na-abertura': 'Teste de carga',
    'prompt-vago': 'Estrutura de prompt', 'resposta-inventada': 'Verificação de respostas',
    'texto-nao-cabe': 'Janela de contexto', 'dados-sensiveis': 'Privacidade',
    'requisito-ambiguo': 'Refinamento', 'cenario-tecnico': 'BDD', 'tdd-pulado': 'TDD',
    'pipeline-lento': 'Integração contínua'
  };
  var CAIXA_PRETA = ['valor-limite', 'particao', 'tabela-decisao'];
  function normalizar(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  }
  function paginaGuias(doc, win, ctx) {
    var ponto = doc.getElementById('aula');
    if (!ponto) { return null; }
    function el(tag, classe, texto, filhos) { return D.el(doc, tag, { class: classe, texto: texto }, filhos); }
    function ic(nome) { return QA && QA.icones ? QA.icones.criar(doc, nome, 16) : null; }
    var trilhas = ctx.itens.filter(function (t) { return guias.GUIAS.some(function (x) { return x.trilha === t.id; }); });
    var lista = [];
    trilhas.forEach(function (t) {
      guias.GUIAS.forEach(function (x) {
        if (x.trilha === t.id) { lista.push({ guia: x, titulo: t.titulo, tecnica: TECNICAS[x.id] || t.titulo, numero: lista.length + 1 }); }
      });
    });
    var busca = D.el(doc, 'input', { type: 'search', id: 'busca-sintoma', placeholder: 'Digite um sintoma…' });
    var resultados = el('div', 'pilha guias-resultados');
    var atalhos = el('div', 'guias-atalhos');
    var contagem = D.el(doc, 'span', { class: 'suave', role: 'status' });
    var filtros = D.el(doc, 'div', { class: 'linha guias-filtros', role: 'group', 'aria-label': 'Filtros dos guias' });
    var limpar = D.el(doc, 'button', { type: 'button', class: 'guias-limpar', texto: 'Limpar filtros' });
    var filtro = 'Todos';
    var opcoes = [{ nome: 'Todos', inclui: function () { return true; } }]
      .concat(trilhas.map(function (t) { return { nome: t.titulo, inclui: function (x) { return x.trilha === t.id; } }; }))
      .concat([
        { nome: 'Valor limite', inclui: function (x) { return x.lab === 'valor-limite'; } },
        { nome: 'Partição', inclui: function (x) { return x.lab === 'particao'; } },
        { nome: 'Caixa-preta', inclui: function (x) { return CAIXA_PRETA.indexOf(x.lab) >= 0; } },
        { nome: 'Teste de risco', inclui: function (x) { return x.lab === 'risco'; } }
      ]);
    function cartao(reg) {
      var x = reg.guia;
      var acoes = el('div', 'linha guias-acoes');
      if (livre(ctx, x.trilha)) {
        acoes.appendChild(D.el(doc, 'a', { href: 'nivel.html?trilha=' + x.trilha + '&n=' + x.nivel }, [ic('book-open'), 'Estudar o conteúdo']));
        if (x.lab) {
          acoes.appendChild(D.el(doc, 'a', { href: 'laboratorio.html?trilha=' + x.trilha + '&lab=' + x.lab }, [ic('square-terminal'), 'Abrir laboratório']));
        }
      } else { acoes.appendChild(el('span', 'suave', null, [ic('lock'), 'Os links abrem quando a trilha for liberada.'])); }
      acoes.appendChild(el('span', 'chip', reg.titulo + ' · Nível ' + x.nivel));
      return D.el(doc, 'article', { class: 'cartao bento guia-card', 'data-guia': x.id, id: 'guia-' + x.id, tabindex: '-1' }, [
        el('span', 'rotulo', 'Sintoma ' + String(reg.numero).padStart(2, '0') + ' · ' + reg.tecnica),
        el('h2', '', x.sintoma),
        el('dl', 'guia-diagnostico', null, [
          el('dt', 'chip ambar', 'Causa provável'), el('dd', '', x.causa),
          el('dt', 'chip verde', 'Solução recomendada'), el('dd', '', x.solucao)
        ]), acoes]);
    }
    function mostrar() {
      var texto = normalizar(busca.value || '');
      var opcao = opcoes.find(function (o) { return o.nome === filtro; });
      opcoes.forEach(function (o) { o.botao.setAttribute('aria-pressed', String(o === opcao)); });
      var visiveis = lista.filter(function (reg) {
        var x = reg.guia;
        var alvo = normalizar([reg.tecnica, x.sintoma, x.causa, x.solucao, reg.titulo].join(' '));
        return opcao.inclui(x) && texto.split(/\s+/).every(function (palavra) { return alvo.includes(palavra); });
      });
      if (texto || filtro !== 'Todos') { limpar.removeAttribute('hidden'); } else { limpar.setAttribute('hidden', ''); }
      contagem.textContent = visiveis.length + (visiveis.length === 1 ? ' resultado' : ' resultados');
      resultados.textContent = ''; atalhos.textContent = '';
      visiveis.forEach(function (reg, i) {
        resultados.appendChild(cartao(reg));
        if (i < 6) {
          atalhos.appendChild(D.el(doc, 'a', { href: '#guia-' + reg.guia.id },
            [ic('chevron-right'), el('span', '', reg.tecnica), el('span', 'chip', reg.titulo)]));
        }
      });
      if (!visiveis.length) { resultados.appendChild(el('p', 'bento', 'Nenhum guia encontrado. Tente outra palavra ou limpe os filtros.')); }
    }
    opcoes.forEach(function (o) {
      o.botao = D.el(doc, 'button', { type: 'button', texto: o.nome });
      o.botao.addEventListener('click', function () { filtro = o.nome; mostrar(); });
      filtros.appendChild(o.botao);
    });
    busca.addEventListener('input', mostrar);
    limpar.addEventListener('click', function () {
      busca.value = ''; filtro = 'Todos'; mostrar();
      if (busca.focus) { busca.focus(); }
    });
    function medida(n, nome) { return el('div', '', null, [el('strong', 'mono', n), el('span', 'suave', nome)]); }
    var medidas = el('section', 'bento', null, [el('h2', 'rotulo', 'Cobertura de sintomas'),
      el('div', 'guias-medidas', null, [medida(lista.length, 'Guias disponíveis'), medida(trilhas.length, 'Trilhas'),
        medida(new Set(lista.filter(function (r) { return r.guia.lab; }).map(function (r) { return r.guia.lab; })).size, 'Laboratórios vinculados'),
        medida(lista.filter(function (r) { return livre(ctx, r.guia.trilha); }).length, 'Guias com acesso ao conteúdo')])]);
    var painel = D.el(doc, 'section', { class: 'bento guias-painel', id: 'atalhos-guias' }, [
      el('div', 'entre', null, [el('h2', '', 'Atalhos rápidos de QA'),
        D.el(doc, 'button', { type: 'button', 'data-tour': '3', 'aria-label': 'Reabrir tour dos guias' }, [ic('circle-help'), 'Tour'])]),
      D.el(doc, 'label', { for: 'busca-sintoma', texto: 'Busca rápida por sintoma' }),
      el('div', 'guias-busca', null, [ic('search'), busca]),
      el('div', 'entre guias-contagem', null, [contagem, limpar]), atalhos,
      el('p', 'somente-local suave', null, [ic('hard-drive'), 'Modo local · Google opcional para backup.'])]);
    ponto.appendChild(el('h1', 'titulo-pagina', 'Guias · Do sintoma à solução'));
    ponto.appendChild(el('p', 'suave', 'Identifique o sintoma, entenda a causa provável e vá direto à técnica ou ao laboratório.'));
    ponto.appendChild(filtros);
    ponto.appendChild(el('div', 'divisao guias-colunas', null, [resultados, el('aside', 'pilha', null, [medidas, painel])]));
    mostrar();
    return lista.length ? 'lista' : 'vazio';
  }

  var api = { paginaGuias: paginaGuias };
  if (node) { module.exports = api; } else { QA.guiasUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

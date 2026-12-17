(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var plano = usar('plano', '../avaliacao/plano');
  var prova = usar('prova', '../avaliacao/prova');
  var res = usar('resultado', '../avaliacao/resultado');
  var areas = { ctfl: 'Fundamentos', act: 'Aceitação', att: 'Ágil / Técnico', genai: 'IA generativa' };

  function paginaSimulado(doc, win, ctx) {
    var ponto = doc.getElementById('aula');
    if (!ponto) { return null; }
    function el(tag, classe, filhos, attrs) { return D.el(doc, tag, Object.assign({ class: classe }, attrs), filhos); }
    function icone(nome) { return QA && QA.icones ? QA.icones.criar(doc, nome, 15) : null; }
    function selo(nome, texto) { return el('span', 'chip', [icone(nome), texto]); }

    var tentativas = 0;
    var lista = [];
    ctx.itens.forEach(function (t) {
      var livre = t.estado === 'liberado' || t.estado === 'concluido';
      var trilha = ctx.trilhas.find(function (x) { return x.id === t.id; });
      if (!trilha || !trilha.niveis.some(function (v) { return v.modulos.length; })) { return; }
      var sim = plano.simulado(trilha);
      var total = sim.cotas ? sim.modulos.reduce(function (a, m) { return a + (sim.cotas[m] || 0); }, 0) : sim.modulos.length * sim.porModulo;
      var info = el('div', 'simulado-dados', [
        el('span', 'rotulo simulado-tag', [areas[t.id] || t.titulo]),
        el('h2', '', [t.titulo + ' · ' + t.certificacao]),
        el('p', 'suave', [total + ' questões · ' + sim.modulos.length + ' módulos · Nota mínima: ' + res.MINIMO + '%'])
      ]);
      var resultado; var acao;
      if (livre) {
        var reg = prova.lerRegistro(ctx.store, t.id, sim.id);
        tentativas += reg.tentativas;
        var melhor = reg.melhor === null ? '—' : reg.melhor + '%' + (reg.aprovada ? ' (Aprovado)' : '');
        var retomar = prova.retomavel(ctx.store, t.id, sim.id);
        resultado = el('div', 'simulado-estado', [
          el('p', '', [icone('trophy'), 'Melhor nota: ', el('strong', '', [melhor])]),
          el('p', '', [icone('clock'), 'Tentativas: ', el('strong', '', [String(reg.tentativas)])]),
          el('p', '', [icone('check'), retomar ? 'Prova em andamento' : 'Liberado para o simulado'])
        ]);
        acao = el('a', 'botao', [
          retomar ? 'Retomar simulado' : (reg.tentativas ? 'Fazer outro simulado' : 'Fazer o simulado'), icone('arrow-right')
        ], { href: 'quiz.html?trilha=' + t.id + '&prova=simulado' });
      } else {
        resultado = el('div', 'simulado-estado', [
          el('strong', '', [icone('lock'), el('span', 'sr-only', ['🔒'], { 'aria-hidden': 'true' }), 'Bloqueado']),
          el('p', '', [t.motivo || 'Disponível quando a trilha for liberada.'])
        ]);
        acao = el('button', 'botao secundario', ['Indisponível'], { type: 'button', disabled: true });
      }
      lista.push(el('article', 'cartao bento simulado-item' + (livre ? ' livre' : ''), [info, resultado, acao], { 'data-trilha': t.id }));
    });

    ponto.appendChild(el('div', 'migalhas', [el('a', '', ['Trilhas'], { href: 'index.html' }), ' / Simulados']));
    ponto.appendChild(el('div', 'entre simulado-topo', [
      el('div', '', [el('h1', 'titulo-pagina', ['Simulados']),
        el('p', 'suave', ['Provas cronometradas e embaralhadas com correção ao final.'])]),
      el('div', 'linha', [
        selo('trophy', tentativas + (tentativas === 1 ? ' simulado realizado' : ' simulados realizados')),
        selo('clock', 'Cronômetro'), selo('list-checks', 'Correção completa'), selo('accessibility', 'Tempo acessível (+20%)')
      ])
    ]));
    ponto.appendChild(el('div', 'pilha simulados', lista.length ? lista : [el('p', 'bento', ['Ainda não há simulados disponíveis.'])]));
    ponto.appendChild(el('p', 'suave simulado-nota', ['Simulados no formato de treino livre. A duração aparece antes do início. Consulte o edital para conhecer o exame oficial.']));
    return lista.length ? 'lista' : 'vazio';
  }

  var api = { paginaSimulado: paginaSimulado };
  if (node) { module.exports = api; } else { QA.simuladoUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

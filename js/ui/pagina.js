(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var armaz = usar('armazenamento', '../dados/armazenamento');
  var sinc = usar('sincronia', '../dados/sincronia');
  var url = usar('url', '../nucleo/url');
  var cat = usar('catalogo', '../trilhas/catalogo');
  var est = usar('estado', '../trilhas/estado');
  var modelo = usar('modelo', '../trilhas/modelo');
  var tema = usar('tema', './tema');
  var cab = usar('cabecalho', './cabecalho');
  var rod = usar('rodape', './rodape');
  var av = usar('avisos', './avisos');
  var cui = usar('catalogoUi', './catalogo-ui');
  var tui = usar('trilhaUi', './trilha-ui');
  var quiz = usar('quizUi', './quiz-ui');
  var cad = usar('cadernoUi', './caderno-ui');
  var caderno = usar('caderno', '../avaliacao/caderno');
  var prog = usar('progresso', '../avaliacao/progresso');
  var central = usar('centralUi', './central-ui');
  var sessao = usar('sessao', './sessao');
  var pui = usar('progressoUi', './progresso-ui');
  var lui = usar('labUi', './lab-ui');
  var dsu = usar('desafioUi', './desafio-ui');
  var gui = usar('guiasUi', './guias-ui');
  var tur = usar('tourUi', './tour-ui');
  var sui = usar('simuladoUi', './simulado-ui');
  var nuv = usar('nuvemUi', './nuvem-ui');
  var evt = usar('eventos', '../nucleo/eventos');
  var lei = usar('progressoLeitura', '../trilhas/progresso-leitura');
  var versao = usar('versao', '../config/versao');
  var cfg = usar('rodapeConfig', '../config/rodape-config');

  // Notas gravadas por módulo: qa.v1.<trilha>.nota.<modulo> (inteiro 0 a 100).
  // Módulo "semTeste" (orientação) conta como aprovado quando a leitura do nível foi concluída.
  // O valor é derivado em memória (nota mínima) e nunca é gravado.
  function lerNotas(store, trilhas) {
    var notas = {};
    trilhas.forEach(function (t) {
      notas[t.id] = {};
      modelo.modulosDe(t).forEach(function (m) {
        var nota = store.ler(t.id + '.nota.' + m.id, null, function (v) {
          return typeof v === 'number' && v >= 0 && v <= 100;
        });
        var nivel = (t.niveis || []).filter(function (n) { return n.modulos.indexOf(m) >= 0; })[0];
        if (m.semTeste && nivel && (nota === null || nota < est.MINIMO) && lei.lida(store, t.id, nivel.id)) { nota = est.MINIMO; }
        notas[t.id][m.id] = nota;
      });
    });
    return notas;
  }

  function itensCatalogo(trilhas, estados) {
    return trilhas.map(function (t, i) {
      return Object.assign({}, t, estados[i]);
    });
  }

  function paginaInicial(doc, win, store) {
    var ponto = doc.getElementById('catalogo');
    if (!ponto) { return null; }
    var trilhas = cat.TRILHAS;
    var notas = lerNotas(store, trilhas);
    var estados = est.calcular(trilhas, notas);
    var itens = itensCatalogo(trilhas, estados);
    var pedido = url.ler(win.location.search, 'trilha');
    if (pedido != null) {
      var id = url.opcao(pedido, cat.ids(trilhas));
      return cui.tela(doc, ponto, itens, id || pedido);
    }
    if (tur) { tur.intro(doc, doc.getElementById('como-funciona')); }
    cui.catalogo(doc, ponto, itens, est.atual(estados), notas);
    return 'catalogo';
  }

  function iniciar(win, opc) {
    var doc = win.document;
    var store = (opc && opc.store) || armaz.padrao();
    if (sessao) { store = sessao.loja(win, store); }
    var pagina = doc.body.getAttribute('data-pagina');
    sinc.iniciar(win, store);
    var mq = win.matchMedia ? win.matchMedia('(prefers-color-scheme: light)') : null;
    var atual = tema.iniciar(doc, store, mq);
    var topo = doc.getElementById('cabecalho');
    var cabecalho = null;
    function atualizarXP() {
      var pontos = prog ? prog.total(store) : 0;
      if (cabecalho) { cabecalho.atualizarXP(pontos, prog ? prog.faixa(pontos) : { atual:{nome:'Faixa branca'},pct:0 }); }
      doc.documentElement.setAttribute('data-memoria',store.emMemoria()?'sim':'nao');
    }
    if (topo) {
      cabecalho = cab.montar(doc, topo, { pagina: pagina, temas: tema.TEMAS, temaAtual: atual,
        aoTema: function (id) { tema.alterar(doc, store, id); } });
    }
    atualizarXP();
    if (cabecalho && nuv) { nuv.cabecalho(doc, win, cabecalho.conta, store, atualizarXP); }
    var base = doc.getElementById('rodape');
    if (base) { rod.compacto(doc, base, cfg, versao); }
    var avisos = null;
    var principal = doc.getElementById('conteudo');
    if (principal) {
      avisos = av.criar(doc, principal);
      if (store.emMemoria()) {
        avisos.anunciar('O armazenamento do navegador está indisponível. O progresso fica só nesta aba.');
      }
    }
    sinc.ligarLinks(doc, win, store);
    var resultado = null;
    if ((pagina === 'privacidade' || pagina === 'novidades') && central && (doc.getElementById('central-dados') || doc.getElementById('dados'))) { central.montar(doc, win, store, atualizarXP); resultado = pagina; }
    if (pagina === 'index') { resultado = paginaInicial(doc, win, store); }
    if (pagina === 'trilha' || pagina === 'nivel' || pagina === 'quiz' || pagina === 'caderno' ||
        pagina === 'progresso' || pagina === 'certificado' || pagina === 'laboratorio' ||
        pagina === 'desafio' || pagina === 'guias' || pagina === 'simulado') {
      var trilhas = cat.TRILHAS;
      var notas = lerNotas(store, trilhas);
      var ctx = { trilhas: trilhas, notas: notas, store: store, bus: (opc && opc.bus) || evt.global, avisos: avisos,
        itens: itensCatalogo(trilhas, est.calcular(trilhas, notas)) };
      if (pagina === 'quiz') { caderno.ligar(ctx.bus, store); prog.ligar(ctx.bus, store);
        ctx.bus.on('teste:aprovado', atualizarXP); }
      // Cada página só usa o módulo de interface que ela carrega; por isso a escolha é tardia.
      var paginas = {
        trilha: function (d, w, c) { return tui.paginaTrilha(d, w, c); }, nivel: function (d, w, c) { return tui.paginaNivel(d, w, c); },
        quiz: function (d, w, c) { return quiz.paginaQuiz(d, w, c); }, caderno: function (d, w, c) { return cad.paginaCaderno(d, w, c); },
        progresso: function (d, w, c) { return pui.paginaProgresso(d, w, c); }, certificado: function (d, w, c) { return pui.paginaCertificado(d, w, c); },
        laboratorio: function (d, w, c) { return lui.paginaLaboratorio(d, w, c); },
        desafio: function (d, w, c) { return dsu.paginaDesafio(d, w, c); }, guias: function (d, w, c) { return gui.paginaGuias(d, w, c); },
        simulado: function (d, w, c) { return sui.paginaSimulado(d, w, c); } };
      resultado = paginas[pagina](doc, win, ctx);
    }
    if (tur && principal) { tur.ligar(doc, win, principal, store, pagina); }
    return { pagina: pagina, tema: atual, avisos: avisos, resultado: resultado };
  }

  var api = { lerNotas: lerNotas, itensCatalogo: itensCatalogo, paginaInicial: paginaInicial, iniciar: iniciar };
  if (node) { module.exports = api; } else {
    QA.pagina = api;
    if (g.document) {
      g.document.addEventListener('DOMContentLoaded', function () { iniciar(g); });
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);

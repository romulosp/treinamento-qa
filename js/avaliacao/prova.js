(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var A = usar('aleatorio', '../nucleo/aleatorio');
  var nomes = usar('eventosNomes', '../nucleo/eventos-nomes');
  var sorteio = usar('sorteio', './sorteio');
  var correcao = usar('correcao', './correcao');
  var cron = usar('cronometro', './cronometro');
  var res = usar('resultado', './resultado');

  function chaveProva(t, e) { return t + '.prova.' + e; }
  function chaveSessao(t, e) { return t + '.sessao.' + e; }

  function regValido(v) {
    return v && typeof v === 'object' && Number.isInteger(v.tentativas) && v.tentativas >= 0 &&
      (v.melhor === null || (typeof v.melhor === 'number' && v.melhor >= 0 && v.melhor <= 100)) &&
      typeof v.aprovada === 'boolean' && Array.isArray(v.ids);
  }
  function sessaoValida(v) {
    return v && typeof v === 'object' && typeof v.inicio === 'number' && Number.isInteger(v.tentativa) && typeof v.estendido === 'boolean';
  }

  function lerRegistro(store, trilhaId, etapaId) {
    return store.ler(chaveProva(trilhaId, etapaId), { melhor: null, tentativas: 0, aprovada: false, ultima: null, ids: [] }, regValido);
  }

  function resultadosDe(store, trilhaId, plano) {
    var out = {};
    plano.forEach(function (e) { out[e.id] = lerRegistro(store, trilhaId, e.id); });
    return out;
  }

  function montar(trilha, etapa, banco, tentativa, sessao, evitar) {
    var semente = A.hash(trilha.id + '|' + etapa.id + '|' + tentativa);
    var sel = sorteio.selecionar(banco, { modulos: etapa.modulos, porModulo: etapa.porModulo, cotas: etapa.cotas }, semente, evitar);
    var rng = A.criar(semente + 1);
    return {
      trilha: trilha, etapa: etapa, tentativa: tentativa, semente: semente, sessao: sessao, questoes: sel.questoes,
      ordens: sel.questoes.map(function (q) { return sorteio.ordens(q, rng); }),
      total: cron.total(sel.questoes, sessao.estendido), degradado: sel.degradado
    };
  }

  function sessaoAtual(store, trilhaId, etapaId, reg) {
    var s = store.ler(chaveSessao(trilhaId, etapaId), null, sessaoValida);
    return s && s.tentativa === reg.tentativas + 1 ? s : null;
  }

  // Prévia (tempo e número de questões) sem iniciar o relógio.
  function previa(store, trilha, etapa, banco, estendido) {
    var reg = lerRegistro(store, trilha.id, etapa.id);
    return montar(trilha, etapa, banco, reg.tentativas + 1, { inicio: 0, tentativa: reg.tentativas + 1, estendido: !!estendido }, reg.ids);
  }

  function retomavel(store, trilhaId, etapaId) {
    return sessaoAtual(store, trilhaId, etapaId, lerRegistro(store, trilhaId, etapaId));
  }

  // Cria ou retoma a sessão; a prova é refeita pela semente (mesma tentativa, mesma prova).
  function iniciar(store, trilha, etapa, banco, opc) {
    opc = opc || {};
    var agora = opc.agora || Date.now;
    var reg = lerRegistro(store, trilha.id, etapa.id);
    var sessao = sessaoAtual(store, trilha.id, etapa.id, reg);
    if (!sessao) {
      sessao = { inicio: agora(), tentativa: reg.tentativas + 1, estendido: !!opc.estendido };
      store.gravar(chaveSessao(trilha.id, etapa.id), sessao);
    }
    return montar(trilha, etapa, banco, sessao.tentativa, sessao, reg.ids);
  }

  function nivelDoModulo(trilha, moduloId) {
    return (trilha.niveis || []).filter(function (n) { return n.modulos.some(function (m) { return m.id === moduloId; }); })[0] || null;
  }

  function nivelCompleto(store, trilha, nivel) {
    return nivel.modulos.every(function (m) {
      return store.ler(trilha.id + '.nota.' + m.id, 0, function (v) { return typeof v === 'number'; }) >= res.MINIMO;
    });
  }

  // Corrige, grava (melhor nota e aprovação nunca regridem) e emite os eventos.
  function enviar(store, bus, prova, respostas, esgotado) {
    var itens = prova.questoes.map(function (q, i) {
      return { questao: q, resposta: respostas[i], c: correcao.corrigir(q, respostas[i]) };
    });
    var r = res.resumir(itens);
    var t = prova.trilha; var e = prova.etapa;
    var antes = lerRegistro(store, t.id, e.id);
    var depois = {
      melhor: antes.melhor === null ? r.nota : Math.max(antes.melhor, r.nota), tentativas: prova.tentativa,
      aprovada: antes.aprovada || r.aprovado, ultima: r.nota, ids: prova.questoes.map(function (q) { return q.id; })
    };
    store.gravar(chaveProva(t.id, e.id), depois);
    store.remover(chaveSessao(t.id, e.id));
    r.estendido = prova.sessao.estendido; r.esgotado = !!esgotado; r.melhor = depois.melhor;
    r.primeiraAprovacao = r.aprovado && !antes.aprovada;
    bus.emit(r.aprovado ? nomes.TESTE_APROVADO : nomes.TESTE_REPROVADO, { trilha: t.id, etapa: e.id, nota: r.nota, erradas: r.erradas });
    if (e.tipo === 'teste') {
      var modulo = e.modulos[0];
      store.gravar(t.id + '.nota.' + modulo, depois.melhor);
      if (r.primeiraAprovacao) {
        bus.emit(nomes.MODULO_CONCLUIDO, { trilha: t.id, modulo: modulo });
        var nivel = nivelDoModulo(t, modulo);
        if (nivel && nivelCompleto(store, t, nivel)) { bus.emit(nomes.QUIZ_APROVADO, { trilha: t.id, nivel: nivel.id }); }
      }
    }
    return r;
  }

  var api = { lerRegistro: lerRegistro, resultadosDe: resultadosDe, iniciar: iniciar, previa: previa, retomavel: retomavel, enviar: enviar, chaveProva: chaveProva, chaveSessao: chaveSessao };
  if (node) { module.exports = api; } else { QA.prova = api; }
})(typeof window !== 'undefined' ? window : globalThis);

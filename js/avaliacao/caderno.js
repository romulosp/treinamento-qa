(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var nomes = usar('eventosNomes', '../nucleo/eventos-nomes');

  var DIA = 86400000;
  var INTERVALOS = [1, 3, 7]; // dias até a próxima revisão, a cada acerto seguido

  function chave(trilhaId) { return trilhaId + '.caderno'; }

  function itemOk(i) {
    return !!i && typeof i === 'object' && typeof i.modulo === 'string' && Number.isInteger(i.passo) && i.passo >= 0 &&
      i.passo <= INTERVALOS.length && typeof i.proxima === 'number' && Number.isInteger(i.erros) && i.erros >= 1 && typeof i.dominada === 'boolean';
  }
  function valido(v) {
    return !!v && typeof v === 'object' && !!v.itens && typeof v.itens === 'object' && !Array.isArray(v.itens) &&
      Object.keys(v.itens).every(function (k) { return itemOk(v.itens[k]); });
  }

  function ler(store, trilhaId) { return store.ler(chave(trilhaId), { itens: {} }, valido); }

  // Convenção dos bancos: o id da questão é "<módulo>-q<n>".
  function moduloDe(id) {
    var m = /^([a-z0-9][a-z0-9-]*)-q\d+$/.exec(String(id));
    return m ? m[1] : null;
  }

  // Cada erro volta ao caderno: reinicia a escada de revisões (1, 3 e 7 dias).
  function registrarErros(store, trilhaId, ids, agora) {
    var c = ler(store, trilhaId); var n = 0;
    (ids || []).forEach(function (id) {
      var modulo = moduloDe(id);
      if (!modulo) { return; }
      var atual = c.itens[id];
      c.itens[id] = { modulo: modulo, passo: 0, proxima: agora + INTERVALOS[0] * DIA, erros: atual ? atual.erros + 1 : 1, dominada: false };
      n++;
    });
    if (n) { store.gravar(chave(trilhaId), c); }
    return n;
  }

  // Acertar avança um degrau; passar do último degrau domina a questão. Errar volta ao início.
  function responder(store, trilhaId, id, acertou, agora) {
    var c = ler(store, trilhaId); var i = c.itens[id];
    if (!i) { return null; }
    if (acertou) {
      i.passo += 1;
      if (i.passo >= INTERVALOS.length) { i.dominada = true; i.proxima = agora + INTERVALOS[INTERVALOS.length - 1] * DIA; }
      else { i.proxima = agora + INTERVALOS[i.passo] * DIA; }
    } else {
      i.passo = 0; i.erros += 1; i.dominada = false; i.proxima = agora + INTERVALOS[0] * DIA;
    }
    store.gravar(chave(trilhaId), c);
    return i;
  }

  function ativos(c) { return Object.keys(c.itens).filter(function (id) { return !c.itens[id].dominada; }); }

  function devidas(store, trilhaId, agora) {
    var c = ler(store, trilhaId);
    return ativos(c).filter(function (id) { return c.itens[id].proxima <= agora; })
      .sort(function (a, b) { return c.itens[a].proxima - c.itens[b].proxima || (a < b ? -1 : 1); })
      .map(function (id) { return { id: id, modulo: c.itens[id].modulo, erros: c.itens[id].erros }; });
  }

  function resumo(store, trilhaId, agora) {
    var c = ler(store, trilhaId); var at = ativos(c);
    var futuras = at.map(function (id) { return c.itens[id].proxima; }).filter(function (p) { return p > agora; }).sort(function (a, b) { return a - b; });
    return {
      total: Object.keys(c.itens).length, ativas: at.length, dominadas: Object.keys(c.itens).length - at.length,
      devidas: at.length - futuras.length, proxima: futuras.length ? futuras[0] : null
    };
  }

  // Liga o caderno aos resultados das provas; chamar uma vez por barramento.
  function ligar(bus, store, relogio) {
    var agora = relogio || Date.now;
    function ao(d) { if (d && d.trilha) { registrarErros(store, d.trilha, d.erradas, agora()); } }
    var a = bus.on(nomes.TESTE_APROVADO, ao); var b = bus.on(nomes.TESTE_REPROVADO, ao);
    return function () { a(); b(); };
  }

  var api = { DIA: DIA, INTERVALOS: INTERVALOS, chave: chave, ler: ler, moduloDe: moduloDe, registrarErros: registrarErros,
    responder: responder, devidas: devidas, resumo: resumo, ligar: ligar };
  if (node) { module.exports = api; } else { QA.caderno = api; }
})(typeof window !== 'undefined' ? window : globalThis);

(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  // Laboratórios por trilha. Cada laboratório: { id, titulo, intro, campos, executar(valores) }.
  var porTrilha = {};

  function num(v) {
    if (v === null || v === undefined || String(v).trim() === '') { return NaN; }
    return Number(String(v).trim().replace(',', '.'));
  }

  function fmt(n) { return String(Number(Number(n).toFixed(2))).replace('.', ','); }

  function erro(msg) { return { ok: false, linhas: [msg] }; }

  function valido(l) {
    return !!l && typeof l.id === 'string' && /^[a-z0-9-]+$/.test(l.id) && typeof l.titulo === 'string' && typeof l.intro === 'string' &&
      Array.isArray(l.campos) && typeof l.executar === 'function';
  }

  function registrar(trilhaId, labs) {
    var lista = porTrilha[trilhaId] = porTrilha[trilhaId] || [];
    var n = 0;
    labs.forEach(function (l) {
      if (valido(l) && !lista.some(function (x) { return x.id === l.id; })) { lista.push(l); n++; }
    });
    return n;
  }

  function lista(trilhaId) { return (porTrilha[trilhaId] || []).slice(); }

  function obter(trilhaId, id) { return lista(trilhaId).filter(function (l) { return l.id === id; })[0] || null; }

  function rodar(lab, valores) {
    var r;
    try { r = lab.executar(valores || {}); } catch (e) { return erro('Não foi possível calcular com esses dados.'); }
    if (!r || !Array.isArray(r.linhas) || !r.linhas.length) { return erro('Sem resultado para esses dados.'); }
    return { ok: r.ok === true, linhas: r.linhas.map(String) };
  }

  function limpar() { porTrilha = {}; }

  var api = { num: num, fmt: fmt, erro: erro, registrar: registrar, lista: lista, obter: obter, rodar: rodar, limpar: limpar };
  if (node) { module.exports = api; } else { QA.labs = api; }
})(typeof window !== 'undefined' ? window : globalThis);

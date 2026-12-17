(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  // Nome do aluno: sem < >, sem controles, até 60 caracteres.
  function limparNome(s) {
    return String(s == null ? '' : s)
      .replace(/[<>\u0000-\u001f\u007f]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 60);
  }

  // Cria elemento só com textContent e setAttribute (nunca HTML em texto).
  function el(doc, tag, attrs, filhos) {
    var e = doc.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false || /^on/i.test(k)) { return; }
      if (k === 'texto') { e.textContent = String(v); return; }
      if (k === 'href' && /^\s*javascript:/i.test(String(v))) { return; }
      e.setAttribute(k, v === true ? '' : String(v));
    });
    (filhos || []).forEach(function (f) {
      if (f == null) { return; }
      e.appendChild(typeof f === 'string' ? doc.createTextNode(f) : f);
    });
    return e;
  }

  var api = { limparNome: limparNome, el: el };
  if (node) { module.exports = api; } else { QA.dom = api; }
})(typeof window !== 'undefined' ? window : globalThis);

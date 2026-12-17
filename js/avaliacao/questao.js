(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../trilhas/modelo');

  // tempo em segundos por questão; cat = categoria usada pelas regras do sorteio.
  var FORMATOS = {
    unica: { tempo: 45, cat: 'selecao' }, cenario: { tempo: 45, cat: 'selecao' }, vf: { tempo: 45, cat: 'selecao' }, multi: { tempo: 60, cat: 'multi' },
    ordenar: { tempo: 75, cat: 'arrastar' }, associar: { tempo: 75, cat: 'arrastar' },
    lacunas: { tempo: 75, cat: 'arrastar' }, numerica: { tempo: 90, cat: 'escrever' }, curta: { tempo: 60, cat: 'escrever' }
  };
  var DIFICULDADES = ['facil', 'media', 'dificil'];

  function texto(v) { return typeof v === 'string' && v.trim() !== '' && v.indexOf('<') < 0; }
  function sentencas(v) { return String(v).split(/[.!?]+(?:\s|$)/).filter(function (s) { return s.trim(); }).length; }

  // Sem acento, sem caixa e sem espaços extras.
  function normalizar(s) {
    return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function comAlternativas(q, p, min, max) {
    var a = q.alternativas;
    if (!Array.isArray(a) || a.length < min || a.length > max) { p.push('Precisa de ' + min + ' a ' + max + ' alternativas.'); return; }
    a.forEach(function (x, i) {
      if (!x || !texto(x.texto)) { p.push('Alternativa ' + (i + 1) + ' sem texto.'); }
      if (q.origem === 'externa' ? (x && x.porque !== undefined && !texto(x.porque)) : (!x || !texto(x.porque))) { p.push('Alternativa ' + (i + 1) + ' sem porquê.'); }
    });
    var certas = a.filter(function (x) { return x && x.correta === true; }).length;
    if ((q.formato === 'unica' || q.formato === 'cenario') && certas !== 1) { p.push('Escolha única exige exatamente 1 correta.'); }
    if (q.formato === 'multi' && (certas < 2 || certas === a.length)) { p.push('Várias corretas exige 2 ou mais corretas e 1 incorreta.'); }
  }

  function especifico(q, p) {
    var f = q.formato;
    if (f === 'unica' || f === 'cenario') { comAlternativas(q, p, 3, 6); }
    if (f === 'cenario' && !texto(q.cenario)) { p.push('Cenário exige o texto do cenário.'); }
    if (f === 'multi') { comAlternativas(q, p, 4, 8); }
    if (f === 'vf') {
      if (typeof q.correta !== 'boolean') { p.push('V/F exige "correta" verdadeiro ou falso.'); }
      if (!q.porques || !texto(q.porques.v) || !texto(q.porques.f)) { p.push('V/F exige o porquê de verdadeiro e de falso.'); }
    }
    if (f === 'ordenar' && !(Array.isArray(q.itens) && q.itens.length >= 3 && q.itens.every(function (x) { return x && texto(x.texto) && texto(x.porque); }))) {
      p.push('Ordenar exige 3 ou mais itens com texto e porquê.');
    }
    if (f === 'associar') {
      var ok = Array.isArray(q.pares) && q.pares.length >= 3 && q.pares.every(function (x) { return x && texto(x.esquerda) && texto(x.direita) && texto(x.porque); });
      if (!ok) { p.push('Associar exige 3 ou mais pares com porquê.'); }
      if (q.distratores !== undefined && !(Array.isArray(q.distratores) && q.distratores.every(texto))) { p.push('Distratores inválidos.'); }
    }
    if (f === 'lacunas') {
      var ls = q.lacunas;
      if (!texto(q.texto) || !Array.isArray(ls) || !ls.length || !ls.every(function (x) { return x && texto(x.resposta) && texto(x.porque); })) {
        p.push('Lacunas exige texto, lacunas com resposta e porquê.');
      } else {
        ls.forEach(function (x, i) { if (q.texto.indexOf('{' + (i + 1) + '}') < 0) { p.push('Falta o marcador {' + (i + 1) + '} no texto.'); } });
        if (!Array.isArray(q.banco) || !ls.every(function (x) { return q.banco.indexOf(x.resposta) >= 0; })) { p.push('O banco de palavras precisa conter todas as respostas.'); }
      }
    }
    if (f === 'numerica') {
      if (typeof q.resposta !== 'number' || !isFinite(q.resposta)) { p.push('Numérica exige "resposta" numérica.'); }
      if (typeof q.tolerancia !== 'number' || q.tolerancia < 0) { p.push('Numérica exige tolerância percentual (0 ou mais).'); }
      if (!Array.isArray(q.passos) || !q.passos.length || !q.passos.every(texto)) { p.push('Numérica exige o passo a passo da conta.'); }
    }
    if (f === 'curta') {
      if (!Array.isArray(q.aceitas) || !q.aceitas.length || !q.aceitas.every(texto)) { p.push('Curta exige respostas aceitas.'); }
      if (!texto(q.porque)) { p.push('Curta exige o porquê.'); }
    }
  }

  function validarQuestao(q) {
    var p = [];
    if (!q || typeof q !== 'object') { return { ok: false, problemas: ['Questão ausente.'] }; }
    if (typeof q.id !== 'string' || !/^[a-z0-9][a-z0-9.-]*$/.test(q.id)) { p.push('Id inválido.'); }
    ['modulo', 'secao', 'tema', 'grupo', 'enunciado'].forEach(function (c) { if (!texto(q[c])) { p.push('Campo "' + c + '" ausente ou inválido.'); } });
    if (DIFICULDADES.indexOf(q.dificuldade) < 0) { p.push('Dificuldade inválida.'); }
    if (q.origem === 'externa') {
      ['fonte', 'licenca', 'autoria', 'idExterno'].forEach(function (c) { if (!texto(q[c])) { p.push('Questão externa exige "' + c + '".'); } });
    } else if (q.origem !== 'original') { p.push('Origem deve ser "original" ou "externa".'); }
    if (typeof q.objetivo !== 'string' || !/^[A-Za-z]+-\d+\.\d+\.\d+$/.test(q.objetivo)) { p.push('Objetivo de aprendizagem inválido (ex.: FL-4.2.1).'); }
    if (['K1', 'K2', 'K3', 'K4'].indexOf(q.k) < 0) { p.push('Nível K inválido.'); }
    if (!texto(q.explicacao) || sentencas(q.explicacao) < (q.origem === 'externa' ? 1 : 2)) { p.push('A explicação precisa de pelo menos ' + (q.origem === 'externa' ? 'uma frase' : 'duas frases') + '.'); }
    if (q.animacao !== undefined && !texto(q.animacao)) { p.push('Animação inválida.'); }
    if (!FORMATOS[q.formato]) { p.push('Formato inválido.'); } else { especifico(q, p); }
    return { ok: p.length === 0, problemas: p };
  }

  // Banco de um módulo: tudo ou nada.
  function validarBanco(moduloId, questoes, modulo) {
    var p = [];
    if (!Array.isArray(questoes) || !questoes.length) { return { ok: false, problemas: ['Banco vazio.'] }; }
    var ids = {};
    var secoes = modulo ? modelo.moldeDe(modulo).map(function (s) { return s.chave; }) : null;
    questoes.forEach(function (q, i) {
      validarQuestao(q).problemas.forEach(function (x) { p.push('Questão ' + (q && q.id || i + 1) + ': ' + x); });
      if (!q) { return; }
      if (q.modulo !== moduloId) { p.push('Questão ' + q.id + ': pertence a outro módulo.'); }
      if (ids[q.id]) { p.push('Questão repetida: ' + q.id + '.'); }
      ids[q.id] = true;
      if (secoes && secoes.indexOf(q.secao) < 0) { p.push('Questão ' + q.id + ': seção "' + q.secao + '" não existe no módulo.'); }
    });
    return { ok: p.length === 0, problemas: p };
  }

  var api = { FORMATOS: FORMATOS, DIFICULDADES: DIFICULDADES, normalizar: normalizar, validarQuestao: validarQuestao, validarBanco: validarBanco };
  if (node) { module.exports = api; } else { QA.questao = api; }
})(typeof window !== 'undefined' ? window : globalThis);

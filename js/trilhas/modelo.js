(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  // Molde padrão de aula (adaptado a teste de software), na ordem de exibição.
  // tipo: paragrafos | lista | campos | casos | conceitos | revisao. "min" = itens mínimos.
  var MOLDE_PADRAO = [
    { chave: 'oque', titulo: 'O que é', tipo: 'paragrafos', min: 1 },
    { chave: 'analogia', titulo: 'Pense assim (analogia)', tipo: 'paragrafos', min: 1 },
    { chave: 'veja', titulo: 'Veja funcionando', tipo: 'paragrafos', min: 1, opcional: true },
    { chave: 'quando', titulo: 'Quando se aplica', tipo: 'paragrafos', min: 1 },
    { chave: 'pontos', titulo: 'Pontos-chave', tipo: 'lista', min: 3 },
    { chave: 'armadilhas', titulo: 'Armadilhas e confusões comuns', tipo: 'lista', min: 3 },
    { chave: 'exemplos', titulo: 'Exemplos reais', tipo: 'lista', min: 2 },
    { chave: 'caso', titulo: 'Estudo de caso', tipo: 'campos', campos: ['situacao', 'decisao', 'resultado'] },
    { chave: 'casos', titulo: 'Casos na prática', tipo: 'casos', min: 3, campos: ['situacao', 'problema', 'solucao', 'resultado'] },
    { chave: 'aprofundamento', titulo: 'Aprofundamento técnico', tipo: 'paragrafos', min: 1, opcional: true },
    { chave: 'revisao', titulo: 'Tudo o que o teste deste módulo cobra', tipo: 'revisao', min: 1, opcional: true },
    { chave: 'dicas', titulo: 'Dicas de exame', tipo: 'lista', min: 2 },
    { chave: 'pratique', titulo: 'Pratique', tipo: 'campos', campos: ['texto'] }
  ];

  // Molde introdutório: analogia, 8 conceitos e 3 ideias.
  var MOLDE_INTRO = [
    { chave: 'analogia', titulo: 'Pense assim (analogia)', tipo: 'paragrafos', min: 1 },
    { chave: 'conceitos', titulo: 'Conceitos', tipo: 'conceitos', min: 8, campos: ['termo', 'oque', 'analogia'] },
    { chave: 'ideias', titulo: 'Três ideias que voltam no curso todo', tipo: 'lista', min: 3 },
    { chave: 'revisao', titulo: 'Tudo o que o teste deste módulo cobra', tipo: 'revisao', min: 1, opcional: true }
  ];

  var TECNICOS = ['id', 'titulo', 'tipo', 'versao', 'roteiro', 'testes', 'lab'];

  function texto(v) { return typeof v === 'string' && v.trim() !== '' && v.indexOf('<') < 0; }
  function lista(v, min) { return Array.isArray(v) && v.length >= min && v.every(texto); }
  function campos(o, cs) { return !!o && typeof o === 'object' && !Array.isArray(o) && cs.every(function (c) { return texto(o[c]); }); }

  // Formatos aceitos nos cartões de revisão.
  var FORMATOS = ['escolha', 'vf', 'ordem', 'associacao', 'lacuna', 'calculo', 'cenario'];

  function opcionalTexto(v) { return v === undefined || texto(v); }
  function par(p) { return Array.isArray(p) && p.length === 2 && p.every(texto); }

  // Cartão estruturado: pergunta e resposta (texto ou lista), ou pares para associação.
  function cartao(c) {
    if (texto(c)) { return true; }
    if (!c || typeof c !== 'object' || Array.isArray(c) || !texto(c.pergunta)) { return false; }
    var conhecidos = ['grupo', 'tipo', 'pergunta', 'resposta', 'pares', 'porque'];
    if (Object.keys(c).some(function (k) { return conhecidos.indexOf(k) < 0; })) { return false; }
    if (c.tipo !== undefined && FORMATOS.indexOf(c.tipo) < 0) { return false; }
    if (!opcionalTexto(c.grupo) || !opcionalTexto(c.porque)) { return false; }
    var temResposta = texto(c.resposta) || lista(c.resposta, 1);
    var temPares = Array.isArray(c.pares) && c.pares.length >= 2 && c.pares.every(par);
    if (c.resposta !== undefined && !temResposta) { return false; }
    if (c.pares !== undefined && !temPares) { return false; }
    return temResposta || temPares;
  }

  function secaoOk(s, v) {
    if (s.tipo === 'paragrafos' || s.tipo === 'lista') { return lista(v, s.min); }
    if (s.tipo === 'revisao') { return Array.isArray(v) && v.length >= s.min && v.every(cartao); }
    if (s.tipo === 'campos') { return campos(v, s.campos); }
    return Array.isArray(v) && v.length >= s.min && v.every(function (x) { return campos(x, s.campos); });
  }

  function moldeDe(m) { return m && m.tipo === 'intro' ? MOLDE_INTRO : MOLDE_PADRAO; }

  // Devolve { ok, problemas }. Módulo inválido não é registrado.
  function validarModulo(m) {
    var p = [];
    if (!m || typeof m !== 'object') { return { ok: false, problemas: ['Módulo ausente.'] }; }
    if (typeof m.id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(m.id)) { p.push('Id do módulo inválido.'); }
    if (!texto(m.titulo)) { p.push('Título do módulo ausente ou inválido.'); }
    if (m.tipo !== 'padrao' && m.tipo !== 'intro') { p.push('Tipo do módulo deve ser "padrao" ou "intro".'); }
    if (m.roteiro !== undefined && !texto(m.roteiro)) { p.push('Roteiro de animação inválido.'); }
    var molde = moldeDe(m);
    var conhecidas = TECNICOS.concat(molde.map(function (s) { return s.chave; }));
    molde.forEach(function (s) {
      if (m[s.chave] === undefined) {
        if (!s.opcional) { p.push('Falta a seção "' + s.titulo + '".'); }
      } else if (!secaoOk(s, m[s.chave])) {
        p.push('Seção "' + s.titulo + '" incompleta ou com texto inválido (mínimo ' + (s.min || 'todos os campos') + ').');
      }
    });
    Object.keys(m).forEach(function (k) {
      if (conhecidas.indexOf(k) < 0) { p.push('Campo desconhecido: ' + k + '.'); }
    });
    return { ok: p.length === 0, problemas: p };
  }

  // Lista plana de módulos: dos níveis, ou a lista simples "modulos".
  function modulosDe(t) {
    if (t.niveis && t.niveis.length) {
      return t.niveis.reduce(function (acc, n) { return acc.concat(n.modulos); }, []);
    }
    return t.modulos || [];
  }

  function validarTrilha(t) {
    var p = [];
    var vistos = {};
    var ids = (t.niveis || []).map(function (n) { return n.id; });
    (t.niveis || []).forEach(function (n, i) {
      if (!Number.isInteger(n.id) || n.id < 0) { p.push('Nível ' + i + ': id inválido.'); }
      else if (i > 0 && n.id !== ids[i - 1] + 1) { p.push('Nível ' + n.id + ': ids devem ser sequenciais, sem repetir nem saltar.'); }
      if (!texto(n.titulo)) { p.push('Nível ' + n.id + ': título ausente.'); }
      if (!texto(n.quando)) { p.push('Nível ' + n.id + ': falta a frase "quando você precisa disto".'); }
      (n.modulos || []).forEach(function (m) {
        var r = validarModulo(m);
        r.problemas.forEach(function (x) { p.push('Módulo ' + (m && m.id) + ': ' + x); });
        if (m && vistos[m.id]) { p.push('Módulo repetido: ' + m.id + '.'); }
        if (m) { vistos[m.id] = true; }
      });
    });
    return { ok: p.length === 0, problemas: p };
  }

  // Só entra no catálogo o módulo que passa no molde.
  function registrar(trilha, nivelId, modulo) {
    var nivel = (trilha.niveis || []).filter(function (n) { return n.id === nivelId; })[0];
    if (!nivel) { return { ok: false, problemas: ['Nível ' + nivelId + ' não existe.'] }; }
    var r = validarModulo(modulo);
    if (!r.ok) { return r; }
    var repetido = modulosDe(trilha).some(function (m) { return m.id === modulo.id; });
    if (repetido) { return { ok: false, problemas: ['Módulo repetido: ' + modulo.id + '.'] }; }
    nivel.modulos.push(modulo);
    return r;
  }

  var api = {
    MOLDE_PADRAO: MOLDE_PADRAO, MOLDE_INTRO: MOLDE_INTRO, TECNICOS: TECNICOS, FORMATOS: FORMATOS, moldeDe: moldeDe,
    cartaoOk: cartao,
    validarModulo: validarModulo, validarTrilha: validarTrilha, registrar: registrar, modulosDe: modulosDe
  };
  if (node) { module.exports = api; } else { QA.modelo = api; }
})(typeof window !== 'undefined' ? window : globalThis);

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

  var TECNICOS = ['id', 'titulo', 'tipo', 'versao', 'roteiro', 'testes', 'lab', 'esquemas'];

  function texto(v) { return typeof v === 'string' && v.trim() !== '' && v.indexOf('<') < 0; }
  function lista(v, min) { return Array.isArray(v) && v.length >= min && v.every(texto); }
  function campos(o, cs) { return !!o && typeof o === 'object' && !Array.isArray(o) && cs.every(function (c) { return texto(o[c]); }); }

  // Formatos aceitos nos cartões de revisão.
  var FORMATOS = ['escolha', 'vf', 'ordem', 'associacao', 'lacuna', 'calculo', 'cenario'];

  function opcionalTexto(v) { return v === undefined || texto(v); }
  function opcionalChave(v) { return v === undefined || (typeof v === 'string' && /^[a-z]+$/.test(v)); }
  var MAX_CONFIRA = 3; // cartões "Confira se entendeu" por seção

  // "rever" e "confira" apontam para uma seção da própria aula, que não seja a revisão.
  function ligacoes(m, molde) {
    var p = []; var por = {};
    var chaves = molde.map(function (s) { return s.chave; });
    (Array.isArray(m.revisao) ? m.revisao : []).forEach(function (c, i) {
      if (!c || typeof c !== 'object') { return; }
      ['rever', 'confira'].forEach(function (k) {
        var v = c[k];
        if (typeof v !== 'string') { return; }
        if (v === 'revisao' || chaves.indexOf(v) < 0 || m[v] === undefined) {
          p.push('Cartão ' + (i + 1) + ' da revisão: "' + k + '" aponta para a seção inexistente "' + v + '".');
        }
      });
      if (typeof c.confira === 'string') { por[c.confira] = (por[c.confira] || 0) + 1; }
    });
    Object.keys(por).forEach(function (k) {
      if (por[k] > MAX_CONFIRA) { p.push('Seção "' + k + '" com mais de ' + MAX_CONFIRA + ' cartões em "Confira se entendeu".'); }
    });
    return p;
  }
  var TONS = ['acento', 'ambar', 'verde', 'vermelho'];
  function inteiro(v, min, max) { return Number.isInteger(v) && v >= min && v <= max; }
  function opcionalTom(v) { return v === undefined || TONS.indexOf(v) >= 0; }
  function so(o, cs) { return Object.keys(o).every(function (k) { return cs.indexOf(k) >= 0; }); }

  // Esquema animado de uma seção: fluxo, contador ou grade.
  function esquema(e) {
    if (!e || typeof e !== 'object' || !texto(e.titulo) || !texto(e.legenda)) { return false; }
    if (e.tipo === 'fluxo') {
      var n = Array.isArray(e.passos) ? e.passos.length : 0;
      return so(e, ['tipo', 'titulo', 'legenda', 'passos', 'faixas']) && n >= 2 && n <= 6 &&
        e.passos.every(function (p) { return p && so(p, ['rotulo', 'texto', 'tom']) && texto(p.rotulo) && texto(p.texto) && opcionalTom(p.tom); }) &&
        (e.faixas === undefined || (Array.isArray(e.faixas) && e.faixas.every(function (f) {
          return f && so(f, ['rotulo', 'de', 'ate', 'tom']) && texto(f.rotulo) && inteiro(f.de, 1, n) && inteiro(f.ate, f.de, n) && opcionalTom(f.tom);
        })));
    }
    if (e.tipo === 'contador') {
      return so(e, ['tipo', 'titulo', 'legenda', 'base', 'marcos']) && inteiro(e.base, 2, 10) && Array.isArray(e.marcos) &&
        e.marcos.length >= 2 && e.marcos.every(function (m, i) { return inteiro(m, 1, 40) && (i === 0 || m > e.marcos[i - 1]); });
    }
    return e.tipo === 'grade' && so(e, ['tipo', 'titulo', 'legenda', 'modulos', 'destaque', 'etapas']) &&
      Array.isArray(e.modulos) && e.modulos.length >= 4 && e.modulos.length <= 40 &&
      e.modulos.every(function (v) { return inteiro(v, 0, 40); }) && inteiro(e.destaque, 1, e.modulos.length - 1) &&
      lista(e.etapas, 2) && e.etapas.length === 2;
  }

  function esquemas(m, molde) {
    if (m.esquemas === undefined) { return []; }
    if (!m.esquemas || typeof m.esquemas !== 'object' || Array.isArray(m.esquemas)) { return ['Esquemas animados inválidos.']; }
    var chaves = molde.map(function (s) { return s.chave; });
    return Object.keys(m.esquemas).reduce(function (p, k) {
      if (k === 'revisao' || chaves.indexOf(k) < 0 || m[k] === undefined) { p.push('Esquema animado na seção inexistente "' + k + '".'); }
      else if (!esquema(m.esquemas[k])) { p.push('Esquema animado da seção "' + k + '" inválido.'); }
      return p;
    }, []);
  }
  // Change 00024: passos (stepper) dentro de uma seção: { titulo, passos: [{ titulo, texto }] }, de 2 a 8 passos.
  function passosOk(d) {
    return !!d && typeof d === 'object' && !Array.isArray(d) && so(d, ['titulo', 'passos']) && texto(d.titulo) &&
      Array.isArray(d.passos) && d.passos.length >= 2 && d.passos.length <= 8 &&
      d.passos.every(function (x) { return x && typeof x === 'object' && so(x, ['titulo', 'texto']) && texto(x.titulo) && texto(x.texto); });
  }
  function passos(m, molde) {
    if (m.passos === undefined) { return []; }
    if (!m.passos || typeof m.passos !== 'object' || Array.isArray(m.passos)) { return ['Passos inválidos.']; }
    var chaves = molde.map(function (s) { return s.chave; });
    return Object.keys(m.passos).reduce(function (p, k) {
      if (chaves.indexOf(k) < 0 || k === 'revisao') { p.push('Passos em seção inexistente "' + k + '".'); }
      else if (!passosOk(m.passos[k])) { p.push('Passos da seção "' + k + '" inválidos.'); }
      return p;
    }, []);
  }

  function par(p) { return Array.isArray(p) && p.length === 2 && p.every(texto); }

  // Cartão estruturado: pergunta e resposta (texto ou lista), ou pares para associação.
  function cartao(c) {
    if (texto(c)) { return true; }
    if (!c || typeof c !== 'object' || Array.isArray(c) || !texto(c.pergunta)) { return false; }
    var conhecidos = ['grupo', 'tipo', 'pergunta', 'resposta', 'pares', 'porque', 'exemplo', 'armadilha', 'rever', 'confira'];
    if (Object.keys(c).some(function (k) { return conhecidos.indexOf(k) < 0; })) { return false; }
    if (c.tipo !== undefined && FORMATOS.indexOf(c.tipo) < 0) { return false; }
    if (!opcionalTexto(c.grupo) || !opcionalTexto(c.porque)) { return false; }
    if (!opcionalTexto(c.exemplo) || !opcionalTexto(c.armadilha)) { return false; }
    if (!opcionalChave(c.rever) || !opcionalChave(c.confira)) { return false; }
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
    if (m.semTeste !== undefined && (m.semTeste !== true || m.tipo !== 'intro')) { p.push('semTeste só vale como true em módulo do tipo "intro".'); }
    var molde = moldeDe(m);
    if (m.conceitosVirar !== undefined && (m.conceitosVirar !== true || m.tipo !== 'intro')) { p.push('conceitosVirar só vale como true em módulo do tipo "intro".'); }
    var conhecidas = TECNICOS.concat(['semTeste', 'conceitosVirar', 'passos'], molde.map(function (s) { return s.chave; }));
    molde.forEach(function (s) {
      if (m[s.chave] === undefined) {
        if (!s.opcional) { p.push('Falta a seção "' + s.titulo + '".'); }
      } else if (!secaoOk(s, m[s.chave])) {
        p.push('Seção "' + s.titulo + '" incompleta ou com texto inválido (mínimo ' + (s.min || 'todos os campos') + ').');
      }
    });
    p = p.concat(ligacoes(m, molde), esquemas(m, molde), passos(m, molde));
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
    cartaoOk: cartao, MAX_CONFIRA: MAX_CONFIRA, esquemaOk: esquema, passosOk: passosOk,
    validarModulo: validarModulo, validarTrilha: validarTrilha, registrar: registrar, modulosDe: modulosDe
  };
  if (node) { module.exports = api; } else { QA.modelo = api; }
})(typeof window !== 'undefined' ? window : globalThis);

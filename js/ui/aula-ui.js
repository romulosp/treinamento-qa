(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var modelo = usar('modelo', '../trilhas/modelo');
  var leitura = usar('leitura', '../trilhas/leitura');
  var anim = usar('animacaoUi', './animacao-ui');
  var esquemaUi = usar('esquemaUi', './esquema-ui');
  var icones = usar('icones', './icones');

  var ROTULOS = {
    situacao: 'Situação', decisao: 'Decisão', resultado: 'Resultado', problema: 'Problema',
    solucao: 'Solução', termo: 'Termo', oque: 'O que é', analogia: 'Analogia', texto: 'Para praticar'
  };

  // Ícone local e destaque visual de cada seção do molde.
  var ICONE_SECAO = {
    oque: 'book-open', analogia: 'lightbulb', veja: 'circle-dot', quando: 'clock', pontos: 'list-checks',
    armadilhas: 'triangle-alert', exemplos: 'globe', caso: 'file-text', casos: 'file-text',
    aprofundamento: 'square-terminal', revisao: 'check-check', dicas: 'trophy', pratique: 'flag',
    conceitos: 'book-open', ideias: 'lightbulb'
  };
  var DESTAQUE = {
    analogia: 'destaque-ideia', ideias: 'destaque-ideia', armadilhas: 'destaque-alerta',
    dicas: 'destaque-dica', pratique: 'destaque-pratica'
  };
  var FORMATO = {
    escolha: 'Conceito', vf: 'Verdadeiro ou falso', ordem: 'Ordem', associacao: 'Associação',
    lacuna: 'Complete', calculo: 'Cálculo', cenario: 'Cenário'
  };

  function icone(doc, nome, px) { return icones ? icones.criar(doc, nome, px) : null; }

  // "Termo: explicação" ganha o termo em negrito. O texto continua só textContent.
  var TERMO = /^([^:.?!;]{2,60}):\s+(\S[\s\S]*)$/;
  function rico(doc, tag, t) {
    var m = TERMO.exec(t);
    if (!m) { return D.el(doc, tag, { texto: t }); }
    return D.el(doc, tag, {}, [D.el(doc, 'strong', { texto: m[1] + ':' }), ' ' + m[2]]);
  }

  function campos(doc, o, cs) {
    var filhos = [];
    cs.forEach(function (c) {
      filhos.push(D.el(doc, 'div', { class: 'campo' }, [D.el(doc, 'dt', { texto: ROTULOS[c] }),
        D.el(doc, 'dd', { texto: o[c] })]));
    });
    return D.el(doc, 'dl', { class: 'campos' }, filhos);
  }

  // Item em texto corrido: a pergunta vai até o primeiro ponto de interrogação.
  function dividir(t) {
    var i = t.indexOf('? ');
    if (i < 8 || i > 420) { return { pergunta: t }; }
    return { pergunta: t.slice(0, i + 1), resposta: t.slice(i + 2) };
  }

  // ctx: { id do módulo, títulos das seções, semRever }.
  function respostaDe(doc, c, ctx) {
    var partes = [];
    if (Array.isArray(c.resposta)) {
      partes.push(D.el(doc, 'p', { class: 'rotulo-resposta', texto: 'Resposta' }));
      partes.push(D.el(doc, c.tipo === 'ordem' ? 'ol' : 'ul', { class: 'resposta-lista' },
        c.resposta.map(function (r) { return rico(doc, 'li', r); })));
    } else if (c.resposta) {
      partes.push(D.el(doc, 'p', { class: 'resposta' }, [D.el(doc, 'strong', { texto: 'Resposta: ' }), c.resposta]));
    }
    if (c.pares) {
      partes.push(D.el(doc, 'ul', { class: 'pares' }, c.pares.map(function (p) {
        return D.el(doc, 'li', {}, [D.el(doc, 'span', { class: 'par-de', texto: p[0] }),
          D.el(doc, 'span', { class: 'par-para', texto: p[1] })]);
      })));
    }
    if (c.porque) {
      partes.push(D.el(doc, 'p', { class: 'porque' }, [D.el(doc, 'strong', { texto: 'Por quê: ' }), c.porque]));
    }
    if (c.exemplo) {
      partes.push(D.el(doc, 'p', { class: 'nota-revisao no-dia-a-dia' }, [icone(doc, 'lightbulb', 15),
        D.el(doc, 'span', {}, [D.el(doc, 'strong', { texto: 'No dia a dia: ' }), c.exemplo])]));
    }
    if (c.armadilha) {
      partes.push(D.el(doc, 'p', { class: 'nota-revisao armadilha-prova' }, [icone(doc, 'triangle-alert', 15),
        D.el(doc, 'span', {}, [D.el(doc, 'strong', { texto: 'Armadilha da prova: ' }), c.armadilha])]));
    }
    if (c.rever && ctx && !ctx.semRever && ctx.titulos[c.rever]) {
      partes.push(D.el(doc, 'p', { class: 'rever-na-aula' }, [D.el(doc, 'a', { href: '#' + ctx.id + '-' + c.rever },
        [icone(doc, 'arrow-right', 14), ' Rever na aula: ' + ctx.titulos[c.rever]])]));
    }
    return partes;
  }

  // Devolve { el, abre }: só cartões com resposta viram <details>.
  function cartao(doc, item, ctx) {
    var c = typeof item === 'string' ? dividir(item) : item;
    var resposta = respostaDe(doc, c, ctx);
    if (!resposta.length) {
      return { abre: false, el: D.el(doc, 'div', { class: 'cartao-revisao compacto afirmacao' }, [rico(doc, 'p', c.pergunta)]) };
    }
    var cabeca = [];
    if (c.tipo) { cabeca.push(D.el(doc, 'span', { class: 'selo-formato', texto: FORMATO[c.tipo] })); }
    cabeca.push(D.el(doc, 'span', { class: 'pergunta-revisao', texto: c.pergunta }));
    var classe = typeof item === 'string' ? 'cartao-revisao compacto' : 'cartao-revisao';
    return { abre: true, el: D.el(doc, 'details', { class: classe }, [D.el(doc, 'summary', {}, cabeca),
      D.el(doc, 'div', { class: 'resposta-revisao' }, resposta)]) };
  }

  function botaoTodas(doc, cartoes) {
    var botao = D.el(doc, 'button', { type: 'button', class: 'botao secundario abrir-todas', 'aria-pressed': 'false',
      texto: 'Abrir todas as respostas' });
    botao.addEventListener('click', function () {
      var abrir = botao.getAttribute('aria-pressed') !== 'true';
      cartoes.forEach(function (c) { if (abrir) { c.setAttribute('open', ''); } else { c.removeAttribute('open'); } });
      botao.setAttribute('aria-pressed', abrir ? 'true' : 'false');
      botao.textContent = abrir ? 'Fechar todas as respostas' : 'Abrir todas as respostas';
    });
    return botao;
  }

  function contexto(m, semRever) {
    var titulos = {};
    modelo.moldeDe(m).forEach(function (s) { if (m[s.chave] !== undefined) { titulos[s.chave] = s.titulo; } });
    return { id: m.id, titulos: titulos, semRever: !!semRever };
  }

  // Cartões da revisão que também aparecem logo depois de uma seção da aula.
  function confira(doc, m, chave) {
    var lista = (Array.isArray(m.revisao) ? m.revisao : []).filter(function (c) { return c && c.confira === chave; });
    if (!lista.length) { return null; }
    var ctx = contexto(m, true);
    return D.el(doc, 'aside', { class: 'confira', 'aria-label': 'Confira se entendeu' }, [
      D.el(doc, 'p', { class: 'confira-titulo' }, [icone(doc, 'circle-help', 16), ' Confira se entendeu']),
      D.el(doc, 'p', { class: 'confira-dica suave', texto: 'Responda de cabeça e só depois abra o cartão.' })
    ].concat(lista.map(function (c) { return cartao(doc, c, ctx).el; })));
  }

  function revisao(doc, v, m) {
    var cartoes = []; var grupos = []; var atual = null; var ctx = contexto(m);
    v.forEach(function (item) {
      var nome = typeof item === 'string' ? '' : item.grupo || '';
      if (!atual || atual.nome !== nome) { atual = { nome: nome, itens: [] }; grupos.push(atual); }
      var r = cartao(doc, item, ctx);
      if (r.abre) { cartoes.push(r.el); }
      atual.itens.push(r.el);
    });
    var resumo = v.length + (v.length === 1 ? ' cartão' : ' cartões') + ' · ≈ ' + leitura.minutosRevisao(m) +
      ' min. Responda de cabeça antes de abrir cada um.';
    var meta = D.el(doc, 'div', { class: 'revisao-meta' },
      [D.el(doc, 'p', { class: 'suave', texto: resumo }), cartoes.length ? botaoTodas(doc, cartoes) : null]);
    return [meta].concat(grupos.map(function (gr) {
      var titulo = gr.nome ? [D.el(doc, 'h4', {}, [gr.nome + ' ',
        D.el(doc, 'span', { class: 'contagem', texto: String(gr.itens.length) })])] : [];
      return D.el(doc, 'div', { class: 'revisao-grupo' }, titulo.concat(gr.itens));
    }));
  }

  function conteudo(doc, s, v, m) {
    if (s.tipo === 'paragrafos') { return v.map(function (t) { return rico(doc, 'p', t); }); }
    if (s.tipo === 'lista') {
      return [D.el(doc, 'ul', { class: 'lista-aula' }, v.map(function (t) { return rico(doc, 'li', t); }))];
    }
    if (s.tipo === 'revisao') { return revisao(doc, v, m); }
    if (s.tipo === 'campos') { return [campos(doc, v, s.campos)]; }
    if (s.tipo === 'casos') {
      return [D.el(doc, 'ol', { class: 'casos' }, v.map(function (c) {
        return D.el(doc, 'li', {}, [campos(doc, c, s.campos)]);
      }))];
    }
    var linhas = v.map(function (c) {
      return D.el(doc, 'tr', {}, [D.el(doc, 'th', { scope: 'row', texto: c.termo }),
        D.el(doc, 'td', { 'data-rotulo': 'O que é', texto: c.oque }),
        D.el(doc, 'td', { 'data-rotulo': 'Analogia', texto: c.analogia })]);
    });
    var cab = D.el(doc, 'tr', {}, ['Termo', 'O que é', 'Analogia'].map(function (t) {
      return D.el(doc, 'th', { scope: 'col', texto: t });
    }));
    return [D.el(doc, 'table', { class: 'conceitos' }, [D.el(doc, 'caption', { texto: s.titulo }),
      D.el(doc, 'thead', {}, [cab]), D.el(doc, 'tbody', {}, linhas)])];
  }

  function esquemaDe(doc, m, chave) {
    var e = m.esquemas && m.esquemas[chave];
    return e && esquemaUi ? esquemaUi.montar(doc, e).el : null;
  }

  // Monta um módulo na ordem do molde. Devolve os itens do sumário.
  function modulo(doc, ponto, m) {
    var itens = [{ id: m.id, titulo: m.titulo, modulo: true }];
    var tempo = '≈ ' + leitura.minutos(m) + ' min de leitura';
    if (Array.isArray(m.revisao) && m.revisao.length) {
      tempo += ' · revisão com ' + m.revisao.length + (m.revisao.length === 1 ? ' cartão' : ' cartões');
    }
    var partes = [D.el(doc, 'header', { class: 'modulo-topo' }, [D.el(doc, 'h2', { texto: m.titulo }),
      D.el(doc, 'p', { class: 'tempo suave' }, [icone(doc, 'clock', 14), ' ' + tempo])])];
    var cena = m.roteiro && anim ? anim.montar(doc, m.roteiro, m.titulo) : null;
    if (cena) { partes.push(cena.el); }
    modelo.moldeDe(m).forEach(function (s) {
      if (m[s.chave] === undefined) { return; }
      var id = m.id + '-' + s.chave;
      itens.push({ id: id, titulo: s.titulo });
      var classe = 'secao secao-' + s.chave + (DESTAQUE[s.chave] ? ' destaque ' + DESTAQUE[s.chave] : '');
      partes.push(D.el(doc, 'section', { id: id, class: classe, 'aria-labelledby': id + '-t' },
        [D.el(doc, 'h3', { id: id + '-t' }, [icone(doc, ICONE_SECAO[s.chave], 18), s.titulo])]
          .concat(conteudo(doc, s, m[s.chave], m), [esquemaDe(doc, m, s.chave)],
            s.tipo === 'revisao' ? [] : [confira(doc, m, s.chave)])));
    });
    ponto.appendChild(D.el(doc, 'article', { id: m.id, class: 'modulo' }, partes));
    return itens;
  }

  // Sumário agrupado: cada módulo com as suas seções logo abaixo.
  function sumario(doc, ponto, itens) {
    var raiz = D.el(doc, 'ul', {});
    var secoes = null;
    itens.forEach(function (i) {
      var link = D.el(doc, 'a', { href: '#' + i.id, texto: i.titulo });
      if (i.modulo || !secoes) {
        secoes = D.el(doc, 'ul', { class: 'sumario-secoes' });
        raiz.appendChild(D.el(doc, 'li', { class: 'sumario-modulo' }, [link, secoes]));
      } else {
        secoes.appendChild(D.el(doc, 'li', {}, [link]));
      }
    });
    ponto.appendChild(D.el(doc, 'nav', { class: 'sumario', 'aria-label': 'Sumário' },
      [D.el(doc, 'p', { class: 'sumario-titulo', texto: 'Nesta aula' }), raiz]));
    return itens.length;
  }

  var api = { modulo: modulo, sumario: sumario, dividir: dividir };
  if (node) { module.exports = api; } else { QA.aulaUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

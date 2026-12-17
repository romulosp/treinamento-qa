(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');

  function marca(ok) { return ok ? '✔ Certa' : '✖ Errada'; }

  function linha(doc, ok, texto, sua, porque) {
    var filhos = [D.el(doc, 'strong', { texto: marca(ok) }), ' ' + texto];
    if (sua) { filhos.push(D.el(doc, 'em', { texto: ' (Sua resposta)' })); }
    if (porque) { filhos.push(D.el(doc, 'br'), D.el(doc, 'span', { class: 'suave', texto: 'Por quê: ' + porque })); }
    return D.el(doc, 'li', {}, filhos);
  }

  function lista(doc, itens) { return D.el(doc, 'ul', { class: 'explicacao' }, itens); }
  function rot(doc, t, v) { return D.el(doc, 'p', {}, [D.el(doc, 'strong', { texto: t + ': ' }), String(v)]); }

  // Cada alternativa, item ou par, com o porquê; sem alternativas: sua resposta × resposta certa.
  function detalhes(doc, q, r) {
    var f = q.formato;
    if (f === 'unica' || f === 'cenario') {
      return [lista(doc, q.alternativas.map(function (a, i) { return linha(doc, a.correta, a.texto, r === i, a.porque); }))];
    }
    if (f === 'multi') {
      var sel = Array.isArray(r) ? r : [];
      return [lista(doc, q.alternativas.map(function (a, i) { return linha(doc, a.correta, a.texto, sel.indexOf(i) >= 0, a.porque); }))];
    }
    if (f === 'vf') {
      return [lista(doc, [true, false].map(function (v) {
        return linha(doc, q.correta === v, v ? 'Verdadeiro' : 'Falso', r === v, q.porques[v ? 'v' : 'f']);
      }))];
    }
    if (f === 'ordenar') {
      var sua = Array.isArray(r) ? r.map(function (i) { return q.itens[i] && q.itens[i].texto; }).join(' → ') : 'sem resposta';
      return [rot(doc, 'Sua resposta', sua),
        D.el(doc, 'ol', { class: 'explicacao' }, q.itens.map(function (x, i) {
          return D.el(doc, 'li', { texto: x.texto + ' (Por quê: ' + x.porque + ')' });
        }))];
    }
    if (f === 'associar') {
      var nP = q.pares.length; var dis = q.distratores || [];
      var txt = function (o) { return o < nP ? q.pares[o].direita : dis[o - nP]; };
      return [lista(doc, q.pares.map(function (p, i) {
        var dado = Array.isArray(r) && r[i] !== undefined ? txt(r[i]) : 'sem resposta';
        return linha(doc, Array.isArray(r) && r[i] === i, p.esquerda + ' → ' + p.direita + ' (Sua resposta: ' + dado + ')', false, p.porque);
      }))];
    }
    if (f === 'lacunas') {
      return [rot(doc, 'Texto', q.texto), lista(doc, q.lacunas.map(function (l, i) {
        var dado = Array.isArray(r) && r[i] !== undefined ? r[i] : 'sem resposta';
        return linha(doc, dado === l.resposta, 'Lacuna ' + (i + 1) + ': ' + l.resposta + ' (Sua resposta: ' + dado + ')', false, l.porque);
      }))];
    }
    if (f === 'numerica') {
      return [rot(doc, 'Sua resposta', r === undefined || r === '' ? 'sem resposta' : r),
        rot(doc, 'Resposta certa', q.resposta + (q.unidade ? ' ' + q.unidade : '') + ' (tolerância de ' + q.tolerancia + '%)'),
        D.el(doc, 'ol', { class: 'explicacao' }, q.passos.map(function (p) { return D.el(doc, 'li', { texto: p }); }))];
    }
    return [rot(doc, 'Sua resposta', r === undefined || r === '' ? 'sem resposta' : r),
      rot(doc, 'Respostas aceitas', q.aceitas.join(', ')), rot(doc, 'Por quê', q.porque)];
  }

  function nivelDe(trilha, moduloId) {
    return (trilha.niveis || []).filter(function (n) { return n.modulos.some(function (m) { return m.id === moduloId; }); })[0];
  }

  function hrefSecao(trilha, q) {
    var n = nivelDe(trilha, q.modulo);
    return 'nivel.html?trilha=' + trilha.id + '&n=' + (n ? n.id : 0) + '#' + q.modulo + '-' + q.secao;
  }

  function cartao(doc, trilha, item) {
    var q = item.questao;
    return D.el(doc, 'article', { class: 'cartao explicada' }, [
      D.el(doc, 'h4', { texto: q.enunciado }), q.cenario ? D.el(doc, 'p', { class: 'cenario', texto: q.cenario }) : null
    ].concat(detalhes(doc, q, item.resposta), [
      D.el(doc, 'p', { texto: 'Explicação: ' + q.explicacao }),
      D.el(doc, 'p', { class: 'suave', texto: (q.origem === 'externa' ? 'Fonte: ' + q.fonte + ' (licença ' + q.licenca + ', ' + q.autoria + ')' : 'Origem: ' + q.origem) + ' · Objetivo ' + q.objetivo + ' (' + q.k + ')' }),
      q.animacao ? D.el(doc, 'p', { class: 'suave', texto: 'Animação: ' + q.animacao }) : null,
      D.el(doc, 'a', { href: hrefSecao(trilha, q), texto: 'Revisar no conteúdo' })
    ]));
  }

  function desempenho(d) { return d.acertos + ' de ' + d.total + ' (' + d.pontos.toFixed(1).replace('.', ',') + ' pontos)'; }

  // acoes: { refazer(), proxima: etapa|null }
  function mostrar(doc, ponto, trilha, r, acoes) {
    var partes = [D.el(doc, 'h1', { texto: 'Resultado', tabindex: '-1' }),
      D.el(doc, 'p', { class: 'nota' }, [D.el(doc, 'strong', { texto: r.nota + '%' }), ' · ',
        D.el(doc, 'strong', { texto: r.aprovado ? '✔ Aprovado' : '✖ Não atingiu' }), ' (mínimo ' + 70 + '%)']),
      D.el(doc, 'div', { class: 'barra nota-barra', 'aria-hidden': 'true' }, [
        D.el(doc, 'progress', { max: 100, value: r.nota })
      ]),
      D.el(doc, 'p', { texto: (r.parcial ? r.pontos.toFixed(1).replace('.', ',') + ' pontos em ' + r.total + ' questões; ' : '') + r.acertos + ' de ' + r.total + ' questões totalmente certas.' })];
    if (r.emBranco) { partes.push(D.el(doc, 'p', { texto: r.emBranco + ' questão(ões) em branco contaram como erradas.' })); }
    if (r.esgotado) { partes.push(D.el(doc, 'p', { texto: 'O tempo acabou e a prova foi enviada como estava.' })); }
    if (r.estendido) { partes.push(D.el(doc, 'p', { texto: 'Foi usado o tempo estendido (+20%). A nota não muda por isso.' })); }
    partes.push(D.el(doc, 'p', { texto: 'Fáceis e médias: ' + desempenho(r.desempenho.facilMedia) + '. Difíceis: ' + desempenho(r.desempenho.dificil) + '.' }));
    if (r.revisar.length) {
      var links = [];
      r.revisar.forEach(function (rv) {
        rv.secoes.forEach(function (s) {
          links.push(D.el(doc, 'li', {}, [D.el(doc, 'a', { href: hrefSecao(trilha, { modulo: rv.modulo, secao: s }), texto: 'Módulo ' + rv.modulo + ', seção ' + s })]));
        });
      });
      partes.push(D.el(doc, 'h3', { texto: 'O que revisar' }), D.el(doc, 'ul', {}, links));
    }
    var erradas = r.itens.filter(function (i) { return !i.c.certo; });
    var certas = r.itens.filter(function (i) { return i.c.certo; });
    if (erradas.length) {
      partes.push(D.el(doc, 'h3', { texto: 'Explicações das questões erradas' }));
      erradas.forEach(function (i) { partes.push(cartao(doc, trilha, i)); });
    }
    if (certas.length) {
      partes.push(D.el(doc, 'details', {}, [D.el(doc, 'summary', { texto: 'Correção das questões certas (' + certas.length + ')' })]
        .concat(certas.map(function (i) { return cartao(doc, trilha, i); }))));
    }
    var botoes = [];
    var refazer = D.el(doc, 'button', { type: 'button', class: 'botao', texto: 'Refazer com novas questões' });
    refazer.addEventListener('click', acoes.refazer);
    botoes.push(refazer);
    if (r.aprovado && acoes.proxima) {
      botoes.push(D.el(doc, 'a', { class: 'botao', href: 'quiz.html?trilha=' + trilha.id + '&prova=' + acoes.proxima.id, texto: 'Próxima etapa' }));
    }
    botoes.push(D.el(doc, 'a', { href: 'quiz.html?trilha=' + trilha.id, texto: 'Voltar ao painel' }));
    partes.push(D.el(doc, 'p', { class: 'acoes' }, botoes));
    ponto.appendChild(D.el(doc, 'section', { class: 'resultado bento' }, partes));
    if (partes[0].focus) { partes[0].focus(); }
    return { erradas: erradas.length, certas: certas.length };
  }

  var api = { mostrar: mostrar, detalhes: detalhes, hrefSecao: hrefSecao, cartao: cartao };
  if (node) { module.exports = api; } else { QA.resultadoUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

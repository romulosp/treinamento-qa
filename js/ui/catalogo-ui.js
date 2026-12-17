(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');

  var I = usar('icones','./icones').criar;
  var modelo = usar('modelo','../trilhas/modelo');
  var est = usar('estado','../trilhas/estado');

  function resumo(t, notas) {
    var modulos = modelo.modulosDe(t);
    var total = Math.max(modulos.length, t.previstos || 0);
    var feitos = modulos.filter(function(m){var nota = notas && notas[t.id] && notas[t.id][m.id];
      return typeof nota === 'number' && nota >= est.MINIMO;}).length;
    return {feitos:feitos,total:total,pct:total ? Math.floor(100*feitos/total) : 0};
  }
  function selo(doc,t,atual) {
    var livre=t.estado==='liberado' || t.estado==='concluido';
    var cor=atual?'azul':livre?'verde':'ambar';
    var icone=atual?'circle-dot':t.estado==='concluido'?'check':livre?'circle-check':'lock';
    return D.el(doc,'span',{class:'chip selo '+cor},[
      I(doc,icone,13),D.el(doc,'span',{class:'sr-only','aria-hidden':'true',texto:t.icone+' '}),
      atual?'Em andamento':t.texto
    ]);
  }
  function cartao(doc,t,atualId,notas) {
    function el(tag,attrs,filhos){return D.el(doc,tag,attrs,filhos);}
    var info=resumo(t,notas);
    var livre=t.estado==='liberado'||t.estado==='concluido';
    var titulo=t.estado==='concluido'?'Rever a trilha':t.id===atualId?'Continuar na trilha':'Abrir a trilha';
    var base=livre ? [
      el('div',{class:'andamento'},[
        el('progress',{value:info.pct,max:100,'aria-label':'Progresso de '+t.titulo}),
        el('span',{texto:info.pct+'% concluído · '+info.feitos+' de '+info.total+' módulos aprovados'})
      ]),
      el('a',{class:'botao',href:'trilha.html?trilha='+t.id},[titulo,el('span',{class:'sr-only',texto:' '+t.titulo}),I(doc,'arrow-right',17)])
    ] : [
      el('div',{class:'requisito ambar'},[I(doc,'lock',15),el('span',{texto:(t.estado==='bloqueado'?'Requisito: ':'')+t.motivo})]),
      el('button',{class:'botao',disabled:true},[I(doc,'lock',14),t.texto])
    ];
    return el('article',{class:'bento trilha-card','data-trilha':t.id},[
      el('div',{class:'entre'},[el('h2',{texto:t.titulo}),selo(doc,t)]),
      el('p',{class:'cert suave',texto:t.certificacao}),el('p',{texto:t.resumo}),
      el('div',{class:'entre pe-trilha'},base)
    ]);
  }
  function catalogo(doc,ponto,itens,atualId,notas) {
    itens.forEach(function(t){ponto.appendChild(cartao(doc,t,atualId,notas));});
    return itens.length;
  }

  // Tela para ?trilha=: bloqueada, inexistente ou liberada.
  function tela(doc, ponto, itens, id) {
    var t = itens.filter(function (i) { return i.id === id; })[0];
    if (!t) {
      var livres = itens.filter(function (i) { return i.estado === 'liberado' || i.estado === 'concluido'; });
      var lista = livres.map(function (i) {
        return D.el(doc, 'li', {}, [D.el(doc, 'a', { href: 'trilha.html?trilha=' + i.id, texto: i.titulo })]);
      });
      ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, [
        D.el(doc, 'h2', { texto: 'Trilha não encontrada' }),
        D.el(doc, 'p', { texto: 'Essa trilha não existe. Trilhas liberadas:' }),
        D.el(doc, 'ul', {}, lista.length ? lista : [D.el(doc, 'li', { texto: 'Nenhuma ainda.' })])
      ]));
      return 'inexistente';
    }
    if (t.estado === 'bloqueado') {
      ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, [
        D.el(doc, 'h2', { texto: '🔒 Trilha ' + t.titulo + ' bloqueada' }),
        D.el(doc, 'p', { texto: t.motivo }),
        D.el(doc, 'p', { texto: 'Mudar o endereço não libera o conteúdo.' }),
        D.el(doc, 'a', { class: 'botao', href: 'index.html', texto: 'Ver todas as trilhas' })
      ]));
      return 'bloqueada';
    }
    ponto.appendChild(D.el(doc, 'section', { class: 'tela' }, [
      D.el(doc, 'h2', { texto: t.titulo }),
      D.el(doc, 'p', { texto: t.icone + ' ' + t.texto + '. ' + (t.motivo || 'As aulas desta trilha chegam nas próximas versões.') }),
      D.el(doc, 'a', { class: 'botao', href: 'index.html', texto: 'Ver todas as trilhas' })
    ]));
    return t.estado;
  }

  var api = { resumo: resumo, selo: selo, cartao: cartao, catalogo: catalogo, tela: tela };
  if (node) { module.exports = api; } else { QA.catalogoUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

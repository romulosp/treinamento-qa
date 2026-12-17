(function(g){
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('../nucleo/dom') : g.QA.dom;
  // Somente nomes locais. A máscara herda a cor sem uma fonte de ícones.
  function criar(doc,nome,tamanho){
    var px = (Number(tamanho) || 16) + 'px';
    var arquivo = /^[a-z0-9-]+$/.test(nome) ? nome : 'info';
    return D.el(doc,'span',{'aria-hidden':'true',class:'icone','data-icone':arquivo,
      style:'width:'+px+';height:'+px});
  }
  if(node){module.exports={criar:criar};}else{g.QA.icones={criar:criar};}
})(typeof window !== 'undefined' ? window : globalThis);

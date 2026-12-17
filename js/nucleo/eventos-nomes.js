(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  // Eventos do barramento (modelo de treinamento). Um único lugar.
  var NOMES = {
    NIVEL_CONCLUIDO: 'nivel:concluido',
    TESTE_APROVADO: 'teste:aprovado',
    TESTE_REPROVADO: 'teste:reprovado',
    MODULO_CONCLUIDO: 'modulo:concluido',
    QUIZ_APROVADO: 'quiz:aprovado',
    LAB_CONCLUIDO: 'lab:concluido',
    DESAFIO_CONCLUIDO: 'desafio:concluido',
    TEMA_ALTERADO: 'tema:alterado'
  };

  if (node) { module.exports = NOMES; } else { QA.eventosNomes = NOMES; }
})(typeof window !== 'undefined' ? window : globalThis);

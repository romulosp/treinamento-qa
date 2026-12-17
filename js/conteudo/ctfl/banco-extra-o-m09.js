// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm09', 200);

  b.unica('oque', 'Cobertura de instruções', 'd', 'FL-4.3.1', 'K3', 'Um trecho tem 8 instruções executáveis. Os testes executaram 6 delas. Qual é a cobertura de instruções?',
    'A cobertura de instruções é a razão entre as instruções executadas e o total das executáveis. Aqui, 6 de 8 resulta em 75 por cento.',
    [['75%', '6 dividido por 8.'],
      ['60%', 'Divisão errada.'],
      ['86%', 'Equivale a 6 de 7.'],
      ['25%', 'É a parte não coberta.']]);
  b.unica('oque', 'Instruções', 'd', 'FL-4.3.1', 'K3', 'No trecho: se (n maior que 0) imprime A; imprime B. Um único teste com n igual a 5 executa quais instruções e qual a cobertura?',
    'Com n igual a 5, a condição é verdadeira e as três instruções (a decisão, A e B) rodam. A cobertura de instruções chega a 100 por cento, mas o ramo falso não foi exercitado.',
    [['Todas elas, com 100% de cobertura de instruções', 'O caminho verdadeiro passa por tudo.'],
      ['Só a decisão, com 33%', 'A instrução A também roda.'],
      ['Só A e B, com 66%', 'A decisão também conta.'],
      ['Nenhuma, pois n é positivo', 'A execução acontece normalmente.']]);
  b.unica('oque', 'Cobertura de decisões', 'd', 'FL-4.3.2', 'K3', 'Um método tem 3 decisões independentes, cada uma com ramos verdadeiro e falso. Quantos resultados de decisão existem para cobrir?',
    'Cada decisão tem dois resultados possíveis, então três decisões somam seis resultados. A cobertura de decisões é a fração desses seis que os testes exercitaram.',
    [['6', '3 decisões vezes 2 resultados.'],
      ['3', 'Só conta as decisões, não os resultados.'],
      ['8', 'É a combinação de todos, que não é o item de cobertura.'],
      ['9', 'Valor sem relação com a definição.']]);
  b.unica('oque', 'Decisões e instruções', 'd', 'FL-4.3.2', 'K2', 'Qual afirmação é correta sobre cobertura de decisões e de instruções?',
    'Cobrir todas as decisões implica cobrir todas as instruções. O contrário não vale, como mostra um se sem senão testado só pelo lado verdadeiro.',
    [['100% de decisões garante 100% de instruções, mas não o contrário', 'A cobertura de decisões é mais forte.'],
      ['100% de instruções garante 100% de decisões', 'O ramo falso pode ter passado sem teste.'],
      ['São equivalentes', 'Não são equivalentes.'],
      ['Não há relação entre elas', 'Existe relação de subsunção.']]);
  b.unica('oque', 'Valor da caixa-branca', 'd', 'FL-4.3.3', 'K2', 'O que a medição de cobertura de código oferece à equipe?',
    'Ela mostra quanto da estrutura foi exercitada e aponta trechos que nenhum teste tocou. Não prova que os requisitos foram atendidos.',
    [['Mostra trechos de código ainda não exercitados pelos testes', 'É o uso prático da cobertura.'],
      ['Prova que todos os requisitos foram implementados', 'Cobertura não fala de requisitos omitidos.'],
      ['Substitui o teste caixa-preta', 'Os dois se complementam.'],
      ['Garante a ausência de defeitos', 'Nenhuma métrica garante isso.']]);
  b.unica('oque', 'Limite da cobertura', 'd', 'FL-4.3.3', 'K2', 'Uma suíte atinge 100% de cobertura de instruções, mas um requisito nunca foi implementado. O que isso mostra?',
    'Cobertura mede o que existe no código, e o que falta não aparece nela. Por isso técnicas baseadas em requisitos continuam necessárias.',
    [['Que a cobertura não revela funcionalidades ausentes no código', 'O que não existe não pode ser coberto.'],
      ['Que a suíte é perfeita', 'Há uma lacuna evidente.'],
      ['Que o teste caixa-branca é inútil', 'Ele tem valor, só não basta.'],
      ['Que o requisito era desnecessário', 'Uma conclusão sem base.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM09 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

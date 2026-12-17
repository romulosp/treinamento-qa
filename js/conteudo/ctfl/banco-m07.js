(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm07');

  b.unica('oque', 'Famílias de técnicas', 'f', 'FL-4.1.1', 'K2', 'Qual família de técnicas deriva testes da especificação, sem considerar a estrutura interna?',
    'As técnicas caixa-preta se baseiam no comportamento especificado. Por isso os casos continuam úteis se a implementação mudar.',
    [['Caixa-preta', 'Baseia-se na especificação.'], ['Caixa-branca', 'Baseia-se na estrutura.'], ['Baseadas na experiência', 'Baseiam-se no conhecimento do testador.'], ['Estática', 'Não é uma família de técnicas dinâmicas.']])
  .unica('oque', 'Caixa-branca', 'f', 'FL-4.1.1', 'K2', 'Por que os casos de teste de caixa-branca só podem ser criados depois do projeto ou da implementação?',
    'Esses casos dependem de como o software é construído. Sem o projeto ou o código, não há estrutura para analisar.',
    [['Porque dependem da estrutura interna do software', 'A estrutura define os itens de cobertura.'], ['Porque exigem usuários finais', 'Não é esse o motivo.'], ['Porque dispensam especificação', 'Não é o ponto.'], ['Porque só valem para documentos', 'Valem para código.']])
  .unica('pontos', 'Partições', 'm', 'FL-4.2.1', 'K3', 'Um campo aceita idades de 18 a 65. Quantas partições de equivalência (válidas e inválidas) existem?',
    'Há três: abaixo de 18, de 18 a 65 e acima de 65. As duas extremas são inválidas.',
    [['3', 'Duas inválidas e uma válida.'], ['2', 'Esquece uma das inválidas.'], ['4', 'Cria uma partição a mais.'], ['48', 'Conta valores, não partições.']])
  .unica('pontos', 'BVA 2 valores', 'm', 'FL-4.2.2', 'K3', 'Na faixa de 18 a 65, quais valores o BVA de 2 valores usa?',
    'Para cada limite, usa-se o limite e o vizinho da partição adjacente: 17 e 18, 65 e 66. Isso dá quatro valores.',
    [['17, 18, 65, 66', 'Dois valores por limite.'], ['18 e 65', 'Faltam os vizinhos.'], ['17, 18, 19, 64, 65, 66', 'Isso é BVA de 3 valores.'], ['0, 18, 65, 120', 'Não são limites.']])
  .unica('pontos', 'Cobertura de EP', 'm', 'FL-4.2.1', 'K2', 'Como se mede a cobertura do particionamento de equivalência?',
    'Divide-se o número de partições exercitadas pelo total de partições, em percentual. As partições inválidas entram na conta.',
    [['Partições executadas divididas pelo total identificado', 'É a definição.'], ['Linhas de código executadas pelo total', 'É cobertura de instrução.'], ['Requisitos testados pelo total', 'É cobertura de requisitos.'], ['Defeitos achados pelo total', 'Não é cobertura.']])
  .cenario('caso', 'Escolha dos valores', 'd', 'FL-4.2.1', 'K3', 'Quais valores de teste atingem 100% de cobertura de partições?',
    'É preciso um valor de cada partição: menos de 18, entre 18 e 65 e mais de 65. Valores 10, 30 e 70 cobrem as três.',
    'Um app só libera o cadastro para idades de 18 a 65, inclusive. A equipe quer cobrir todas as partições com o mínimo de testes.',
    [['10, 30 e 70', 'Um valor de cada partição.'], ['18 e 65', 'Deixa de cobrir as inválidas.'], ['30, 31 e 32', 'Todos da mesma partição.'], ['17, 18 e 19', 'Cobre só uma fronteira.']])
  .cenario('exemplos', 'Defeito de limite', 'd', 'FL-4.2.2', 'K3', 'Qual abordagem pode detectar o defeito?',
    'O BVA de 3 valores inclui o 9, que falha se o código usar "igual a 10" no lugar de "menor ou igual a 10". O BVA de 2 valores usa 10 e 11 e não vê o defeito.',
    'A regra diz "x menor ou igual a 10", mas o código implementa "x igual a 10". O testador usa BVA.',
    [['BVA de 3 valores, com o valor 9', 'O 9 revela a diferença.'], ['BVA de 2 valores com 10 e 11', 'Os dois passam nos dois códigos.'], ['Apenas os valores 10 e 11', 'Os dois passam nos dois códigos.'], ['Cobertura de instrução', 'Não trata de limites.']])
  .vf('aprofundamento', 'BVA e ordem', 'd', 'FL-4.2.2', 'K2', 'Verdadeiro ou falso: o BVA pode ser aplicado a qualquer partição, inclusive às de dados sem ordem, como o tipo de cartão.',
    'O BVA exige partições ordenadas, porque depende de máximo, mínimo e vizinhos. Para dados sem ordem, usa-se apenas o EP.',
    false, 'Só seria verdade se todos os dados tivessem ordem natural.', 'Sem ordem não há limites nem vizinhos.')
  .multi('pontos', 'Propriedades', 'd', 'FL-4.2.1', 'K2', 'Quais afirmações sobre partições de equivalência estão corretas?',
    'As partições são conjuntos não vazios, sem sobreposição, e incluem as inválidas. A cobertura de cada escolha não considera combinações.',
    [['As partições não devem se sobrepor', 'Cada valor pertence a uma só.'], ['Podem ser válidas ou inválidas', 'Ambas entram na cobertura.'], ['A cobertura de cada escolha não leva em conta combinações', 'Cada partição aparece ao menos uma vez.']],
    [['Podem ser conjuntos vazios', 'Devem ser não vazias.'], ['Só existem para entradas de texto', 'Valem para vários elementos de dados.']])
  .multi('aprofundamento', 'BVA', 'd', 'FL-4.2.2', 'K2', 'Quais afirmações sobre a análise de valor limite estão corretas?',
    'O BVA de 3 valores é mais rigoroso que o de 2. Ambos só se aplicam a partições ordenadas e buscam limites mal posicionados.',
    [['O BVA de 3 valores é mais rigoroso que o de 2 valores', 'Detecta mais defeitos.'], ['Os defeitos típicos são limites deslocados ou omitidos', 'É onde o BVA foca.'], ['Só pode ser usado em partições ordenadas', 'Depende de ordem.']],
    [['O BVA dispensa as partições de equivalência', 'Ele parte delas.'], ['Cada limite tem sempre um único item de cobertura', 'Tem dois ou três.']])
  .ordenar('pontos', 'Aplicando EP e BVA', 'd', 'FL-4.2.2', 'K3', 'Ordene os passos para aplicar partição de equivalência e valor limite a um campo numérico.',
    'Primeiro se identificam as partições; depois se escolhem os limites e os itens de cobertura; por fim se criam e executam os casos. A ordem vai do geral ao específico.',
    [['Identificar as partições válidas e inválidas', 'Define o domínio.'], ['Identificar os valores de limite de cada partição ordenada', 'Define a fronteira.'],
      ['Listar os itens de cobertura (valores e vizinhos)', 'Define o que testar.'], ['Criar os casos de teste com cada item', 'Cria os testes.'], ['Executar e medir a cobertura', 'Mede o que foi coberto.']])
  .associar('pontos', 'Itens de cobertura', 'd', 'FL-4.2.2', 'K2', 'Associe cada técnica ao seu item de cobertura.',
    'Cada técnica define o que conta como cobrir. EP conta partições, BVA de 2 valores conta limites e vizinhos adjacentes, BVA de 3 valores conta o limite e dois vizinhos.',
    [['Particionamento de equivalência', 'Partição', 'Cobre-se cada partição.'], ['BVA de 2 valores', 'Limite e vizinho da partição adjacente', 'Dois itens por limite.'],
      ['BVA de 3 valores', 'Limite e seus dois vizinhos', 'Três itens por limite.']], ['Transição de estado'])
  .lacunas('pontos', 'Cobertura', 'd', 'FL-4.2.1', 'K2', 'Complete a frase sobre EP.',
    'A cobertura de EP considera todas as partições, válidas e inválidas. Cada partição deve ser exercitada ao menos uma vez.',
    'Para 100% de cobertura de EP, os testes devem executar cada {1} pelo menos {2} vez.',
    [['partição', 'É o item de cobertura.'], ['uma', 'Basta uma execução.']], ['partição', 'uma', 'duas', 'combinação'])
  .numerica('casos', 'Cobertura de partições', 'd', 'FL-4.2.1', 'K3', 'Há 5 partições de equivalência identificadas e os testes executados cobrem 3 delas. Qual é a cobertura de partições, em percentual?',
    'A cobertura é 3 de 5, ou seja, 3 dividido por 5, que é 0,6 ou 60%. Restam duas partições sem teste.',
    60, 0, '%', ['3 / 5 = 0,6.', '0,6 x 100 = 60%.'])
  .curta('pontos', 'Sigla', 'd', 'FL-4.2.2', 'K1', 'Qual é a sigla em inglês da análise de valor limite?',
    'BVA vem de Boundary Value Analysis. A técnica foca as fronteiras das partições.',
    ['BVA'], 'Boundary Value Analysis é a análise de valor limite.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM07 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

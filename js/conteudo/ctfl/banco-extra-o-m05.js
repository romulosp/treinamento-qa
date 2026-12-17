// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm05', 200);

  b.unica('oque', 'Produtos examináveis', 'd', 'FL-3.1.1', 'K2', 'Qual dos itens abaixo pode ser avaliado por teste estático, sem executar nada?',
    'Teste estático examina produtos de trabalho sem executá-los, como requisitos, código e contratos. O consumo de memória só aparece com o software rodando.',
    [['Um contrato de prestação de serviço', 'É um documento, e pode ser revisado.'],
      ['O tempo de resposta sob carga', 'Só se mede executando o sistema.'],
      ['O consumo de memória em produção', 'Exige execução.'],
      ['O comportamento observado na tela', 'Também depende de execução.']]);
  b.unica('oque', 'Valor do estático', 'd', 'FL-3.1.2', 'K2', 'Por que revisar os requisitos antes da implementação costuma compensar?',
    'Defeitos encontrados nos requisitos evitam retrabalho em projeto, código e testes. Quanto mais cedo o defeito é achado, menor tende a ser o custo de corrigi-lo.',
    [['Porque defeitos achados cedo evitam retrabalho em etapas posteriores', 'O custo cresce quando o defeito se propaga.'],
      ['Porque dispensa os testes dinâmicos', 'Os dois tipos se complementam.'],
      ['Porque garante um produto sem defeitos', 'Ninguém pode garantir isso.'],
      ['Porque aumenta o número de reuniões e isso é desejável', 'Reunião não é o objetivo.']]);
  b.unica('oque', 'Estático e dinâmico', 'd', 'FL-3.1.3', 'K2', 'Qual afirmação compara corretamente teste estático e dinâmico?',
    'O teste estático encontra defeitos diretamente nos produtos examinados. O dinâmico provoca falhas ao executar o software, e só depois se investiga o defeito.',
    [['O estático acha defeitos direto no artefato; o dinâmico revela falhas na execução', 'É a diferença fundamental entre os dois.'],
      ['Ambos encontram exatamente os mesmos defeitos', 'Cada um é melhor para certos tipos de defeito.'],
      ['O dinâmico examina requisitos sem executar nada', 'Isso é estático.'],
      ['O estático só vale para código compilado', 'Vale para qualquer artefato com estrutura.']]);
  b.unica('oque', 'Atividades de revisão', 'd', 'FL-3.2.2', 'K2', 'Na revisão formal, em qual atividade cada revisor lê o material sozinho e anota anomalias?',
    'O processo típico tem planejamento, início, revisão individual, comunicação e análise, e correção e relato. É na revisão individual que cada pessoa examina o material por conta própria.',
    [['Revisão individual', 'Cada revisor analisa e registra seus achados.'],
      ['Planejamento', 'Aí se define escopo e cronograma.'],
      ['Início da revisão', 'Aí se distribui o material e se explica o objetivo.'],
      ['Correção e relato', 'Aí o autor corrige e os resultados são reportados.']]);
  b.unica('oque', 'Papéis em revisões', 'd', 'FL-3.2.3', 'K2', 'Quem é o responsável por registrar as anomalias e decisões durante a reunião de revisão?',
    'O relator, também chamado escriba, documenta o que é levantado na reunião. O facilitador conduz a sessão, e o autor corrige o produto.',
    [['O relator (escriba)', 'Seu papel é documentar anomalias e decisões.'],
      ['O autor', 'Ele cria e corrige o produto de trabalho.'],
      ['O gerente', 'Ele decide o que revisar e provê recursos.'],
      ['O facilitador', 'Ele conduz a reunião e garante o fluxo.']]);
  b.unica('oque', 'Tipos de revisão', 'd', 'FL-3.2.4', 'K2', 'Uma revisão é a mais formal, com papéis definidos, checklists e métricas coletadas. Qual é o tipo?',
    'A inspeção é o tipo mais formal, com processo definido e saídas documentadas. Revisões informais, por outro lado, não seguem processo documentado.',
    [['Inspeção', 'É a mais formal e orientada por regras e métricas.'],
      ['Revisão informal', 'Não segue processo formal.'],
      ['Walkthrough', 'É conduzido pelo autor e costuma ser menos formal.'],
      ['Revisão por pares sem registro', 'Sem registro formal, não corresponde ao descrito.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm05');

  b.unica('oque', 'Definição', 'f', 'FL-3.1.3', 'K2', 'Qual característica distingue o teste estático do dinâmico?',
    'No teste estático o objeto não é executado, e o exame é manual ou feito por ferramenta. No dinâmico o software roda e se observam as falhas.',
    [['O objeto de teste não é executado', 'É a definição básica do estático.'], ['Só pode ser feito pelo desenvolvedor', 'Qualquer papel pode participar.'],
      ['Sempre exige casos de teste prontos', 'Isso é típico do dinâmico.'], ['Só se aplica a código', 'Aplica-se a documentos também.']])
  .unica('pontos', 'Produtos examináveis', 'f', 'FL-3.1.1', 'K1', 'Qual destes produtos de trabalho pode ser examinado por testes estáticos?',
    'Quase todo produto legível pode passar por revisão, como requisitos, código, planos e contratos. Um código executável de terceiros que não pode ser analisado é exceção.',
    [['Um documento de requisitos', 'É um exemplo clássico.'], ['Código executável de terceiros que não pode ser analisado', 'É o exemplo de produto inadequado.'],
      ['Uma execução em produção', 'É dinâmica.'], ['Um relatório de falha de rede', 'Não é um produto de trabalho do projeto neste sentido.']])
  .unica('pontos', 'Valor do estático', 'm', 'FL-3.1.2', 'K2', 'Qual é um valor do teste estático?',
    'O estático acha defeitos nas primeiras fases do ciclo de vida, o que ajuda o princípio do teste antecipado. Também acha defeitos que o dinâmico não alcança.',
    [['Detectar defeitos nas fases iniciais do ciclo de vida', 'Apoia o teste antecipado.'], ['Medir a performance sob carga', 'Isso é dinâmico.'],
      ['Eliminar a necessidade de requisitos', 'Não é o papel.'], ['Garantir ausência total de falhas', 'Nenhum teste garante isso.']])
  .unica('pontos', 'Defeitos típicos', 'm', 'FL-3.1.3', 'K2', 'Qual defeito é mais fácil de achar com teste estático?',
    'Inconsistências e ambiguidades de requisitos são típicas do estático. Tempo de resposta sob carga só se mede com execução.',
    [['Uma contradição entre dois requisitos', 'Aparece na leitura.'], ['Lentidão com mil usuários simultâneos', 'Exige execução.'],
      ['Falha de usabilidade percebida em uso real', 'Exige uso.'], ['Falha causada por configuração do ambiente', 'Exige execução.']])
  .unica('aprofundamento', 'Análise estática', 'm', 'FL-3.1.1', 'K1', 'Qual destes é exemplo de análise estática?',
    'Um verificador de código que aponta variáveis não declaradas, sem rodar o programa, é análise estática. Verificadores ortográficos e de legibilidade também contam.',
    [['Uma ferramenta que aponta variáveis não declaradas sem rodar o código', 'Examina por ferramenta sem executar.'], ['Rodar o sistema com 5 mil usuários', 'É dinâmico.'],
      ['Reproduzir uma falha e depurar', 'É depuração.'], ['Executar um teste de regressão', 'É dinâmico.']])
  .cenario('exemplos', 'Escolha da técnica', 'd', 'FL-3.1.3', 'K2', 'Qual abordagem encontra o problema mais cedo e a custo menor?',
    'Uma revisão de requisitos pode achar o requisito sem número antes de qualquer código. O teste dinâmico só começa quando há software executável.',
    'O requisito "a tela deve carregar rápido" não define limite, e a equipe ainda não escreveu código.',
    [['Revisar o requisito e propor um limite mensurável', 'Teste estático logo no começo.'], ['Esperar o sistema pronto para medir', 'Descobre tarde.'],
      ['Ignorar, pois requisitos vagos são normais', 'Perde a oportunidade.'], ['Executar testes de regressão', 'Ainda não existe código.']])
  .cenario('casos', 'Código duplicado', 'd', 'FL-3.1.2', 'K2', 'Qual abordagem é mais eficiente para achar esse tipo de defeito?',
    'A análise estática detecta duplicação, código inacessível e complexidade sem precisar de casos de teste. Por isso costuma exigir menos esforço.',
    'O time quer achar código duplicado, trechos inalcançáveis e variáveis sem uso em um sistema de 200 mil linhas.',
    [['Rodar uma ferramenta de análise estática no CI', 'Eficiente e automática.'], ['Escrever casos de teste para cada linha', 'Muito custoso.'],
      ['Esperar que usuários reclamem', 'Descoberta tardia.'], ['Realizar teste de aceite', 'Não é voltado a esses defeitos.']])
  .vf('pontos', 'Execução', 'd', 'FL-3.1.3', 'K2', 'Verdadeiro ou falso: o teste estático causa falhas, e depois se investiga o defeito associado.',
    'Quem causa falhas é o teste dinâmico. O estático encontra o defeito diretamente, sem falha intermediária.',
    false, 'Seria verdade para o teste dinâmico.', 'O estático acha defeitos diretamente; falhas só ocorrem com execução.')
  .multi('pontos', 'Defeitos típicos', 'd', 'FL-3.1.3', 'K2', 'Quais defeitos são tipicamente mais fáceis ou baratos de achar com teste estático?',
    'Ambiguidade de requisitos, variáveis não declaradas e desvio de padrões saem da leitura ou da análise. O tempo de resposta sob carga requer execução.',
    [['Ambiguidades e omissões em requisitos', 'Aparecem na leitura.'], ['Variáveis não declaradas ou código inacessível', 'A análise estática encontra.'], ['Desvio dos padrões de codificação', 'Ferramentas apontam.']],
    [['Lentidão sob carga elevada', 'Só na execução.'], ['Falhas visíveis só em uso real', 'Só na execução.']])
  .multi('aprofundamento', 'Comparação', 'd', 'FL-3.1.3', 'K2', 'Quais afirmações comparam corretamente estático e dinâmico?',
    'O estático alcança produtos não executáveis e caminhos raros do código; o dinâmico mede o que depende da execução, como performance. Os dois se complementam.',
    [['O estático pode ser aplicado a produtos não executáveis', 'O dinâmico só vale para executáveis.'], ['O dinâmico mede características dependentes de execução, como performance', 'É o campo do dinâmico.'],
      ['O estático detecta mais facilmente defeitos em caminhos raramente executados', 'Não precisa chegar a eles na execução.']],
    [['O estático mede eficiência de performance', 'Isso depende de execução.'], ['O dinâmico pode ser aplicado a documentos', 'Não pode.']])
  .ordenar('oque', 'Passos de uma abordagem', 'd', 'FL-3.1.2', 'K2', 'Ordene o que acontece numa descoberta de defeito por teste dinâmico seguida de correção.',
    'No dinâmico, a falha vem primeiro e o defeito é investigado depois. Só então a correção é confirmada.',
    [['Executar o teste e observar a falha', 'A falha aparece na execução.'], ['Analisar a falha para encontrar o defeito', 'Passa-se da falha ao defeito.'],
      ['Corrigir o defeito', 'Elimina a causa.'], ['Repetir o teste para confirmar', 'Verifica a correção.']])
  .associar('pontos', 'Defeitos e técnicas', 'd', 'FL-3.1.3', 'K2', 'Associe o defeito à técnica que o encontra com mais facilidade.',
    'Contradições e interfaces mal descritas saem da revisão; código inacessível sai da análise estática; lentidão sob carga exige execução. Cada defeito tem a técnica mais barata.',
    [['Contradição entre dois requisitos', 'Revisão de requisitos', 'Basta ler e comparar.'], ['Código inacessível', 'Análise estática', 'A ferramenta mapeia o fluxo.'],
      ['Lentidão com milhares de usuários', 'Teste dinâmico de performance', 'Só ocorre na execução.']], ['Retrospectiva'])
  .lacunas('aprofundamento', 'Estático e dinâmico', 'd', 'FL-3.1.3', 'K2', 'Complete a frase.',
    'Cada abordagem tem vantagens próprias, e por isso elas se complementam. O estático inspeciona sem rodar e o dinâmico executa.',
    'O teste {1} acha defeitos diretamente, enquanto o teste {2} causa falhas que levam ao defeito.',
    [['estático', 'Não precisa de falha.'], ['dinâmico', 'Depende da execução.']], ['estático', 'dinâmico', 'exaustivo', 'manual'])
  .numerica('casos', 'Anomalias em revisão', 'd', 'FL-3.1.2', 'K2', 'Uma revisão encontrou 12 anomalias, das quais 3 foram descartadas por não serem defeitos. Quantos defeitos restaram?',
    'Nem toda anomalia é defeito: 12 menos 3 descartadas deixa 9. As anomalias precisam ser analisadas e discutidas antes de virar defeito.',
    9, 0, 'defeitos', ['12 - 3 = 9.'])
  .curta('oque', 'Termo', 'd', 'FL-3.1.1', 'K1', 'Qual é o nome do exame de código ou modelos feito por ferramenta, sem executar o software? Responda com duas palavras.',
    'A análise estática avalia código e modelos de forma automática. É comum em integração contínua.',
    ['análise estática', 'analise estatica'], 'Análise estática é o exame feito por ferramenta, sem execução.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

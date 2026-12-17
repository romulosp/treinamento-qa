// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm15', 200);

  b.unica('oque', 'Ferramentas', 'd', 'FL-6.1.1', 'K2', 'Uma ferramenta organiza planos, casos de teste e execuções, e liga tudo aos requisitos. Que tipo de ferramenta é?',
    'Ferramentas de gestão de teste organizam o testware e mantêm a rastreabilidade. Ferramentas de execução, por outro lado, rodam os testes.',
    [['Ferramenta de gestão de teste', 'Organiza e rastreia o trabalho de teste.'],
      ['Ferramenta de análise estática', 'Examina código sem executar.'],
      ['Ferramenta de teste de desempenho', 'Simula carga.'],
      ['Ferramenta de preparação de dados', 'Gera e mascara massas de dados.']]);
  b.unica('oque', 'Ferramentas', 'd', 'FL-6.1.1', 'K2', 'Qual ferramenta ajuda a achar variáveis não usadas e código inalcançável sem executar o sistema?',
    'A análise estática examina o código sem executá-lo e aponta esses problemas. Ela costuma rodar na própria esteira de integração.',
    [['Ferramenta de análise estática', 'Trabalha sobre o código sem execução.'],
      ['Ferramenta de execução de teste', 'Roda os casos.'],
      ['Ferramenta de gestão de defeitos', 'Registra anomalias.'],
      ['Ferramenta de carga', 'Mede desempenho.']]);
  b.unica('oque', 'Ferramentas', 'd', 'FL-6.1.1', 'K2', 'Quando se precisa simular milhares de usuários simultâneos, que categoria de ferramenta é a indicada?',
    'Ferramentas de teste de desempenho geram carga e medem o comportamento do sistema. Outras categorias não simulam esse volume.',
    [['Ferramenta de teste de desempenho', 'Simula carga e mede tempos.'],
      ['Ferramenta de gestão de requisitos', 'Trata de requisitos.'],
      ['Ferramenta de revisão de código', 'Apoia leitura de código.'],
      ['Ferramenta de modelagem de estados', 'Apoia diagramas.']]);
  b.unica('oque', 'Benefícios', 'd', 'FL-6.2.1', 'K2', 'Qual é um benefício típico da automação de testes?',
    'Automatizar reduz trabalho manual repetitivo e dá consistência à execução. O ganho aparece principalmente em testes repetidos, como a regressão.',
    [['Menos esforço repetitivo e mais consistência na execução', 'É o benefício clássico.'],
      ['Dispensa totalmente os testes manuais', 'Nem tudo vale automatizar.'],
      ['Encontra todos os defeitos', 'Nenhuma técnica faz isso.'],
      ['Elimina o custo de manutenção', 'Os scripts precisam de manutenção.']]);
  b.unica('oque', 'Riscos', 'd', 'FL-6.2.1', 'K2', 'Qual destes é um risco da automação de testes?',
    'Um risco comum é subestimar o esforço de criar e manter os scripts. Expectativas irreais sobre a ferramenta também atrapalham.',
    [['Subestimar o esforço de manutenção dos scripts', 'Mudanças no sistema quebram scripts.'],
      ['Executar rápido demais', 'Rapidez não é risco.'],
      ['Encontrar defeitos', 'É um benefício.'],
      ['Repetir testes sem erro humano', 'É um benefício.']]);
  b.unica('oque', 'Quando automatizar', 'd', 'FL-6.2.1', 'K2', 'Para qual teste a automação costuma trazer mais retorno?',
    'Testes repetitivos e estáveis, como a regressão, compensam o investimento em automação. Execuções únicas ou muito instáveis tendem a não compensar.',
    [['Regressão executada em toda versão', 'Repete-se muito e é estável.'],
      ['Teste exploratório de uma tela nova', 'Depende do olhar humano.'],
      ['Uma verificação feita uma única vez', 'O custo não se paga.'],
      ['Avaliação subjetiva de usabilidade', 'Exige percepção humana.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM15 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm03', 210);

  b.unica('oque', 'Modelos', 'd', 'FL-2.1.1', 'K2',
    'Em um projeto sequencial em V, quando costumam ocorrer as atividades de execução dos testes de sistema?',
    'No modelo sequencial a execução de cada nível ocorre depois da fase de desenvolvimento correspondente. Já a análise e a modelagem podem começar mais cedo.',
    [['Depois da integração dos componentes, em fase própria', 'A execução segue a fase de desenvolvimento.'],
      ['Em cada iteração curta, junto da codificação', 'Isso descreve ciclos iterativos.'],
      ['Antes da especificação de requisitos', 'Sem requisitos não há o que executar.'],
      ['Somente depois da entrada em produção', 'Isso seria teste de manutenção ou monitoração.']]);
  b.unica('oque', 'DevOps', 'd', 'FL-2.1.4', 'K2',
    'Qual risco costuma acompanhar a adoção de DevOps para o teste?',
    'Montar e manter a esteira de CI/CD e as ferramentas exige esforço e conhecimento. Sem isso, o feedback rápido prometido não se concretiza.',
    [['Definir, implantar e manter a esteira de CI/CD e suas ferramentas', 'É um desafio reconhecido.'],
      ['Perder a possibilidade de testes automatizados', 'DevOps favorece a automação.'],
      ['Receber feedback sempre mais lento', 'O objetivo é justamente acelerar o feedback.'],
      ['Deixar de precisar de qualquer teste manual', 'Isso não é um risco e nem é realidade.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM03 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

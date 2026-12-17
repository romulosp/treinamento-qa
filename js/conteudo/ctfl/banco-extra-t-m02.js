// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm02', 250);

  b.unica('oque', 'Análise do teste', 'd', 'FL-1.4.1', 'K2',
    'O que se faz na análise de teste?',
    'Examina-se a base de teste para identificar características testáveis e definir condições de teste. O resultado responde ao que testar.',
    [['Identificar características testáveis e definir condições de teste', 'Responde ao que testar.'],
      ['Executar os testes', 'É a execução.'],
      ['Escrever o relatório final', 'É a conclusão.'],
      ['Instalar o ambiente', 'É a implementação.']]);
  b.unica('oque', 'Implementação do teste', 'd', 'FL-1.4.2', 'K2',
    'O que ocorre na implementação do teste?',
    'Prepara-se o testware, organizam-se os casos em procedimentos e monta-se o ambiente. O resultado responde se tudo está pronto para executar.',
    [['Preparar o testware e o ambiente e organizar os procedimentos', 'Deixa tudo pronto.'],
      ['Definir condições de teste', 'É a análise.'],
      ['Escolher técnicas de modelagem', 'É a modelagem.'],
      ['Fechar o projeto', 'É a conclusão.']]);
  b.unica('oque', 'Independência', 'd', 'FL-1.5.3', 'K2',
    'Qual benefício a independência do teste pode trazer?',
    'Testadores independentes têm perspectiva diferente da de quem desenvolveu e podem notar defeitos que o autor não vê. Porém, podem ficar isolados da equipe.',
    [['Uma perspectiva diferente que revela defeitos que o autor não vê', 'Benefício da independência.'],
      ['Eliminação total do isolamento', 'Pode gerar isolamento.'],
      ['Redução do custo a zero', 'Não reduz a zero.'],
      ['Dispensa de comunicação', 'Comunicação continua necessária.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM02 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

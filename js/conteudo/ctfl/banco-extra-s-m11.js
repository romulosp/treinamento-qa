// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm11', 240);

  b.unica('oque', 'Conteúdo do plano de teste', 'd', 'FL-5.1.1', 'K2',
    'Qual informação costuma constar em um plano de teste?',
    'O plano descreve escopo, objetivos, abordagem, recursos e cronograma, além de riscos e critérios. Ele orienta a execução e o controle.',
    [['Escopo, abordagem, recursos e cronograma', 'Conteúdo típico.'],
      ['O código-fonte completo', 'Não consta.'],
      ['Senhas dos usuários', 'Não consta.'],
      ['Folha de pagamento', 'Não consta.']]);
  b.unica('oque', 'Critérios de saída', 'd', 'FL-5.1.4', 'K2',
    'Qual é um exemplo de critério de saída?',
    'Critérios de saída indicam quando concluir, como cobertura mínima atingida e defeitos críticos resolvidos. No ágil, a definição de pronto cumpre papel semelhante.',
    [['Cobertura mínima atingida e defeitos críticos resolvidos', 'Indica quando concluir.'],
      ['Ambiente instalado para iniciar o teste', 'Seria critério de entrada.'],
      ['Teste de aceite agendado', 'Não é critério de saída.'],
      ['Equipe contratada', 'Não é critério de saída.']]);
  b.unica('oque', 'Participação ágil', 'd', 'FL-5.1.2', 'K2',
    'Qual prática o testador adota em equipes ágeis para dar feedback rápido?',
    'Testa continuamente durante a iteração, junto com o desenvolvimento, e colabora com os demais papéis. Assim, os problemas são vistos enquanto ainda são baratos.',
    [['Testar continuamente durante a iteração e colaborar com a equipe', 'Acelera o feedback.'],
      ['Aguardar o fim do projeto', 'Atrasa o feedback.'],
      ['Evitar a equipe', 'Reduz colaboração.'],
      ['Escrever só relatórios', 'Não dá feedback rápido.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM11 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

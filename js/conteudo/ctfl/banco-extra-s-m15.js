// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm15', 240);

  b.unica('oque', 'Ferramentas de gestão', 'd', 'FL-6.1.1', 'K2',
    'Qual funcionalidade uma ferramenta de gestão de testes oferece?',
    'Ela organiza casos, planos e execuções, registra resultados e apoia a rastreabilidade. Também gera relatórios de progresso.',
    [['Organizar casos e execuções, registrando resultados', 'Função típica.'],
      ['Compilar o código de produção', 'Não é gestão de testes.'],
      ['Gerar contracheques', 'Não é gestão de testes.'],
      ['Desenhar interfaces', 'Não é gestão de testes.']]);
  b.unica('oque', 'Ferramentas de desempenho', 'd', 'FL-6.1.1', 'K2',
    'Para que serve uma ferramenta de teste de desempenho?',
    'Simula carga de usuários e mede tempos de resposta e uso de recursos. Ajuda a achar gargalos antes da produção.',
    [['Simular carga e medir tempos de resposta', 'Função típica.'],
      ['Revisar contratos', 'Não é sua função.'],
      ['Corrigir defeitos sozinha', 'Não corrige.'],
      ['Definir requisitos', 'Não define.']]);
  b.unica('oque', 'Seleção de ferramentas', 'd', 'FL-6.2.1', 'K1',
    'Qual cuidado ajuda ao introduzir uma ferramenta de teste?',
    'Começar com um projeto piloto e avaliar benefícios e custos ajuda a validar a escolha. Treinamento da equipe também é importante.',
    [['Fazer um projeto piloto antes da adoção ampla', 'Valida a escolha.'],
      ['Adotar em todos os projetos de imediato', 'Arriscado.'],
      ['Dispensar treinamento', 'Prejudica a adoção.'],
      ['Ignorar custos', 'Prejudica a decisão.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraPCtflM15 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm12', 200);

  b.unica('oque', 'Priorização', 'd', 'FL-5.1.5', 'K3', 'Dois casos de teste cobrem riscos diferentes: um de risco alto e outro de risco baixo. Com pouco tempo, qual deve ser executado primeiro?',
    'A priorização por risco coloca à frente os testes que cobrem as áreas de maior risco. Assim, se o tempo acabar, o que ficou sem teste é o menos perigoso.',
    [['O de risco alto', 'Cobre o que mais pode causar dano.'],
      ['O mais curto, seja qual for o risco', 'Rapidez não mede importância.'],
      ['O de risco baixo, por ser mais fácil', 'Facilidade não é critério de risco.'],
      ['O que aparece primeiro na planilha', 'A ordem da planilha é arbitrária.']]);
  b.unica('oque', 'Dependências', 'd', 'FL-5.1.5', 'K3', 'Um caso depende de outro que já falhou por falta de ambiente. Como a priorização deve lidar com isso?',
    'A priorização considera as dependências, e testes bloqueados não avançam até o pré-requisito ser resolvido. Enquanto isso, convém executar os casos independentes.',
    [['Executar antes os casos independentes e retomar o bloqueado depois', 'Aproveita o tempo sem perder a ordem lógica.'],
      ['Insistir no caso bloqueado até passar', 'Gasta tempo sem avanço.'],
      ['Descartar o caso bloqueado', 'Ele continua necessário.'],
      ['Marcar como aprovado', 'Sem execução, não há resultado.']]);
  b.unica('oque', 'Pirâmide', 'd', 'FL-5.1.6', 'K2', 'Na pirâmide de testes, o que fica na base, em maior quantidade?',
    'A base reúne os testes mais rápidos, isolados e baratos, que são os de unidade. Quanto mais alto, menos testes e mais custo por execução.',
    [['Testes unitários e de componente', 'Rápidos e baratos de executar.'],
      ['Testes de interface ponta a ponta', 'Ficam no topo, em menor número.'],
      ['Testes manuais exploratórios', 'Não são a base da automação.'],
      ['Testes de aceitação do usuário', 'Ficam nas camadas altas.']]);
  b.unica('oque', 'Pirâmide', 'd', 'FL-5.1.6', 'K2', 'Por que a pirâmide recomenda poucos testes de interface completa?',
    'Testes de interface são mais lentos, mais frágeis e mais caros de manter. Por isso eles ficam no topo, em menor quantidade.',
    [['São mais lentos, frágeis e caros de manter', 'O custo por teste é maior.'],
      ['Não encontram defeitos', 'Encontram, só que custam mais.'],
      ['São proibidos em equipes ágeis', 'Ninguém proíbe.'],
      ['Só funcionam em produção', 'Funcionam em outros ambientes.']]);
  b.unica('oque', 'Quadrantes', 'd', 'FL-5.1.7', 'K2', 'No modelo de quadrantes, onde ficam os testes exploratórios e de usabilidade feitos com usuários?',
    'Esses testes são voltados ao negócio e criticam o produto, o que corresponde ao quadrante Q3. Os testes de componente automatizados ficam em Q1.',
    [['Q3, orientado ao negócio e que critica o produto', 'É o lugar de exploratórios e usabilidade.'],
      ['Q1, tecnologia que apoia a equipe', 'Aí ficam testes de componente.'],
      ['Q2, negócio que apoia a equipe', 'Aí ficam testes funcionais e exemplos.'],
      ['Q4, tecnologia que critica o produto', 'Aí ficam desempenho e segurança.']]);
  b.unica('oque', 'Quadrantes', 'd', 'FL-5.1.7', 'K2', 'Um teste de desempenho com ferramenta pertence a qual quadrante?',
    'Desempenho e segurança são testes orientados à tecnologia que criticam o produto, no quadrante Q4. Costumam exigir ferramentas especializadas.',
    [['Q4', 'Tecnologia que critica o produto.'],
      ['Q1', 'Aí ficam testes de unidade.'],
      ['Q2', 'Aí ficam testes funcionais.'],
      ['Q3', 'Aí ficam exploratórios e de usabilidade.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM12 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

// Questões escritas para este projeto, a partir dos temas de aprendizagem vistos nas fontes de apoio; enunciados, cenários e alternativas são próprios.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm13', 200);

  b.unica('oque', 'Nível de risco', 'd', 'FL-5.2.1', 'K3', 'Um risco tem probabilidade 0,2 e impacto 5 em uma escala de 1 a 5. Qual é o nível de risco pelo produto?',
    'O nível de risco costuma ser calculado combinando probabilidade e impacto. Aqui, 0,2 vezes 5 resulta em 1,0.',
    [['1,0', '0,2 vezes 5.'],
      ['5,2', 'Soma, que não é a combinação usada.'],
      ['0,2', 'É só a probabilidade.'],
      ['25', 'Ignora a probabilidade.']]);
  b.unica('oque', 'Conceito de risco', 'd', 'FL-5.2.1', 'K2', 'Qual definição de risco está de acordo com o syllabus?',
    'Risco é um evento possível no futuro que pode trazer consequências negativas. Seu nível depende da probabilidade e do impacto.',
    [['Um evento futuro possível com consequência negativa', 'É a definição usada.'],
      ['Um defeito já registrado', 'Defeito é fato, risco é possibilidade.'],
      ['Uma falha ocorrida em produção', 'Isso já aconteceu.'],
      ['Um teste que falhou', 'É um resultado, não um risco.']]);
  b.unica('oque', 'Projeto e produto', 'd', 'FL-5.2.2', 'K2', 'Qual destes é um risco de projeto, e não de produto?',
    'Risco de projeto ameaça a capacidade de atingir os objetivos do projeto, como prazo, custo e pessoas. Risco de produto ameaça a qualidade do que é entregue.',
    [['A saída de uma pessoa-chave da equipe de teste', 'Afeta a execução do projeto.'],
      ['A tela de pagamento calcular o total errado', 'É qualidade do produto.'],
      ['O aplicativo travar em celulares antigos', 'É qualidade do produto.'],
      ['A busca demorar muito em horário de pico', 'É desempenho do produto.']]);
  b.unica('oque', 'Análise de riscos', 'd', 'FL-5.2.3', 'K2', 'O que a análise de riscos de produto produz para o teste?',
    'Ela identifica os riscos e avalia probabilidade e impacto, o que permite priorizar. Com isso se decide quanto testar cada área.',
    [['A base para decidir o que testar, quanto e em que ordem', 'É o uso direto da análise.'],
      ['A eliminação de todos os riscos', 'Alguns permanecem.'],
      ['A lista de defeitos encontrados', 'Isso vem da execução.'],
      ['O cronograma de pagamentos', 'Não tem relação.']]);
  b.unica('oque', 'Controle de riscos', 'd', 'FL-5.2.4', 'K2', 'Para um risco de produto alto, qual resposta de teste faz sentido?',
    'As ações de controle incluem testes mais profundos, feitos mais cedo e por pessoas experientes. Riscos baixos podem receber teste mais leve.',
    [['Testes mais minuciosos, antecipados e com pessoal mais experiente', 'Aumenta a chance de achar o problema a tempo.'],
      ['Nenhum teste, pois o risco já é conhecido', 'Conhecer não elimina o risco.'],
      ['Testar só no final', 'Aumenta o custo do problema.'],
      ['Executar o mesmo teste leve de todas as áreas', 'Ignora a diferença de risco.']]);
  b.unica('oque', 'Monitorar riscos', 'd', 'FL-5.2.4', 'K2', 'Depois de aplicadas as ações de mitigação de um risco, o que a equipe deve fazer?',
    'As ações precisam ser monitoradas para ver se funcionam e se surgiram novos riscos. O risco pode mudar durante o projeto.',
    [['Acompanhar se as ações funcionam e reavaliar o risco', 'Riscos mudam, e o registro deve acompanhar.'],
      ['Encerrar o registro de riscos', 'Reavaliar ainda é necessário.'],
      ['Esquecer o risco', 'Pode voltar a crescer.'],
      ['Cancelar os testes da área', 'Sem teste não há evidência.']]);

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoExtraOCtflM13 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

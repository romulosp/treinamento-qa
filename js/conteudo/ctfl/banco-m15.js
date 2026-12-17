(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var b = usar('ajuda', '../ajuda').criar('ctfl', 'm15');

  b.unica('oque', 'Ferramentas de gerenciamento', 'f', 'FL-6.1.1', 'K2', 'Para que servem as ferramentas de gerenciamento de teste?',
    'Elas aumentam a eficiência do processo de teste ao facilitar o gerenciamento do ciclo de vida, dos requisitos, dos testes, dos defeitos e da configuração. Elas organizam o processo como um todo.',
    [['Facilitar o gerenciamento de requisitos, testes, defeitos e configuração', 'É a função delas.'], ['Executar testes de carga', 'Isso é ferramenta não funcional.'], ['Medir a cobertura de código', 'Isso é ferramenta de execução e cobertura.'], ['Apenas revisar código', 'Isso é ferramenta de teste estático.']])
  .unica('oque', 'Benefício', 'f', 'FL-6.2.1', 'K1', 'Qual é um benefício potencial da automação de testes?',
    'A automação reduz o trabalho manual repetitivo, como a execução de regressão, o que economiza tempo. Ela também dá mais consistência.',
    [['Economia de tempo ao reduzir trabalho manual repetitivo', 'Benefício direto.'], ['Eliminação do pensamento crítico', 'É um risco, não benefício.'], ['Custo zero de manutenção', 'Há manutenção.'], ['Garantia de ausência de defeitos', 'Nenhuma ferramenta garante.']])
  .unica('pontos', 'Execução e cobertura', 'm', 'FL-6.1.1', 'K2', 'Qual categoria de ferramenta facilita a execução de testes automatizados e a medição da cobertura?',
    'As ferramentas de execução e cobertura rodam os testes automatizados e medem o quanto foi coberto. As de gerenciamento tratam de requisitos e defeitos.',
    [['Ferramentas de execução e cobertura', 'É a categoria certa.'], ['Ferramentas de colaboração', 'Facilitam a comunicação.'], ['Ferramentas de gerenciamento', 'Cuidam do ciclo de vida e dos defeitos.'], ['Ferramentas de teste estático', 'Apoiam revisões e análise.']])
  .unica('pontos', 'Risco', 'm', 'FL-6.2.1', 'K1', 'Qual é um risco potencial do uso de automação de testes?',
    'Expectativas irreais sobre os benefícios da ferramenta estão entre os riscos. Também são riscos estimativas imprecisas e dependência do fornecedor.',
    [['Expectativas irreais sobre os benefícios da ferramenta', 'Risco listado.'], ['Mais consistência na execução', 'É benefício.'], ['Menos trabalho manual repetitivo', 'É benefício.'], ['Mais tempo para testes novos', 'É benefício.']])
  .unica('pontos', 'Outras ferramentas', 'm', 'FL-6.1.1', 'K2', 'Segundo o syllabus, uma planilha pode ser considerada uma ferramenta de teste?',
    'Qualquer ferramenta que auxilie no teste conta, e uma planilha é um exemplo. O conceito de ferramenta de teste é amplo.',
    [['Sim, no contexto do teste, qualquer ferramenta que auxilie o teste conta', 'O syllabus cita a planilha.'], ['Não, só softwares específicos de teste contam', 'A definição é ampla.'], ['Só se tiver macros', 'Não é o critério.'], ['Só em projetos ágeis', 'Não é o critério.']])
  .cenario('caso', 'Escolha de categoria', 'd', 'FL-6.1.1', 'K2', 'Qual categoria de ferramenta atende essa necessidade?',
    'Simular milhares de usuários é difícil ou impossível manualmente, e isso é o campo das ferramentas de teste não funcional, como as de carga. Elas permitem medir a performance.',
    'A equipe precisa saber se o sistema aguenta 10 mil usuários simultâneos antes de uma campanha.',
    [['Ferramenta de teste não funcional, como de carga', 'Permite simular a carga.'], ['Planilha de requisitos', 'Não simula carga.'], ['Ferramenta de revisão de documentos', 'Teste estático.'], ['Ferramenta de colaboração', 'Facilita comunicação.']])
  .cenario('exemplos', 'Risco de dependência', 'd', 'FL-6.2.1', 'K1', 'Qual risco da automação está em jogo?',
    'A dependência do fornecedor é um risco: ele pode fechar, retirar a ferramenta, vendê-la ou prestar suporte ruim. Por isso a escolha deve considerar a saúde do fornecedor.',
    'A empresa baseou toda a automação em uma ferramenta de um fornecedor pequeno, que anunciou o encerramento do produto.',
    [['Dependência do fornecedor da ferramenta', 'Risco listado.'], ['Excesso de testes manuais', 'Não é o caso.'], ['Falta de objetividade', 'Não é o caso.'], ['Ganho de consistência', 'É benefício.']])
  .vf('pontos', 'Garantia', 'd', 'FL-6.2.1', 'K1', 'Verdadeiro ou falso: a simples aquisição de uma ferramenta de automação garante o sucesso da automação.',
    'Comprar a ferramenta não garante resultado, porque é preciso esforço para introduzi-la, mantê-la e treinar as pessoas. Sem esse esforço, os benefícios não duram.',
    false, 'Seria verdade se a ferramenta funcionasse sozinha.', 'Cada nova ferramenta exige esforço para dar benefícios duradouros.')
  .multi('pontos', 'Benefícios', 'd', 'FL-6.2.1', 'K1', 'Quais são benefícios potenciais da automação de testes?',
    'Os benefícios incluem menos trabalho repetitivo, consistência, avaliação mais objetiva e feedback mais rápido. Custo zero de manutenção não é um deles.',
    [['Prevenção de erros humanos simples por consistência e repetibilidade', 'Benefício listado.'], ['Redução do tempo de execução e feedback mais rápido', 'Benefício listado.'], ['Avaliação mais objetiva, como medidas de cobertura', 'Benefício listado.']],
    [['Custo zero de manutenção dos scripts', 'Há manutenção.'], ['Substituição total do pensamento crítico', 'É um risco.']])
  .multi('aprofundamento', 'Riscos', 'd', 'FL-6.2.1', 'K1', 'Quais são riscos potenciais do uso de automação?',
    'Estimativas imprecisas, confiança excessiva e ferramenta incompatível são riscos. A economia de tempo é um benefício.',
    [['Estimativas imprecisas de tempo, custo e esforço', 'Risco listado.'], ['Confiar demais na ferramenta e ignorar o pensamento crítico', 'Risco listado.'], ['A ferramenta não ser compatível com a plataforma de desenvolvimento', 'Risco listado.']],
    [['Economia de tempo nas regressões', 'É benefício.'], ['Mais tempo para novos testes', 'É benefício.']])
  .ordenar('pontos', 'Pipeline', 'd', 'FL-6.1.1', 'K2', 'Ordene as etapas típicas de um pipeline automatizado de CI após o envio do código.',
    'O pipeline começa com a construção, passa pelas verificações mais rápidas e termina com testes mais lentos. Ferramentas de DevOps orquestram essas etapas.',
    [['Envio do código ao repositório', 'Dispara o pipeline.'], ['Construção automatizada', 'Gera o artefato.'], ['Análise estática', 'Checa o código sem executar.'], ['Testes de componente automatizados', 'Verificam as partes.'], ['Testes de regressão automatizados', 'Verificam efeitos colaterais.']])
  .associar('pontos', 'Categorias de ferramentas', 'd', 'FL-6.1.1', 'K2', 'Associe cada categoria de ferramenta ao que ela apoia.',
    'Cada categoria apoia uma parte do trabalho: gerenciamento, estático, DevOps e não funcional são exemplos. Reconheça-as pela atividade apoiada.',
    [['Ferramentas de gerenciamento', 'Requisitos, testes, defeitos e configuração', 'Organizam o processo.'], ['Ferramentas de teste estático', 'Revisões e análise estática', 'Examinam sem executar.'],
      ['Ferramentas de DevOps', 'Pipeline, build automático e CI/CD', 'Automatizam a entrega.'], ['Ferramentas de teste não funcional', 'Testes difíceis de fazer manualmente, como carga', 'Medem performance.']], ['Planilhas de custos'])
  .lacunas('pontos', 'Aquisição', 'd', 'FL-6.2.1', 'K1', 'Complete a frase sobre ferramentas.',
    'A compra por si só não traz sucesso. Cada ferramenta nova exige esforço contínuo para trazer benefícios.',
    'A simples aquisição de uma ferramenta não {1} o sucesso, pois cada nova ferramenta exige {2} para trazer benefícios duradouros.',
    [['garante', 'Compra não é sucesso.'], ['esforço', 'Introdução, manutenção e treinamento.']], ['garante', 'esforço', 'impede', 'lucro'])
  .numerica('casos', 'Economia de automação', 'd', 'FL-6.2.1', 'K1', 'Uma regressão manual tem 200 testes de 3 minutos cada. Se ela for executada 5 vezes e automatizada sem esforço manual, quantas horas de trabalho manual serão evitadas?',
    'Cada execução custa 200 vezes 3, ou seja, 600 minutos, que são 10 horas. Em 5 execuções, são 50 horas evitadas.',
    50, 0, 'horas', ['200 x 3 = 600 minutos = 10 horas por execução.', '10 x 5 = 50 horas.'])
  .curta('oque', 'Palavra-chave', 'd', 'FL-6.2.1', 'K1', 'Qual é a palavra-chave do capítulo 6 do syllabus, que designa o uso de ferramentas para executar testes sem intervenção manual? Responda com duas palavras.',
    'A palavra-chave do capítulo é automação de testes. Ela envolve benefícios e riscos que o testador deve conhecer.',
    ['automação de testes', 'automacao de testes'], 'Automação de testes é a palavra-chave do capítulo 6.');

  var r = b.registrar();
  var api = { banco: b.lista(), resultado: r };
  if (node) { module.exports = api; } else { QA.bancoCtflM15 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAct', './estrutura');

  var M = {
    id: 't05', titulo: 'Teste colaborativo de aceite: colaboração, defeitos, relatórios e ferramentas', tipo: 'padrao',
    roteiro: 'Várias pessoas de perfis diferentes se sentam em volta de uma mesa: negócio, análise, teste, automação e patrocínio. Balões de dúvidas viram pontes entre elas. Em seguida um defeito sobe como um bilhete, o analista de negócio mede seu impacto num caminho do processo, e um painel final mostra três placas: liberar como está, liberar com reservas ou rejeitar. Por fim cinco ferramentas se ligam por fios à mesma rastreabilidade.',
    oque: [
      'O desafio do teste de aceite está na variedade de pessoas e perfis envolvidos: analistas de negócio, analistas técnicos, testadores, representantes e patrocinadores do negócio, especialistas em automação e outros. Por isso as habilidades sociais pesam tanto. Com ferramentas e técnicas apropriadas, como jogos sérios, dramatização e oficinas específicas, o time deve se conhecer, comunicar-se com abertura e confiança, visualizar os objetivos comuns e resolver problemas com humor, comunicação positiva e técnicas de negociação.',
      'A análise de defeitos é um trabalho conjunto. Quem testa relata a diferença entre o resultado real e o esperado, com todas as informações úteis, e identifica os critérios de aceite não atendidos. Quem analisa negócio avalia o impacto nos processos e define a prioridade (baixa, média, alta ou crítica). Para isso exploram os caminhos do modelo de processo em que o defeito apareceu e as regras de negócio mal implementadas. A análise e a decisão são documentadas no relatório de defeito.',
      'Os relatórios do teste de aceite têm público específico, como gerentes de negócio ou de produto, que conhecem o domínio, mas não os detalhes de implementação. Por isso usam a linguagem do público, sem detalhes técnicos, e métricas de progresso. O relatório de resumo reúne os resultados e a análise de impacto dos defeitos abertos, indicando se as metas de qualidade foram atingidas. Com base nele, decide-se: liberar como está, liberar com reservas (erros conhecidos com solução alternativa comunicados ao suporte, ou recurso excluído da implantação) ou rejeitar até corrigir e retestar os defeitos críticos.',
      'As atividades de controle de qualidade do aceite incluem revisar os critérios (claros, consistentes, abrangentes, com cobertura de não funcionais e passa ou falha mensurável), revisar os casos de teste (cobrir critérios, processos, regras e riscos), manter a rastreabilidade entre requisitos, histórias, critérios, testes e defeitos, analisar cobertura a partir de rastreabilidade bidirecional e revisar os relatórios. Quanto às ferramentas, vêm da análise de negócio e do teste: gestão de requisitos, de projetos ágeis, de processos de negócio, de testes e automação, teste baseado em modelo e gestão de defeitos ou incidentes.'
    ],
    analogia: [
      'Uma equipe de aceite é como uma orquestra sem maestro fixo: cada instrumento lê a partitura de um jeito. Habilidades sociais são o ensaio em que todos aprendem a se ouvir. O relatório final é o programa do concerto: quem decide comprar o ingresso quer saber se o espetáculo está pronto, não como o violino foi afinado.',
      'A rastreabilidade é o fio de Ariadne: do requisito ao defeito, dá para ir e voltar sem se perder no labirinto.'
    ],
    veja: ['Na animação, um defeito aparece no passo de aprovação de um pedido. A dupla de negócio e teste destaca o caminho no diagrama, marca a prioridade como alta e escolhe, no painel de decisão, "liberar com reservas" com uma nota de solução alternativa para o suporte.'],
    quando: [
      'Use as técnicas de colaboração quando perfis diferentes precisarem alinhar expectativas, especialmente na definição de critérios e na análise de defeitos.',
      'Use a análise conjunta de impacto e relatórios em linguagem de negócio sempre que a decisão de liberar depender de pessoas que não acompanham os detalhes técnicos.'
    ],
    pontos: [
      'Habilidades sociais: conhecer-se, comunicar-se com confiança, visualizar objetivos comuns e resolver problemas com humor e negociação.',
      'Técnicas citadas: jogos sérios, dramatização, oficinas específicas, negociação de princípios, caricatura e quadrinhos.',
      'Análise de defeitos: testador relata a diferença real e esperada; negócio avalia o impacto e a prioridade; tudo é documentado.',
      'Relatórios: público específico, sem detalhes técnicos, com métricas; o resumo traz a análise de impacto dos defeitos abertos.',
      'Decisões possíveis: liberar como está, liberar com reservas ou rejeitar até corrigir e retestar.',
      'Controle de qualidade: revisar critérios, casos de teste e relatórios, manter rastreabilidade e analisar cobertura.',
      'Ferramentas: gestão de requisitos, projetos ágeis, processos de negócio, testes e automação, teste baseado em modelo e gestão de defeitos.',
      'Habilidades de comunicação no teste colaborativo: escuta ativa, empatia com o negócio, conhecimento do domínio e relato de defeitos de forma objetiva e respeitosa, focando no comportamento observado e não na pessoa.',
      'Análise de impacto de um defeito considera gravidade, frequência de ocorrência e efeito no objetivo do negócio. Um defeito raro mas caro (por exemplo, cobrança em dobro) pode ter impacto alto; quem decide a prioridade final é o negócio.',
      'Ciclo de vida do defeito no aceite: registrar, analisar o impacto, corrigir, confirmar a correção (reteste) e fechar.',
      'Rastreabilidade bidirecional: requisito para teste mostra a cobertura; teste para defeito mostra onde a falha apareceu; defeito para requisito mostra o efeito no negócio. Quando um requisito muda, a rastreabilidade identifica quais testes precisam ser revistos.'
    ],
    armadilhas: [
      'Reportar a pessoas de negócio com jargão técnico e sem a análise de impacto.',
      'Tratar a prioridade do defeito como decisão só de quem testa, sem avaliar o impacto no negócio.',
      'Confundir liberar com reservas com liberar sem restrições: há erros conhecidos comunicados e soluções alternativas.',
      'Achar que rastreabilidade é só de requisitos para testes: ela inclui histórias, critérios e defeitos, e deve ser bidirecional.',
      'Ignorar o lado humano: sem confiança, dúvidas e medos não aparecem.',
      'Em divergência sobre um defeito, não insista na opinião: apresente evidências (passos, dados, resultado esperado versus obtido) e envolva o negócio na decisão.',
      'Nunca omita defeitos conhecidos do relatório. É possível liberar com restrições conhecidas, desde que elas estejam registradas e aceitas formalmente pelo negócio.',
      'A decisão final de liberar é do negócio, não do testador. O testador informa riscos e recomenda.',
      'Ferramenta de BDD se escolhe pelo encaixe no processo e pela legibilidade para o negócio, não pela popularidade.'
    ],
    exemplos: [
      'Defeito: o desconto de cliente fiel não é aplicado. Impacto: alto, pois afeta a regra comercial central. Prioridade: alta.',
      'Relatório de resumo: 92% dos critérios passaram, há dois defeitos abertos com solução alternativa, recomendação de liberar com reservas.',
      'Rastreabilidade: do requisito R12 à história H7, dos critérios C21 e C22 aos testes T31 a T34 e ao defeito D5.'
    ],
    caso: {
      situacao: 'Uma equipe de aceite entregava relatórios cheios de logs e siglas técnicas, e a diretoria nunca sabia se podia liberar a versão.',
      decisao: 'Testadores e analistas de negócio reescreveram o relatório em linguagem de negócio, com métricas de progresso e análise de impacto dos defeitos abertos.',
      resultado: 'A decisão de liberar passou a ser tomada na própria reunião, com as reservas registradas.'
    },
    casos: [
      { situacao: 'Um defeito crítico aparece uma semana antes da liberação.', problema: 'Não se sabe se o impacto justifica adiar.', solucao: 'Negócio e teste exploram o caminho afetado e as regras envolvidas e classificam a prioridade.', resultado: 'A decisão de adiar ou liberar com reservas é feita com dados.' },
      { situacao: 'O time está dividido entre negócio e tecnologia.', problema: 'Há desconfiança e silêncio nas reuniões.', solucao: 'Usar oficinas e dramatização para criar confiança e objetivos comuns.', resultado: 'Dúvidas e medos são ditos cedo.' },
      { situacao: 'Auditoria pede evidência de cobertura.', problema: 'Os testes não estão ligados aos requisitos.', solucao: 'Estabelecer rastreabilidade bidirecional em uma ferramenta de gestão.', resultado: 'A análise de cobertura é feita de forma sistemática.' }
    ],
    aprofundamento: [
      'Alguns testes de aceite de segurança e de performance podem exigir especialistas. Nesses casos, o testador de aceite e o especialista dividem o trabalho segundo a complexidade técnica.',
      'A rastreabilidade ajuda também a avaliar o impacto de mudanças: sabendo quais testes e critérios dependem de um requisito, a equipe revisa apenas o necessário.',
      'Comunique defeitos cedo: quanto antes o negócio souber, mais barata é a correção e melhor a decisão de liberação.',
      'Relatório para diretoria: resumo executivo, riscos residuais e recomendação clara. Logs e detalhes técnicos vão como anexo.',
      'Ferramentas de BDD como Cucumber, SpecFlow e Behave ligam os cenários em Gherkin ao código de automação, tornando a especificação executável.',
      'Contas comuns nas questões: 10 de 40 cenários é 25%; 25% de 40 é 10; 68 de 80 aprovados é 85%.'
    ],
    revisao: [
      'Qual item é uma decisão possível com base no relatório de resumo do teste? Liberar com reservas. O sistema pode ser liberado como está, liberado com reservas ou rejeitado até a correção de defeitos críticos. Essas são as opções citadas.',
      'Quem avalia o impacto de negócio de um defeito na análise de defeitos? O analista de negócio, em colaboração com o testador. O analista de negócio, junto com quem testa, avalia o impacto nos processos de negócio. Isso permite definir a prioridade.',
      'Como as informações de progresso devem ser apresentadas aos stakeholders de negócio? Sem detalhes técnicos, na linguagem do público. Sem detalhes técnicos e na linguagem do público-alvo. Esses stakeholders conhecem o domínio, mas nem sempre os detalhes de implementação.',
      'Qual é a vantagem da rastreabilidade entre requisitos, histórias, critérios, testes e defeitos? Esclarece dependências e permite análise de cobertura. Ela esclarece dependências e dá acesso simples a informações relacionadas. Com rastreabilidade bidirecional, é possível analisar a cobertura de forma sistemática.',
      'De quais domínios vêm as ferramentas para atividades de teste de aceite? Análise de negócio e teste de software. Elas vêm dos domínios da análise de negócio e do teste de software. Por isso há ferramentas de requisitos, processos, testes e defeitos.',
      'Um defeito mostra que o desconto de cliente fiel não é aplicado. O testador não sabe se isso pode atrasar a liberação. Qual é a melhor forma de analisar o defeito? Explorar o caminho do processo e as regras de negócio para medir o impacto. Negócio e teste devem explorar o caminho no modelo e as regras envolvidas para avaliar o impacto no negócio. Só então definem a prioridade.',
      'Há um defeito conhecido, de baixo impacto e com solução alternativa clara, e o negócio quer lançar. Qual decisão se encaixa melhor? Liberar com reservas e informar o suporte. Liberar com reservas, comunicando os erros conhecidos e a solução alternativa ao suporte, é adequado. O defeito de baixo risco não justifica rejeitar a versão.',
      'Falso: relatórios para gerentes de negócio devem trazer os detalhes técnicos de implementação. Esses públicos conhecem o domínio, mas nem sempre os detalhes de implementação. O relatório deve usar a linguagem do público e evitar detalhes técnicos.',
      'Atividades de controle de qualidade são citadas para o teste de aceite: Revisão dos critérios de aceite; Revisão dos casos de teste de aceite; Análise de cobertura com base na rastreabilidade. Revisão dos critérios, revisão dos casos de teste, rastreabilidade e revisão dos relatórios. Elas reduzem o risco de defeitos que escapam para produção.',
      'Objetivos o time deve buscar com as técnicas de colaboração: Conhecer e entender uns aos outros; Comunicar-se abertamente em ambiente de confiança; Visualizar objetivos comuns. Conhecer-se, comunicar-se com abertura e visualizar objetivos comuns estão entre eles. Também se busca resolver problemas com humor e negociação.',
      'Ordem correta (o tratamento de um defeito no aceite): Relatar a diferença entre o resultado real e o esperado; depois Analisar o impacto nos processos de negócio; depois Definir a prioridade do defeito; depois Documentar a decisão no relatório de defeito. Quem testa relata a diferença entre o resultado real e o esperado, depois se analisa o impacto no negócio, define-se a prioridade e documenta-se a decisão. O fluxo é colaborativo.',
      'Associação (cada ferramenta ao uso no teste de aceite): Gestão de requisitos corresponde a Descrever critérios e rastrear testes; Gestão de defeitos corresponde a Gerenciar o ciclo de vida dos incidentes; Teste baseado em modelo corresponde a Gerar casos de modelos de processos de negócio. A gestão de requisitos descreve critérios e dá rastreabilidade, a de defeitos gerencia o ciclo de vida de incidentes, e a baseada em modelo gera casos de modelos de processo. Cada tipo atende a uma necessidade.',
      'O relatório de resumo indica se as metas de qualidade foram atingidas. A prioridade do defeito é definida conforme o impacto no negócio. O relatório de resumo indica se os critérios de qualidade foram atingidos.',
      'Foram abertos 40 defeitos e 30 já foram corrigidos e retestados. Quantos por cento ainda estão abertos? Resposta: 25. Dez dos 40 defeitos ainda estão abertos. Dez dividido por 40 resulta em 25%.',
      'Que tipo de defeito, se existir, leva à rejeição do sistema até que seja corrigido e retestado? crítico. São os defeitos críticos. Enquanto eles existirem, o lançamento é adiado ou substituído por soluções alternativas.',
      'Qual habilidade é mais importante para o testador de aceite colaborar com o negócio? Comunicação clara e escuta ativa. A comunicação clara, com escuta ativa e linguagem do negócio, evita mal-entendidos e constrói confiança. Habilidades técnicas contam, mas não bastam sozinhas.',
      'Por que o conhecimento do domínio do negócio ajuda o teste de aceite? Ajuda a perceber regras implícitas e a criar exemplos realistas. Quem entende o negócio percebe regras implícitas, riscos relevantes e exemplos realistas, produzindo testes mais valiosos. Isso também melhora a conversa com os stakeholders.',
      'O que se avalia ao analisar o impacto de um defeito encontrado no aceite? O efeito sobre usuários e processos de negócio. Avalia-se o efeito do defeito sobre usuários e processos de negócio, e a frequência com que pode ocorrer. Com isso se decide se bloqueia a liberação.',
      'Quem deve participar da análise de impacto de um defeito de aceite? Negócio e equipe técnica em conjunto. Negócio e equipe técnica analisam juntos, pois o impacto sobre o negócio só é bem entendido por quem o conhece. O testador apresenta evidências.',
      'Como um relatório de aceite deve ser escrito para stakeholders de negócio? Em linguagem do negócio, destacando riscos e impactos. Deve usar linguagem do negócio, destacar riscos e impactos e apoiar a decisão de liberação, evitando jargão técnico. Dados em excesso e sem resumo atrapalham.',
      'O que significa liberar com restrições conhecidas? Liberar com limitações conhecidas aceitas pelo negócio e registradas. A liberação ocorre com defeitos ou limitações conhecidos que o negócio aceitou conscientemente, após avaliar impacto e riscos. Os pontos devem ficar registrados.',
      'Qual é o benefício da rastreabilidade entre requisitos, critérios, testes e defeitos? Mostrar a cobertura e o impacto de mudanças. Permite saber o que foi coberto, avaliar o impacto de mudanças e demonstrar ao negócio o estado do aceite. Também ajuda a decidir a liberação.',
      'O que a ligação entre um defeito e o requisito afetado permite? Avaliar o efeito do defeito e priorizar a correção. Permite avaliar o efeito do defeito sobre o requisito e sobre o objetivo de negócio, e priorizar a correção. Sem a ligação, o impacto fica nebuloso.',
      'Qual tipo de ferramenta apoia a escrita e a automação de cenários em Gherkin? Ferramentas de BDD. Ferramentas de BDD, como as que leem arquivos de cenários e os ligam a código de teste, apoiam esse trabalho. Elas aproximam negócio e automação.',
      'Qual ferramenta registra e acompanha defeitos encontrados no aceite? Ferramenta de gestão de defeitos. A ferramenta de gestão de defeitos registra o estado, o impacto e o histórico de cada defeito. Também apoia relatórios.',
      'Por que comunicar defeitos relevantes cedo ao negócio? Dá tempo de decidir antes da data de liberação. A comunicação cedo dá tempo para decidir correção, adiamento ou aceitação do risco, sem surpresas na data de liberação. Isso mantém a confiança.',
      'Como o testador deve relatar um defeito a um colega de negócio ou desenvolvimento? De forma objetiva e respeitosa, com fatos e evidências. Deve descrever fatos, evidências e impacto de forma objetiva e respeitosa, sem acusar pessoas. Isso estimula a colaboração.',
      'Qual é um fluxo típico de um defeito encontrado no aceite? Registrar, analisar o impacto, corrigir, confirmar e fechar. O defeito é registrado, analisado quanto ao impacto, corrigido e então reexecutado o teste para confirmar. Só então é fechado.',
      'Um defeito ocorre só quando dois usuários alteram o mesmo pedido ao mesmo tempo, mas, quando ocorre, cobra o cliente duas vezes. Qual decisão é mais coerente com a análise de impacto? Levar ao negócio avaliar o alto impacto antes de decidir a liberação. Um defeito raro, mas que causa perda financeira relevante, merece avaliação cuidadosa pelo negócio, pois o impacto pode justificar a correção antes da liberação. A frequência baixa não basta para ignorá-lo.',
      'O relatório entregue ao diretor tem 40 páginas de logs, sem resumo nem recomendação, e ele precisa decidir hoje se libera. Como melhorar o relatório? Resumir o estado, os riscos e uma recomendação em linguagem do negócio. Deve-se resumir em linguagem do negócio o estado do aceite, os riscos e a recomendação, deixando o detalhe técnico como anexo. Isso apoia a decisão do gestor.',
      'Um requisito de cálculo de frete muda na última semana, e a equipe precisa saber quais testes revisar. Qual benefício da rastreabilidade se destaca? Localizar rapidamente critérios e testes afetados. Com rastreabilidade, ao mudar o requisito é possível identificar rapidamente os critérios e testes afetados. Sem isso, testes desatualizados passam despercebidos.',
      'O desenvolvedor afirma que o comportamento reportado como defeito é como o sistema deve funcionar. O testador discorda. Qual postura favorece a solução? Apresentar evidências, ouvir e envolver o negócio para esclarecer a regra. O testador deve apresentar evidências, ouvir o desenvolvedor e envolver o negócio para esclarecer a regra, buscando um entendimento comum. O foco é o produto, não as pessoas.',
      'Restam dois defeitos de baixa gravidade e um de alta gravidade em área pouco usada. O gerente de produto quer decidir sobre a liberação. O que o relatório deve oferecer à decisão? Riscos remanescentes, impacto e recomendação em linguagem do negócio. O relatório deve apresentar riscos remanescentes, o impacto dos defeitos abertos e uma recomendação, para que o negócio decida de forma informada. A decisão final é do negócio.',
      'O time quer adotar uma ferramenta para ligar cenários Gherkin à automação e envolver analistas de negócio. Que critério deve orientar a escolha? Adequação ao processo e legibilidade para o negócio. A ferramenta deve se encaixar no processo, ser compreensível pelo negócio e integrar-se ao que a equipe já usa. A popularidade sozinha não basta.',
      'Durante o aceite o testador percebe que o cálculo de juros falha apenas em contas encerradas no dia 31. Qual é o próximo passo adequado? Registrar com evidências e analisar o impacto com o negócio. Deve-se registrar o defeito com evidências e analisar o impacto com o negócio, que decide sobre a correção. Resolver sozinho sem registro prejudica a rastreabilidade.',
      'Habilidades ajudam o testador de aceite a colaborar: Comunicação clara; Empatia com o negócio; Conhecimento do domínio. Comunicação, empatia e conhecimento do negócio facilitam a colaboração. Evitar o diálogo e trabalhar isolado prejudicam.',
      'Entram na análise de impacto de um defeito: Gravidade para o usuário; Frequência de ocorrência; Efeito no objetivo de negócio. Considera-se a gravidade para o usuário, a frequência e o efeito no objetivo de negócio. A cor do relatório não influencia.',
      'Boas práticas ao reportar resultados de aceite ao negócio: Linguagem do negócio; Destaque dos riscos; Recomendação clara. Use linguagem do negócio, destaque riscos e dê recomendações claras. Jargão e omissão de riscos prejudicam a decisão.',
      'Ligações a rastreabilidade pode estabelecer: Requisito a critério de aceite; Critério a teste; Teste a defeito. Pode ligar requisitos a critérios, critérios a testes e testes a defeitos. Não liga o orçamento ao código.',
      'Tipos de ferramenta apoiam o aceite colaborativo: Ferramenta de BDD; Gestão de testes; Gestão de defeitos. Ferramentas de BDD, de gestão de testes e de gestão de defeitos apoiam o trabalho. Compiladores não são ferramenta de aceite colaborativo.',
      'Falso: o relatório de aceite deve omitir defeitos conhecidos para evitar alarme. O relatório deve ser transparente com defeitos e riscos, permitindo uma decisão informada. Omitir compromete a confiança.',
      'Verdadeiro: a rastreabilidade ajuda a identificar testes afetados por uma mudança de requisito. Com a ligação entre requisito e testes, a mudança aponta os testes a revisar. Isso reduz risco de testes obsoletos.',
      'Falso: o testador deve evitar conversar com o negócio para não gerar conflito. O diálogo com o negócio é essencial para entender necessidades e alinhar expectativas. Evitá-lo gera mal-entendidos.',
      'Ordem correta (as etapas do ciclo de vida de um defeito de aceite): Registrar o defeito; depois Analisar o impacto com o negócio; depois Corrigir o defeito; depois Confirmar a correção; depois Fechar o defeito. O defeito é registrado, avaliado, corrigido, confirmado e fechado. Cada etapa deixa registro para o relatório.',
      'Ordem correta (as atividades para um relatório de aceite útil ao negócio): Reunir resultados e defeitos abertos; depois Avaliar riscos e impactos; depois Escrever resumo em linguagem do negócio; depois Apresentar com recomendação. Reúnem-se os resultados, analisam-se riscos, escreve-se o resumo e apresenta-se com recomendação. O resumo vem antes do detalhe.',
      'Associação (cada ligação de rastreabilidade ao que ela permite): Requisito para teste corresponde a Saber se o requisito está coberto; Teste para defeito corresponde a Saber qual teste revelou o defeito; Defeito para requisito corresponde a Avaliar o efeito sobre o requisito. A rastreabilidade conecta artefatos para responder perguntas distintas.',
      'Associação (cada tipo de ferramenta ao seu uso): Ferramenta de BDD corresponde a Ligar cenários a testes automatizados; Gestão de defeitos corresponde a Registrar e acompanhar defeitos; Gestão de testes corresponde a Organizar casos e execuções. Cada tipo de ferramenta cumpre uma função no aceite.',
      'O relatório de aceite usa a linguagem do negócio e destaca os riscos. O relatório ao negócio deve usar a linguagem do próprio negócio. Também deve destacar os riscos.',
      'A rastreabilidade liga requisitos a testes e ajuda a avaliar o impacto de mudanças. A rastreabilidade liga requisitos a critérios e testes. Ela ajuda a avaliar o impacto de mudanças.',
      'Em um aceite foram registrados 40 defeitos, dos quais 25% são críticos. Quantos defeitos críticos há? Resposta: 10. Calcula-se 25% de 40, ou 0,25 x 40. Resultam 10 defeitos críticos.',
      'Dos 80 testes de aceite executados, 68 foram aprovados. Qual percentual foi aprovado? Resposta: 85. Divide-se 68 por 80, o que dá 0,85. Portanto, 85% foram aprovados.',
      'Como se chama a capacidade de ligar requisitos, testes e defeitos entre si? rastreabilidade. É a rastreabilidade. Ela mostra cobertura e impacto.',
      'Qual ferramenta de BDD lê cenários Gherkin e os liga a código de teste? Cite um exemplo conhecido. Cucumber. Cucumber é um exemplo bastante conhecido, entre outras ferramentas de BDD. Elas ligam cenários a código automatizado.',
      'Como se chama a análise do efeito de um defeito sobre usuários e processos de negócio? análise de impacto. É a análise de impacto do defeito. Ela orienta a decisão de correção e liberação.',
      'Quem toma a decisão final de liberar o produto após o aceite? O negócio, com base nas evidências e riscos apresentados. A decisão cabe ao negócio, informado pelos resultados, riscos e recomendações da equipe de teste. O testador fornece evidências, não decide sozinho.'
    ],
    dicas: [
      'Decorar as três decisões de liberação: como está, com reservas e rejeitar.',
      'Em análise de defeitos, lembre a divisão: teste relata, negócio mede impacto.',
      'Em ferramentas, associe cada tipo ao uso: requisitos e ágil para critérios e rastreabilidade, processos para impacto, testes e modelo para execução e geração, defeitos para o ciclo de vida.'
    ],
    pratique: { texto: 'Escreva um relatório de resumo de seis linhas para uma pessoa de negócio, com métricas, defeitos abertos, impacto e uma recomendação. Depois faça o teste do módulo e conclua a trilha.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'act'; })[0], 5, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaActT05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var modelo = usar('modelo', '../../trilhas/modelo');
  var cat = usar('catalogo', '../../trilhas/catalogo');
  usar('estruturaAtt', './estrutura');

  var M = {
    id: 'a05', titulo: 'Integração contínua, teste contínuo e virtualização de serviço', tipo: 'padrao',
    roteiro: 'Uma esteira de integração contínua recebe código e roda testes em três ritmos: diário, noturno e pré-lançamento. Depois a esteira se estende para entrega contínua, parando num ambiente de pré-produção, e para implantação contínua, indo direto à produção. Por fim um serviço virtual substitui uma peça ainda não pronta, e a equipe segue testando em paralelo.',
    oque: [
      'A integração contínua dá feedback rápido: defeitos introduzidos no código são achados e corrigidos logo. Os testadores contribuem para o desenho do processo, para os testes que cabem nele, para a priorização e para os ambientes. Há dois objetivos em tensão: rodar a integração com muita frequência e verificar o código o mais a fundo possível. Cinco soluções ajudam: priorizar por risco, usar configurações diferentes (diária, noturna e pré-lançamento), reduzir os testes de interface em favor de API e outras camadas, selecionar testes por análise de impacto e paralelizar a execução.',
      'O teste contínuo executa automaticamente, o mais cedo e com frequência, os testes que cobrem uma alteração, dando feedback sobre riscos de negócio. A entrega contínua estende a integração contínua implantando toda mudança num ambiente de pré-produção para executar testes funcionais e não funcionais, e a implantação contínua leva toda mudança aprovada automaticamente à produção.',
      'A virtualização de serviço cria um serviço virtual compartilhável que simula o comportamento, os dados e o desempenho de um sistema conectado. Permite testar cedo, em paralelo, mesmo que o serviço real não esteja pronto, com transações com estado e tempos de resposta variáveis. É criada interpretando dados, monitorando o tráfego de rede ou capturando por agentes.'
    ],
    analogia: [
      'A integração contínua é como o controle de qualidade em cada estação de uma linha de montagem: cada peça é conferida logo que entra. A entrega contínua é o ensaio geral antes da estreia, e a implantação contínua é abrir a cortina automaticamente quando o ensaio passa.',
      'A virtualização de serviço é um dublê: enquanto o ator principal não chega ao set, o dublê permite ensaiar as cenas com realismo suficiente.'
    ],
    veja: ['Na animação, três esteiras de CI (rápida, noturna e de pré-lançamento) rodam conjuntos de testes maiores. Um serviço virtual de pagamento responde com tempos variáveis e mantém o ID da sessão, permitindo testar o fluxo de compra antes de o serviço real existir.'],
    quando: [
      'Use essas práticas ao desenhar o pipeline de integração, ao decidir que testes rodam em cada etapa e ao escolher quão frequente deve ser a implantação.',
      'Use a virtualização de serviço quando equipes e sistemas são interdependentes e o serviço real está indisponível, caro de acessar ou ainda em desenvolvimento.'
    ],
    pontos: [
      'Integração contínua: feedback rápido; testadores contribuem para o desenho do processo, testes, priorização e ambientes.',
      'Objetivos conflitantes: rodar com frequência e verificar de forma completa.',
      'Soluções: priorizar por risco; configurações diária, noturna e pré-lançamento; reduzir testes de interface e aumentar API e outras camadas; selecionar por análise de impacto; paralelizar.',
      'Teste contínuo: testes automáticos, cedo e com frequência, que dão feedback sobre riscos de negócio do candidato a lançamento.',
      'Entrega contínua exige integração contínua e implanta cada mudança em pré-produção; implantação contínua leva tudo à produção automaticamente.',
      'Virtualização de serviço: serviço virtual compartilhável que simula comportamento, dados e desempenho de um sistema conectado.',
      'Serviços virtuais criados interpretando dados, monitorando o tráfego de rede ou capturando por agentes; senão, criados pela equipe.',
      'Benefícios: testes e desenvolvimento em paralelo, achados cedo, custos e manutenção de ambiente menores, testes não funcionais iniciais e menor risco com dados.',
      'Pipeline de CI: sequência automatizada de etapas executada a cada mudança, como integrar no repositório, compilar, executar testes automatizados, fazer análise estática e comunicar o resultado à equipe. Integrações pequenas e frequentes (várias vezes ao dia) deixam menos candidatos à causa de uma falha.',
      'Build quebrado é prioridade: a equipe corrige ou reverte a mudança rapidamente antes de novas integrações, pois um build vermelho bloqueia todos e esconde novos problemas. Manter o build verde sustenta a CI.',
      'Para encurtar o feedback do pipeline: rodar os testes rápidos primeiro, paralelizar os demais e dividir a suíte em estágios, com testes pesados em etapas posteriores.',
      'SUT significa sistema sob teste (System Under Test). Uso de um serviço virtual: identificar a dependência a simular, criar o serviço virtual, configurar o SUT para usá-lo e executar os testes.',
      'Formas de criar serviços virtuais também descritas como: gravação do tráfego real (reproduz respostas observadas), uso da especificação ou contrato da interface e definição manual do comportamento.'
    ],
    armadilhas: [
      'Confundir entrega contínua (até pré-produção, com acionamento manual) com implantação contínua (automática até a produção).',
      'Achar que mais testes na interface sempre é melhor: eles deixam a integração lenta.',
      'Confundir simulador manual simples com serviço virtual, que pode manter estado e variar tempos de resposta.',
      'Achar que o serviço virtual precisa copiar todo o serviço real: só as partes necessárias ao teste.',
      'Achar que análise de impacto não tem riscos: ela pode deixar escapar defeitos de regressão.',
      'Na entrega contínua o software fica sempre pronto para liberar, mas a publicação em produção depende de decisão humana (por exemplo, do gerente de produto). Se toda mudança aprovada nos testes vai sozinha para produção, é implantação contínua, que exige suíte automatizada confiável e monitoramento em produção.',
      'Virtualização é útil quando a dependência está indisponível, é instável, tem horários limitados ou cobra por uso, e também para forçar erros e atrasos difíceis de reproduzir no serviço real. Quando a dependência real é acessível e barata, a virtualização pode não compensar, e ela não substitui a verificação final com o serviço real.',
      'Teste contínuo não se restringe a uma fase final: ocorre ao longo de todo o pipeline, automatizado, com feedback constante sobre riscos de negócio.'
    ],
    exemplos: [
      'A integração diária roda testes básicos; a noturna roda a maioria dos funcionais; antes do lançamento rodam testes detalhados em pré-produção.',
      'A equipe divide a suíte em quatro partes iguais e as executa em paralelo em quatro ambientes.',
      'Um serviço virtual de um banco parceiro responde a pedidos de saldo enquanto a API real ainda é desenvolvida.'
    ],
    caso: {
      situacao: 'A integração contínua de um time levava três horas por causa de centenas de testes de interface, e as pessoas passaram a ignorar os resultados.',
      decisao: 'O time priorizou testes por risco, moveu verificações para API, paralelizou a suíte e separou execuções diárias e noturnas.',
      resultado: 'A integração diária caiu para 15 minutos, e os testes completos passaram a rodar à noite com resultados confiáveis.'
    },
    casos: [
      { situacao: 'O serviço de pagamento de um parceiro só ficará pronto em dois meses.', problema: 'O time não consegue testar o fluxo de compra.', solucao: 'Criar um serviço virtual com dados históricos e tempos de resposta variáveis.', resultado: 'O desenvolvimento e o teste seguem em paralelo.' },
      { situacao: 'A organização quer liberar todas as mudanças aprovadas na produção automaticamente.', problema: 'Isso exige alta confiança nos testes automatizados.', solucao: 'Adotar implantação contínua com testes contínuos em integração, sistema e pré-produção.', resultado: 'O tempo entre escrever e usar o código cai.' },
      { situacao: 'Os ciclos de integração são tão frequentes que não dá para rodar tudo.', problema: 'O feedback fica lento.', solucao: 'Usar análise de impacto para executar só os testes afetados, aceitando o risco de perder regressões.', resultado: 'O feedback é rápido, com risco residual conhecido.' }
    ],
    aprofundamento: [
      'A implantação contínua pressupõe um conjunto de testes automatizados suficiente: testes de unidade sozinhos não bastam, e o conjunto precisa incluir integração e sistema, ainda que alguns testes manuais continuem necessários. Os desafios da automação em ágil, como o crescimento do conjunto e o tempo de execução, pesam diretamente aqui.',
      'A virtualização de serviço pode ser um empreendimento complexo e caro, e sua introdução deve ser tratada como a de qualquer nova ferramenta de teste. Os serviços virtuais diferem de simuladores, drivers e emuladores manuais por manterem contexto de elementos dinâmicos, como sessões e datas, e variarem os tempos de resposta.',
      'Contas comuns: suíte de 120 minutos dividida em 4 partes paralelas leva 30 minutos; 3 publicações por dia útil em 5 dias são 15 por semana.'
    ],
    revisao: [
      'Qual é o objetivo da integração contínua? Dar feedback rápido sobre defeitos introduzidos no código. É fornecer feedback rápido, para que defeitos introduzidos no código sejam achados e corrigidos o mais cedo possível. Os testadores colaboram no desenho desse processo.',
      'O que é um serviço virtual na virtualização de serviço? Um serviço de teste que simula o comportamento de um sistema conectado. É um serviço de teste compartilhável que simula o comportamento, os dados e o desempenho de um sistema conectado. Permite testar mesmo sem o serviço real.',
      'O que a entrega contínua faz além da integração contínua? Implanta cada mudança em um ambiente de pré-produção para testes mais amplos. Ela implanta toda alteração num ambiente de pré-produção, semelhante à produção, depois do build. Isso permite testes funcionais com entradas reais e testes não funcionais.',
      'O que caracteriza a implantação contínua? Implantação automática de toda alteração aprovada na produção. Toda alteração aprovada é implantada automaticamente na produção. O objetivo é reduzir o tempo entre escrever o código e usá-lo por usuários reais.',
      'O que é o teste contínuo? Executar automaticamente, cedo e com frequência, os testes que cobrem as mudanças. É uma abordagem em que mudanças disparam automaticamente os testes que as cobrem, o mais cedo possível. O objetivo é feedback rápido sobre riscos de negócio do candidato a lançamento.',
      'A integração contínua leva horas porque centenas de testes de ponta a ponta pela interface rodam a cada envio. Qual solução reduz o tempo sem abrir mão do feedback? Aumentar os testes de API e diminuir os de interface na pirâmide. Reduzir testes de interface em favor de API e de outras camadas acelera a integração contínua. A interface de ponta a ponta costuma ser a maior fonte de lentidão.',
      'Uma API parceira ainda não existe, mas a equipe precisa testar o fluxo de compra que depende dela. Que prática ajuda a equipe a seguir testando? Criar um serviço virtual que simule a API. A virtualização de serviço cria um serviço virtual que simula o sistema ausente. Assim desenvolvimento e teste seguem em paralelo.',
      'Falso: entrega contínua e implantação contínua são o mesmo conceito. A entrega contínua implanta em pré-produção, deixando a decisão para a produção, enquanto a implantação contínua leva tudo automaticamente à produção. Por isso são conceitos diferentes.',
      'Soluções citadas para equilibrar frequência e profundidade da integração contínua: Priorizar os testes por risco; Dividir o conjunto e executar em paralelo; Usar configurações diferentes para ciclos diários e noturnos. Priorização por risco, paralelização e configurações por tipo de ciclo estão entre elas. Parar de testar não é uma solução.',
      'Benefícios da virtualização de serviço: Atividades de desenvolvimento e teste em paralelo; Descoberta antecipada de defeitos; Menos custo e manutenção de ambientes de teste. Ela permite desenvolvimento e teste em paralelo, descoberta antecipada de defeitos e menos custos de ambiente. Não elimina a necessidade de testar o serviço real.',
      'Ordem correta (os ciclos de integração do mais leve ao mais completo): Ciclo diário com testes básicos priorizados; depois Ciclo noturno com mais testes funcionais; depois Pré-lançamento com testes detalhados em pré-produção. O ciclo diário roda os testes básicos, o noturno roda mais funcionais e o pré-lançamento roda testes detalhados em pré-produção. Cada nível aumenta a profundidade.',
      'Associação (cada forma de criar um serviço virtual à sua descrição): Interpretar a partir dos dados corresponde a Usar arquivos XML, logs históricos ou planilhas; Monitorar o tráfego da rede corresponde a Capturar o comportamento acionado pelo teste; Capturar por agentes corresponde a Recriar lógica do lado do servidor que não é visível. Os serviços virtuais podem ser criados a partir de dados, do tráfego de rede ou de agentes. Se nada disso for possível, a equipe os cria com base no protocolo de comunicação.',
      'A entrega contínua implanta em pré-produção, e a implantação contínua leva as mudanças à produção. A entrega contínua implanta em um ambiente de pré-produção, e a implantação contínua leva as mudanças à produção. Ambas dependem da integração contínua.',
      'Uma suíte leva 120 minutos em sequência. Ela é dividida em 4 partes iguais, executadas em paralelo. Quantos minutos leva a execução, ignorando custos extras? Resposta: 30. Dividindo 120 minutos por 4 partes iguais em paralelo, cada parte leva 30 minutos. A execução total termina em 30 minutos.',
      'Qual sigla designa o sistema alvo de teste citado no syllabus (System Under Test)? SUT. A sigla é SUT, de System Under Test. É o sistema que está sendo testado em um dado momento.',
      'Qual é o objetivo da integração contínua (CI)? Integrar com frequência e verificar automaticamente para achar problemas cedo. Integrar o trabalho de todos com frequência, em geral várias vezes ao dia, compilando e testando automaticamente para detectar problemas de integração cedo. O feedback é rápido.',
      'O que é um pipeline de CI? Sequência automatizada de etapas executada a cada mudança. É uma sequência automatizada de etapas, como compilar, testar e analisar, executada a cada mudança. Cada etapa fornece feedback sobre a qualidade.',
      'O que a equipe deve fazer quando o build quebra na integração contínua? Corrigir ou reverter rapidamente para restaurar o build. Corrigir ou reverter rapidamente, pois um build quebrado bloqueia a equipe e esconde novos problemas. Manter o build verde é prioridade.',
      'Qual estratégia reduz o tempo de feedback do pipeline? Rodar os testes rápidos primeiro e paralelizar os demais. Executar os testes rápidos primeiro e paralelizar os demais acelera o retorno. Os testes mais lentos podem rodar em etapas posteriores.',
      'O que caracteriza a entrega contínua (continuous delivery)? Software sempre pronto para liberar, com decisão de publicar. O software é mantido sempre em condição de ser liberado, e a liberação para produção depende de uma decisão, em geral manual. Os testes automatizados garantem a prontidão.',
      'O que distingue a implantação contínua (continuous deployment) da entrega contínua? Toda mudança aprovada nos testes vai a produção automaticamente. Na implantação contínua, toda mudança que passa nos testes automatizados vai para produção automaticamente, sem aprovação manual. Na entrega contínua há uma decisão de publicar.',
      'O que é teste contínuo no contexto de DevOps? Testes automatizados ao longo do pipeline com feedback constante. É a execução de testes automatizados ao longo de todo o pipeline, dando feedback constante sobre os riscos de negócio de cada mudança. Não se limita a uma fase.',
      'O que é virtualização de serviços? Simular o comportamento de dependências reais para testar o sistema. É a criação de serviços simulados que imitam o comportamento de dependências reais indisponíveis ou caras, permitindo testar o sistema sob teste. Reduz bloqueios.',
      'Qual benefício a virtualização de serviços traz? Testar sem depender da disponibilidade da dependência real. Permite testar mesmo quando a dependência real está indisponível, é instável ou cobra por uso, além de criar situações difíceis de reproduzir. Acelera o teste.',
      'O que significa a sigla SUT? Sistema sob teste. SUT é o sistema sob teste, do inglês system under test. É o foco da verificação, cercado por suas dependências.',
      'Como podem ser criados serviços virtuais? Gravando o tráfego, usando a especificação ou definindo o comportamento. Podem ser criados a partir de gravação do tráfego real, de especificações da interface ou de definição manual do comportamento. Cada forma tem custo e fidelidade diferentes.',
      'Por que integrações frequentes e pequenas facilitam a localização de defeitos? Menos mudanças por integração, causas mais fáceis de localizar. Mudanças pequenas deixam menos candidatos à causa de uma falha, simplificando a investigação. Mudanças grandes e raras embaralham as causas.',
      'O pipeline leva 90 minutos, e os desenvolvedores esperam muito pelo resultado antes de integrar. Qual combinação de medidas é a mais adequada? Paralelizar testes e priorizar os rápidos no início. Paralelizar a execução e priorizar os testes rápidos no início melhora o feedback, deixando os mais pesados para etapas posteriores. Reduz o tempo sem perder cobertura.',
      'O time quer manter ampla cobertura de testes, mas o pipeline por commit precisa terminar em minutos. Qual solução equilibra cobertura e tempo? Dividir a suíte em estágios, com os testes pesados em etapas posteriores. Separar a suíte em estágios: testes rápidos a cada commit e testes mais pesados em execuções periódicas ou noturnas mantém o feedback rápido sem perder cobertura. O risco justifica a divisão.',
      'O serviço externo de pagamentos só tem ambiente de testes disponível em horários limitados, e a equipe fica bloqueada. Qual prática destrava o teste? Usar um serviço virtual que simula o de pagamentos. Usar um serviço virtual que simule o comportamento do serviço de pagamentos permite testar o fluxo sem depender do real. A integração real é verificada depois em ambiente apropriado.',
      'Cada mudança que passa nos testes é preparada para produção, mas o gerente de produto decide quando publicar. Qual prática de entrega o time adotou? Entrega contínua. Entrega contínua: o software está sempre pronto, e a publicação em produção depende de uma decisão humana. Na implantação contínua não haveria essa decisão.',
      'Toda mudança que passa nos testes automatizados é publicada em produção sem intervenção humana. Qual prática o time adotou? Implantação contínua. Implantação contínua, pois toda mudança aprovada nos testes automatizados vai para produção sem aprovação manual. Exige uma suíte confiável.',
      'O time precisa testar como o sistema reage quando o serviço de frete responde com erro ou demora, mas o serviço real é estável. Como a virtualização ajuda? Configurar o serviço virtual para devolver erros e atrasos. O serviço virtual pode ser configurado para devolver erros e atrasos, simulando falhas difíceis de provocar no serviço real. Isso permite verificar o tratamento de falhas.',
      'O build está vermelho há dois dias e ninguém se responsabiliza pela correção. Qual é a atitude adequada da equipe? Priorizar a restauração do build antes de novas integrações. A equipe deve priorizar restaurar o build, corrigindo ou revertendo a mudança, antes de continuar com novas integrações. Um build vermelho prolongado esconde problemas.',
      'Etapas comuns de um pipeline de CI: Compilação; Testes automatizados; Análise estática. Compilar, executar testes automatizados e fazer análise estática são etapas comuns. Escrever o contrato não é etapa de pipeline.',
      'Se associam à entrega e implantação contínuas: Automação do pipeline; Testes automatizados; Feedback rápido. Automação, testes automatizados e pipelines fazem parte. Implantações manuais e demoradas contrariam o espírito.',
      'Em quais situações a virtualização de serviços é útil: Dependência indisponível; Dependência instável; Dependência que cobra por uso. É útil quando a dependência está indisponível, é instável ou cobra por uso. Quando a dependência real está acessível e barata, nem sempre é necessária.',
      'Benefícios da integração contínua: Detecção precoce de problemas de integração; Feedback rápido; Menos risco na integração final. Detecção precoce de problemas de integração, feedback rápido e menos risco de integração tardia. Ausência total de defeitos não é garantida.',
      'Sobre teste contínuo são corretas: Ocorre ao longo do pipeline; É automatizado; Dá feedback constante sobre riscos. Ele ocorre ao longo do pipeline, é automatizado e dá feedback constante sobre risco. Não se restringe a uma fase final.',
      'Verdadeiro: manter o build verde é prioridade na integração contínua. Um build vermelho bloqueia a equipe e esconde novos problemas, por isso deve ser restaurado rapidamente. Essa disciplina sustenta a CI.',
      'Verdadeiro: serviços virtuais simulam o comportamento de dependências reais para fins de teste. Eles imitam respostas e falhas de dependências, permitindo testar o sistema sob teste de forma isolada. Não substituem a verificação final com a dependência real.',
      'Falso: na entrega contínua, toda mudança aprovada vai automaticamente para produção, sem decisão humana. Esse comportamento descreve a implantação contínua. Na entrega contínua, a publicação depende de uma decisão.',
      'Ordem correta (as etapas típicas de um pipeline de ci): Integrar a mudança no repositório; depois Compilar o software; depois Executar os testes automatizados; depois Comunicar o resultado à equipe. A mudança é integrada, compilada, testada e analisada, e o resultado é comunicado à equipe. O feedback fecha o ciclo.',
      'Ordem correta (as etapas para usar um serviço virtual no teste): Identificar a dependência a simular; depois Criar o serviço virtual; depois Configurar o SUT para usar o serviço virtual; depois Executar os testes. Identifica-se a dependência, cria-se o serviço virtual, configura-se o SUT para usá-lo e executam-se os testes. Depois se verifica com o real.',
      'Associação (cada prática à sua característica): Integração contínua corresponde a Integrar e testar com frequência; Entrega contínua corresponde a Software sempre pronto, publicação decidida; Implantação contínua corresponde a Publicação automática após os testes. As práticas de entrega têm graus diferentes de automação na publicação.',
      'Associação (cada forma de criar um serviço virtual à sua característica): Gravação do tráfego corresponde a Reproduz respostas reais observadas; Uso da especificação corresponde a Gera o comportamento a partir de um contrato; Definição manual corresponde a Comportamento descrito à mão. Cada forma tem vantagens e limitações próprias.',
      'Na integração contínua, o código é integrado e testado automaticamente com frequência. A integração contínua integra e testa com frequência. Os problemas aparecem cedo.',
      'O SUT é o sistema sob teste, e os serviços virtuais simulam suas dependências. O SUT é o sistema sob teste. Serviços virtuais simulam suas dependências.',
      'Uma suíte de 120 minutos será dividida igualmente em 4 execuções paralelas. Quantos minutos leva a suíte, desprezando custos extras? Resposta: 30. Dividem-se 120 minutos por 4 execuções paralelas. Cada uma leva 30 minutos.',
      'Um time publica 3 vezes por dia útil, em 5 dias úteis. Quantas publicações há por semana? Resposta: 15. Multiplicam-se 3 publicações por 5 dias. São 15 publicações por semana.',
      'Qual é a sigla em inglês da integração contínua? CI. É CI, de Continuous Integration. Integra e testa com frequência.',
      'Qual é a sigla, em inglês, do sistema sob teste? SUT. É SUT, de System Under Test. Está no centro do teste.',
      'Qual requisito é essencial para adotar a implantação contínua com segurança? Suíte automatizada confiável e monitoramento em produção. Uma suíte automatizada confiável e rápida, com monitoramento em produção, pois não há aprovação manual antes de publicar. Sem isso, defeitos chegam direto aos usuários.'
    ],
    dicas: [
      'Memorize as cinco soluções de equilíbrio da integração contínua: priorizar, configurações por ciclo, menos interface e mais API, análise de impacto e paralelização.',
      'Separe os três termos: integração contínua (build e testes), entrega contínua (até pré-produção) e implantação contínua (até a produção, automática).',
      'Para virtualização de serviço, lembre as três formas de criação: interpretar dados, monitorar tráfego de rede e capturar por agentes.'
    ],
    pratique: { texto: 'Desenhe um pipeline com três ciclos (diário, noturno e pré-lançamento) e escreva quais testes rodam em cada um. Depois faça o teste do módulo e conclua a trilha.' }
  };

  var r = modelo.registrar(cat.TRILHAS.filter(function (t) { return t.id === 'att'; })[0], 5, M);
  var api = { modulo: M, resultado: r };
  if (node) { module.exports = api; } else { QA.aulaAttA05 = api; }
})(typeof window !== 'undefined' ? window : globalThis);

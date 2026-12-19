(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});
  function usar(n, c) { return node ? require(c) : QA[n]; }
  var D = usar('dom', '../nucleo/dom');
  var dados = usar('dadosUi', './dados-ui');
  var nuvem = usar('nuvemUi', './nuvem-ui');
  var sessao = usar('sessao', './sessao');
  var versao = usar('versao', '../config/versao');

  var HISTORICO = [
    ['1.1.0 · 17/12/2026', [
      'O módulo 0 do CTFL 4.0 ("Antes de começar") não tem mais teste: basta tocar em "Concluí a leitura" para liberar o nível 1.',
      'As questões desse módulo continuam nos simulados e no desafio do dia.'
    ]],
    ['1.0.0 · 17/12/2026', [
      'Primeira versão estável do treinamento, com as quatro trilhas completas: CTFL, CTFL-AcT, CTAL-ATT e CT-GenAI.',
      'Novas questões nas trilhas e a seção "Tudo o que o teste cobra" em cada módulo. A revisão da M01 virou cartões com resposta oculta.'
    ]],
    ['0.20.0 · 16/12/2026', [
      'Transições suaves entre telas e questões, com destaque ao escolher uma resposta e uma barra para visualizar a nota.',
      'Botões, menus e diálogos respondem ao toque e ao teclado. Os efeitos respeitam a preferência por movimento reduzido do dispositivo.'
    ]],
    ['0.19.0 · 16/12/2026', [
      'Novo visual QA Lab com mapa de níveis, busca nos guias e painel de progresso por trilha.',
      'Os simulados agora mostram uma questão por vez. Use a matriz para navegar e marcar o que quer revisar.',
      'O backup do Google está disponível no cabeçalho. Você pode continuar estudando sem conta.'
    ]],
    ["0.18.0 · 15/12/2026",["Mais questões no CTFL 4.0: 469 questões do repositório aberto ironidesflj/ctfl-question-bank-ptbr (Licença MIT) entraram nos módulos 1 a 15, com a fonte indicada na correção. Cada uma teve o gabarito e o objetivo de aprendizagem conferidos contra o syllabus 4.0, e 16 foram descartadas por tratarem de assuntos fora do syllabus ou por ambiguidade.","271 questões novas no CTFL 4.0, escritas para o projeto a partir dos temas de aprendizagem de outras fontes de apoio, nos módulos 1 a 15.","600 questões novas, 200 em cada trilha (CTFL-AcT, CTAL-ATT e CT-GenAI), com cerca de 65% difíceis e todos os formatos de resposta.","Nova página Créditos, ligada no rodapé, e o arquivo THIRD-PARTY-NOTICES.md com o aviso da licença."]],
    ["0.17.0 · 15/12/2026",["Corrigido: as páginas Desafio do dia, Guias e Laboratórios abriam vazias. O erro era um módulo ausente nessas páginas. Agora todas as páginas são testadas carregando só os scripts do próprio HTML, como o navegador faz.","Nova página Simulados, no menu: uma prova longa por trilha, com relógio, no formato da prova."]],
    ["0.16.0 · 15/12/2026",["Trilha CTFL-AcT completa: 6 módulos sobre teste de aceite (critérios, Gherkin, exploratório e beta, BPMN e DMN, requisitos não funcionais e colaboração), com 90 questões originais.","No fim de cada nível agora há links diretos para os testes dos módulos. Antes só aparecia o aviso de nível bloqueado."]],
    ["0.15.0 · 15/12/2026",["Sincronização opcional com o Google, na página Privacidade: salve e restaure seu progresso numa pasta privada do app no seu Drive. Nada é enviado sem o seu clique e o login não é guardado."]],
    ["0.14.0 · 15/12/2026",["Animações nas aulas: cada módulo ganha \"Veja em movimento\", com cenas que você avança, volta ou reproduz. A reprodução nunca começa sozinha e o texto está sempre visível.","Dica de primeiros passos na página inicial, que some depois do \"Entendi\"."]],
    ["0.13.0 · 15/12/2026",["Simulado completo em cada trilha: cerca de 40 questões de todos os módulos, com relógio. É livre e não trava nem libera nada.","Desafio do dia: 5 questões por trilha, as mesmas o dia todo, com sequência de dias e pontos de experiência. Os erros vão para o caderno.","Guias \"do sintoma à solução\": 15 situações do trabalho ligadas ao conteúdo e ao laboratório certos."]],
    ["0.12.0 · 15/12/2026",["Laboratórios: 14 exercícios para praticar com seus próprios números e textos (partição, valor limite, tabela de decisão, cobertura, estimativa, risco, tokens, prompt, BDD, TDD e mais).","Tudo roda no seu navegador, sem enviar nada a lugar nenhum. Concluir um laboratório fica marcado com ✔."]],
    ["0.11.0 · 15/12/2026",["Trilha CTAL-ATT completa: 6 módulos sobre teste técnico no ágil (requisitos, TDD, BDD, ATDD, teste exploratório, qualidade do código, automação, integração e entrega contínuas e virtualização de serviço), com 90 questões originais."]],
    ["0.10.0 · 15/12/2026",["Trilha CT-GenAI completa: 11 módulos sobre IA generativa em testes (conceitos, prompts, riscos, infraestrutura com LLM e adoção), com 165 questões originais.","Ela abre depois de concluir as trilhas anteriores, na ordem do curso."]],
    ["0.9.0 · 15/12/2026",["Backup do seu progresso em arquivo: baixe, guarde e restaure em outro computador. O arquivo é validado inteiro antes de qualquer gravação.","Botão para apagar seus dados, com confirmação em dois cliques."]],
    ["0.8.0 · 15/12/2026",["Progresso com XP e faixas, da branca à preta: provas aprovadas e revisões do caderno rendem pontos.","Certificado de conclusão imprimível quando você termina uma trilha. Ele não é a certificação oficial."]],
    ["0.7.0 · 15/12/2026",["Caderno de erros: as questões que você erra nas provas voltam para revisão depois de 1, 3 e 7 dias. Acertar três vezes seguidas domina a questão."]],
    ["0.6.0 · 15/12/2026",["Conteúdo completo do CTFL 4.0: teste estático, técnicas de teste (partição de equivalência, valor limite, tabela de decisão, transição de estado, caixa-branca, experiência e colaboração), gerenciamento, risco, defeitos e ferramentas.","Agora são 16 módulos e 240 questões originais, cada uma com explicação de todas as alternativas."]],
    ["0.4.0 · 15/12/2026",["Primeiro conteúdo do CTFL 4.0: mapa da certificação e os módulos de fundamentos e de ciclo de vida, com analogias, casos e 75 questões originais com explicação de cada alternativa.","A trilha só conclui quando todos os módulos previstos estiverem disponíveis."]],
    ["0.3.0 · 15/12/2026",["Motor de avaliação: provas por módulo, de 3, de 6, da metade e final, com sorteio justo, cronômetro com tempo estendido, nove formatos de questão, correção com o porquê de cada alternativa e links para revisar o conteúdo."]],
    ["0.2.0 · 15/12/2026",["Motor de trilha e aula: níveis e módulos por trilha, molde de aula validado, previsão de leitura, páginas de trilha e de nível com bloqueio por endereço e botão \"Concluí a leitura\"."]],
    ["0.1.0 · 15/12/2026",["Primeira versão da base do treinamento: catálogo das quatro trilhas (CTFL, CTFL-AcT, CTAL-ATT e CT-GenAI) em ordem obrigatória.","Cinco temas, cabeçalho e rodapé em todas as páginas, funcionamento offline por dois cliques em index.html.","Armazenamento do progresso por trilha, só no navegador."]]
  ];
﻿
  function montar(doc, win, store, atualizar) {
    var painel = doc.getElementById('central-dados');
    var local = doc.getElementById('dados'), remoto = doc.getElementById('nuvem');
    var conta = sessao.obter(win, store);
    function el(tag, classe, partes) {
      return D.el(doc, tag, { class: classe || null }, typeof partes === 'string' ? [partes] : partes);
    }
    function cabeca(icone, titulo, nota, extra) {
      var marca = QA && QA.icones ? QA.icones.criar(doc, icone, 21) : null;
      return el('div', 'entre central-topo', [el('div', 'linha', [
        el('span', 'central-icone', [marca]), el('div', '', [el('h2', '', titulo), el('span', 'suave', nota)])
      ]), extra]);
    }
    var modo = el('span', 'chip');
    var aviso = el('p', 'central-aviso');
    function atualizarLocal(estado) {
      var memoria = store.emMemoria();
      modo.setAttribute('class', 'chip ' + (estado.conectado ? 'verde' : 'ambar'));
      modo.textContent = estado.conectado ? 'Google conectado' : (memoria ? 'Somente nesta aba' : 'Modo local · Salvo neste navegador');
      aviso.textContent = (memoria ? 'O armazenamento está indisponível. Seu progresso pode ser perdido ao fechar a aba. Baixe um backup.' :
        'Notas, XP, tema e nome ficam neste navegador, no armazenamento local, com o prefixo qa.v1.') +
        ' Sem cookies do treinamento ou anúncios. O envio ao Drive é opcional.';
    }
    function mudou() {
      atualizarLocal(conta.ler());
      if (atualizar) { atualizar(); }
    }
    if (painel) {
      var noticias = el('section', 'bento central-historico', [
        cabeca('megaphone', 'Novidades', 'Notas de lançamento', el('span', 'chip verde mono', 'v' + versao.numero))
      ]);
      var historico = noticias;
      HISTORICO.forEach(function (v, i) {
        var bloco = el('div', 'central-versao', [
          el('h3', '', 'Versão ' + v[0]), el('ul', '', v[1].map(function (item) { return el('li', '', item); }))
        ]);
        if (i === 3) {
          var mais = el('details', 'central-anteriores', [el('summary', '', 'Versões anteriores')]);
          historico.appendChild(mais);
          historico = mais;
        }
        historico.appendChild(bloco);
      });
      local = D.el(doc, 'div', { id: 'dados' });
      remoto = D.el(doc, 'div', { id: 'nuvem' });
      var privacidade = el('section', 'bento central-privacidade', [
        cabeca('shield-check', 'Privacidade e dados', 'Gestão de dados'),
        aviso,
        el('h3', '', 'Backup do usuário'),
        el('p', '', 'Guarde uma cópia do progresso para restaurar em outro dispositivo. A restauração mantém o dado mais recente de cada item.'),
        local,
        el('h3', '', 'Sincronizar com o Google (opcional)'),
        el('p', '', 'Use a pasta privada do app no seu Google Drive. O treinamento não lê outros arquivos. O login dura somente nesta sessão.'),
        remoto,
        el('h3', '', 'Como apagar'),
        el('p', '', 'Limpe os dados deste site no navegador ou use “Apagar meus dados” e confirme. Isso não apaga as cópias já salvas em arquivos ou no Drive.')
      ]);
      painel.appendChild(el('div', 'bento entre central-banner', [
        el('div', '', [el('h1', 'mono', 'Novidades e privacidade · Configurações e backup'), el('span', 'suave', 'QA Lab  /  Central de dados')]),
        el('div', 'linha', [modo, el('span', 'chip mono', 'v' + versao.numero)])
      ]));
      painel.appendChild(el('div', 'grade central-grade', [noticias, privacidade]));
      var noticiasAtivas = doc.body.getAttribute('data-pagina') === 'novidades';
      var secao = noticiasAtivas ? noticias : privacidade;
      secao.setAttribute('tabindex', '-1');
      if (secao.focus) { secao.focus({ preventScroll: true }); }
      nuvem.observar(win, conta, atualizarLocal);
    }
    var arquivo = local && dados.montar(doc, win, local, store, null, mudou);
    var drive = remoto && nuvem.montar(doc, win, remoto, store, { atualizar: doc.getElementById('conta') ? null : mudou });
    return { arquivo: arquivo, drive: drive };
  }

  var api = { montar: montar };
  if (node) { module.exports = api; } else { QA.centralUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);

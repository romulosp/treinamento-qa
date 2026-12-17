(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var QA = node ? null : (g.QA = g.QA || {});

  // Guias "do sintoma à solução": o que você está vendo no trabalho → onde estudar e praticar.
  // nivel: nível da trilha com a explicação; lab: laboratório para praticar (opcional).
  var GUIAS = [
    { id: 'bug-em-faixa', trilha: 'ctfl', nivel: 4, lab: 'valor-limite', sintoma: 'Os defeitos aparecem sempre nas bordas de uma faixa de valores.',
      causa: 'Os testes cobrem o meio da faixa e esquecem os limites, onde as comparações costumam errar por um.', solucao: 'Use a análise de valor limite, com dois ou três valores em cada borda.' },
    { id: 'testes-demais', trilha: 'ctfl', nivel: 4, lab: 'particao', sintoma: 'Há centenas de testes, mas muitos parecem repetir a mesma coisa.',
      causa: 'Sem agrupar entradas equivalentes, cada valor vira um caso novo.', solucao: 'Divida as entradas em partições de equivalência e teste um valor de cada.' },
    { id: 'regras-combinadas', trilha: 'ctfl', nivel: 4, lab: 'tabela-decisao', sintoma: 'O resultado muda conforme várias condições combinadas e ninguém sabe se todas foram testadas.',
      causa: 'As combinações crescem rápido e ficam só na cabeça de quem testa.', solucao: 'Monte uma tabela de decisão e reduza as regras que não mudam o resultado.' },
    { id: 'defeito-no-fim', trilha: 'ctfl', nivel: 3, sintoma: 'Os defeitos de requisito só aparecem quando o código já está pronto.',
      causa: 'Ninguém revisou os artefatos antes de implementar.', solucao: 'Faça revisões e análise estática cedo, com papéis claros.' },
    { id: 'prazo-estourado', trilha: 'ctfl', nivel: 5, lab: 'estimativa', sintoma: 'As estimativas de teste sempre estouram.',
      causa: 'Uma única estimativa ignora a incerteza.', solucao: 'Use a estimativa de três pontos e registre as premissas.' },
    { id: 'o-que-testar-primeiro', trilha: 'ctfl', nivel: 5, lab: 'risco', sintoma: 'Falta tempo e ninguém sabe o que testar primeiro.',
      causa: 'Todos os itens foram tratados como se tivessem o mesmo peso.', solucao: 'Priorize por risco: probabilidade vezes impacto.' },
    { id: 'automacao-lenta', trilha: 'ctfl', nivel: 6, sintoma: 'A automação dá mais trabalho do que a execução manual.',
      causa: 'Automatizou-se o que muda toda semana, ou sem manutenção planejada.', solucao: 'Escolha o que é estável e repetitivo, e conte o custo de manter os scripts.' },
    { id: 'criterio-vago', trilha: 'act', nivel: 2, sintoma: 'Cada pessoa entende o critério de aceite de um jeito e a entrega é recusada.',
      causa: 'O critério não é mensurável, ou descreve a solução técnica em vez do resultado esperado.', solucao: 'Reescreva como afirmação verdadeira ou falsa e converta em Dado, Quando e Então.' },
    { id: 'fluxo-com-regras', trilha: 'act', nivel: 3, sintoma: 'O fluxo de negócio tem muitas decisões e ninguém sabe se todos os caminhos foram testados.',
      causa: 'Falta um modelo comum que mostre caminhos e regras.', solucao: 'Modele em BPMN e DMN e escolha um critério de cobertura para derivar os testes.' },
    { id: 'lento-na-abertura', trilha: 'act', nivel: 4, sintoma: 'O sistema passou nos testes funcionais, mas travou no dia de maior uso.',
      causa: 'Os critérios de aceite não incluíam performance sob carga real.', solucao: 'Defina critérios sob as perspectivas de usuário, negócio e técnica e faça teste de carga.' },
    { id: 'prompt-vago', trilha: 'genai', nivel: 2, lab: 'estrutura-prompt', sintoma: 'O assistente de IA devolve respostas genéricas para casos de teste.',
      causa: 'O prompt não traz função, contexto, restrições nem formato.', solucao: 'Estruture o prompt em componentes e refine por iterações.' },
    { id: 'resposta-inventada', trilha: 'genai', nivel: 3, sintoma: 'A IA citou um requisito que não existe.',
      causa: 'Alucinação: o modelo gera texto plausível, não verdade garantida.', solucao: 'Revise tudo com um humano e peça apoio nos documentos reais, por exemplo com RAG.' },
    { id: 'texto-nao-cabe', trilha: 'genai', nivel: 1, lab: 'tokens', sintoma: 'A IA ignora o começo de um documento longo.',
      causa: 'O texto passou da janela de contexto.', solucao: 'Estime os tokens, divida ou resuma o material.' },
    { id: 'dados-sensiveis', trilha: 'genai', nivel: 3, sintoma: 'A equipe quer colar dados de clientes no chat de IA.',
      causa: 'Falta regra de privacidade e de uso aprovado de ferramentas.', solucao: 'Anonimize, use ferramentas autorizadas e combine regras de uso.' },
    { id: 'requisito-ambiguo', trilha: 'att', nivel: 1, sintoma: 'Cada pessoa entende a história de usuário de um jeito.',
      causa: 'Os critérios de aceite estão vagos.', solucao: 'Refine os critérios com exemplos e escreva cenários no formato Dado, Quando, Então.' },
    { id: 'cenario-tecnico', trilha: 'att', nivel: 2, lab: 'cenario-bdd', sintoma: 'Os cenários BDD parecem roteiro de cliques.',
      causa: 'Os passos descrevem a tela, não o comportamento.', solucao: 'Reescreva em terceira pessoa, com ação semântica e resultado específico.' },
    { id: 'tdd-pulado', trilha: 'att', nivel: 2, lab: 'ciclo-tdd', sintoma: 'Os testes unitários são escritos depois e nunca falham.',
      causa: 'O ciclo vermelho, verde, refatorar não foi seguido.', solucao: 'Escreva o teste primeiro, veja falhar, faça passar e só então refatore.' },
    { id: 'pipeline-lento', trilha: 'att', nivel: 5, sintoma: 'O pipeline demora e o time deixa de olhar o resultado.',
      causa: 'Testes lentos e instáveis rodam todos no mesmo estágio, e dependências externas atrasam.', solucao: 'Separe estágios rápidos dos lentos e use virtualização de serviço para dependências.' }
  ];

  var api = { GUIAS: GUIAS };
  if (node) { module.exports = api; } else { QA.guias = api; }
})(typeof window !== 'undefined' ? window : globalThis);

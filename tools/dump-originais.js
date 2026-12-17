'use strict';
// Gera um JSON com as questões originais do CTFL (usado pelo importador para evitar duplicatas e inferir objetivos).
const fs = require('fs');
const path = require('path');
const base = path.join(__dirname, '..', 'js', 'conteudo', 'ctfl');
require(path.join(base, 'estrutura'));
const saida = [];
for (let i = 1; i <= 15; i++) {
  const m = 'm' + String(i).padStart(2, '0');
  require(path.join(base, 'aula-' + m));
  require(path.join(base, 'banco-' + m)).banco.forEach((q) => {
    saida.push({ id: q.id, modulo: m, objetivo: q.objetivo, enunciado: q.enunciado, alternativas: (q.alternativas || []).map((a) => a.texto) });
  });
}
fs.writeFileSync(process.argv[2], JSON.stringify(saida));
console.log(saida.length + ' questões originais');

'use strict';
// Roda a suíte com cobertura e falha se algum arquivo de js/ ficar abaixo do mínimo.
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const MINIMO = 80;
const META = 90;
const raiz = path.join(__dirname, '..');
const r = spawnSync(process.execPath, ['--test', '--experimental-test-coverage',
  '--test-coverage-include=js/**/*.js', 'tests/*.test.js'], { cwd: raiz, encoding: 'utf8' });
process.stdout.write(r.stdout || '');
process.stderr.write(r.stderr || '');
if (r.status !== 0) { process.exit(r.status || 1); }

const linhas = (r.stdout || '').split('\n');
const abaixo = []; const naMeta = [];
let vistos = 0;
linhas.forEach((l) => {
  const m = l.match(/^\D*\s*([\w./-]+\.js)\s*\|\s*([\d.]+)\s*\|/);
  if (!m) { return; }
  vistos++;
  const pct = parseFloat(m[2]);
  if (pct < MINIMO) { abaixo.push(`${m[1]} ${pct}%`); } else if (pct < META) { naMeta.push(`${m[1]} ${pct}%`); }
});
if (!vistos) { console.error('Relatório de cobertura não encontrado.'); process.exit(1); }
if (naMeta.length) { console.log('\nAbaixo da meta de ' + META + '% (acima do mínimo):\n  ' + naMeta.join('\n  ')); }
if (abaixo.length) {
  console.error('\nFALHA: abaixo do mínimo de ' + MINIMO + '% por arquivo:\n  ' + abaixo.join('\n  '));
  process.exit(1);
}
console.log('\nCobertura: ' + vistos + ' arquivos de js/, todos com pelo menos ' + MINIMO + '%.');

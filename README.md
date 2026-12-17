# Treinamento de Certificação em Qualidade de Software

Preparatório não oficial para as certificações BSTQB/ISTQB CTFL, CTFL-AcT, CTAL-ATT e CT-GenAI. Site estático (HTML, CSS e JavaScript puro) que abre com dois cliques em `index.html`, sem servidor, internet, instalação ou build. O mesmo pacote é publicado no GitHub Pages.

## Estado

Versão 0.1.0: base do produto (Change C01). Catálogo das quatro trilhas em ordem obrigatória (CTFL, CTFL-AcT, CTAL-ATT, CT-GenAI), cinco temas, cabeçalho e rodapé, armazenamento do progresso por trilha. As aulas e as provas chegam nas próximas Changes.

## Como abrir

- Offline: dois cliques em `apps/treinamento-ctfl/index.html` (Chrome, Edge ou Firefox).
- Online: GitHub Pages deste repositório.

## Testes

Precisa só do Node.js 22 ou mais novo, sem `npm install`:

- Windows: `run-tests.cmd`
- Linux e macOS: `./run-tests.sh`

A suíte falha se algum arquivo de `js/` ficar abaixo de 80% de cobertura de linhas.

## Regras de construção

Scripts clássicos em ordem (sem `import`, `fetch` ou módulos), padrão UMD, arquivos de até 300 linhas, sorteio com semente, dados só no navegador por um único módulo (prefixo `qa.v1.`), textos sempre por `textContent`. Essas regras são conferidas por testes.

## Processo

O projeto segue o framework SpecFlow: as Changes ficam em `specs/changes/`.

## Licença

Software livre sob a Licença MIT (`LICENSE.txt`). O conteúdo das aulas é escrito com palavras próprias; os syllabi e apostilas de referência são de seus autores e não fazem parte do repositório.

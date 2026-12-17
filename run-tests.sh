#!/bin/sh
# Roda todos os testes sem instalar nada (precisa do Node.js 20 ou mais novo).
cd "$(dirname "$0")" && node tests/rodar.js

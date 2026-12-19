@echo off
rem Roda todos os testes sem instalar nada (precisa do Node.js 20 ou mais novo).
node "%~dp0tests\rodar.js"
exit /b %errorlevel%

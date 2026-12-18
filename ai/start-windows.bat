@echo off
title WEBAHMET AI
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 20 veya ustunu kurmalisin: https://nodejs.org/
  pause
  exit /b 1
)
where ollama >nul 2>nul
if errorlevel 1 (
  echo Ollama kurulu degil. https://ollama.com/download adresinden kur.
  pause
  exit /b 1
)
echo WEBAHMET AI modeli kontrol ediliyor...
ollama pull llama3.2:3b
echo.
echo Asistan baslatiliyor...
npm start
pause
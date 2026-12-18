@echo off
title NOVA - Gemini Sesli Asistan
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 20 veya ustunu kurmalisin: https://nodejs.org/
  pause
  exit /b 1
)
if "%GEMINI_API_KEY%"=="" (
  echo UYARI: GEMINI_API_KEY ortam degiskeni tanimli degil.
  echo NOVA sunucusu acilacak ancak Gemini yanit veremeyecek.
  echo Anahtari Windows kullanici ortam degiskenlerine ekleyip bu pencereyi yeniden ac.
  echo.
)
echo NOVA sunucusu baslatiliyor...
npm start
pause

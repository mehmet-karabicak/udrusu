@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo udrusu requires Node.js 24 or newer.
 pause
 exit /b 1
)
echo Open http://127.0.0.1:3417 in your browser.
echo Keep this window open while studying. Press Ctrl+C to stop the local server.
node local.mjs
if errorlevel 1 pause

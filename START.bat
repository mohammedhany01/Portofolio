@echo off
title Zerox Portfolio
cd /d "%~dp0"

if not exist node_modules (
  echo Installing dependencies, one minute...
  call npm install
)

echo Starting the site...
start "" http://localhost:5173
call npm run dev
pause

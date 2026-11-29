@echo off
setlocal

rem Switch to the folder where this script lives (so it works when double-clicked from anywhere)
cd /d "%~dp0"

rem VuePress 1.x needs the OpenSSL legacy provider on Node 17+
set NODE_OPTIONS=--openssl-legacy-provider

rem Install dependencies on first run
if not exist "node_modules" (
    echo [setup] node_modules not found, installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [error] npm install failed. See the messages above.
        pause
        exit /b 1
    )
)

echo [start] Starting VuePress dev server at http://localhost:8080/ ...
npx vuepress dev .

pause

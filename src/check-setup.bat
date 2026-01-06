@echo off
REM Bedrock Bank - Setup Verification Script (Windows)
REM This script checks if everything is properly configured

echo =========================================
echo   Bedrock Bank - Setup Verification
echo =========================================
echo.

set ALL_GOOD=1

REM Check Node.js
echo Checking Node.js...
where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    node --version
    echo ✓ Node.js is installed
) else (
    echo X Node.js not found
    set ALL_GOOD=0
)
echo.

REM Check npm
echo Checking npm...
where npm >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    npm --version
    echo ✓ npm is installed
) else (
    echo X npm not found
    set ALL_GOOD=0
)
echo.

REM Check .env file
echo Checking .env file...
if exist .env (
    echo ✓ .env file exists
) else (
    echo Warning: .env file not found
    if exist env (
        echo   Template 'env' file is available
        echo   Run 'setup.bat' to create .env file
    )
)
echo.

REM Check node_modules
echo Checking dependencies...
if exist node_modules (
    echo ✓ node_modules folder exists
    
    if exist node_modules\react (
        echo ✓ React installed
    ) else (
        echo Warning: React not found in node_modules
    )
    
    if exist node_modules\react-router-dom (
        echo ✓ React Router installed
    ) else (
        echo Warning: React Router not found in node_modules
    )
) else (
    echo X node_modules not found
    echo   Run 'setup.bat' or 'npm install' to install dependencies
    set ALL_GOOD=0
)
echo.

REM Check package.json
echo Checking package.json...
if exist package.json (
    echo ✓ package.json exists
) else (
    echo X package.json not found
    set ALL_GOOD=0
)
echo.

REM Check main application files
echo Checking application files...
set MISSING=0

if not exist App.tsx (
    echo Warning: App.tsx not found
    set MISSING=1
)

if not exist components (
    echo Warning: components folder not found
    set MISSING=1
)

if not exist services\mockApi.ts (
    echo Warning: services\mockApi.ts not found
    set MISSING=1
)

if %MISSING% EQU 0 (
    echo ✓ All core application files present
)
echo.

REM Check scripts
echo Checking setup scripts...
if exist setup.bat (
    echo ✓ setup.bat exists
) else (
    echo Warning: setup.bat not found
)

if exist dev.bat (
    echo ✓ dev.bat exists
) else (
    echo Warning: dev.bat not found
)
echo.

REM Final summary
echo =========================================
if %ALL_GOOD% EQU 1 (
    echo ✓ Setup verification PASSED
    echo =========================================
    echo.
    echo You're all set! Next steps:
    echo   1. Run 'dev.bat' to start development server
    echo   2. Open http://localhost:3000 in your browser
    echo   3. Login with demo credentials:
    echo      - Customer: customer / password123
    echo      - Banker:   banker / password123
    echo      - Admin:    admin / password123
) else (
    echo Warning: Setup verification found issues
    echo =========================================
    echo.
    echo Please fix the issues above, then:
    echo   1. Run 'setup.bat' to complete setup
    echo   2. Run 'check-setup.bat' again to verify
)
echo.

pause

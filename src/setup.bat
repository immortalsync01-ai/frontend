@echo off
REM Bedrock Bank - Project Setup Script (Windows)
REM This script sets up the development environment

echo =========================================
echo   Bedrock Bank - Project Setup
echo =========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed. Please install Node.js v16 or higher first.
    echo   Download from: https://nodejs.org/
    pause
    exit /b 1
)

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✓ Node.js is installed
echo ✓ npm is installed
echo.

REM Create .env file if it doesn't exist
if not exist .env (
    echo Creating .env file from env template...
    copy env .env >nul
    echo ✓ .env file created successfully
) else (
    echo .env file already exists, skipping...
)
echo.

REM Install dependencies
echo Installing project dependencies...
echo This may take a few minutes...
echo.
call npm install

if %ERRORLEVEL% EQU 0 (
    echo.
    echo =========================================
    echo   ✓ Setup Complete!
    echo =========================================
    echo.
    echo Next steps:
    echo   1. Review and update .env file if needed
    echo   2. Run 'npm start' or 'dev.bat' to start the development server
    echo.
    echo Demo Credentials:
    echo   Customer: customer / password123
    echo   Banker:   banker / password123
    echo   Admin:    admin / password123
    echo.
) else (
    echo.
    echo X Setup failed. Please check the error messages above.
    pause
    exit /b 1
)

pause

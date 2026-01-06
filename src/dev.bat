@echo off
REM Bedrock Bank - Development Server Script (Windows)
REM This script starts the React development server

echo =========================================
echo   Bedrock Bank - Development Server
echo =========================================
echo.

REM Check if .env file exists
if not exist .env (
    echo Warning: .env file not found
    echo Creating .env from template...
    copy env .env >nul
    echo ✓ .env file created
    echo.
)

REM Check if node_modules exists
if not exist node_modules (
    echo Warning: node_modules not found
    echo Please run 'setup.bat' first to install dependencies
    echo.
    set /p INSTALL="Do you want to install dependencies now? (y/n): "
    if /i "%INSTALL%"=="y" (
        call setup.bat
    ) else (
        echo X Cannot start dev server without dependencies
        pause
        exit /b 1
    )
)

echo Starting Bedrock Bank development server...
echo.
echo Server will be available at: http://localhost:3000
echo.
echo Demo Credentials:
echo   Customer: customer / password123
echo   Banker:   banker / password123
echo   Admin:    admin / password123
echo.
echo Press Ctrl+C to stop the server
echo =========================================
echo.

REM Start the development server
call npm start

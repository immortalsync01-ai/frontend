#!/bin/bash

# Bedrock Bank - Development Server Script
# This script starts the React development server

echo "========================================="
echo "  Bedrock Bank - Development Server"
echo "========================================="
echo ""

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  Warning: .env file not found"
    echo "   Creating .env from template..."
    cp env .env
    echo "✅ .env file created"
    echo ""
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "⚠️  Warning: node_modules not found"
    echo "   Please run './setup.sh' first to install dependencies"
    echo ""
    read -p "Do you want to install dependencies now? (y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        ./setup.sh
    else
        echo "❌ Cannot start dev server without dependencies"
        exit 1
    fi
fi

echo "🚀 Starting Bedrock Bank development server..."
echo ""
echo "Server will be available at: http://localhost:3000"
echo ""
echo "Demo Credentials:"
echo "  Customer: customer / password123"
echo "  Banker:   banker / password123"
echo "  Admin:    admin / password123"
echo ""
echo "Press Ctrl+C to stop the server"
echo "========================================="
echo ""

# Start the development server
npm start

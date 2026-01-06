#!/bin/bash

# Bedrock Bank - Project Setup Script
# This script sets up the development environment

echo "========================================="
echo "  Bedrock Bank - Project Setup"
echo "========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js (v16 or higher) first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null
then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from env template..."
    cp env .env
    echo "✅ .env file created successfully"
else
    echo "ℹ️  .env file already exists, skipping..."
fi
echo ""

# Install dependencies
echo "📦 Installing project dependencies..."
echo "   This may take a few minutes..."
echo ""
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================="
    echo "  ✅ Setup Complete!"
    echo "========================================="
    echo ""
    echo "Next steps:"
    echo "  1. Review and update .env file if needed"
    echo "  2. Run 'npm start' or './dev.sh' to start the development server"
    echo ""
    echo "Demo Credentials:"
    echo "  Customer: customer / password123"
    echo "  Banker:   banker / password123"
    echo "  Admin:    admin / password123"
    echo ""
else
    echo ""
    echo "❌ Setup failed. Please check the error messages above."
    exit 1
fi

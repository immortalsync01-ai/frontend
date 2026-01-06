#!/bin/bash

# Bedrock Bank - Setup Verification Script
# This script checks if everything is properly configured

echo "========================================="
echo "  Bedrock Bank - Setup Verification"
echo "========================================="
echo ""

ALL_GOOD=true

# Check Node.js
echo "Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js installed: $NODE_VERSION"
    
    # Check if version is 16 or higher
    MAJOR_VERSION=$(echo $NODE_VERSION | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$MAJOR_VERSION" -lt 16 ]; then
        echo "⚠️  Warning: Node.js v16 or higher recommended (current: $NODE_VERSION)"
    fi
else
    echo "❌ Node.js not found"
    ALL_GOOD=false
fi
echo ""

# Check npm
echo "Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm installed: v$NPM_VERSION"
else
    echo "❌ npm not found"
    ALL_GOOD=false
fi
echo ""

# Check .env file
echo "Checking .env file..."
if [ -f .env ]; then
    echo "✅ .env file exists"
else
    echo "⚠️  .env file not found"
    if [ -f env ]; then
        echo "   Template 'env' file is available"
        echo "   Run './setup.sh' to create .env file"
    fi
fi
echo ""

# Check node_modules
echo "Checking dependencies..."
if [ -d node_modules ]; then
    echo "✅ node_modules folder exists"
    
    # Check key dependencies
    if [ -d node_modules/react ]; then
        echo "✅ React installed"
    else
        echo "⚠️  React not found in node_modules"
    fi
    
    if [ -d node_modules/react-router-dom ]; then
        echo "✅ React Router installed"
    else
        echo "⚠️  React Router not found in node_modules"
    fi
else
    echo "❌ node_modules not found"
    echo "   Run './setup.sh' or 'npm install' to install dependencies"
    ALL_GOOD=false
fi
echo ""

# Check package.json
echo "Checking package.json..."
if [ -f package.json ]; then
    echo "✅ package.json exists"
else
    echo "❌ package.json not found"
    ALL_GOOD=false
fi
echo ""

# Check main application files
echo "Checking application files..."
MISSING_FILES=()

if [ ! -f App.tsx ]; then
    MISSING_FILES+=("App.tsx")
fi

if [ ! -d components ]; then
    MISSING_FILES+=("components/")
fi

if [ ! -f services/mockApi.ts ]; then
    MISSING_FILES+=("services/mockApi.ts")
fi

if [ ${#MISSING_FILES[@]} -eq 0 ]; then
    echo "✅ All core application files present"
else
    echo "⚠️  Missing files:"
    for file in "${MISSING_FILES[@]}"; do
        echo "   - $file"
    done
fi
echo ""

# Check scripts
echo "Checking setup scripts..."
if [ -f setup.sh ]; then
    if [ -x setup.sh ]; then
        echo "✅ setup.sh is executable"
    else
        echo "⚠️  setup.sh exists but not executable"
        echo "   Run: chmod +x setup.sh"
    fi
else
    echo "⚠️  setup.sh not found"
fi

if [ -f dev.sh ]; then
    if [ -x dev.sh ]; then
        echo "✅ dev.sh is executable"
    else
        echo "⚠️  dev.sh exists but not executable"
        echo "   Run: chmod +x dev.sh"
    fi
else
    echo "⚠️  dev.sh not found"
fi
echo ""

# Final summary
echo "========================================="
if [ "$ALL_GOOD" = true ]; then
    echo "✅ Setup verification PASSED"
    echo "========================================="
    echo ""
    echo "You're all set! Next steps:"
    echo "  1. Run './dev.sh' to start development server"
    echo "  2. Open http://localhost:3000 in your browser"
    echo "  3. Login with demo credentials:"
    echo "     - Customer: customer / password123"
    echo "     - Banker:   banker / password123"
    echo "     - Admin:    admin / password123"
else
    echo "⚠️  Setup verification found issues"
    echo "========================================="
    echo ""
    echo "Please fix the issues above, then:"
    echo "  1. Run './setup.sh' to complete setup"
    echo "  2. Run './check-setup.sh' again to verify"
fi
echo ""

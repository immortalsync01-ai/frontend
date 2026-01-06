# Bedrock Bank - Command Reference

Quick reference for all available commands and scripts.

## 🎯 Quick Commands

### First Time Setup
```bash
# Linux/Mac
chmod +x setup.sh dev.sh
./setup.sh

# Windows
setup.bat
```

### Start Development Server
```bash
# Linux/Mac
./dev.sh

# Windows
dev.bat

# Or use npm directly
npm start
```

## 📦 NPM Commands

### Installation & Setup
```bash
# Install all dependencies
npm install

# Install specific package
npm install package-name

# Update dependencies
npm update
```

### Development
```bash
# Start dev server (default port 3000)
npm start

# Start on custom port
PORT=3001 npm start                    # Linux/Mac
set PORT=3001 && npm start             # Windows
```

### Build & Production
```bash
# Create production build
npm run build

# Test production build locally
npx serve -s build
```

### Testing
```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Maintenance
```bash
# Check for outdated packages
npm outdated

# Audit for security vulnerabilities
npm audit

# Fix security issues
npm audit fix

# Clear npm cache
npm cache clean --force

# Reinstall all dependencies
rm -rf node_modules package-lock.json
npm install
```

## 🔧 Development Workflow

### Daily Development
```bash
# 1. Pull latest changes (if using git)
git pull

# 2. Install any new dependencies
npm install

# 3. Start dev server
./dev.sh        # or npm start

# 4. Access application
# Open http://localhost:3000
```

### Making Changes
```bash
# 1. Create feature branch (if using git)
git checkout -b feature/your-feature

# 2. Make changes and test locally
npm start

# 3. Build to check for errors
npm run build

# 4. Commit changes
git add .
git commit -m "Description of changes"
```

## 🌍 Environment Management

### Create Environment Files
```bash
# Development
cp env .env

# Production (create manually with production values)
cp env .env.production
```

### Switch Environments
```bash
# Development
cp .env.development .env
npm start

# Production
cp .env.production .env
npm run build
```

## 🔍 Debugging

### Check Versions
```bash
node --version
npm --version
npx --version
```

### Clear Everything and Restart
```bash
# 1. Stop dev server (Ctrl+C)

# 2. Clear dependencies
rm -rf node_modules package-lock.json

# 3. Clear npm cache
npm cache clean --force

# 4. Reinstall
npm install

# 5. Restart
npm start
```

### View Package Info
```bash
# View installed packages
npm list --depth=0

# View specific package info
npm info package-name

# Check package version
npm list package-name
```

## 🐛 Common Issues & Solutions

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000              # Linux/Mac
netstat -ano | findstr :3000   # Windows

# Kill process
kill -9 <PID>              # Linux/Mac
taskkill /PID <PID> /F     # Windows

# Or use different port
PORT=3001 npm start
```

### Module Not Found
```bash
# Reinstall dependencies
npm install

# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules
npm install
```

### Build Fails
```bash
# Clear build folder
rm -rf build

# Clear cache
npm cache clean --force

# Rebuild
npm run build
```

## 📝 Git Commands (Optional)

### Setup Repository
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <repository-url>
git push -u origin main
```

### Daily Git Workflow
```bash
# Pull latest changes
git pull

# Check status
git status

# Stage changes
git add .

# Commit changes
git commit -m "Your message"

# Push changes
git push
```

## 🚀 Deployment Commands

### Build for Production
```bash
# Create optimized build
npm run build

# Test production build locally
npx serve -s build -l 3000
```

### Deploy to Hosting
```bash
# Example: Deploy to Netlify
netlify deploy --prod

# Example: Deploy to Vercel
vercel --prod

# Example: Deploy to GitHub Pages
npm run build
# Then upload build folder
```

## 🔐 Security Commands

### Audit Dependencies
```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities automatically
npm audit fix

# Force fix (may break compatibility)
npm audit fix --force
```

### Update Dependencies
```bash
# Update to latest compatible versions
npm update

# Update specific package
npm update package-name

# Check for outdated packages
npm outdated
```

## 📊 Performance & Analysis

### Analyze Bundle Size
```bash
# Install analyzer
npm install --save-dev source-map-explorer

# Build and analyze
npm run build
npx source-map-explorer 'build/static/js/*.js'
```

### Check Performance
```bash
# Run Lighthouse audit (in Chrome DevTools)
# Or use CLI
npm install -g lighthouse
lighthouse http://localhost:3000
```

## 💡 Useful Aliases (Optional)

Add to `.bashrc` or `.zshrc` (Linux/Mac):
```bash
alias bb-setup='./setup.sh'
alias bb-dev='./dev.sh'
alias bb-build='npm run build'
alias bb-clean='rm -rf node_modules package-lock.json && npm install'
```

Add to PowerShell profile (Windows):
```powershell
function bb-setup { .\setup.bat }
function bb-dev { .\dev.bat }
function bb-build { npm run build }
```

---

**Quick Start**: Run `./setup.sh` (or `setup.bat`), then `./dev.sh` (or `dev.bat`)

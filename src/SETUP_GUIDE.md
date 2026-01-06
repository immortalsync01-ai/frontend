# Bedrock Bank - Setup Guide

Complete guide to set up and run the Bedrock Bank Management System.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional, for version control)

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

#### For Linux/Mac:
```bash
# Make scripts executable
chmod +x setup.sh dev.sh

# Run setup
./setup.sh

# Start development server
./dev.sh
```

#### For Windows:
```cmd
# Run setup
setup.bat

# Start development server
dev.bat
```

### Option 2: Manual Setup

```bash
# 1. Create .env file
cp env .env

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

## 📁 Project Structure

```
bedrock-bank/
├── components/          # React components
│   ├── admin/          # Admin dashboard components
│   ├── auth/           # Authentication components
│   ├── banker/         # Banker dashboard components
│   ├── common/         # Shared components (Header, etc.)
│   ├── customer/       # Customer dashboard components
│   └── ui/             # Reusable UI components
├── contexts/           # React context providers
├── services/           # API services (currently mock)
├── styles/             # Global CSS styles
├── env                 # Environment template
├── .env.example        # Example environment file
├── setup.sh            # Linux/Mac setup script
├── setup.bat           # Windows setup script
├── dev.sh              # Linux/Mac dev server script
├── dev.bat             # Windows dev server script
└── package.json        # Project dependencies
```

## ⚙️ Configuration

### Environment Variables

The `.env` file contains all configuration settings. Key variables:

```bash
# Application
REACT_APP_NAME=Bedrock Bank
REACT_APP_ENVIRONMENT=development

# API (for future backend integration)
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_ENABLE_MOCK_API=true

# Bank Settings
REACT_APP_BANK_NAME=Bedrock Bank
REACT_APP_MAX_TRANSFER_AMOUNT=50000
REACT_APP_MIN_ACCOUNT_BALANCE=100
```

### Customization

To customize bank settings:

1. Open `.env` file
2. Modify the values as needed
3. Restart the development server

## 🔑 Demo Credentials

The application comes with three pre-configured demo accounts:

| Role     | Username   | Password     | Access Level |
|----------|------------|--------------|--------------|
| Customer | `customer` | `password123`| View accounts, transfer funds, apply for loans |
| Banker   | `banker`   | `password123`| KYC verification, loan approvals, customer search |
| Admin    | `admin`    | `password123`| System config, branch management, audit logs |

## 🌐 Available Scripts

### `npm start` or `./dev.sh` (Linux/Mac) or `dev.bat` (Windows)
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner in interactive watch mode

## 🏦 Features by Role

### Customer Portal
- ✅ Dashboard with account overview
- ✅ Fund transfer (internal & external)
- ✅ Beneficiary management
- ✅ Loan application and tracking
- ✅ Transaction history

### Banker Portal
- ✅ KYC verification workflow
- ✅ Customer search and management
- ✅ Loan approval system
- ✅ Cash deposit/withdrawal
- ✅ Pending approvals queue

### Admin Portal
- ✅ System-wide statistics and charts
- ✅ Branch management
- ✅ Staff directory
- ✅ Audit logs
- ✅ System configuration

## 🔧 Troubleshooting

### Port 3000 already in use
```bash
# Linux/Mac
PORT=3001 npm start

# Windows
set PORT=3001 && npm start
```

### Dependencies installation fails
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### .env file not loading
- Ensure the file is named `.env` (not `env.txt` or `.env.txt`)
- Restart the development server after changing .env
- Environment variables must start with `REACT_APP_`

## 🔌 Backend Integration

Currently using **mock API services** (`/services/mockApi.ts`). To integrate with a real Spring Boot backend:

1. Update `REACT_APP_API_URL` in `.env` to your backend URL
2. Set `REACT_APP_ENABLE_MOCK_API=false`
3. Ensure backend endpoints match the expected API structure
4. Update authentication to use real JWT tokens

## 🎨 Design System

- **Font Family**: IBM Plex (Serif for headings, Sans for body)
- **Primary Color**: Midnight Blue (#0B1C2D)
- **Accent Color**: Classic Gold (#C9A44C)
- **Background**: Ivory White (#FAF9F6)
- **Text**: Charcoal (#1E1E1E)

## 📦 Dependencies

### Core Dependencies
- `react` & `react-dom` - UI library
- `react-router-dom` - Routing
- `lucide-react` - Icons
- `recharts` - Charts and graphs
- `sonner` - Toast notifications

### Styling
- Tailwind CSS v4
- IBM Plex font family

## 🔐 Security Notes

⚠️ **Important for Production:**

- Change default passwords
- Use environment-specific `.env` files
- Never commit `.env` with real credentials
- Implement proper JWT token handling
- Enable HTTPS in production
- Add rate limiting for API calls
- Implement proper session management

## 📝 License

This project is for demonstration and educational purposes.

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the demo credentials
3. Ensure all prerequisites are installed
4. Check that `.env` file is properly configured

## 🚀 Next Steps

1. ✅ Complete initial setup
2. ✅ Test with demo credentials
3. ✅ Explore all three portal types
4. 🔄 Integrate with Spring Boot backend (if applicable)
5. 🔄 Customize branding and settings
6. 🔄 Deploy to production environment

---

**Bedrock Bank** - Professional Banking Management System

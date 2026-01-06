# 🚀 Bedrock Bank - Quick Start

Get up and running in 2 minutes!

## ⚡ Super Quick Start

### Linux / Mac
```bash
chmod +x setup.sh dev.sh check-setup.sh
./setup.sh
./dev.sh
```

### Windows
```cmd
setup.bat
dev.bat
```

That's it! The app will open at `http://localhost:3000`

## 🔑 Login Credentials

| Role | Username | Password |
|------|----------|----------|
| 👤 Customer | `customer` | `password123` |
| 💼 Banker | `banker` | `password123` |
| 🔧 Admin | `admin` | `password123` |

## 📋 What Each Script Does

### `setup.sh` / `setup.bat` (Run Once)
- Creates `.env` file from template
- Installs all dependencies
- Prepares project for development

### `dev.sh` / `dev.bat` (Daily Use)
- Starts the development server
- Opens app at http://localhost:3000
- Hot-reloads when you make changes

### `check-setup.sh` / `check-setup.bat` (Optional)
- Verifies everything is installed correctly
- Checks for missing files or dependencies
- Helpful for troubleshooting

## 🎯 What to Try First

### As Customer:
1. Login with `customer / password123`
2. View your accounts on the dashboard
3. Try transferring funds
4. Apply for a loan

### As Banker:
1. Login with `banker / password123`
2. View pending KYC approvals
3. Search for customers
4. Approve/reject loan applications

### As Admin:
1. Login with `admin / password123`
2. View system statistics
3. Manage branches
4. Check audit logs

## 🛠️ Common Commands

```bash
# Start development server
npm start               # or ./dev.sh

# Build for production
npm run build

# Run tests
npm test

# Install dependencies
npm install

# Check setup
./check-setup.sh        # Linux/Mac
check-setup.bat         # Windows
```

## ⚙️ Configuration

The `.env` file contains all settings:
- Bank name and branding
- Transaction limits
- Session timeout
- API URLs (for backend integration)

## 🔧 Troubleshooting

### "Port 3000 is already in use"
```bash
# Use a different port
PORT=3001 npm start
```

### "Dependencies missing"
```bash
npm install
```

### "Can't find .env file"
```bash
# Linux/Mac
./setup.sh

# Windows
setup.bat
```

## 📚 More Information

- **Full Setup Guide**: See `SETUP_GUIDE.md`
- **Command Reference**: See `COMMANDS.md`
- **Project README**: See `README.md`

## 🎨 Tech Stack

- ⚛️ React 18
- 🎨 Tailwind CSS v4
- 🧭 React Router v6
- 📊 Recharts
- 🎭 Lucide Icons
- 🔔 Sonner (Toasts)

## 🏗️ Project Structure

```
bedrock-bank/
├── components/
│   ├── admin/          → Admin portal
│   ├── banker/         → Banker portal
│   ├── customer/       → Customer portal
│   ├── auth/           → Login page
│   └── common/         → Shared components
├── services/           → API services (mock)
├── contexts/           → React contexts
└── styles/             → Global CSS
```

## 🔌 Backend Integration

Currently using **mock API**. To connect to real backend:

1. Update `REACT_APP_API_URL` in `.env`
2. Set `REACT_APP_ENABLE_MOCK_API=false`
3. Ensure backend endpoints match API structure

## ✅ Verification Checklist

- [ ] Node.js 16+ installed
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file created
- [ ] Development server running
- [ ] Can access http://localhost:3000
- [ ] Can login with demo credentials

## 🎯 Next Steps

1. ✅ Run setup script
2. ✅ Start development server
3. ✅ Test all three user roles
4. 🔄 Customize `.env` settings
5. 🔄 Integrate with backend (optional)
6. 🔄 Deploy to production

---

**Need Help?** Run `./check-setup.sh` to diagnose issues

**Ready to Deploy?** Run `npm run build` for production bundle

**Happy Banking! 🏦**

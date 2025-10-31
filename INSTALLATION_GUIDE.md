# 📦 Installation Guide - Complete Setup

## Prerequisites (Required Software)

### 1. Node.js (REQUIRED)
- **Version:** 18.0 or higher
- **Download:** https://nodejs.org/
- **Check if installed:**
  ```bash
  node --version
  npm --version
  ```
- ✅ Must have both `node` and `npm` commands working

### 2. Git (Optional but recommended)
- **Download:** https://git-scm.com/
- Needed only if cloning from repository
- ✅ Not needed if you already have the project files

### 3. MetaMask Browser Extension (Optional for testing)
- **For Chrome:** https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn
- **For Firefox:** https://addons.mozilla.org/en-US/firefox/addon/ether-metamask/
- Needed only to connect wallet in the dashboard
- ✅ Dashboard works without it (but wallet features won't work)

## Installation Steps

### Step 1: Verify Node.js Installation

Open terminal/PowerShell and run:
```bash
node --version
npm --version
```

**Expected output:** Version numbers (e.g., `v18.17.0` and `10.0.0`)

If not installed:
- Windows: Download installer from nodejs.org
- Mac: Use Homebrew: `brew install node`
- Linux: `sudo apt install nodejs npm`

### Step 2: Install Project Dependencies

You have **3 separate projects** to install:

#### A. Install Smart Contracts Dependencies
```bash
cd contracts
npm install
```

**What this installs:**
- Hardhat (development framework)
- OpenZeppelin contracts (security libraries)
- Testing tools

**Time:** ~2-3 minutes
**Disk space:** ~500 MB

#### B. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

**What this installs:**
- React & React DOM
- Vite (build tool)
- Ethers.js (blockchain interaction)
- Tailwind CSS (styling)
- Recharts (charts/visualization)
- Lucide React (icons)

**Time:** ~3-5 minutes
**Disk space:** ~300 MB

#### C. Install Backend Dependencies
```bash
cd ../backend
npm install
```

**What this installs:**
- Express (web server)
- Ethers.js (blockchain library)
- WebSocket (real-time communication)
- CORS (cross-origin support)

**Time:** ~1-2 minutes
**Disk space:** ~200 MB

### Step 3: Quick Test Installation

Run this to install everything at once:
```bash
# From project root
npm run install-contracts
npm run install-frontend

# Then manually for backend
cd backend
npm install
cd ..
```

## Quick Installation Script

Create a file `install-all.sh` (Linux/Mac) or `install-all.bat` (Windows):

**Windows (install-all.bat):**
```batch
@echo off
echo Installing all dependencies...
cd contracts && npm install && cd ..
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
echo Done! All dependencies installed.
pause
```

**Linux/Mac (install-all.sh):**
```bash
#!/bin/bash
echo "Installing all dependencies..."
cd contracts && npm install && cd ..
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
echo "Done! All dependencies installed."
```

Run it:
- Windows: Double-click `install-all.bat`
- Linux/Mac: `chmod +x install-all.sh && ./install-all.sh`

## What Gets Installed

### Total Download Size
- **Contracts:** ~500 MB
- **Frontend:** ~300 MB
- **Backend:** ~200 MB
- **Total:** ~1 GB (first time only, node_modules can be large)

### Internet Required
- ✅ Yes, npm downloads packages from registry
- ✅ One-time download per project folder
- ✅ Faster if you have good internet connection

## Verification

After installation, verify everything works:

### 1. Test Frontend
```bash
cd frontend
npm run dev
```
**Expected:** Browser opens at `http://localhost:3000`

### 2. Test Backend
```bash
cd backend
npm run dev
```
**Expected:** Server starts on port 5000

### 3. Test Contracts
```bash
cd contracts
npx hardhat compile
```
**Expected:** Contracts compile successfully

## Troubleshooting

### ❌ "npm: command not found"
- Node.js not installed or not in PATH
- **Fix:** Install Node.js from nodejs.org

### ❌ "Permission denied"
- Windows: Run as Administrator
- Mac/Linux: Use `sudo` (not recommended) or fix npm permissions

### ❌ "EACCES" errors
- npm permissions issue
- **Fix:** `npm config set prefix ~/.npm-global`

### ❌ Installation hangs
- Slow internet
- **Fix:** Wait longer, or use a different npm registry
- Try: `npm install --verbose` to see progress

### ❌ Out of disk space
- Clear npm cache: `npm cache clean --force`
- Or install dependencies one at a time

### ❌ Port already in use
- Another app using port 3000 or 5000
- **Fix:** Kill process or change port in config

## Optional: Environment Variables

Create `.env` files if needed:

### contracts/.env (for deployment)
```
SEPOLIA_RPC_URL=your_rpc_url
PRIVATE_KEY=your_key
```

### backend/.env (for RPC)
```
RPC_URL=your_rpc_url
PORT=5000
```

**Note:** These are optional for local development/testing.

## Summary

### Minimum Installation (Frontend only - fastest):
```bash
cd frontend
npm install
npm run dev
```
**Time:** ~5 minutes

### Full Installation (Everything):
```bash
# All three:
cd contracts && npm install && cd ..
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
```
**Time:** ~10-15 minutes (depending on internet)

### What You Need:
1. ✅ Node.js 18+ (MUST HAVE)
2. ✅ Internet connection (for npm downloads)
3. ✅ ~1 GB free disk space
4. ⚠️ MetaMask (optional, for wallet features)

## Next Steps After Installation

1. ✅ Run frontend: `cd frontend && npm run dev`
2. ✅ Test dashboard loads
3. ✅ Connect MetaMask (optional)
4. ✅ Start monitoring attacks
5. ✅ Try swap interface

That's it! 🎉


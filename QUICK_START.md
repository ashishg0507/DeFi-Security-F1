# 🏁 Quick Start - Test if Project Runs

## Step 1: Install Dependencies

```bash
# Install all dependencies
npm run install-contracts
npm run install-frontend

# Navigate to backend and install
cd backend && npm install && cd ..
```

## Step 2: Test Frontend (No Backend Needed Initially)

```bash
cd frontend
npm install
npm run dev
```

**Expected:** Browser opens at `http://localhost:3000` with the Formula-1 dashboard

**What You Should See:**
- Red and black Formula-1 themed UI
- "Connect Wallet" button
- Dashboard with stats cards
- Swap interface
- Attack detection panel

## Step 3: Test Backend (Optional)

```bash
cd backend
npm install
npm run dev
```

**Expected:** Server starts on port 5000

**Test API:**
- Open browser: `http://localhost:5000/health`
- Should see: `{"status":"ok","service":"DeFi Security Backend"}`

## Step 4: Test Smart Contracts (Optional)

```bash
cd contracts
npm install
npx hardhat compile
```

**Expected:** Contracts compile successfully

**Run Tests:**
```bash
npx hardhat test
```

## Common Issues & Fixes

### ❌ Frontend won't start
- **Error:** `Cannot find module`
  - **Fix:** Run `cd frontend && rm -rf node_modules package-lock.json && npm install`

### ❌ Port already in use
- **Fix:** Change port in `frontend/vite.config.js` (currently 3000)

### ❌ Backend connection error
- **Note:** Backend is optional for initial testing. Frontend works standalone with simulated data.

### ✅ Expected Behavior
- Dashboard loads with Formula-1 theme
- Can click "Start Monitoring" (simulated detection)
- Wallet connection works if MetaMask installed
- All UI components render correctly

## Minimal Test (Fastest)

```bash
cd frontend
npm install
npm run dev
```

This alone will confirm the project structure is correct!

## Full Stack Test

1. Terminal 1: `cd backend && npm install && npm run dev`
2. Terminal 2: `cd frontend && npm install && npm run dev`
3. Open browser: `http://localhost:3000`

Both should work! 🎉


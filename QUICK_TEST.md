# ⚡ Quick Test - Run Everything in 5 Minutes

## Fastest Way to Test (For Demo)

### Step 1: Install (Already Done!)
```bash
# Dependencies already installed ✅
```

### Step 2: Start Frontend (30 seconds)
```bash
cd frontend
npm run dev
```
**Opens:** `http://localhost:3000`

### Step 3: Test Dashboard
1. ✅ Dashboard loads with Formula-1 theme
2. ✅ Click "Start Monitoring"
3. ✅ Attacks appear in Attack List
4. ✅ Stats update

### Step 4: Test Simulation
1. ✅ Enter amount in Swap Interface (e.g., 100)
2. ✅ Scroll to Simulation Mode
3. ✅ Click "Run Simulation"
4. ✅ See risk assessment

### Step 5: Test Flashbots
1. ✅ In Swap Interface, check "Use Flashbots"
2. ✅ See protection message
3. ✅ Verify checkbox works

---

## Full Stack Test (Complete System)

### Terminal 1: Backend
```bash
cd backend
npm run dev
```
**Wait for:** "🏎️ DeFi Security Backend running on port 5000"

### Terminal 2: Frontend
```bash
cd frontend
npm run dev
```
**Opens:** Browser at `http://localhost:3000`

### Test Backend API
Open browser: `http://localhost:5000/health`
**Expected:** `{"status":"ok","service":"DeFi Security Backend"}`

---

## Smart Contract Testing

### Test 1: Compile
```bash
cd contracts
npx hardhat compile
```
**Expected:** "Compilation finished successfully"

### Test 2: Run Tests
```bash
npx hardhat test
```
**Expected:** All tests passing ✅

### Test 3: Start Local Node (Optional)
```bash
npx hardhat node
```
**Opens:** Local blockchain on port 8545

---

## Demo Checklist (2 Minutes)

- [ ] Frontend loads: `http://localhost:3000`
- [ ] Dashboard displays Formula-1 theme
- [ ] Click "Start Monitoring" → Attacks appear
- [ ] Enter swap amount → Output calculates
- [ ] Run Simulation → Risk assessment shows
- [ ] Enable Flashbots → Protection message
- [ ] View Attack List → Detected attacks visible
- [ ] Check Stats → Numbers updating

**If all ✅ → System is working!**

---

## Screenshots for Submission

Take screenshots of:

1. **Dashboard Overview** - Full page
2. **Attack Detection** - Attack list with items
3. **Simulation Result** - Risk assessment
4. **Flashbots Enabled** - Checkbox checked
5. **Stats Dashboard** - Updated statistics

---

## If Something Doesn't Work

### Frontend won't start
```bash
cd frontend
rm -rf node_modules
npm install
npm run dev
```

### Backend won't start
```bash
cd backend
rm -rf node_modules
npm install
npm run dev
```

### No attacks detected
- Click "Start Monitoring" button
- Wait 10 seconds
- Check browser console (F12)

---

## Performance Test (Quick Check)

1. Click "Start Monitoring"
2. Note time
3. Wait for first attack
4. Check time difference

**Expected:** < 5 seconds (simulated mode)

---

**That's it! System is ready for demo!** 🏎️✅


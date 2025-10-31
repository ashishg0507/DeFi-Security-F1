# 🧪 Testing Guide - Complete System Testing

## Overview

This guide explains how to test all components of the DeFi Security Dashboard according to the hackathon requirements.

## 📋 Testing Requirements (from Chitkara University 2025)

Based on the evaluation criteria:

1. **Detection Accuracy** - % of correctly flagged malicious transactions vs. total simulated attacks
2. **Real-Time Performance** - Time from transaction broadcast till detection (< 1 second ideal)
3. **User Impact Awareness** - Dashboard visualization quality and actionable advice

---

## 🚀 Quick Start - Running the System

### Option 1: Frontend Only (Fastest Demo)

```bash
cd frontend
npm install
npm run dev
```

**What to test:**
- ✅ Dashboard loads
- ✅ UI renders correctly
- ✅ Simulation mode works
- ✅ Attack detection (simulated)

### Option 2: Full Stack (Complete System)

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Terminal 3 - Local Blockchain (Optional):**
```bash
cd contracts
npx hardhat node
```

---

## 🧪 Test Scenarios

### Test 1: Smart Contract Testing

**Location:** `contracts/test/DeFiSwap.test.js`

**Run Tests:**
```bash
cd contracts
npx hardhat test
```

**Expected Results:**
- ✅ All tests pass
- ✅ Deployment test passes
- ✅ Liquidity tests pass
- ✅ Swap tests pass
- ✅ Security tests pass

**What to Check:**
- No reentrancy vulnerabilities
- Slippage protection works
- Access control enforced

**Screenshot/Files to Save:**
- Test output showing all tests passing
- Coverage report (if available)

---

### Test 2: Frontend Dashboard Testing

**Step 1: Start Frontend**
```bash
cd frontend
npm run dev
```

**Step 2: Visual Testing Checklist**

✅ **Dashboard Loads:**
- Formula-1 themed UI displays
- Red/black color scheme visible
- All components render

✅ **Control Center:**
- "Start Monitoring" button works
- Stats cards show zeros initially
- Can start/stop monitoring

✅ **Swap Interface:**
- Input fields work
- Slippage slider functional
- Flashbots checkbox works
- Output calculation updates

✅ **Simulation Mode:**
- Shows transaction preview
- "Run Simulation" button works
- Risk assessment displays
- Recommendations appear

✅ **Mempool Monitor:**
- Charts render
- Data updates (simulated)
- Gas price trends visible

✅ **Attack List:**
- Shows "No attacks detected" initially
- Updates when monitoring active

---

### Test 3: Attack Detection Testing

**Setup:**
1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Open dashboard in browser

**Test Scenario A: Basic Detection**

1. Click "Start Monitoring"
2. Wait 5-10 seconds
3. **Expected:** Attack alerts appear in Attack List
4. **Check:** 
   - Attack type shown (front-running/sandwich)
   - Timestamp displayed
   - Estimated loss shown
   - Severity level indicated

**Test Scenario B: Multiple Attacks**

1. Start monitoring
2. Wait 30 seconds
3. **Expected:** Multiple attacks detected
4. **Check:**
   - Stats update correctly
   - Total detected count increases
   - Value at risk accumulates

**Test Scenario C: Attack Details**

1. Wait for attack to appear
2. Click on attack (if clickable)
3. **Expected:** Detailed information shown
   - Transaction hash
   - From address
   - Attack type
   - Loss estimate

**Screenshots to Capture:**
- Attack list with detected attacks
- Stats showing detection counts
- Real-time alerts

---

### Test 4: Real-Time Performance Testing

**Objective:** Verify detection occurs in < 1 second

**Setup:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Start monitoring

**Test Method:**

1. Note the timestamp when "Start Monitoring" clicked
2. Observe when first attack appears in Attack List
3. Calculate time difference

**Expected Result:**
- Detection time: < 5 seconds (simulated mode)
- In production: < 1 second ideal

**Measurement:**
```javascript
// In browser console, you can check:
console.time('detection')
// Start monitoring
// When attack appears:
console.timeEnd('detection')
```

**Documentation:**
- Record detection times
- Take screenshot showing timing
- Note if < 1 second achieved

---

### Test 5: Detection Accuracy Testing

**Setup:**
- Deploy contract to testnet/local network
- Create test transactions

**Test Method:**

1. **Generate Known Attacks:**
   - High gas price transactions
   - Transactions targeting DeFi contract
   - Suspicious patterns

2. **Monitor Detection:**
   - Run monitoring system
   - Observe which attacks are flagged
   - Record true positives vs false positives

3. **Calculate Accuracy:**
   ```
   Accuracy = (Correctly Flagged Attacks / Total Attacks) × 100%
   ```

**Test Cases:**

| Test Case | Transaction Type | Expected Detection | Pass/Fail |
|-----------|-----------------|-------------------|-----------|
| 1 | High gas front-run | ✅ Flagged | ? |
| 2 | Normal swap | ❌ Not flagged | ? |
| 3 | Sandwich attack | ✅ Flagged | ? |
| 4 | Low-value swap | ❌ Not flagged | ? |
| 5 | Suspicious timing | ✅ Flagged | ? |

**For Hackathon Demo:**
- Use simulation mode to demonstrate
- Show different risk levels
- Explain detection logic

---

### Test 6: Flashbots Integration Testing

**Test Scenario: Swap with Flashbots**

1. Open Swap Interface
2. Enter amount: 100 FTA
3. ✅ Check "Use Flashbots" checkbox
4. Click "Execute Swap"

**Expected Result:**
- Warning message: "Transaction will be sent via Flashbots"
- Simulation shows protected transaction
- Alert indicates private relay used

**Test Scenario: Swap without Flashbots**

1. Open Swap Interface
2. Enter amount: 100 FTA
3. ❌ Don't check Flashbots
4. Click "Execute Swap"

**Expected Result:**
- Warning: "Using public mempool - risk of front-running!"
- Suggestion to use Flashbots

**Documentation:**
- Screenshot with Flashbots enabled
- Screenshot without Flashbots (showing warning)

---

### Test 7: Simulation Mode Testing

**Test Scenario: Low Risk Transaction**

1. Enter small amount: 10 FTA
2. Set slippage: 1%
3. Go to Simulation Mode
4. Click "Run Simulation"

**Expected Result:**
- Risk Level: LOW
- Recommendation: "Transaction appears safe"
- No significant loss warning

**Test Scenario: High Risk Transaction**

1. Enter large amount: 1000 FTA
2. Set slippage: 5%
3. Run Simulation

**Expected Result:**
- Risk Level: HIGH or MEDIUM
- Recommendation: "Use Flashbots for protection"
- Estimated loss shown
- Front-running probability displayed

**Test Scenario: Gas Recommendation**

1. Run simulation
2. Check "Recommended Gas" value
3. **Expected:** Reasonable gas price suggested based on risk

**Screenshots:**
- Low risk simulation result
- High risk simulation result
- Different risk levels

---

### Test 8: User Interface Testing

**Checklist:**

✅ **Visual Elements:**
- Formula-1 theme consistent
- Colors match (red/black/yellow)
- Fonts render correctly (Orbitron)
- Icons display properly

✅ **Responsiveness:**
- Works on desktop (1920x1080)
- Works on laptop (1366x768)
- Mobile responsive (optional)

✅ **User Flow:**
- Can navigate all sections
- Buttons work correctly
- Forms submit properly
- Error messages display

✅ **Information Display:**
- Stats update in real-time
- Charts render correctly
- Attack details readable
- Recommendations clear

**Accessibility:**
- Text readable
- Colors contrast sufficient
- Buttons have labels
- Error states visible

---

### Test 9: End-to-End Testing

**Complete User Journey:**

1. **Setup:**
   - Install MetaMask
   - Connect to testnet
   - Fund wallet with test tokens

2. **Connect Wallet:**
   - Click "Connect Wallet"
   - Approve in MetaMask
   - ✅ Wallet address displays

3. **Start Monitoring:**
   - Click "Start Monitoring"
   - ✅ Monitoring active indicator shows
   - ✅ Attacks begin appearing

4. **Prepare Swap:**
   - Enter swap amount
   - Adjust slippage
   - Check Flashbots option

5. **Run Simulation:**
   - Go to Simulation Mode
   - Click "Run Simulation"
   - ✅ Risk assessment shown

6. **Execute Swap:**
   - Click "Execute Swap"
   - Approve in MetaMask
   - ✅ Transaction submits

7. **Monitor Results:**
   - Check attack list
   - View stats
   - Review charts

**Expected Flow:**
- All steps complete without errors
- User understands what's happening
- Protection mechanisms visible

---

## 📊 Testing Metrics (Hackathon Requirements)

### Metric 1: Detection Accuracy

**How to Measure:**
```
Accuracy = (True Positives + True Negatives) / Total Tests × 100%
```

**Test Procedure:**
1. Generate 20 test transactions:
   - 10 malicious (front-running/sandwich)
   - 10 legitimate (normal swaps)
2. Run detection system
3. Record results
4. Calculate accuracy

**Expected:** > 80% accuracy for hackathon demo

**Documentation:**
- Test results table
- Accuracy percentage
- Screenshots of detected attacks

### Metric 2: Real-Time Performance

**How to Measure:**
- Time from transaction appearance to detection
- Average detection time
- Maximum acceptable: 1 second

**Test Procedure:**
1. Use browser performance tools
2. Measure detection latency
3. Record multiple tests
4. Calculate average

**Expected:** < 5 seconds (simulated), < 1 second (production)

### Metric 3: User Impact Awareness

**How to Evaluate:**
- Can users understand alerts?
- Are recommendations clear?
- Is visualization helpful?

**Test Questions:**
1. Can user identify risk level?
2. Do users understand mitigation steps?
3. Is the interface intuitive?

**Expected:** 90%+ user comprehension

---

## 🎬 Hackathon Demo Testing

### Pre-Demo Checklist

- [ ] All components running
- [ ] Test data prepared
- [ ] Screenshots ready
- [ ] Demo script prepared
- [ ] Backup plan ready

### Demo Flow

1. **Introduction (30 seconds)**
   - Show dashboard
   - Explain Formula-1 theme

2. **Start Monitoring (10 seconds)**
   - Click "Start Monitoring"
   - Show attacks appearing

3. **Simulation Mode (30 seconds)**
   - Enter transaction
   - Run simulation
   - Show risk assessment

4. **Swap Interface (30 seconds)**
   - Show Flashbots option
   - Explain protection

5. **Attack Detection (30 seconds)**
   - Show detected attacks
   - Explain types
   - Show stats

6. **Formula-1 Use Cases (30 seconds)**
   - Show use cases section
   - Explain applications

**Total Demo Time:** ~3 minutes

### Demo Script

```
1. "This is our DeFi Security Dashboard with Formula-1 theme"
2. "Let me start monitoring..." [Click Start]
3. "As you can see, attacks are being detected in real-time"
4. "Here's our simulation mode..." [Run simulation]
5. "The system predicts front-running risks before submission"
6. "Users can enable Flashbots for protection..." [Show checkbox]
7. "These are detected attacks with estimated losses"
8. "The dashboard shows Formula-1 use cases like fan tokens..."
```

---

## 📸 Required Screenshots for Submission

1. **Dashboard Overview**
   - Full dashboard view
   - All components visible

2. **Attack Detection**
   - Multiple attacks in list
   - Stats showing counts

3. **Simulation Mode**
   - Risk assessment display
   - High risk warning

4. **Flashbots Integration**
   - Flashbots enabled
   - Protection message

5. **Formula-1 Theme**
   - UI design showcase
   - Color scheme visible

6. **Test Results**
   - Smart contract tests passing
   - Detection accuracy results

---

## 🐛 Troubleshooting During Testing

### Issue: Attacks Not Detecting
**Solution:**
- Check backend is running
- Verify monitoring is active
- Check browser console for errors

### Issue: Simulation Not Working
**Solution:**
- Ensure transaction data entered
- Check browser console
- Verify component loaded

### Issue: Charts Not Updating
**Solution:**
- Refresh page
- Check WebSocket connection
- Verify data generation

### Issue: Flashbots Not Showing
**Solution:**
- Check checkbox is enabled
- Verify component renders
- Check browser console

---

## ✅ Testing Sign-Off

Before submission, verify:

- [ ] All tests pass
- [ ] Detection works
- [ ] UI functions correctly
- [ ] Documentation complete
- [ ] Screenshots captured
- [ ] Demo prepared

---

## 📝 Testing Report Template

Create a testing report with:

```markdown
# Testing Report

## Date: [Date]
## Tester: [Name]

### Test Results:
- Smart Contracts: ✅/❌
- Frontend: ✅/❌
- Backend: ✅/❌
- Detection: ✅/❌
- Simulation: ✅/❌

### Metrics:
- Detection Accuracy: [X]%
- Real-Time Performance: [X] seconds
- User Comprehension: [X]%

### Issues Found:
1. [Issue description]
   - Fix: [Solution]

### Screenshots:
- [List of screenshots]
```

---

**This testing guide ensures you can demonstrate all features during the hackathon!** 🏎️✅


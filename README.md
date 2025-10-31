# 🏎️ DeFi Security Dashboard - Formula-1 Edition

Full-Cycle Security & Mitigation for DeFi with Formula-1 themed real-time attack detection dashboard.

## 📋 Project Overview

This project implements a secure DeFi ecosystem with:
- **Hardened Smart Contracts** (audited with SecureDApp)
- **Real-time MEV Attack Detection** (front-running, sandwich attacks)
- **Flashbots Integration** (private transaction relaying)
- **Formula-1 Themed Dashboard** (monitoring & visualization)

## 🏗️ Project Structure

```
GDG/
├── contracts/          # Smart contracts (Solidity)
├── frontend/          # React dashboard
├── backend/           # Mempool monitoring service
└── docs/              # Documentation
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MetaMask wallet extension
- Git

### Installation

1. **Install dependencies:**
```bash
npm run install-contracts
npm run install-frontend
```

2. **Compile smart contracts:**
```bash
npm run compile
```

3. **Start local blockchain (for testing):**
```bash
npm run node
```

4. **Start frontend dashboard:**
```bash
npm run dev
```

5. **Start backend monitoring (in separate terminal):**
```bash
cd backend
npm run dev
```

## 🔒 Security Audit

Use SecureDApp Audit Express to scan contracts:
1. Navigate to `contracts/`
2. Upload your compiled contract
3. Review and fix vulnerabilities
4. Target: A+ rating / 95%+ security score

## 🎯 Features

- ✅ Secure DeFi smart contracts
- ✅ Real-time mempool monitoring
- ✅ Front-running detection
- ✅ Sandwich attack detection
- ✅ Flashbots integration
- ✅ Formula-1 themed UI
- ✅ Transaction visualization
- ✅ Security alerts dashboard

## 🛠️ Tech Stack

- **Smart Contracts:** Solidity, Hardhat
- **Frontend:** React, Ethers.js, Tailwind CSS, Recharts
- **Backend:** Node.js, Web3.js
- **Security:** SecureDApp Audit Express
- **Private Transactions:** Flashbots

## 📚 Documentation

See `docs/` for detailed documentation on:
- Contract architecture
- Attack detection algorithms
- Flashbots integration
- Deployment guide
- Formula-1 use cases

## 🧪 Testing

- **Quick Test:** See `QUICK_TEST.md` for 5-minute setup
- **Complete Testing Guide:** See `TESTING_GUIDE.md` for comprehensive testing procedures
- **Test Smart Contracts:** `cd contracts && npx hardhat test`

## 🏁 Hackathon Submission

1. Submit initial SecureDApp audit report
2. Submit final SecureDApp audit report (after fixes)
3. Demo working dashboard
4. Provide screenshots of detection & mitigation

## 📝 License

MIT


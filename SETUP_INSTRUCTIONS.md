# 🏎️ Setup Instructions - DeFi Security Dashboard

## Quick Start Guide

Follow these steps to get your project running:

## 1. Install Dependencies

### Root Level
```bash
npm install
```

### Smart Contracts
```bash
cd contracts
npm install
```

### Frontend
```bash
cd frontend
npm install
```

### Backend
```bash
cd backend
npm install
```

## 2. Setup Smart Contracts

### Configure Hardhat
```bash
cd contracts
```

Create a `.env` file (copy from `.env.example` if available):
```
SEPOLIA_RPC_URL=your_rpc_url_here
PRIVATE_KEY=your_private_key_here
```

### Compile Contracts
```bash
npx hardhat compile
```

### Run Tests
```bash
npx hardhat test
```

### Start Local Node (for testing)
```bash
npx hardhat node
```

In a new terminal, deploy:
```bash
npx hardhat run scripts/deploy.js --network localhost
```

## 3. Setup Frontend

### Navigate to Frontend
```bash
cd frontend
```

### Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Update Contract Address
If you deployed contracts, update the address in:
- `frontend/src/components/SwapInterface.jsx`
- `CONTRACT_ADDRESS` constant

## 4. Setup Backend

### Navigate to Backend
```bash
cd backend
```

### Create .env File
```
RPC_URL=your_rpc_url_here
PORT=5000
```

### Start Server
```bash
npm run dev
```

The API will run on `http://localhost:5000`

## 5. Connect MetaMask

1. Install MetaMask browser extension
2. Create or import a wallet
3. Switch to Sepolia testnet (or localhost if using Hardhat node)
4. Get testnet ETH from a faucet (for Sepolia)
5. Connect wallet in the dashboard

## 6. Using SecureDApp Audit Express

1. Compile your contracts: `cd contracts && npx hardhat compile`
2. Go to SecureDApp Audit Express platform
3. Upload `contracts/contracts/DeFiSwap.sol` or compiled artifact
4. Review findings and fix issues
5. Re-audit to achieve A+ rating
6. Save initial and final audit reports

## 7. Testing the Dashboard

1. **Connect Wallet:**
   - Click "Connect Wallet" button
   - Approve MetaMask connection

2. **Start Monitoring:**
   - Click "Start Monitoring" to begin attack detection
   - Watch for detected attacks in real-time

3. **Try a Swap:**
   - Enter amount to swap
   - Enable Flashbots option
   - Execute swap

4. **View Stats:**
   - Check attack statistics
   - Review mempool monitoring
   - Analyze transaction patterns

## Troubleshooting

### Contracts won't compile
- Check Solidity version in `hardhat.config.js`
- Ensure all dependencies are installed
- Review error messages

### Frontend won't start
- Check Node.js version (need 18+)
- Clear node_modules and reinstall
- Check port 3000 is available

### Backend connection issues
- Verify RPC_URL in .env
- Check if port 5000 is available
- Review console for errors

### MetaMask connection fails
- Ensure MetaMask is installed
- Check network matches (Sepolia/localhost)
- Refresh page and try again

### No attacks detected
- Click "Start Monitoring"
- Wait a few seconds (simulated detection)
- Check browser console for errors

## Development Tips

1. **Use Local Network:**
   - Faster testing
   - Free transactions
   - No RPC limits

2. **Hot Reload:**
   - Frontend auto-refreshes on save
   - Backend requires restart for changes

3. **Debugging:**
   - Check browser console (F12)
   - Review backend logs
   - Use Hardhat console.log in contracts

4. **Contract Testing:**
   - Write tests in `contracts/test/`
   - Run with `npx hardhat test`
   - Use coverage: `npx hardhat coverage`

## Production Deployment

See `docs/DEPLOYMENT.md` for detailed deployment instructions.

## Need Help?

- Check documentation in `docs/` folder
- Review code comments
- Test with sample transactions first

## Next Steps

1. ✅ Deploy contracts to testnet
2. ✅ Test all features
3. ✅ Run SecureDApp audit
4. ✅ Fix any vulnerabilities
5. ✅ Prepare hackathon demo
6. ✅ Record video walkthrough (if required)

Happy coding! 🏁


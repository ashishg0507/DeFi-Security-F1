# Deployment Guide

## Prerequisites

- Node.js 18+
- MetaMask installed
- Testnet ETH (Sepolia) for gas fees
- RPC endpoint (Infura, Alchemy, or public)

## Smart Contract Deployment

### 1. Setup Environment

```bash
cd contracts
npm install
```

Create `.env` file:
```
SEPOLIA_RPC_URL=your_rpc_url
PRIVATE_KEY=your_private_key
```

### 2. Compile Contracts

```bash
npx hardhat compile
```

### 3. Run Tests

```bash
npx hardhat test
```

### 4. Deploy to Sepolia Testnet

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

Copy the deployed contract addresses to your frontend config.

## Frontend Deployment

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Update Contract Addresses

Edit `frontend/src/components/SwapInterface.jsx`:
```javascript
const CONTRACT_ADDRESS = 'YOUR_DEPLOYED_CONTRACT_ADDRESS';
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Build for Production

```bash
npm run build
```

Deploy the `dist/` folder to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting

## Backend Deployment

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Setup Environment

Create `.env`:
```
RPC_URL=your_rpc_url
PORT=5000
```

### 3. Run Server

```bash
npm run dev
```

Or use PM2 for production:
```bash
npm install -g pm2
pm2 start index.js
```

## Docker Deployment (Optional)

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t defi-security-backend .
docker run -p 5000:5000 defi-security-backend
```

## Verification

1. **Contract Verification:**
   ```bash
   npx hardhat verify --network sepolia CONTRACT_ADDRESS
   ```

2. **Frontend:**
   - Test wallet connection
   - Test swap functionality
   - Verify attack detection UI

3. **Backend:**
   - Test API endpoints
   - Verify WebSocket connection
   - Check mempool monitoring

## Network Configuration

### Sepolia Testnet
- Chain ID: 11155111
- RPC: Various providers
- Explorer: https://sepolia.etherscan.io

### Local Hardhat Network
- Chain ID: 1337
- No RPC needed
- Good for testing

## Security Checklist

Before deployment:

- [ ] Contracts audited with SecureDApp
- [ ] All tests passing
- [ ] Environment variables secured
- [ ] Private keys not in code
- [ ] Frontend connects to correct network
- [ ] Error handling implemented
- [ ] Rate limiting on API
- [ ] CORS properly configured

## Troubleshooting

**Contract deployment fails:**
- Check RPC URL is correct
- Ensure wallet has testnet ETH
- Verify network in Hardhat config

**Frontend can't connect:**
- Check MetaMask network
- Verify contract addresses
- Check browser console for errors

**Backend not receiving data:**
- Verify RPC endpoint
- Check WebSocket connection
- Review API logs


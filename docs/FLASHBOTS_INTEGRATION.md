# Flashbots Integration Guide

## Overview

Flashbots is a private transaction relayer that protects users from front-running and MEV extraction by submitting transactions directly to miners instead of the public mempool.

## Why Flashbots?

- **Privacy:** Transactions don't enter the public mempool
- **MEV Protection:** Front-runners can't see your transactions
- **Better Execution:** Direct communication with miners
- **Lower Failed Tx Costs:** Failed transactions don't waste gas

## Integration Options

### Option 1: Flashbots Protect RPC (Easiest)

Simply use Flashbots Protect RPC endpoint:

```javascript
// In your frontend or backend
const provider = new ethers.JsonRpcProvider(
  'https://rpc.flashbots.net'
);
```

### Option 2: Flashbots SDK (More Control)

For more advanced usage, use the Flashbots SDK:

```javascript
import { FlashbotsBundleProvider } from '@flashbots/ethers-provider-bundle';
import { ethers } from 'ethers';

async function sendViaFlashbots(transaction, wallet) {
  const flashbotsProvider = await FlashbotsBundleProvider.create(
    provider,
    wallet
  );
  
  const bundle = [{
    transaction,
    signer: wallet
  }];
  
  const targetBlock = (await provider.getBlockNumber()) + 1;
  
  const bundleResponse = await flashbotsProvider.sendBundle(
    bundle,
    targetBlock
  );
  
  return bundleResponse;
}
```

## Frontend Integration

In our React app (`SwapInterface.jsx`), we've added a checkbox for Flashbots:

```javascript
const [useFlashbots, setUseFlashbots] = useState(false);

// When user enables Flashbots
if (useFlashbots) {
  // Use Flashbots RPC or SDK
  const provider = new ethers.JsonRpcProvider(
    'https://rpc.flashbots.net'
  );
  
  // Send transaction through Flashbots
  const tx = await signer.sendTransaction({
    to: contractAddress,
    data: encodedData,
    // ... other params
  });
}
```

## Backend Integration

For the backend service, you can:

1. **Proxy Requests:** Route transaction requests through Flashbots RPC
2. **Bundle Transactions:** Group multiple transactions in a bundle
3. **Monitor Bundle Status:** Track if bundle was included

## Demo Mode

For the hackathon demo, we simulate Flashbots integration:

```javascript
if (useFlashbots) {
  alert('🚀 Transaction would be sent via Flashbots (private relay)');
  // In production, actually send through Flashbots
}
```

## Benefits for Users

1. **Front-Running Protection:** Transactions are hidden from public view
2. **Better Prices:** Reduced slippage from MEV bots
3. **Privacy:** Transaction intent is not visible
4. **Fair Execution:** No advantage for sophisticated bots

## Implementation Steps

1. **Test Network Setup:**
   - Flashbots works on Ethereum Mainnet and Sepolia
   - Use Sepolia for testing

2. **Update Provider:**
   - Replace standard RPC with Flashbots RPC
   - Or integrate Flashbots SDK

3. **Update UI:**
   - Show Flashbots option
   - Display benefits to users
   - Show transaction status

4. **Testing:**
   - Test with small amounts first
   - Verify transactions go through Flashbots
   - Monitor bundle inclusion

## Code Example

```javascript
// Complete Flashbots integration example
import { FlashbotsBundleProvider } from '@flashbots/ethers-provider-bundle';

async function sendTransactionViaFlashbots(tx, wallet) {
  const flashbotsProvider = await FlashbotsBundleProvider.create(
    provider,
    wallet
  );
  
  // Prepare bundle
  const bundle = [
    {
      transaction: {
        ...tx,
        gasLimit: 21000,
      },
      signer: wallet
    }
  ];
  
  // Send bundle for next block
  const targetBlock = (await provider.getBlockNumber()) + 1;
  const bundleResponse = await flashbotsProvider.sendBundle(
    bundle,
    targetBlock
  );
  
  // Wait for bundle to be included
  const receipt = await bundleResponse.wait();
  
  if (receipt) {
    console.log('✅ Transaction included via Flashbots');
  }
  
  return receipt;
}
```

## Hackathon Demo

For the hackathon, you can:

1. Show the Flashbots checkbox in the UI
2. Explain the benefits when enabled
3. Simulate the flow (or use actual Flashbots on testnet)
4. Show how it protects against front-running

## Resources

- [Flashbots Documentation](https://docs.flashbots.net/)
- [Flashbots Protect](https://protect.flashbots.net/)
- [Flashbots SDK](https://github.com/flashbots/ethers-provider-bundle)


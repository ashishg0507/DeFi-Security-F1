# Attack Detection Algorithm

## Overview

This document explains how the system detects front-running and sandwich attacks in real-time.

## Front-Running Detection

### Pattern Recognition

A transaction is flagged as potential front-running if:

1. **High Gas Price**
   - Gas price > 100 Gwei (configurable threshold)
   - Indicates priority placement

2. **Target Contract**
   - Transaction sent to known DeFi contract (swap/router)
   - Interacts with liquidity pools

3. **Temporal Proximity**
   - Transaction appears immediately after user's pending transaction
   - Same token pair or contract

4. **Transaction Value**
   - Has non-zero value
   - Similar amount to user transaction

### Algorithm

```javascript
function detectFrontRunning(tx) {
  const suspiciousPatterns = [
    tx.gasPrice > HIGH_GAS_THRESHOLD,
    tx.to && isDeFiContract(tx.to),
    tx.value > 0,
    isPendingUserTx(tx)
  ];
  
  return suspiciousPatterns.filter(Boolean).length >= 2;
}
```

## Sandwich Attack Detection

### Pattern Recognition

A sandwich attack consists of:

1. **Front Transaction**
   - Bot sees user's swap
   - Places transaction before user's (front-running)

2. **User Transaction**
   - Original user swap executes
   - Price moves unfavorably

3. **Back Transaction**
   - Bot sells immediately after (back-running)
   - Profits from price difference

### Algorithm

```javascript
function detectSandwich(tx1, tx2) {
  const samePair = tx1.to === tx2.to;
  const closeTiming = Math.abs(tx2.timestamp - tx1.timestamp) < 30000;
  const oppositeDirection = tx1.input !== tx2.input;
  
  return samePair && closeTiming && oppositeDirection;
}
```

## Mempool Monitoring

### Real-Time Detection

1. **Subscribe to Pending Transactions**
   ```javascript
   provider.on('pending', (txHash) => {
     // Fetch transaction details
     // Analyze for attacks
   });
   ```

2. **Pattern Matching**
   - Compare against known attack patterns
   - Use machine learning (future enhancement)
   - Heuristic-based detection

3. **Alert System**
   - Flag suspicious transactions
   - Calculate risk score
   - Show in dashboard

## Risk Scoring

Each detected attack is assigned a risk score:

- **High Risk (90-100):**
  - Clear front-running pattern
  - Large value at risk
  - High gas price manipulation

- **Medium Risk (50-89):**
  - Partial pattern match
  - Moderate value
  - Some suspicious indicators

- **Low Risk (0-49):**
  - Weak indicators
  - Small value
  - May be false positive

## Implementation

### Backend Detection

The backend service (`backend/index.js`) monitors:

- Pending transactions in mempool
- Gas price patterns
- Transaction timing
- Contract interactions

### Frontend Visualization

The frontend dashboard shows:

- Real-time attack alerts
- Attack statistics
- Risk level indicators
- Transaction details

## Limitations

Current implementation:

- Uses simulated data for demo
- Heuristic-based detection
- May have false positives
- Requires real mempool access for production

## Future Enhancements

1. **Machine Learning:**
   - Train models on historical attacks
   - Improve accuracy
   - Reduce false positives

2. **Cross-Chain Detection:**
   - Monitor multiple chains
   - Detect cross-chain MEV

3. **Historical Analysis:**
   - Track attacker addresses
   - Build reputation system
   - Flag known attackers

4. **Advanced Patterns:**
   - Detect more complex MEV strategies
   - JIT liquidity attacks
   - Arbitrage detection

## Testing

Test attack detection with:

1. **Simulated Attacks:**
   - Mock transactions
   - Known attack patterns
   - Edge cases

2. **Real Network Monitoring:**
   - Connect to testnet
   - Monitor actual mempool
   - Validate detection accuracy

3. **False Positive Analysis:**
   - Review flagged transactions
   - Adjust thresholds
   - Improve algorithms


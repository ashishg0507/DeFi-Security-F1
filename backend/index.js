import express from 'express';
import cors from 'cors';
import { ethers } from 'ethers';
import { WebSocketServer, WebSocket } from 'ws';
import dotenv from 'dotenv';
import { spawn } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const WS_PORT = Number(process.env.WS_PORT || 8080);

// Store detected attacks
const attacks = [];
const mempoolData = [];

// Initialize provider - use Infura, Alchemy, or public RPC
const RPC_URL = process.env.RPC_URL || 'https://eth-sepolia.g.alchemy.com/v2/demo';
const provider = new ethers.JsonRpcProvider(RPC_URL);
const FLASHBOTS_RPC = process.env.FLASHBOTS_RPC || 'https://rpc.flashbots.net';
const USE_FLASHBOTS = (process.env.USE_FLASHBOTS || 'true').toLowerCase() === 'true';
const FLASHBOTS_PRIVATE_KEY = process.env.FLASHBOTS_PRIVATE_KEY || '';

// Attack detection logic
function detectFrontRunning(tx) {
  const suspiciousPatterns = [
    tx.gasPrice > BigInt('100000000000'), // Very high gas
    tx.value > 0, // Has value
    tx.to && tx.to.toLowerCase().includes('swap'),
  ];
  
  return suspiciousPatterns.filter(Boolean).length >= 2;
}

function detectSandwich(tx1, tx2) {
  if (!tx1 || !tx2) return false;
  
  const samePair = tx1.to === tx2.to;
  const closeTiming = Math.abs(tx2.timestamp - tx1.timestamp) < 30000; // 30 seconds
  const oppositeDirection = tx1.input !== tx2.input;
  
  return samePair && closeTiming && oppositeDirection;
}

// Simulate mempool monitoring
function startMempoolMonitoring() {
  console.log('🔍 Starting mempool monitoring...');
  
  // In production, use WebSocket connection to Ethereum node
  // For demo, simulate with periodic checks
  
  setInterval(() => {
    // Simulate transaction detection
    const mockTransaction = {
      hash: `0x${Math.random().toString(16).substr(2, 64)}`,
      from: `0x${Math.random().toString(16).substr(2, 40)}`,
      to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
      value: BigInt(Math.floor(Math.random() * 1000000000000000000)), // Random value
      gasPrice: BigInt(Math.floor(Math.random() * 200000000000)),
      timestamp: Date.now(),
      input: '0x' + Math.random().toString(16).substr(2, 64)
    };
    
    // Check for front-running
    if (detectFrontRunning(mockTransaction) && Math.random() > 0.7) {
      const attack = {
        id: Date.now(),
        type: 'front-running',
        transaction: {
          hash: mockTransaction.hash,
          from: mockTransaction.from,
          to: mockTransaction.to,
          value: mockTransaction.value.toString(),
          gasPrice: mockTransaction.gasPrice.toString()
        },
        timestamp: new Date().toISOString(),
        severity: 'high',
        estimatedLoss: Math.random() * 1000
      };
      
      attacks.unshift(attack);
      if (attacks.length > 100) attacks.pop(); // Keep last 100
      
      console.log(`🚨 Front-running attack detected: ${attack.transaction.hash}`);
    }
    
    // Update mempool stats
    mempoolData.push({
      timestamp: Date.now(),
      transactionCount: Math.floor(Math.random() * 100) + 50,
      suspiciousCount: Math.floor(Math.random() * 10),
      avgGasPrice: Math.floor(Math.random() * 200) + 50
    });
    
    if (mempoolData.length > 100) mempoolData.shift();
  }, 5000); // Check every 5 seconds
}

// API Routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'DeFi Security Backend' });
});

app.get('/api/attacks', (req, res) => {
  const limit = parseInt(req.query.limit) || 50;
  res.json({
    attacks: attacks.slice(0, limit),
    total: attacks.length
  });
});

app.get('/api/stats', (req, res) => {
  const stats = {
    totalDetected: attacks.length,
    frontRunning: attacks.filter(a => a.type === 'front-running').length,
    sandwich: attacks.filter(a => a.type === 'sandwich').length,
    totalValueAtRisk: attacks.reduce((sum, a) => sum + a.estimatedLoss, 0)
  };
  
  res.json(stats);
});

app.get('/api/mempool', (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  res.json({
    data: mempoolData.slice(-limit),
    currentCount: Math.floor(Math.random() * 1000) + 500
  });
});

// Private transaction submission via Flashbots (proxy/simulated)
app.post('/api/flashbots/send', async (req, res) => {
  try {
    const { tx } = req.body || {};
    if (!tx) return res.status(400).json({ error: 'tx payload required' });

    // Demo mode: simulate success if no PK provided
    if (!USE_FLASHBOTS || !FLASHBOTS_PRIVATE_KEY) {
      return res.json({
        simulated: true,
        relay: FLASHBOTS_RPC,
        status: 'accepted',
        message: 'Simulated Flashbots submission (no private key provided)'
      });
    }

    const fbProvider = new ethers.JsonRpcProvider(FLASHBOTS_RPC);
    const wallet = new ethers.Wallet(FLASHBOTS_PRIVATE_KEY, fbProvider);

    // Send raw transaction via Flashbots Protect RPC (simple proxy)
    // If tx is unsigned params, sign it here; else if already signed raw, just sendRawTransaction
    let response;
    if (tx.raw) {
      response = await fbProvider.send('eth_sendRawTransaction', [tx.raw]);
      return res.json({ simulated: false, relay: FLASHBOTS_RPC, txHash: response });
    } else {
      // Sign and send
      const signed = await wallet.sendTransaction({
        to: tx.to,
        data: tx.data,
        value: tx.value ? ethers.toBigInt(tx.value) : 0n,
        gasLimit: tx.gasLimit ? ethers.toBigInt(tx.gasLimit) : undefined,
        maxFeePerGas: tx.maxFeePerGas ? ethers.toBigInt(tx.maxFeePerGas) : undefined,
        maxPriorityFeePerGas: tx.maxPriorityFeePerGas ? ethers.toBigInt(tx.maxPriorityFeePerGas) : undefined,
      });
      const receipt = await signed.wait();
      return res.json({ simulated: false, relay: FLASHBOTS_RPC, txHash: signed.hash, status: receipt?.status });
    }
  } catch (e) {
    res.status(500).json({ error: e.message || String(e) });
  }
});

app.post('/api/analyze-transaction', (req, res) => {
  const { transaction } = req.body;
  
  if (!transaction) {
    return res.status(400).json({ error: 'Transaction data required' });
  }
  
  const attackTypes = [];
  
  if (detectFrontRunning(transaction)) {
    attackTypes.push('front-running');
  }
  
  // Check for sandwich (would need to compare with recent transactions)
  // Simplified for demo
  
  res.json({
    attackTypes,
    riskLevel: attackTypes.length > 0 ? 'high' : 'low',
    recommendation: attackTypes.length > 0 
      ? 'Use Flashbots for private transaction' 
      : 'Transaction appears safe'
  });
});

app.delete('/api/attacks', (req, res) => {
  attacks.length = 0;
  res.json({ message: 'Attacks cleared' });
});

// ------------------ Audit Express Orchestration ------------------
let fixIteration = 0;
const contractsDir = path.join(process.cwd(), '..', 'contracts');
const vulnerablePath = path.join(contractsDir, 'contracts', 'VulnerableSwap.sol');
const fixDir = path.join(contractsDir, 'fixes');
const reportsDir = path.join(contractsDir, 'reports');
// Ensure reports directory exists and serve statically
if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir, { recursive: true });
}
app.use('/reports', express.static(reportsDir));

// ------------------ Optional SecureD App Webhook Integration ------------------
const SECURED_WEBHOOK_URL = process.env.SECURED_WEBHOOK_URL || '';
const SECURED_API_KEY = process.env.SECURED_API_KEY || '';

function getLatestReportFilename() {
  const files = listReports();
  return files.length ? files[files.length - 1] : null;
}

function readReportJson(filename) {
  const fullPath = path.join(reportsDir, filename);
  if (!fs.existsSync(fullPath)) return null;
  try {
    const raw = fs.readFileSync(fullPath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function pushReportToSecureD(reportJson) {
  if (!SECURED_WEBHOOK_URL || !reportJson) return;
  const headers = { 'Content-Type': 'application/json' };
  if (SECURED_API_KEY) headers['Authorization'] = `Bearer ${SECURED_API_KEY}`;
  // Non-blocking fire-and-forget; errors logged but do not break flow
  try {
    await fetch(SECURED_WEBHOOK_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        source: 'gdg-audit',
        generatedAt: reportJson.generatedAt || new Date().toISOString(),
        summary: reportJson.summary || {},
        findings: reportJson.findings || {},
        target: reportJson.target || null,
      })
    });
  } catch (err) {
    console.warn('SecureD webhook push failed:', err && err.message ? err.message : err);
  }
}

function runNodeScript(relativeScriptPath) {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(contractsDir, relativeScriptPath);
    const child = spawn(process.execPath, [scriptPath], {
      cwd: contractsDir,
      stdio: 'pipe',
      env: process.env,
      shell: false
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', d => { stdout += d.toString(); });
    child.stderr.on('data', d => { stderr += d.toString(); });
    child.on('error', (err) => reject(err));
    child.on('exit', (code) => resolve({ code, stdout, stderr }));
  });
}

async function runAuditPipeline() {
  // Step 1: run audit_express.js (invokes npx securedapp-audit-express)
  const step1 = await runNodeScript(path.join('scripts', 'audit_express.js'));
  // Step 2: run audit_check.js to enforce gate
  const step2 = await runNodeScript(path.join('scripts', 'audit_check.js'));
  return { step1, step2 };
}

function listReports() {
  const reportsPath = path.join(contractsDir, 'reports');
  if (!fs.existsSync(reportsPath)) return [];
  return fs.readdirSync(reportsPath).filter(f => f.endsWith('.json')).sort();
}

app.post('/api/audit/run', async (req, res) => {
  try {
    const { step1, step2 } = await runAuditPipeline();
    const reports = listReports();
    const latestFilename = reports.length ? reports[reports.length - 1] : null;
    const latest = latestFilename ? path.join('reports', latestFilename).replace(/\\/g, '/') : null;
    if (latestFilename) {
      const json = readReportJson(latestFilename);
      pushReportToSecureD(json);
    }
    res.json({
      latestReport: latest,
      step1: { code: step1.code, stdout: step1.stdout, stderr: step1.stderr },
      step2: { code: step2.code, stdout: step2.stdout, stderr: step2.stderr }
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Apply next fix from contracts/fixes/NNN-*.sol to overwrite VulnerableSwap.sol
app.post('/api/audit/iterate-fix', async (req, res) => {
  try {
    if (!fs.existsSync(fixDir)) {
      return res.status(400).json({ error: 'No fixes directory found.' });
    }
    const fixes = fs.readdirSync(fixDir).filter(f => f.endsWith('.sol')).sort();
    if (fixIteration >= fixes.length) {
      return res.json({ done: true, message: 'No more fixes to apply.' });
    }
    const nextFix = fixes[fixIteration];
    const src = path.join(fixDir, nextFix);
    fs.copyFileSync(src, vulnerablePath);
    fixIteration += 1;
    const { step1, step2 } = await runAuditPipeline();
    const reports = listReports();
    const latestFilename = reports.length ? reports[reports.length - 1] : null;
    const latest = latestFilename ? path.join('reports', latestFilename).replace(/\\/g, '/') : null;
    if (latestFilename) {
      const json = readReportJson(latestFilename);
      pushReportToSecureD(json);
    }
    res.json({ applied: nextFix, iteration: fixIteration, latestReport: latest, step1: { code: step1.code }, step2: { code: step2.code } });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Reset to base vulnerable version and reset iteration counter
app.post('/api/audit/reset', async (req, res) => {
  try {
    const baseFile = path.join(fixDir, '000_VulnerableSwap.sol');
    if (!fs.existsSync(baseFile)) {
      return res.status(400).json({ error: 'Base fix (000_VulnerableSwap.sol) not found.' });
    }
    fs.copyFileSync(baseFile, vulnerablePath);
    fixIteration = 0;
    const { step1, step2 } = await runAuditPipeline();
    const reports = listReports();
    const latestFilename = reports.length ? reports[reports.length - 1] : null;
    const latest = latestFilename ? path.join('reports', latestFilename).replace(/\\/g, '/') : null;
    if (latestFilename) {
      const json = readReportJson(latestFilename);
      pushReportToSecureD(json);
    }
    res.json({ reset: true, iteration: fixIteration, latestReport: latest, step1: { code: step1.code }, step2: { code: step2.code } });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Optional endpoint: return latest report JSON directly (useful for pull-based integrations)
app.get('/api/audit/latest-report', (req, res) => {
  const latest = getLatestReportFilename();
  if (!latest) return res.status(404).json({ error: 'No reports found' });
  const json = readReportJson(latest);
  if (!json) return res.status(500).json({ error: 'Failed to read latest report' });
  res.json(json);
});

// WebSocket for real-time updates (configurable port)
let wss = new WebSocketServer({ port: WS_PORT });

wss.on('listening', () => {
  console.log(`📡 WebSocket server running on port ${WS_PORT}`);
});

wss.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    const fallback = WS_PORT + 1;
    console.warn(`⚠️ WS port ${WS_PORT} in use. Retrying on ${fallback}...`);
    wss = new WebSocketServer({ port: fallback });
    wss.on('listening', () => console.log(`📡 WebSocket server running on port ${fallback}`));
  } else {
    console.error('WebSocket server error:', err);
  }
});

wss.on('connection', (ws) => {
  console.log('Client connected');
  
  ws.on('close', () => {
    console.log('Client disconnected');
  });
  
  // Send periodic updates
  const interval = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update',
        stats: {
          totalDetected: attacks.length,
          frontRunning: attacks.filter(a => a.type === 'front-running').length,
          sandwich: attacks.filter(a => a.type === 'sandwich').length,
          totalValueAtRisk: attacks.reduce((sum, a) => sum + a.estimatedLoss, 0)
        },
        recentAttacks: attacks.slice(0, 5),
        mempoolStats: mempoolData.length > 0 ? mempoolData[mempoolData.length - 1] : null
      }));
    }
  }, 5000);
  
  ws.on('close', () => {
    clearInterval(interval);
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🏎️ DeFi Security Backend running on port ${PORT}`);
  startMempoolMonitoring();
});


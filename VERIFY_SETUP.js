// Quick verification script to check if all necessary files exist
const fs = require('fs');
const path = require('path');

const requiredFiles = [
  'package.json',
  'frontend/package.json',
  'frontend/vite.config.js',
  'frontend/src/App.jsx',
  'frontend/src/main.jsx',
  'frontend/index.html',
  'contracts/package.json',
  'contracts/hardhat.config.js',
  'contracts/contracts/DeFiSwap.sol',
  'backend/package.json',
  'backend/index.js',
  'README.md'
];

console.log('🔍 Verifying project structure...\n');

let allGood = true;
requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ Missing: ${file}`);
    allGood = false;
  }
});

if (allGood) {
  console.log('\n✅ All required files are present!');
  console.log('\n📋 Next steps:');
  console.log('1. Run: cd frontend && npm install && npm run dev');
  console.log('2. Open browser to http://localhost:3000');
  console.log('3. Project should load successfully!');
} else {
  console.log('\n❌ Some files are missing. Please check above.');
}


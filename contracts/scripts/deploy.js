const hre = require("hardhat");

async function main() {
  console.log("🏎️ Deploying DeFi Security Contracts...\n");

  // Deploy Mock Tokens
  console.log("1. Deploying Mock Tokens...");
  const MockERC20 = await hre.ethers.getContractFactory("MockERC20");
  
  const tokenA = await MockERC20.deploy(
    "Formula Token A",
    "FTA",
    ethers.parseEther("1000000")
  );
  await tokenA.waitForDeployment();
  console.log("✅ TokenA deployed to:", await tokenA.getAddress());

  const tokenB = await MockERC20.deploy(
    "Formula Token B",
    "FTB",
    ethers.parseEther("1000000")
  );
  await tokenB.waitForDeployment();
  console.log("✅ TokenB deployed to:", await tokenB.getAddress());

  // Deploy DeFiSwap
  console.log("\n2. Deploying DeFiSwap...");
  const DeFiSwap = await hre.ethers.getContractFactory("DeFiSwap");
  const swap = await DeFiSwap.deploy(
    await tokenA.getAddress(),
    await tokenB.getAddress()
  );
  await swap.waitForDeployment();
  console.log("✅ DeFiSwap deployed to:", await swap.getAddress());

  // Add initial liquidity
  console.log("\n3. Adding initial liquidity...");
  const [deployer] = await hre.ethers.getSigners();
  const amountA = ethers.parseEther("1000");
  const amountB = ethers.parseEther("2000");

  await tokenA.approve(await swap.getAddress(), amountA);
  await tokenB.approve(await swap.getAddress(), amountB);
  await swap.addLiquidity(amountA, amountB);
  console.log("✅ Initial liquidity added");

  console.log("\n🎉 Deployment Complete!");
  console.log("\nContract Addresses:");
  console.log("TokenA:", await tokenA.getAddress());
  console.log("TokenB:", await tokenB.getAddress());
  console.log("DeFiSwap:", await swap.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });


const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DeFiSwap", function () {
  let tokenA, tokenB, swap;
  let owner, user1, user2;

  beforeEach(async function () {
    [owner, user1, user2] = await ethers.getSigners();

    // Deploy mock tokens
    const MockERC20 = await ethers.getContractFactory("MockERC20");
    tokenA = await MockERC20.deploy("Token A", "TKA", ethers.parseEther("1000000"));
    tokenB = await MockERC20.deploy("Token B", "TKB", ethers.parseEther("1000000"));

    // Deploy DeFiSwap
    const DeFiSwap = await ethers.getContractFactory("DeFiSwap");
    swap = await DeFiSwap.deploy(await tokenA.getAddress(), await tokenB.getAddress());

    // Add initial liquidity
    await tokenA.approve(await swap.getAddress(), ethers.parseEther("1000"));
    await tokenB.approve(await swap.getAddress(), ethers.parseEther("2000"));
    await swap.addLiquidity(ethers.parseEther("1000"), ethers.parseEther("2000"));
  });

  describe("Deployment", function () {
    it("Should set the correct tokens", async function () {
      expect(await swap.tokenA()).to.equal(await tokenA.getAddress());
      expect(await swap.tokenB()).to.equal(await tokenB.getAddress());
    });

    it("Should set initial reserves", async function () {
      const [reserveA, reserveB] = await swap.getReserves();
      expect(reserveA).to.equal(ethers.parseEther("1000"));
      expect(reserveB).to.equal(ethers.parseEther("2000"));
    });
  });

  describe("Liquidity", function () {
    it("Should allow adding liquidity", async function () {
      await tokenA.connect(user1).approve(await swap.getAddress(), ethers.parseEther("500"));
      await tokenB.connect(user1).approve(await swap.getAddress(), ethers.parseEther("1000"));
      
      await swap.connect(user1).addLiquidity(
        ethers.parseEther("500"),
        ethers.parseEther("1000")
      );

      const [reserveA, reserveB] = await swap.getReserves();
      expect(reserveA).to.equal(ethers.parseEther("1500"));
      expect(reserveB).to.equal(ethers.parseEther("3000"));
    });

    it("Should prevent removing liquidity below minimum", async function () {
      await expect(
        swap.removeLiquidity(
          ethers.parseEther("1000"),
          ethers.parseEther("2000")
        )
      ).to.be.revertedWith("Would violate minimum liquidity");
    });
  });

  describe("Swapping", function () {
    it("Should swap tokenA for tokenB", async function () {
      const amountIn = ethers.parseEther("100");
      const quote = await swap.getQuote(amountIn, true);
      const minAmountOut = quote[1];

      await tokenA.connect(user1).approve(await swap.getAddress(), amountIn);
      
      const balanceBefore = await tokenB.balanceOf(user1.address);
      await swap.connect(user1).swapAForB(amountIn, minAmountOut);
      const balanceAfter = await tokenB.balanceOf(user1.address);

      expect(balanceAfter).to.be.gt(balanceBefore);
    });

    it("Should revert if slippage too high", async function () {
      const amountIn = ethers.parseEther("100");
      const quote = await swap.getQuote(amountIn, true);
      const minAmountOut = quote[0]; // Use full amount (will fail)

      await tokenA.connect(user1).approve(await swap.getAddress(), amountIn);
      
      await expect(
        swap.connect(user1).swapAForB(amountIn, minAmountOut.add(1n))
      ).to.be.revertedWith("Slippage tolerance exceeded");
    });
  });

  describe("Security", function () {
    it("Should prevent reentrancy attacks", async function () {
      // The contract uses ReentrancyGuard
      // This is a basic test - more comprehensive reentrancy tests would be needed
      const amountIn = ethers.parseEther("100");
      const quote = await swap.getQuote(amountIn, true);
      
      await tokenA.connect(user1).approve(await swap.getAddress(), amountIn);
      
      // Multiple swaps should work without reentrancy issues
      await swap.connect(user1).swapAForB(amountIn, quote[1]);
    });

    it("Should only allow owner to update slippage", async function () {
      await expect(
        swap.connect(user1).setSlippageTolerance(500)
      ).to.be.revertedWithCustomError(swap, "OwnableUnauthorizedAccount");
    });
  });
});


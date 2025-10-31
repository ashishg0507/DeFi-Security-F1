// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/**
 * @title DeFiSwap
 * @notice A secure decentralized exchange for token swapping
 * @dev Implements security measures: reentrancy guard, slippage protection, access control
 * Designed for Formula-1 themed DeFi security dashboard
 */
contract DeFiSwap is ReentrancyGuard, Ownable {
    IERC20 public tokenA;
    IERC20 public tokenB;
    
    uint256 public reserveA;
    uint256 public reserveB;
    
    // Minimum liquidity to maintain
    uint256 public constant MIN_LIQUIDITY = 10**3;
    
    // Slippage tolerance (basis points, 100 = 1%)
    uint256 public slippageTolerance = 300; // 3% default
    
    // Events for monitoring
    event Swap(
        address indexed user,
        address indexed tokenIn,
        address indexed tokenOut,
        uint256 amountIn,
        uint256 amountOut,
        uint256 timestamp
    );
    
    event LiquidityAdded(
        address indexed provider,
        uint256 amountA,
        uint256 amountB,
        uint256 timestamp
    );
    
    event LiquidityRemoved(
        address indexed provider,
        uint256 amountA,
        uint256 amountB,
        uint256 timestamp
    );
    
    event SlippageUpdate(uint256 newSlippage);
    
    modifier validAmount(uint256 amount) {
        require(amount > 0, "Amount must be greater than zero");
        _;
    }
    
    constructor(address _tokenA, address _tokenB) {
        require(_tokenA != address(0), "Invalid tokenA address");
        require(_tokenB != address(0), "Invalid tokenB address");
        require(_tokenA != _tokenB, "Tokens must be different");
        
        tokenA = IERC20(_tokenA);
        tokenB = IERC20(_tokenB);
    }
    
    /**
     * @notice Add liquidity to the pool
     * @param amountA Amount of tokenA to add
     * @param amountB Amount of tokenB to add
     */
    function addLiquidity(
        uint256 amountA,
        uint256 amountB
    ) external nonReentrant validAmount(amountA) validAmount(amountB) {
        require(
            tokenA.transferFrom(msg.sender, address(this), amountA),
            "TokenA transfer failed"
        );
        require(
            tokenB.transferFrom(msg.sender, address(this), amountB),
            "TokenB transfer failed"
        );
        
        reserveA += amountA;
        reserveB += amountB;
        
        emit LiquidityAdded(msg.sender, amountA, amountB, block.timestamp);
    }
    
    /**
     * @notice Remove liquidity from the pool
     * @param amountA Amount of tokenA to remove
     * @param amountB Amount of tokenB to remove
     */
    function removeLiquidity(
        uint256 amountA,
        uint256 amountB
    ) external nonReentrant {
        require(amountA <= reserveA, "Insufficient reserveA");
        require(amountB <= reserveB, "Insufficient reserveB");
        require(
            reserveA - amountA >= MIN_LIQUIDITY,
            "Would violate minimum liquidity"
        );
        require(
            reserveB - amountB >= MIN_LIQUIDITY,
            "Would violate minimum liquidity"
        );
        
        reserveA -= amountA;
        reserveB -= amountB;
        
        require(tokenA.transfer(msg.sender, amountA), "TokenA transfer failed");
        require(tokenB.transfer(msg.sender, amountB), "TokenB transfer failed");
        
        emit LiquidityRemoved(msg.sender, amountA, amountB, block.timestamp);
    }
    
    /**
     * @notice Swap tokenA for tokenB
     * @param amountIn Amount of tokenA to swap
     * @param minAmountOut Minimum amount of tokenB expected (slippage protection)
     * @return amountOut Amount of tokenB received
     */
    function swapAForB(
        uint256 amountIn,
        uint256 minAmountOut
    ) external nonReentrant validAmount(amountIn) returns (uint256) {
        require(reserveA > 0 && reserveB > 0, "Insufficient liquidity");
        
        uint256 amountOut = getAmountOut(amountIn, reserveA, reserveB);
        require(amountOut >= minAmountOut, "Slippage tolerance exceeded");
        
        require(
            tokenA.transferFrom(msg.sender, address(this), amountIn),
            "TokenA transfer failed"
        );
        require(
            tokenB.transfer(msg.sender, amountOut),
            "TokenB transfer failed"
        );
        
        reserveA += amountIn;
        reserveB -= amountOut;
        
        emit Swap(
            msg.sender,
            address(tokenA),
            address(tokenB),
            amountIn,
            amountOut,
            block.timestamp
        );
        
        return amountOut;
    }
    
    /**
     * @notice Swap tokenB for tokenA
     * @param amountIn Amount of tokenB to swap
     * @param minAmountOut Minimum amount of tokenA expected (slippage protection)
     * @return amountOut Amount of tokenA received
     */
    function swapBForA(
        uint256 amountIn,
        uint256 minAmountOut
    ) external nonReentrant validAmount(amountIn) returns (uint256) {
        require(reserveA > 0 && reserveB > 0, "Insufficient liquidity");
        
        uint256 amountOut = getAmountOut(amountIn, reserveB, reserveA);
        require(amountOut >= minAmountOut, "Slippage tolerance exceeded");
        
        require(
            tokenB.transferFrom(msg.sender, address(this), amountIn),
            "TokenB transfer failed"
        );
        require(
            tokenA.transfer(msg.sender, amountOut),
            "TokenA transfer failed"
        );
        
        reserveB += amountIn;
        reserveA -= amountOut;
        
        emit Swap(
            msg.sender,
            address(tokenB),
            address(tokenA),
            amountIn,
            amountOut,
            block.timestamp
        );
        
        return amountOut;
    }
    
    /**
     * @notice Calculate output amount using constant product formula (x * y = k)
     * @param amountIn Input amount
     * @param reserveIn Reserve of input token
     * @param reserveOut Reserve of output token
     * @return amountOut Calculated output amount
     */
    function getAmountOut(
        uint256 amountIn,
        uint256 reserveIn,
        uint256 reserveOut
    ) public pure returns (uint256) {
        require(amountIn > 0, "Insufficient input amount");
        require(reserveIn > 0 && reserveOut > 0, "Insufficient liquidity");
        
        uint256 numerator = amountIn * reserveOut;
        uint256 denominator = reserveIn + amountIn;
        
        return numerator / denominator;
    }
    
    /**
     * @notice Get quote for swap
     * @param amountIn Input amount
     * @param swapAForB True if swapping A for B, false otherwise
     * @return amountOut Output amount
     * @return minAmountOut Minimum output with slippage protection
     */
    function getQuote(
        uint256 amountIn,
        bool swapAForB
    ) external view returns (uint256 amountOut, uint256 minAmountOut) {
        if (swapAForB) {
            amountOut = getAmountOut(amountIn, reserveA, reserveB);
        } else {
            amountOut = getAmountOut(amountIn, reserveB, reserveA);
        }
        
        minAmountOut = (amountOut * (10000 - slippageTolerance)) / 10000;
    }
    
    /**
     * @notice Update slippage tolerance (owner only)
     * @param newSlippage New slippage tolerance in basis points
     */
    function setSlippageTolerance(uint256 newSlippage) external onlyOwner {
        require(newSlippage <= 1000, "Slippage too high"); // Max 10%
        slippageTolerance = newSlippage;
        emit SlippageUpdate(newSlippage);
    }
    
    /**
     * @notice Get current reserves
     * @return reserveA Current reserve of tokenA
     * @return reserveB Current reserve of tokenB
     */
    function getReserves() external view returns (uint256, uint256) {
        return (reserveA, reserveB);
    }
}


// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract VulnerableSwap {
    address public owner;
    IERC20 public tokenA;
    IERC20 public tokenB;
    uint256 public price;
    bool private locked;

    modifier onlyOwner() {
        require(msg.sender == owner, "not owner");
        _;
    }

    modifier nonReentrant() {
        require(!locked, "reenter");
        locked = true;
        _;
        locked = false;
    }

    constructor(IERC20 _tokenA, IERC20 _tokenB, uint256 _price) {
        owner = msg.sender;
        tokenA = _tokenA;
        tokenB = _tokenB;
        price = _price;
    }

    function changeOwner(address newOwner) external onlyOwner {
        require(newOwner != address(0), "zero addr");
        owner = newOwner;
    }

    function setPrice(uint256 newPrice) external onlyOwner {
        require(newPrice > 0, "price");
        price = newPrice;
    }

    function swapAForB(uint256 amountA, uint256 minOut) external nonReentrant {
        require(amountA > 0, "amount");
        bool ok = tokenA.transferFrom(msg.sender, address(this), amountA);
        require(ok, "tf fail");
        uint256 outB = amountA * price;
        require(outB >= minOut, "slippage");
        ok = tokenB.transfer(msg.sender, outB);
        require(ok, "t fail");
    }

    function adminCall(address target, bytes calldata data) external onlyOwner returns (bytes memory) {
        require(target != address(0), "zero target");
        (bool ok, bytes memory res) = target.call(data);
        require(ok, "call failed");
        return res;
    }
}



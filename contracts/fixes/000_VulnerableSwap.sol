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
    uint256 public price; // tokenB per tokenA (naive)

    constructor(IERC20 _tokenA, IERC20 _tokenB, uint256 _price) {
        owner = msg.sender;
        tokenA = _tokenA;
        tokenB = _tokenB;
        price = _price;
    }

    function changeOwner(address newOwner) external {
        owner = newOwner; // no access control
    }

    function swapAForB(uint256 amountA) external {
        tokenA.transferFrom(msg.sender, address(this), amountA); // unchecked
        uint256 outB = amountA * price;
        tokenB.transfer(msg.sender, outB); // unchecked
    }

    function adminCall(address target, bytes calldata data) external returns (bytes memory) {
        require(msg.sender == owner, "not owner");
        (bool ok, bytes memory res) = target.call(data);
        require(ok, "call failed");
        return res;
    }
}



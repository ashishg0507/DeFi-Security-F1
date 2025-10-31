// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DemoCounter
 * @notice Minimal example contract for demos and testing flows
 * @dev Uses Solidity 0.8.20 (with built-in overflow checks)
 */
contract DemoCounter {
    uint256 private count;

    event Increment(address indexed caller, uint256 by, uint256 newValue);
    event Decrement(address indexed caller, uint256 by, uint256 newValue);
    event Set(address indexed caller, uint256 newValue);

    function get() external view returns (uint256) {
        return count;
    }

    function set(uint256 newValue) external {
        count = newValue;
        emit Set(msg.sender, newValue);
    }

    function increment(uint256 by) external {
        count += by;
        emit Increment(msg.sender, by, count);
    }

    function decrement(uint256 by) external {
        require(by <= count, "underflow");
        count -= by;
        emit Decrement(msg.sender, by, count);
    }
}



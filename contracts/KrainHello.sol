// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title KrainHello
/// @notice A small, harmless contract for testing Solidity deployment on KRAIN Testnet.
contract KrainHello {
    string public message;
    address public immutable deployer;
    uint256 public updateCount;

    event MessageUpdated(address indexed updater, string newMessage, uint256 updateCount);

    constructor(string memory initialMessage) {
        deployer = msg.sender;
        message = initialMessage;
        emit MessageUpdated(msg.sender, initialMessage, 0);
    }

    function setMessage(string calldata newMessage) external {
        message = newMessage;
        updateCount += 1;
        emit MessageUpdated(msg.sender, newMessage, updateCount);
    }
}

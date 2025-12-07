// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";

using SafeERC20 for IERC20;

contract TokenShop is Pausable, Ownable {
    IERC20 public token;
    uint public tokensPerEth = 100; // Rate: 1 ETH = 100 GameTokens

    event TokensPurchased(address buyer, uint256 amount);
    event TokensSold(address seller, uint256 amount);

    constructor(address _tokenAddress) Ownable(msg.sender) {
        token = IERC20(_tokenAddress);
    }

    receive() external payable {}

    // BUY: User sends ETH -> Gets Tokens
    function buyTokens() external payable whenNotPaused {
        require(msg.value > 0, "Send ETH to buy");
        uint256 amountToBuy = msg.value * tokensPerEth;
        
        require(token.balanceOf(address(this)) >= amountToBuy, "Shop sold out");
        token.safeTransfer(msg.sender, amountToBuy);
        emit TokensPurchased(msg.sender, amountToBuy);
    }

    // SELL: User sends Tokens -> Gets ETH
    function sellTokens(uint256 amount) external whenNotPaused {
        require(amount > 0, "Amount must be > 0");
        uint256 ethAmount = amount / tokensPerEth;
        require(address(this).balance >= ethAmount, "Shop low on ETH");

        token.safeTransferFrom(msg.sender, address(this), amount);
        payable(msg.sender).transfer(ethAmount);
        emit TokensSold(msg.sender, amount);
    }

    function withdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
}
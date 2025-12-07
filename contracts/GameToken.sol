// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract GameToken is ERC20, ERC20Burnable, Ownable {
    // Constructor: Sets name to "GameToken" and symbol to "GT"
    // "initialOwner" is the wallet address that can mint new tokens (your backend)
    constructor(address initialOwner) 
        ERC20("GameToken", "GT") 
        Ownable(initialOwner) 
    {}

    // Mint Function: Only the Owner (Game Server) can create tokens for winners
    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }

    // Spend Function: Anyone can burn their own tokens (buying items in store)
    function spendTokens(uint256 amount) public {
        _burn(msg.sender, amount);
    }
}
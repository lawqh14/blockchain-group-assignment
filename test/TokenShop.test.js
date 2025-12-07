const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('TokenShop System', function () {
  let GameToken, token, TokenShop, shop;
  let owner, player1;

  beforeEach(async function () {
    // 1. Setup Accounts
    [owner, player1] = await ethers.getSigners();

    // 2. Deploy GameToken
    GameToken = await ethers.getContractFactory('GameToken');
    token = await GameToken.deploy(owner.address);

    // 3. Deploy TokenShop
    TokenShop = await ethers.getContractFactory('TokenShop');
    shop = await TokenShop.deploy(token.target); // Note: In newer Hardhat, use .target instead of .address

    // 4. Seed the Shop (Give it Inventory and Cash)
    // Mint 1000 tokens to the shop
    await token.mint(shop.target, ethers.parseEther('1000'));
    // Send 10 ETH to the shop
    await owner.sendTransaction({
      to: shop.target,
      value: ethers.parseEther('10'),
    });
  });

  it('Should allow a player to buy tokens', async function () {
    // Player 1 buys 10 tokens (Cost = 0.1 ETH because rate is 100)
    // 0.1 ETH * 100 = 10 tokens
    await shop.connect(player1).buyTokens({ value: ethers.parseEther('0.1') });

    // Check Player's Balance
    const playerBalance = await token.balanceOf(player1.address);
    expect(playerBalance).to.equal(ethers.parseEther('10'));
  });

  it('Should allow a player to sell tokens', async function () {
    // 1. Player buys 10 tokens first
    await shop.connect(player1).buyTokens({ value: ethers.parseEther('0.1') });

    // 2. Player MUST approve the shop to take their tokens back
    await token.connect(player1).approve(shop.target, ethers.parseEther('10'));

    // 3. Player sells the 10 tokens
    await shop.connect(player1).sellTokens(ethers.parseEther('10'));

    // 4. Check Final Balance (Should be 0)
    const playerBalance = await token.balanceOf(player1.address);
    expect(playerBalance).to.equal(0);
  });

  it('Should fail if player tries to sell without owning tokens', async function () {
    await expect(shop.connect(player1).sellTokens(ethers.parseEther('50'))).to
      .be.reverted; // We expect this to fail
  });
});

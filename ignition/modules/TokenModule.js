const { buildModule } = require('@nomicfoundation/hardhat-ignition/modules');

module.exports = buildModule('TokenModule', (m) => {
  // Get the first account from the blockchain (Admin/Backend Wallet)
  const owner = m.getAccount(0);

  // Deploy "GameToken" and pass the owner address to the constructor
  const token = m.contract('GameToken', [owner]);
  // Deploy the Store (TokenShop)
  const shop = m.contract('TokenShop', [token]);
  return { token };
});

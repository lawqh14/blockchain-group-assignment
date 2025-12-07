const hre = require('hardhat');

async function main() {
  const TOKEN_ADDR = '0xB7f8BC63BbcaD18155201308C8f3540b07f84F5e';
  const SHOP_ADDR = '0xA51c1fc2f0D1a1b8494Ed1FE312d7C3a78Ed91C0';

  const [owner] = await hre.ethers.getSigners();
  const token = await hre.ethers.getContractAt('GameToken', TOKEN_ADDR);

  console.log('--- Seeding the Shop ---');

  console.log('Minting tokens to shop...');
  const mintTx = await token.mint(SHOP_ADDR, hre.ethers.parseEther('10000'));
  await mintTx.wait();
  console.log('✅ Shop received 10,000 GameTokens');

  console.log('Sending ETH to shop...');
  const tx = await owner.sendTransaction({
    to: SHOP_ADDR,
    value: hre.ethers.parseEther('1000.0'),
  });
  await tx.wait();
  console.log('✅ Shop received 10 ETH');

  console.log('--- Ready for Trading! ---');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

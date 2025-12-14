// pages/api/submit-score.js
import { Pool } from 'pg';
import { ethers } from 'ethers';

// 1. Setup Database Connection
const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  host: process.env.DB_HOST,
  port: 5432,
  database: process.env.DB_NAME,
});

// 2. Setup Blockchain Connection
const provider = new ethers.JsonRpcProvider(process.env.JSON_RPC_URL);
const adminWallet = new ethers.Wallet(process.env.ADMIN_PRIVATE_KEY, provider);

const contractABI = ["function mint(address to, uint256 amount) public"];
const tokenContract = new ethers.Contract(process.env.CONTRACT_ADDRESS, contractABI, adminWallet);

export default async function handler(req, res) {
  // Security: Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { walletAddress, score } = req.body;

  if (!walletAddress || !score) {
    return res.status(400).json({ error: "Missing walletAddress or score" });
  }

  try {
    console.log(`Processing score: ${score} for ${walletAddress}`);

    // --- PART A: Save to Postgres (Web2) ---
    const query = `
      INSERT INTO users (wallet_address, high_score)
      VALUES ($1, $2)
      ON CONFLICT (wallet_address) 
      DO UPDATE SET high_score = GREATEST(users.high_score, EXCLUDED.high_score)
    `;
    await pool.query(query, [walletAddress, score]);

    // --- PART B: Mint Tokens (Web3) ---
    // Reward: 10 Tokens
    const rewardAmount = ethers.parseUnits("10", 18); 
    
    console.log("Minting tokens...");
    const tx = await tokenContract.mint(walletAddress, rewardAmount);
    await tx.wait();

    res.status(200).json({ 
      success: true, 
      message: "Score saved and 10 Tokens minted!",
      txHash: tx.hash
    });

  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error.message });
  }
}
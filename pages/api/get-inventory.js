import { Pool } from 'pg';

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  host: process.env.DB_HOST,
  port: 5432,
  database: process.env.DB_NAME,
});

// THIS LINE BELOW IS CRITICAL - It must say "export default"
export default async function handler(req, res) {
  // 1. Get the wallet address from the URL
  const { walletAddress } = req.query;

  if (!walletAddress) {
    return res.status(400).json({ error: "Missing wallet address" });
  }

  try {
    // 2. Query the database
    const result = await pool.query(
      'SELECT item_id, item_name, purchase_date FROM inventory WHERE wallet_address = $1',
      [walletAddress]
    );

    // 3. Return the results
    res.status(200).json({ items: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
}
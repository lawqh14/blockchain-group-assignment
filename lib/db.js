import { Pool } from 'pg';

// This connects to your local Postgres database
const pool = new Pool({
  user: 'postgres',        // Default Postgres username
  password: 'password123', // <--- CHANGE THIS to the password you set during install
  host: 'localhost',
  port: 5432,
  database: 'blockchain_game_db', // The database name you created in pgAdmin
});

export default pool;
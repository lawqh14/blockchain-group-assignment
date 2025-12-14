-- DATABASE SETUP INSTRUCTIONS
-- 1. Install PostgreSQL and pgAdmin 4
-- 2. Create a database named: blockchain_game_db
-- 3. Open Query Tool and run the following commands:

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    wallet_address VARCHAR(42) PRIMARY KEY,
    username VARCHAR(50),
    high_score INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Inventory Table
CREATE TABLE IF NOT EXISTS inventory (
    id SERIAL PRIMARY KEY,
    wallet_address VARCHAR(42) REFERENCES users(wallet_address),
    item_id VARCHAR(50),
    item_name VARCHAR(100),
    purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- (Optional) Insert Mock Data for Testing
INSERT INTO users (wallet_address, high_score)
VALUES ('0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199', 500)
ON CONFLICT (wallet_address) DO NOTHING;

INSERT INTO inventory (wallet_address, item_id, item_name)
VALUES ('0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199', 'sword_001', 'Starter Sword');
-- Server/sql/migration_add_profile_and_institution.sql
-- Adds profile and college-specific fields if missing

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS bio TEXT,
  ADD COLUMN IF NOT EXISTS institution_id INT;

-- Example institutions table (optional)
CREATE TABLE IF NOT EXISTS institutions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Example update for existing users
UPDATE users SET institution_id = 1 WHERE institution_id IS NULL;

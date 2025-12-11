-- Server/sql/institutions.sql
CREATE TABLE IF NOT EXISTS institutions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO institutions (name, code) VALUES
('National Institute of Technology, Warangal', 'NITW'),
('Indian Institute of Technology, Hyderabad', 'IITH'),
('Osmania University', 'OU'),
('Kakatiya University', 'KU'),
('JNTU Hyderabad', 'JNTUH')
ON DUPLICATE KEY UPDATE name = VALUES(name);

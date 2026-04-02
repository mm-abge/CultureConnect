-- CultureConnect MySQL Schema
-- Run this if you prefer manual DB setup over Sequelize sync

CREATE DATABASE IF NOT EXISTS cultureconnect;
USE cultureconnect;

-- Areas table
CREATE TABLE IF NOT EXISTS areas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- SMEs table
CREATE TABLE IF NOT EXISTS smes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  contact VARCHAR(200) NOT NULL,
  portfolio_link VARCHAR(500),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sme_id INT NOT NULL,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  status ENUM('available','unavailable') DEFAULT 'available',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (sme_id) REFERENCES smes(id) ON DELETE CASCADE,
  UNIQUE KEY unique_sme_product (sme_id, name)
);

-- Residents table
CREATE TABLE IF NOT EXISTS residents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  area_id INT NOT NULL,
  age_group VARCHAR(30) NOT NULL,
  gender VARCHAR(20) NOT NULL,
  interests TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (area_id) REFERENCES areas(id) ON DELETE CASCADE
);

-- Votes table
CREATE TABLE IF NOT EXISTS votes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resident_id INT NOT NULL,
  product_id INT NOT NULL,
  value ENUM('Yes','No') NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (resident_id) REFERENCES residents(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY unique_vote (resident_id, product_id)
);

-- Leaderboard View (custom SQL query)
-- Ranks products by total "Yes" votes
CREATE OR REPLACE VIEW product_leaderboard AS
SELECT 
  p.id,
  p.name,
  p.price,
  p.category,
  s.name AS sme_name,
  COUNT(CASE WHEN v.value = 'Yes' THEN 1 END) AS yes_votes,
  COUNT(CASE WHEN v.value = 'No' THEN 1 END) AS no_votes,
  COUNT(v.id) AS total_votes
FROM products p
LEFT JOIN votes v ON p.id = v.product_id
LEFT JOIN smes s ON p.sme_id = s.id
GROUP BY p.id, p.name, p.price, p.category, s.name
ORDER BY yes_votes DESC;

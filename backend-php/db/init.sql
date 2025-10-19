-- SQL schema for Central Bet Africa backend (MySQL)
-- Run: mysql -u root -p < init.sql

CREATE DATABASE IF NOT EXISTS central_bet_africa CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE central_bet_africa;

-- Users & Auth
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  role ENUM('user','admin') DEFAULT 'user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE api_tokens (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  token CHAR(64) NOT NULL,
  expires_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Accounts and transactions
CREATE TABLE accounts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  balance DECIMAL(18,2) DEFAULT 0,
  currency CHAR(3) DEFAULT 'CDF',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  account_id INT NOT NULL,
  type ENUM('deposit','withdrawal','bet_stake','bet_win','adjustment') NOT NULL,
  amount DECIMAL(18,2) NOT NULL,
  meta JSON NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);

-- Sports / structure
CREATE TABLE sports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE championships (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sport_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  country VARCHAR(100),
  season VARCHAR(50),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE CASCADE
);

CREATE TABLE teams (
  id INT AUTO_INCREMENT PRIMARY KEY,
  championship_id INT NULL,
  name VARCHAR(255) NOT NULL,
  short_name VARCHAR(100),
  slug VARCHAR(255),
  logo VARCHAR(255) NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (championship_id) REFERENCES championships(id) ON DELETE SET NULL
);

CREATE TABLE team_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  team_id INT NOT NULL,
  season VARCHAR(50),
  matches_played INT DEFAULT 0,
  wins INT DEFAULT 0,
  draws INT DEFAULT 0,
  losses INT DEFAULT 0,
  goals_for INT DEFAULT 0,
  goals_against INT DEFAULT 0,
  points INT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE
);

-- Matches and events
CREATE TABLE matches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  championship_id INT NULL,
  home_team_id INT NOT NULL,
  away_team_id INT NOT NULL,
  start_time DATETIME NOT NULL,
  status ENUM('scheduled','live','finished','cancelled') DEFAULT 'scheduled',
  home_score INT DEFAULT 0,
  away_score INT DEFAULT 0,
  minute INT DEFAULT 0,
  venue VARCHAR(255),
  odds JSON NULL,
  meta JSON NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (championship_id) REFERENCES championships(id) ON DELETE SET NULL,
  FOREIGN KEY (home_team_id) REFERENCES teams(id) ON DELETE CASCADE,
  FOREIGN KEY (away_team_id) REFERENCES teams(id) ON DELETE CASCADE
);

CREATE TABLE match_events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  match_id INT NOT NULL,
  minute INT,
  team ENUM('home','away','neutral'),
  type VARCHAR(100),
  player VARCHAR(255),
  description TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE
);

-- Bets
CREATE TABLE bets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  stake DECIMAL(18,2) NOT NULL,
  potential_return DECIMAL(18,2) NOT NULL,
  status ENUM('open','won','lost','cancelled') DEFAULT 'open',
  placed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  settled_at DATETIME NULL,
  meta JSON NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE bet_selections (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bet_id INT NOT NULL,
  match_id INT NOT NULL,
  market VARCHAR(255) NOT NULL,
  selection VARCHAR(255) NOT NULL,
  odds DECIMAL(10,3) NOT NULL,
  result ENUM('pending','won','lost') DEFAULT 'pending',
  FOREIGN KEY (bet_id) REFERENCES bets(id) ON DELETE CASCADE,
  FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE
);

CREATE TABLE bet_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bet_id INT NOT NULL,
  action VARCHAR(255) NOT NULL,
  meta JSON NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (bet_id) REFERENCES bets(id) ON DELETE CASCADE
);

-- Indexes for performance
CREATE INDEX idx_matches_start_time ON matches(start_time);
CREATE INDEX idx_matches_status ON matches(status);
CREATE INDEX idx_teams_championship ON teams(championship_id);
CREATE INDEX idx_bets_user ON bets(user_id);

-- Seed some basic sports and championship data
INSERT INTO sports (name, slug) VALUES ('Football', 'football') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO championships (sport_id, name, country, season) VALUES (1, 'Ligue des Champions CAF', 'CAF', '2024') ON DUPLICATE KEY UPDATE name=name;

COMMIT;

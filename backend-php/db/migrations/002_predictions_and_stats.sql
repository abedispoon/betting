-- Add prediction-related tables
CREATE TABLE match_predictions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  match_id INT NOT NULL,
  prediction_type ENUM('home','draw','away') NOT NULL,
  confidence ENUM('low','medium','high') NOT NULL,
  explanation TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  accuracy DECIMAL(5,2) DEFAULT NULL,
  odds DECIMAL(10,3) NOT NULL,
  FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE
);

-- Add detailed team statistics table
CREATE TABLE team_statistics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  team_id INT NOT NULL,
  match_id INT NOT NULL,
  shots_total INT DEFAULT 0,
  shots_on_target INT DEFAULT 0,
  possession DECIMAL(5,2) DEFAULT 0,
  passes_total INT DEFAULT 0,
  pass_accuracy DECIMAL(5,2) DEFAULT 0,
  fouls_committed INT DEFAULT 0,
  yellow_cards INT DEFAULT 0,
  red_cards INT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
  FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE
);

-- Add head-to-head record table
CREATE TABLE head_to_head (
  id INT AUTO_INCREMENT PRIMARY KEY,
  team1_id INT NOT NULL,
  team2_id INT NOT NULL,
  matches_played INT DEFAULT 0,
  team1_wins INT DEFAULT 0,
  team2_wins INT DEFAULT 0,
  draws INT DEFAULT 0,
  last_updated DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (team1_id) REFERENCES teams(id) ON DELETE CASCADE,
  FOREIGN KEY (team2_id) REFERENCES teams(id) ON DELETE CASCADE,
  UNIQUE KEY unique_teams (team1_id, team2_id)
);

-- Add indexes for performance
CREATE INDEX idx_match_predictions_match ON match_predictions(match_id);
CREATE INDEX idx_team_statistics_team ON team_statistics(team_id);
CREATE INDEX idx_team_statistics_match ON team_statistics(match_id);
CREATE INDEX idx_head_to_head_teams ON head_to_head(team1_id, team2_id);
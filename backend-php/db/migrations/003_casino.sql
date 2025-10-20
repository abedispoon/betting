-- Casino schema: games catalog and spins ledger
USE central_bet_africa;

CREATE TABLE IF NOT EXISTS casino_games (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  type ENUM('slot','roulette','blackjack','poker','dice','other') NOT NULL DEFAULT 'slot',
  config JSON NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS casino_spins (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  account_id INT NOT NULL,
  game_id INT NOT NULL,
  bet_amount DECIMAL(18,2) NOT NULL,
  payout_amount DECIMAL(18,2) NOT NULL DEFAULT 0,
  result JSON NOT NULL,
  rng_seed BIGINT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE,
  FOREIGN KEY (game_id) REFERENCES casino_games(id) ON DELETE CASCADE,
  INDEX idx_spins_user_created (user_id, created_at)
);

-- Seed a default 3-reel slot with simple paytable
INSERT INTO casino_games (slug, name, type, config)
VALUES (
  'simple-3-reel',
  'Simple 3-Reel Slot',
  'slot',
  JSON_OBJECT(
    'reels', 3,
    'symbols', JSON_ARRAY('CHERRY','BELL','LEMON','STAR','DIAMOND'),
    'payouts', JSON_OBJECT(
      'CHERRY-CHERRY-CHERRY', 10,
      'BELL-BELL-BELL', 8,
      'LEMON-LEMON-LEMON', 5,
      'STAR-STAR-STAR', 4,
      'DIAMOND-DIAMOND-DIAMOND', 20
    )
  )
)
ON DUPLICATE KEY UPDATE name=VALUES(name);

COMMIT;

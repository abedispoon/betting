-- SQL seeder for Central Bet Africa
-- This file mirrors the inserts performed by backend-php/db/seed.php
-- Usage (MySQL):
-- 1) Create the database/schema from init.sql if you haven't already:
--    mysql -u root -p < backend-php/db/init.sql
-- 2) Generate a password hash for the seeded password (pass123) using PHP
--    Example (Windows / XAMPP):
--      "C:\\xampp\\php\\php.exe" -r "echo password_hash('pass123', PASSWORD_DEFAULT).PHP_EOL;"
--    Paste the resulting string (including the $2y$...) replacing the __PASS_HASH__ placeholders below
-- 3) Import this SQL:
--    mysql -u root -p central_bet_africa < backend-php/db/seed.sql

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE `bet_history`;
TRUNCATE TABLE `bet_selections`;
TRUNCATE TABLE `bets`;
TRUNCATE TABLE `transactions`;
TRUNCATE TABLE `match_events`;
TRUNCATE TABLE `matches`;
TRUNCATE TABLE `team_history`;
TRUNCATE TABLE `teams`;
TRUNCATE TABLE `championships`;
TRUNCATE TABLE `sports`;
TRUNCATE TABLE `accounts`;
TRUNCATE TABLE `api_tokens`;
TRUNCATE TABLE `users`;
SET FOREIGN_KEY_CHECKS = 1;

-- Users (ids 1..5) - replace __PASS_HASH__ with a real hash produced by PHP as noted above
INSERT INTO users (id, username, email, password_hash, full_name, role, created_at) VALUES
(1, 'jean', 'jean@example.com', '__PASS_HASH__', 'Jean Dupont', 'user', '2023-01-15 00:00:00'),
(2, 'marie', 'marie@example.com', '__PASS_HASH__', 'Marie Koné', 'user', '2023-02-22 00:00:00'),
(3, 'ibrahim', 'ibrahim@example.com', '__PASS_HASH__', 'Ibrahim Sanogo', 'user', '2023-03-10 00:00:00'),
(4, 'admin', 'admin@centralbet.com', '__PASS_HASH__', 'Admin Principal', 'admin', '2022-12-01 00:00:00'),
(5, 'sophie', 'sophie@example.com', '__PASS_HASH__', 'Sophie Mbala', 'user', '2023-04-05 00:00:00');

-- Accounts (initial balances)
INSERT INTO accounts (id, user_id, balance, currency, created_at) VALUES
(1, 1, 25000.00, 'CDF', NOW()),
(2, 2, 12500.00, 'CDF', NOW()),
(3, 3, 5000.00, 'CDF', NOW()),
(4, 4, 50000.00, 'CDF', NOW()),
(5, 5, 0.00, 'CDF', NOW());

-- Transactions: create a deposit transaction for each seeded account
INSERT INTO transactions (account_id, type, amount, meta, created_at) VALUES
(1, 'deposit', 25000.00, JSON_OBJECT('seed', true), NOW()),
(2, 'deposit', 12500.00, JSON_OBJECT('seed', true), NOW()),
(3, 'deposit', 5000.00, JSON_OBJECT('seed', true), NOW()),
(4, 'deposit', 50000.00, JSON_OBJECT('seed', true), NOW());

-- Sports
INSERT INTO sports (id, name, slug, created_at) VALUES
(1, 'Football', 'football', NOW()),
(2, 'Basketball', 'basketball', NOW()),
(3, 'Other', 'other', NOW());

-- Championships (assign explicit ids)
INSERT INTO championships (id, sport_id, name, country, season, created_at) VALUES
(1, 1, 'Premier League (Angleterre)', 'GBR', '2024', NOW()),
(2, 1, 'La Liga (Espagne)', 'ESP', '2024', NOW()),
(3, 1, 'Serie A (Italie)', 'ITA', '2024', NOW()),
(4, 1, 'Bundesliga (Allemagne)', 'DEU', '2024', NOW()),
(5, 1, 'Ligue 1 (France)', 'FRA', '2024', NOW()),
(6, 1, 'Ligue des Champions CAF', 'CAF', '2024', NOW()),
(7, 1, 'Elite One (Cameroun)', 'CMR', '2024', NOW()),
(8, 1, 'Ligue 1 (Gabon)', 'GAB', '2024', NOW()),
(9, 2, 'BAL (Basketball Africa League)', 'AFR', '2024', NOW()),
(10, 2, 'Championnat du Congo', 'COG', '2024', NOW()),
(11, 2, 'NBA (États-Unis)', 'USA', '2024', NOW()),
(12, 3, 'Coupe d\'Afrique de Handball', 'AFR', '2024', NOW()),
(13, 3, 'All Africa Games - Volley', 'AFR', '2024', NOW()),
(14, 3, 'Roland Garros (Tennis)', 'FRA', '2024', NOW()),
(15, 3, 'ATP Masters (Tennis)', 'INT', '2024', NOW());

-- Teams (generate ids sequentially). short_name is a truncated version.
INSERT INTO teams (id, championship_id, name, short_name, slug, created_at) VALUES
(1, 1, 'Manchester City', 'Manchester City', 'manchester-city', NOW()),
(2, 1, 'Arsenal', 'Arsenal', 'arsenal', NOW()),
(3, 1, 'Liverpool', 'Liverpool', 'liverpool', NOW()),
(4, 1, 'Chelsea', 'Chelsea', 'chelsea', NOW()),
(5, 2, 'Real Madrid', 'Real Madrid', 'real-madrid', NOW()),
(6, 2, 'Barcelona', 'Barcelona', 'barcelona', NOW()),
(7, 2, 'Atletico Madrid', 'Atletico Madrid', 'atletico-madrid', NOW()),
(8, 2, 'Sevilla', 'Sevilla', 'sevilla', NOW()),
(9, 3, 'Inter Milan', 'Inter Milan', 'inter-milan', NOW()),
(10, 3, 'Juventus', 'Juventus', 'juventus', NOW()),
(11, 3, 'AC Milan', 'AC Milan', 'ac-milan', NOW()),
(12, 3, 'Napoli', 'Napoli', 'napoli', NOW()),
(13, 4, 'Bayern Munich', 'Bayern Munich', 'bayern-munich', NOW()),
(14, 4, 'Borussia Dortmund', 'Borussia Dortmund', 'borussia-dortmund', NOW()),
(15, 4, 'RB Leipzig', 'RB Leipzig', 'rb-leipzig', NOW()),
(16, 4, 'Leverkusen', 'Leverkusen', 'leverkusen', NOW()),
(17, 5, 'PSG', 'PSG', 'psg', NOW()),
(18, 5, 'Marseille', 'Marseille', 'marseille', NOW()),
(19, 5, 'Lyon', 'Lyon', 'lyon', NOW()),
(20, 5, 'Monaco', 'Monaco', 'monaco', NOW()),
(21, 6, 'TP Mazembe', 'TP Mazembe', 'tp-mazembe', NOW()),
(22, 6, 'Al Ahly', 'Al Ahly', 'al-ahly', NOW()),
(23, 7, 'Coton Sport', 'Coton Sport', 'coton-sport', NOW()),
(24, 7, 'Canon Yaound\'e', 'Canon Yaounde', 'canon-yaounde', NOW()),
(25, 8, 'CF Mounana', 'CF Mounana', 'cf-mounana', NOW()),
(26, 8, 'AS Mangasport', 'AS Mangasport', 'as-mangasport', NOW()),
(27, 9, 'AS Douanes', 'AS Douanes', 'as-douanes', NOW()),
(28, 9, 'US Monastir', 'US Monastir', 'us-monastir', NOW()),
(29, 10, 'BC Malembe', 'BC Malembe', 'bc-malembe', NOW()),
(30, 10, 'Inter Club', 'Inter Club', 'inter-club', NOW()),
(31, 11, 'LA Lakers', 'LA Lakers', 'la-lakers', NOW()),
(32, 11, 'Boston Celtics', 'Boston Celtics', 'boston-celtics', NOW()),
(33, 11, 'Golden State', 'Golden State', 'golden-state', NOW()),
(34, 11, 'Brooklyn Nets', 'Brooklyn Nets', 'brooklyn-nets', NOW()),
(35, 12, 'Égypte', 'Égypte', 'egypte', NOW()),
(36, 12, 'Angola', 'Angola', 'angola', NOW()),
(37, 13, 'Cameroun', 'Cameroun', 'cameroun', NOW()),
(38, 13, 'Kenya', 'Kenya', 'kenya', NOW()),
(39, 14, 'Djokovic', 'Djokovic', 'djokovic', NOW()),
(40, 14, 'Nadal', 'Nadal', 'nadal', NOW()),
(41, 15, 'Alcaraz', 'Alcaraz', 'alcaraz', NOW()),
(42, 15, 'Medvedev', 'Medvedev', 'medvedev', NOW());

-- Team history placeholders
INSERT INTO team_history (team_id, season, matches_played, wins, draws, losses, goals_for, goals_against, points, created_at) VALUES
(1, '2024', 0, 0, 0, 0, 0, 0, 0, NOW()),
(2, '2024', 0, 0, 0, 0, 0, 0, 0, NOW());
-- (Additional teams can have team_history rows added by running the PHP seeder)

-- Matches (use simplified dates: today for 'Aujourd\'hui', tomorrow for 'Demain')
-- We'll set start_time to current date with the times used in seed.php
-- For reproducibility choose static dates relative to import: use CURDATE() and DATE_ADD

-- Match 1: Manchester City vs Arsenal (Premier League)
INSERT INTO matches (id, championship_id, home_team_id, away_team_id, start_time, status, venue, odds, meta, created_at) VALUES
(1, 1, 1, 2, CONCAT(CURDATE(), ' 14:30:00'), 'scheduled', NULL, JSON_OBJECT('home', 1.85, 'draw', 3.5, 'away', 4.2), JSON_OBJECT('source','seed'), NOW()),
(2, 1, 3, 4, CONCAT(CURDATE(), ' 17:00:00'), 'scheduled', NULL, JSON_OBJECT('home', 2.1, 'draw', 3.4, 'away', 3.2), JSON_OBJECT('source','seed'), NOW()),
(3, 2, 5, 6, CONCAT(CURDATE(), ' 20:00:00'), 'live', NULL, JSON_OBJECT('home', 2.25, 'draw', 3.3, 'away', 3.0), JSON_OBJECT('source','seed'), NOW()),
(4, 2, 7, 8, CONCAT(CURDATE(), ' 18:30:00'), 'scheduled', NULL, JSON_OBJECT('home', 1.7, 'draw', 3.6, 'away', 4.8), JSON_OBJECT('source','seed'), NOW()),
(5, 3, 9, 10, CONCAT(CURDATE(), ' 20:45:00'), 'scheduled', NULL, JSON_OBJECT('home', 2.05, 'draw', 3.2, 'away', 3.6), JSON_OBJECT('source','seed'), NOW()),
(6, 3, 11, 12, CONCAT(DATE_ADD(CURDATE(), INTERVAL 1 DAY), ' 15:00:00'), 'scheduled', NULL, JSON_OBJECT('home', 2.2, 'draw', 3.25, 'away', 3.1), JSON_OBJECT('source','seed'), NOW()),
(7, 4, 13, 14, CONCAT(CURDATE(), ' 18:30:00'), 'scheduled', NULL, JSON_OBJECT('home', 1.65, 'draw', 4.0, 'away', 4.5), JSON_OBJECT('source','seed'), NOW()),
(8, 4, 15, 16, CONCAT(DATE_ADD(CURDATE(), INTERVAL 1 DAY), ' 15:30:00'), 'scheduled', NULL, JSON_OBJECT('home', 2.3, 'draw', 3.3, 'away', 2.9), JSON_OBJECT('source','seed'), NOW()),
(9, 5, 17, 18, CONCAT(DATE_ADD(CURDATE(), INTERVAL 1 DAY), ' 20:45:00'), 'scheduled', NULL, JSON_OBJECT('home', 1.4, 'draw', 4.6, 'away', 7.0), JSON_OBJECT('source','seed'), NOW());

-- Insert a sample match event for any live matches (match id 3 is live above)
INSERT INTO match_events (match_id, minute, team, type, player, description, created_at) VALUES
(3, 10, 'home', 'goal', 'Seed Player', 'But seed example', NOW());

-- Create a sample bet for user 1 on match 1
INSERT INTO bets (id, user_id, stake, potential_return, status, placed_at, meta) VALUES
(1, 1, 1000.00, 1850.00, 'open', NOW(), JSON_OBJECT('seed', true));

INSERT INTO bet_selections (id, bet_id, match_id, market, selection, odds, result) VALUES
(1, 1, 1, '1X2', '1', 1.85, 'pending');

-- Debit account 1 for the stake and record transaction
UPDATE accounts SET balance = balance - 1000.00 WHERE id = 1;
INSERT INTO transactions (account_id, type, amount, meta, created_at) VALUES
(1, 'bet_stake', 1000.00, JSON_OBJECT('bet_id', 1), NOW());

-- Optional: add a bet history row
INSERT INTO bet_history (bet_id, action, meta, created_at) VALUES
(1, 'placed', JSON_OBJECT('seed', true), NOW());

-- End of file

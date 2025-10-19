<?php
// Seeder for local development. Run from project root: php backend-php/db/seed.php
require_once __DIR__ . '/../api/config.php';
$pdo = getPDO();

echo "Starting seeder...\n";
try {
    // Disable foreign keys to truncate
    $pdo->exec('SET FOREIGN_KEY_CHECKS = 0');
    $tables = ['bet_history','bet_selections','bets','transactions','match_events','matches','team_history','teams','championships','sports','accounts','api_tokens','users'];
    foreach ($tables as $t) {
        $pdo->exec("TRUNCATE TABLE `$t`");
    }
    $pdo->exec('SET FOREIGN_KEY_CHECKS = 1');

    // Mock users (from src/mocks/admin.ts mockUsers)
    $mockUsers = [
        ['name'=>'Jean Dupont','email'=>'jean@example.com','role'=>'user','balance'=>25000,'registeredDate'=>'2023-01-15'],
        ['name'=>'Marie Koné','email'=>'marie@example.com','role'=>'user','balance'=>12500,'registeredDate'=>'2023-02-22'],
        ['name'=>'Ibrahim Sanogo','email'=>'ibrahim@example.com','role'=>'user','balance'=>5000,'registeredDate'=>'2023-03-10'],
        ['name'=>'Admin Principal','email'=>'admin@centralbet.com','role'=>'admin','balance'=>50000,'registeredDate'=>'2022-12-01'],
        ['name'=>'Sophie Mbala','email'=>'sophie@example.com','role'=>'user','balance'=>0,'registeredDate'=>'2023-04-05'],
    ];

    $userIds = [];
    foreach ($mockUsers as $u) {
        $username = strtolower(preg_replace('/[^a-z0-9]/','',explode('@',$u['email'])[0]));
        $passwordHash = password_hash('pass123', PASSWORD_DEFAULT);
        $stmt = $pdo->prepare('INSERT INTO users (username, email, password_hash, full_name, role, created_at) VALUES (?, ?, ?, ?, ?, ?)');
        $stmt->execute([$username, $u['email'], $passwordHash, $u['name'], $u['role'], $u['registeredDate'].' 00:00:00']);
        $uid = $pdo->lastInsertId();
        $userIds[] = $uid;
        // create account with starting balance
        $stmt = $pdo->prepare('INSERT INTO accounts (user_id, balance, currency) VALUES (?, ?, ?)');
        $stmt->execute([$uid, $u['balance'], 'CDF']);
    }

    // Create a deposit transaction for each user equal to balance (so balance will match)
    foreach ($userIds as $uid) {
        $stmt = $pdo->prepare('SELECT id FROM accounts WHERE user_id = ? LIMIT 1');
        $stmt->execute([$uid]);
        $acc = $stmt->fetch();
        if ($acc) {
            $accountId = $acc['id'];
            // insert transaction that seeded balance
            $stmt = $pdo->prepare('INSERT INTO transactions (account_id, type, amount, meta) VALUES (?, ?, ?, ?)');
            // use positive amount deposit
            $stmt->execute([$accountId, 'deposit', (float)($mockUsers[0]['balance']), json_encode(['seed'=>true])]);
            // Note: this is illustrative; balances are already set by account insert above
        }
    }

    // Sports & Championships & Teams & Matches (from src/mocks/events.ts)
    $sampleEvents = [
        'football'=>[
            ['id'=>'epl1','league'=>'Premier League (Angleterre)','home'=>'Manchester City','away'=>'Arsenal','time'=>'14:30','date'=>'Aujourd\'hui','odds'=>[1.85,3.5,4.2],'isLive'=>false],
            ['id'=>'epl2','league'=>'Premier League (Angleterre)','home'=>'Liverpool','away'=>'Chelsea','time'=>'17:00','date'=>'Aujourd\'hui','odds'=>[2.1,3.4,3.2],'isLive'=>false],
            ['id'=>'liga1','league'=>'La Liga (Espagne)','home'=>'Real Madrid','away'=>'Barcelona','time'=>'20:00','date'=>'Aujourd\'hui','odds'=>[2.25,3.3,3.0],'isLive'=>true],
            ['id'=>'liga2','league'=>'La Liga (Espagne)','home'=>'Atletico Madrid','away'=>'Sevilla','time'=>'18:30','date'=>'Aujourd\'hui','odds'=>[1.7,3.6,4.8],'isLive'=>false],
            ['id'=>'seriea1','league'=>'Serie A (Italie)','home'=>'Inter Milan','away'=>'Juventus','time'=>'20:45','date'=>'Aujourd\'hui','odds'=>[2.05,3.2,3.6],'isLive'=>false],
            ['id'=>'seriea2','league'=>'Serie A (Italie)','home'=>'AC Milan','away'=>'Napoli','time'=>'15:00','date'=>'Demain','odds'=>[2.2,3.25,3.1],'isLive'=>false],
            ['id'=>'bund1','league'=>'Bundesliga (Allemagne)','home'=>'Bayern Munich','away'=>'Borussia Dortmund','time'=>'18:30','date'=>'Aujourd\'hui','odds'=>[1.65,4.0,4.5],'isLive'=>false],
            ['id'=>'bund2','league'=>'Bundesliga (Allemagne)','home'=>'RB Leipzig','away'=>'Leverkusen','time'=>'15:30','date'=>'Demain','odds'=>[2.3,3.3,2.9],'isLive'=>false],
            ['id'=>'ligue1_1','league'=>'Ligue 1 (France)','home'=>'PSG','away'=>'Marseille','time'=>'20:45','date'=>'Demain','odds'=>[1.4,4.6,7.0],'isLive'=>false],
            ['id'=>'ligue1_2','league'=>'Ligue 1 (France)','home'=>'Lyon','away'=>'Monaco','time'=>'16:00','date'=>'Aujourd\'hui','odds'=>[2.4,3.3,2.8],'isLive'=>false],
            ['id'=>'f1','league'=>'Ligue des Champions CAF','home'=>'TP Mazembe','away'=>'Al Ahly','time'=>'18:00','date'=>'Aujourd\'hui','odds'=>[2.1,3.2,3.45],'isLive'=>false],
            ['id'=>'f2','league'=>'Elite One (Cameroun)','home'=>'Coton Sport','away'=>'Canon Yaound\'e','time'=>'16:30','date'=>'Aujourd\'hui','odds'=>[1.65,3.8,4.5],'isLive'=>true],
            ['id'=>'f3','league'=>'Ligue 1 (Gabon)','home'=>'CF Mounana','away'=>'AS Mangasport','time'=>'15:00','date'=>'Demain','odds'=>[2.25,3.1,2.95],'isLive'=>false],
        ],
        'basketball'=>[
            ['id'=>'b1','league'=>'BAL (Basketball Africa League)','home'=>'AS Douanes','away'=>'US Monastir','time'=>'19:30','date'=>'Aujourd\'hui','odds'=>[1.85,0,1.95],'isLive'=>false],
            ['id'=>'b2','league'=>'Championnat du Congo','home'=>'BC Malembe','away'=>'Inter Club','time'=>'17:00','date'=>'Demain','odds'=>[2.5,0,1.55],'isLive'=>false],
            ['id'=>'nba1','league'=>'NBA (États-Unis)','home'=>'LA Lakers','away'=>'Boston Celtics','time'=>'01:00','date'=>'Demain','odds'=>[1.9,0,1.9],'isLive'=>false],
            ['id'=>'nba2','league'=>'NBA (États-Unis)','home'=>'Golden State','away'=>'Brooklyn Nets','time'=>'03:30','date'=>'Demain','odds'=>[1.7,0,2.1],'isLive'=>false],
        ],
        'other'=>[
            ['id'=>'o1','league'=>'Coupe d\'Afrique de Handball','home'=>'Égypte','away'=>'Angola','time'=>'20:00','date'=>'Aujourd\'hui','odds'=>[1.35,0,3.2],'isLive'=>false],
            ['id'=>'o2','league'=>'All Africa Games - Volley','home'=>'Cameroun','away'=>'Kenya','time'=>'14:00','date'=>'Demain','odds'=>[1.5,0,2.6],'isLive'=>true],
            ['id'=>'t1','league'=>'Roland Garros (Tennis)','home'=>'Djokovic','away'=>'Nadal','time'=>'15:30','date'=>'Aujourd\'hui','odds'=>[2.1,0,1.75],'isLive'=>false],
            ['id'=>'t2','league'=>'ATP Masters (Tennis)','home'=>'Alcaraz','away'=>'Medvedev','time'=>'18:00','date'=>'Demain','odds'=>[1.65,0,2.2],'isLive'=>false],
        ],
    ];

    // Insert sports
    $sportsMap = [];
    $stmt = $pdo->prepare('INSERT INTO sports (name, slug) VALUES (?, ?)');
    $stmt->execute(['Football','football']); $sportsMap['football'] = $pdo->lastInsertId();
    $stmt->execute(['Basketball','basketball']); $sportsMap['basketball'] = $pdo->lastInsertId();
    $stmt->execute(['Other','other']); $sportsMap['other'] = $pdo->lastInsertId();

    // Build championships and teams map
    $championshipsMap = [];
    $teamsMap = []; // name => id
    foreach ($sampleEvents as $sportKey => $arr) {
        foreach ($arr as $e) {
            $league = $e['league'];
            if (!isset($championshipsMap[$league])) {
                $stmt = $pdo->prepare('INSERT INTO championships (sport_id, name, country, season) VALUES (?, ?, ?, ?)');
                $stmt->execute([$sportsMap[$sportKey], $league, null, '2024']);
                $championshipsMap[$league] = $pdo->lastInsertId();
            }
            // teams
            $teams = [$e['home'], $e['away']];
            foreach ($teams as $tname) {
                if (!isset($teamsMap[$tname])) {
                    $stmt = $pdo->prepare('INSERT INTO teams (championship_id, name, short_name, slug, logo) VALUES (?, ?, ?, ?, ?)');
                    $slug = strtolower(preg_replace('/[^a-z0-9]+/','-',iconv('UTF-8','ASCII//TRANSLIT',$tname)));
                    $stmt->execute([$championshipsMap[$league], $tname, substr($tname,0,20), $slug, null]);
                    $teamsMap[$tname] = $pdo->lastInsertId();
                    // insert a blank team_history row
                    $stmt = $pdo->prepare('INSERT INTO team_history (team_id, season, matches_played, wins, draws, losses, goals_for, goals_against, points) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
                    $stmt->execute([$teamsMap[$tname], '2024', 0, 0, 0, 0, 0, 0, 0]);
                }
            }
        }
    }

    // Insert matches
    $now = new DateTime();
    foreach ($sampleEvents as $sportKey => $arr) {
        foreach ($arr as $e) {
            $champId = $championshipsMap[$e['league']] ?? null;
            $homeId = $teamsMap[$e['home']];
            $awayId = $teamsMap[$e['away']];
            // build start_time from today + time where possible
            $dateStr = ($e['date'] === 'Demain') ? $now->modify('+1 day')->format('Y-m-d') : $now->format('Y-m-d');
            // reset $now modification by recreating
            $now = new DateTime();
            $start_time = $dateStr . ' ' . ($e['time'] ?? '12:00') . ':00';
            $status = $e['isLive'] ? 'live' : 'scheduled';
            $oddsJson = json_encode(['home'=>$e['odds'][0],'draw'=>$e['odds'][1],'away'=>$e['odds'][2]]);
            $stmt = $pdo->prepare('INSERT INTO matches (championship_id, home_team_id, away_team_id, start_time, status, venue, odds, meta) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([$champId, $homeId, $awayId, $start_time, $status, null, $oddsJson, json_encode(['source'=>'seed'])]);
            $matchId = $pdo->lastInsertId();

            // optionally insert a basic event if match was flagged live
            if ($e['isLive']) {
                $stmt = $pdo->prepare('INSERT INTO match_events (match_id, minute, team, type, player, description) VALUES (?, ?, ?, ?, ?, ?)');
                $stmt->execute([$matchId, 10, 'home', 'goal', 'Seed Player', 'But seed example']);
            }
        }
    }

    // Create a sample bet for the first user on the first match
    $stmt = $pdo->query('SELECT id FROM matches LIMIT 1');
    $firstMatch = $stmt->fetch();
    if ($firstMatch) {
        $matchId = $firstMatch['id'];
        $userId = $userIds[0] ?? null;
        if ($userId) {
            // fetch account id
            $stmt = $pdo->prepare('SELECT id FROM accounts WHERE user_id = ? LIMIT 1');
            $stmt->execute([$userId]);
            $acc = $stmt->fetch();
            $accountId = $acc['id'] ?? null;
            if ($accountId) {
                $stake = 1000.00;
                // compute odds from match
                $stmt = $pdo->prepare('SELECT odds FROM matches WHERE id = ? LIMIT 1');
                $stmt->execute([$matchId]);
                $m = $stmt->fetch();
                $oddsObj = json_decode($m['odds'], true);
                $od = $oddsObj['home'] ?? 2.0;
                $potential = $stake * $od;
                $stmt = $pdo->prepare('INSERT INTO bets (user_id, stake, potential_return, status, meta) VALUES (?, ?, ?, ?, ?)');
                $stmt->execute([$userId, $stake, $potential, 'open', json_encode(['seed'=>true])]);
                $betId = $pdo->lastInsertId();
                $stmt = $pdo->prepare('INSERT INTO bet_selections (bet_id, match_id, market, selection, odds) VALUES (?, ?, ?, ?, ?)');
                $stmt->execute([$betId, $matchId, '1X2', '1', $od]);
                // debit account
                $stmt = $pdo->prepare('UPDATE accounts SET balance = balance - ? WHERE id = ?');
                $stmt->execute([$stake, $accountId]);
                $stmt = $pdo->prepare('INSERT INTO transactions (account_id, type, amount, meta) VALUES (?, ?, ?, ?)');
                $stmt->execute([$accountId, 'bet_stake', $stake, json_encode(['bet_id'=>$betId])]);
            }
        }
    }

    echo "Seeding completed successfully.\n";
} catch (Exception $e) {
    // No transaction to roll back; report the error
    echo "Seeder failed: " . $e->getMessage() . "\n";
    exit(1);
}

?>

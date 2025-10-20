<?php
require_once __DIR__ . '/../config.php';

// Authenticate via bearer token (same style as other endpoints)
$auth = getallheaders()['Authorization'] ?? '';
if (!preg_match('/Bearer\s+(\S+)/', $auth, $m)) jsonResponse(['error' => 'missing token'], 401);
$token = $m[1];

$input = getJsonInput();
if (!$input || !isset($input['game_slug']) || !isset($input['bet'])) {
    jsonResponse(['error' => 'game_slug and bet required'], 400);
}

$bet = (float)$input['bet'];
if ($bet <= 0) jsonResponse(['error' => 'invalid bet'], 400);

$pdo = getPDO();

// Resolve user and account from token
$stmt = $pdo->prepare('SELECT u.id as user_id, a.id as account_id, a.balance FROM api_tokens t JOIN users u ON t.user_id = u.id JOIN accounts a ON a.user_id = u.id WHERE t.token = ? AND (t.expires_at IS NULL OR t.expires_at > NOW()) LIMIT 1');
$stmt->execute([$token]);
$row = $stmt->fetch();
if (!$row) jsonResponse(['error' => 'invalid token'], 401);

if ((float)$row['balance'] < $bet) jsonResponse(['error' => 'insufficient funds'], 400);

// Load game by slug
$stmt = $pdo->prepare('SELECT * FROM casino_games WHERE slug = ? AND is_active = 1 LIMIT 1');
$stmt->execute([$input['game_slug']]);
$game = $stmt->fetch();
if (!$game) jsonResponse(['error' => 'game not found'], 404);

$config = json_decode($game['config'] ?? '{}', true) ?: [];
$symbols = $config['symbols'] ?? ['CHERRY','BELL','LEMON','STAR','DIAMOND'];
$reels = (int)($config['reels'] ?? 3);
$payouts = $config['payouts'] ?? [];

// Generate RNG result (simple uniform independent reels)
$seed = random_int(1, PHP_INT_MAX);
$resultSymbols = [];
for ($i=0; $i<$reels; $i++) {
    $resultSymbols[] = $symbols[array_rand($symbols)];
}
$comboKey = implode('-', $resultSymbols);
$multiplier = (float)($payouts[$comboKey] ?? 0);
$payout = $multiplier > 0 ? $bet * $multiplier : 0.0;

$pdo->beginTransaction();
try {
    // Deduct bet
    $stmt = $pdo->prepare('UPDATE accounts SET balance = balance - ? WHERE id = ?');
    $stmt->execute([$bet, $row['account_id']]);
    $stmt = $pdo->prepare('INSERT INTO transactions (account_id, type, amount, meta) VALUES (?, ?, ?, ?)');
    $stmt->execute([$row['account_id'], 'bet_stake', $bet, json_encode(['source' => 'casino', 'game' => $game['slug']])]);

    // Credit payout if any
    if ($payout > 0) {
        $stmt = $pdo->prepare('UPDATE accounts SET balance = balance + ? WHERE id = ?');
        $stmt->execute([$payout, $row['account_id']]);
        $stmt = $pdo->prepare('INSERT INTO transactions (account_id, type, amount, meta) VALUES (?, ?, ?, ?)');
        $stmt->execute([$row['account_id'], 'bet_win', $payout, json_encode(['source' => 'casino', 'game' => $game['slug']])]);
    }

    // Record spin
    $stmt = $pdo->prepare('INSERT INTO casino_spins (user_id, account_id, game_id, bet_amount, payout_amount, result, rng_seed) VALUES (?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([
        $row['user_id'],
        $row['account_id'],
        $game['id'],
        $bet,
        $payout,
        json_encode(['symbols' => $resultSymbols, 'combo' => $comboKey, 'multiplier' => $multiplier]),
        $seed
    ]);

    // Fetch new balance
    $stmt = $pdo->prepare('SELECT balance FROM accounts WHERE id = ?');
    $stmt->execute([$row['account_id']]);
    $newBal = (float)($stmt->fetch()['balance'] ?? 0);

    $pdo->commit();
    jsonResponse([
        'ok' => true,
        'result' => [
            'symbols' => $resultSymbols,
            'combo' => $comboKey,
            'multiplier' => $multiplier,
            'bet' => $bet,
            'payout' => $payout
        ],
        'balance' => $newBal
    ]);
} catch (Exception $e) {
    $pdo->rollBack();
    jsonResponse(['error' => $e->getMessage()], 500);
}

?>

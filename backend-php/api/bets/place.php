<?php
require_once __DIR__ . '/../../api/config.php';
$input = getJsonInput();
if (!$input || !isset($input['selections']) || !is_array($input['selections']) || !isset($input['stake'])) jsonResponse(['error'=>'selections and stake required'],400);
$auth = getallheaders()['Authorization'] ?? '';
if (!preg_match('/Bearer\s+(\S+)/', $auth, $m)) jsonResponse(['error'=>'missing token'],401);
$token = $m[1];
$pdo = getPDO();
$stmt = $pdo->prepare('SELECT u.id as user_id, a.id as account_id, a.balance FROM api_tokens t JOIN users u ON t.user_id = u.id JOIN accounts a ON a.user_id = u.id WHERE t.token = ? AND (t.expires_at IS NULL OR t.expires_at > NOW()) LIMIT 1');
$stmt->execute([$token]);
$user = $stmt->fetch();
if (!$user) jsonResponse(['error'=>'invalid token'],401);

$selections = $input['selections'];
$stake = (float)$input['stake'];
if ($stake <= 0) jsonResponse(['error'=>'invalid stake'],400);
if ($user['balance'] < $stake) jsonResponse(['error'=>'insufficient funds'],400);

// compute combined odds
$combined = 1.0;
foreach ($selections as $s) {
    $combined *= (float)$s['odds'];
}
$potential = $combined * $stake;

$pdo->beginTransaction();
try {
    // create bet record
    $stmt = $pdo->prepare('INSERT INTO bets (user_id, stake, potential_return, status, meta) VALUES (?, ?, ?, ?, ?)');
    $stmt->execute([$user['user_id'], $stake, $potential, 'open', json_encode(['selections'=> $selections])]);
    $betId = $pdo->lastInsertId();
    foreach ($selections as $s) {
        $stmt = $pdo->prepare('INSERT INTO bet_selections (bet_id, match_id, market, selection, odds) VALUES (?, ?, ?, ?, ?)');
        $stmt->execute([$betId, $s['match_id'], $s['market'], $s['selection'], (float)$s['odds']]);
    }
    // debit account
    $stmt = $pdo->prepare('UPDATE accounts SET balance = balance - ? WHERE id = ?');
    $stmt->execute([$stake, $user['account_id']]);
    $stmt = $pdo->prepare('INSERT INTO transactions (account_id, type, amount, meta) VALUES (?, ?, ?, ?)');
    $stmt->execute([$user['account_id'], 'bet_stake', $stake, json_encode(['bet_id'=>$betId])]);
    $pdo->commit();
    jsonResponse(['ok'=>true, 'bet_id'=>$betId, 'potential'=>$potential]);
} catch (Exception $e) {
    $pdo->rollBack();
    jsonResponse(['error'=>$e->getMessage()],500);
}

?>

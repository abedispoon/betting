<?php
require_once __DIR__ . '/../config.php';
$input = getJsonInput();
if (!$input || !isset($input['amount'])) jsonResponse(['error'=>'amount required'],400);
$amount = (float)$input['amount'];
if ($amount <= 0) jsonResponse(['error'=>'invalid amount'],400);

$auth = getallheaders()['Authorization'] ?? '';
if (!preg_match('/Bearer\s+(\S+)/', $auth, $m)) jsonResponse(['error'=>'missing token'],401);
$token = $m[1];
$pdo = getPDO();
$stmt = $pdo->prepare('SELECT u.id as user_id, a.id as account_id, a.balance FROM api_tokens t JOIN users u ON t.user_id = u.id JOIN accounts a ON a.user_id = u.id WHERE t.token = ? AND (t.expires_at IS NULL OR t.expires_at > NOW()) LIMIT 1');
$stmt->execute([$token]);
$row = $stmt->fetch();
if (!$row) jsonResponse(['error'=>'invalid token'],401);
if ($row['balance'] < $amount) jsonResponse(['error'=>'insufficient funds'],400);

$pdo->beginTransaction();
try {
    $stmt = $pdo->prepare('UPDATE accounts SET balance = balance - ? WHERE id = ?');
    $stmt->execute([$amount, $row['account_id']]);
    $stmt = $pdo->prepare('INSERT INTO transactions (account_id, type, amount, meta) VALUES (?, ?, ?, ?)');
    $stmt->execute([$row['account_id'], 'withdrawal', $amount, json_encode(['source'=>'api'])]);
    $pdo->commit();
    jsonResponse(['ok'=>true]);
} catch (Exception $e) {
    $pdo->rollBack();
    jsonResponse(['error'=>$e->getMessage()],500);
}

?>

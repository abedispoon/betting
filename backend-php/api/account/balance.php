<?php
require_once __DIR__ . '/../config.php';

// expects header: Authorization: Bearer <token>
$auth = getallheaders()['Authorization'] ?? '';
if (!preg_match('/Bearer\s+(\S+)/', $auth, $m)) {
    jsonResponse(['error' => 'missing token'], 401);
}
$token = $m[1];
$pdo = getPDO();
$stmt = $pdo->prepare('SELECT u.id as user_id, a.id as account_id, a.balance, a.currency FROM api_tokens t JOIN users u ON t.user_id = u.id JOIN accounts a ON a.user_id = u.id WHERE t.token = ? AND (t.expires_at IS NULL OR t.expires_at > NOW()) LIMIT 1');
$stmt->execute([$token]);
$row = $stmt->fetch();
if (!$row) jsonResponse(['error' => 'invalid token'], 401);
jsonResponse(['user_id' => $row['user_id'], 'account_id' => $row['account_id'], 'balance' => (float)$row['balance'], 'currency' => $row['currency']]);

?>

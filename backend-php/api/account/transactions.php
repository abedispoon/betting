<?php
require_once __DIR__ . '/../../api/config.php';
require_once __DIR__ . '/../../api/_auth.php';
$user = requireAuth();
$pdo = getPDO();
$stmt = $pdo->prepare('SELECT t.* FROM transactions t JOIN accounts a ON t.account_id = a.id WHERE a.user_id = ? ORDER BY t.created_at DESC LIMIT 200');
$stmt->execute([$user['id']]);
jsonResponse($stmt->fetchAll());
?>

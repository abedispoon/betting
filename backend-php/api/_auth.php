<?php
require_once __DIR__ . '/config.php';

function requireAuth() {
    $auth = getallheaders()['Authorization'] ?? '';
    if (!preg_match('/Bearer\s+(\S+)/', $auth, $m)) {
        jsonResponse(['error' => 'missing token'], 401);
    }
    $token = $m[1];
    $pdo = getPDO();
    $stmt = $pdo->prepare('SELECT u.* FROM api_tokens t JOIN users u ON t.user_id = u.id WHERE t.token = ? AND (t.expires_at IS NULL OR t.expires_at > NOW()) LIMIT 1');
    $stmt->execute([$token]);
    $user = $stmt->fetch();
    if (!$user) jsonResponse(['error' => 'invalid token'], 401);
    return $user;
}

?>

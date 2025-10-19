<?php
require_once __DIR__ . '/../config.php';

$input = getJsonInput();
if (!$input || !isset($input['username']) || !isset($input['password'])) {
    jsonResponse(['error' => 'username and password required'], 400);
}

$pdo = getPDO();
$stmt = $pdo->prepare('SELECT id, username, password_hash FROM users WHERE username = ? OR email = ? LIMIT 1');
$stmt->execute([$input['username'], $input['username']]);
$user = $stmt->fetch();

if (!$user) {
    jsonResponse(['error' => 'invalid credentials'], 401);
}

if (!password_verify($input['password'], $user['password_hash'])) {
    jsonResponse(['error' => 'invalid credentials'], 401);
}

// create simple token
$token = bin2hex(random_bytes(32));
$expires = (new DateTime())->modify('+7 days')->format('Y-m-d H:i:s');
$stmt = $pdo->prepare('INSERT INTO api_tokens (user_id, token, expires_at) VALUES (?, ?, ?)');
$stmt->execute([$user['id'], $token, $expires]);

jsonResponse(['token' => $token, 'expires_at' => $expires]);

?>

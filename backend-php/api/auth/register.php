<?php
require_once __DIR__ . '/../config.php';

$input = getJsonInput();
if (!$input || !isset($input['username']) || !isset($input['password']) || !isset($input['email'])) {
    jsonResponse(['error' => 'username, email and password required'], 400);
}

$pdo = getPDO();
// basic validation
if (!filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['error' => 'invalid email'], 400);
}

$hash = password_hash($input['password'], PASSWORD_DEFAULT);
try {
    $stmt = $pdo->prepare('INSERT INTO users (username, email, password_hash, full_name) VALUES (?, ?, ?, ?)');
    $stmt->execute([$input['username'], $input['email'], $hash, $input['full_name'] ?? null]);
    $userId = $pdo->lastInsertId();
    // create account
    $stmt = $pdo->prepare('INSERT INTO accounts (user_id, balance, currency) VALUES (?, ?, ?)');
    $stmt->execute([$userId, 0, 'CDF']);
    jsonResponse(['id' => $userId]);
} catch (PDOException $e) {
    jsonResponse(['error' => $e->getMessage()], 500);
}

?>

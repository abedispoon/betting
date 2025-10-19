<?php
require_once __DIR__ . '/../../api/config.php';
require_once __DIR__ . '/../../api/_auth.php';
$user = requireAuth();
$pdo = getPDO();
$stmt = $pdo->prepare('SELECT b.* FROM bets b WHERE b.user_id = ? ORDER BY b.placed_at DESC LIMIT 200');
$stmt->execute([$user['id']]);
$bets = $stmt->fetchAll();
foreach ($bets as &$b) {
    $stmt = $pdo->prepare('SELECT * FROM bet_selections WHERE bet_id = ?');
    $stmt->execute([$b['id']]);
    $b['selections'] = $stmt->fetchAll();
}
jsonResponse($bets);
?>

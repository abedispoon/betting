<?php
require_once __DIR__ . '/../../api/config.php';
$pdo = getPDO();
$champ = isset($_GET['championship_id']) ? (int)$_GET['championship_id'] : null;
if ($champ) {
    $stmt = $pdo->prepare('SELECT * FROM teams WHERE championship_id = ? ORDER BY name');
    $stmt->execute([$champ]);
    jsonResponse($stmt->fetchAll());
}
$stmt = $pdo->query('SELECT * FROM teams ORDER BY name');
jsonResponse($stmt->fetchAll());
?>

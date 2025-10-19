<?php
require_once __DIR__ . '/../../api/config.php';
$pdo = getPDO();
$sport_id = isset($_GET['sport_id']) ? (int)$_GET['sport_id'] : null;
if ($sport_id) {
    $stmt = $pdo->prepare('SELECT * FROM championships WHERE sport_id = ? ORDER BY name');
    $stmt->execute([$sport_id]);
    $rows = $stmt->fetchAll();
    jsonResponse($rows);
}
$stmt = $pdo->query('SELECT * FROM championships ORDER BY name');
jsonResponse($stmt->fetchAll());
?>

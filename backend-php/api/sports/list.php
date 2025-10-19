<?php
require_once __DIR__ . '/../../api/config.php';
$pdo = getPDO();
$stmt = $pdo->query('SELECT * FROM sports ORDER BY name');
$sports = $stmt->fetchAll();
jsonResponse($sports);
?>

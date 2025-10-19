<?php
require_once __DIR__ . '/../../api/config.php';
$pdo = getPDO();
$team_id = isset($_GET['team_id']) ? (int)$_GET['team_id'] : null;
if (!$team_id) jsonResponse(['error'=>'team_id required'],400);
$stmt = $pdo->prepare('SELECT * FROM team_history WHERE team_id = ? ORDER BY id DESC');
$stmt->execute([$team_id]);
jsonResponse($stmt->fetchAll());
?>

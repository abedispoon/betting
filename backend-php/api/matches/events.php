<?php
require_once __DIR__ . '/../../api/config.php';
$pdo = getPDO();
$match_id = isset($_GET['match_id']) ? (int)$_GET['match_id'] : null;
if (!$match_id) jsonResponse(['error'=>'match_id required'],400);
$stmt = $pdo->prepare('SELECT * FROM match_events WHERE match_id = ? ORDER BY minute ASC');
$stmt->execute([$match_id]);
jsonResponse($stmt->fetchAll());
?>

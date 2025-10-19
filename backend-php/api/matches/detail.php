<?php
require_once __DIR__ . '/../../api/config.php';
$pdo = getPDO();
$id = isset($_GET['id']) ? (int)$_GET['id'] : null;
if (!$id) jsonResponse(['error'=>'id required'],400);
$stmt = $pdo->prepare('SELECT m.*, t1.name as home_team, t2.name as away_team, c.name as championship_name FROM matches m JOIN teams t1 ON m.home_team_id = t1.id JOIN teams t2 ON m.away_team_id = t2.id LEFT JOIN championships c ON m.championship_id = c.id WHERE m.id = ? LIMIT 1');
$stmt->execute([$id]);
$match = $stmt->fetch();
if (!$match) jsonResponse(['error'=>'not found'],404);
// fetch events
$stmt = $pdo->prepare('SELECT * FROM match_events WHERE match_id = ? ORDER BY minute ASC');
$stmt->execute([$id]);
$match['events'] = $stmt->fetchAll();
jsonResponse($match);
?>

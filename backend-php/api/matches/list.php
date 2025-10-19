<?php
require_once __DIR__ . '/../../api/config.php';
$pdo = getPDO();
$champ = isset($_GET['championship_id']) ? (int)$_GET['championship_id'] : null;
$status = isset($_GET['status']) ? $_GET['status'] : null;
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 50;

$query = 'SELECT m.*, t1.name as home_team, t2.name as away_team, c.name as championship_name FROM matches m JOIN teams t1 ON m.home_team_id = t1.id JOIN teams t2 ON m.away_team_id = t2.id LEFT JOIN championships c ON m.championship_id = c.id';
$conds = [];
$params = [];
if ($champ) { $conds[] = 'm.championship_id = ?'; $params[] = $champ; }
if ($status) { $conds[] = 'm.status = ?'; $params[] = $status; }
if (count($conds)) $query .= ' WHERE ' . implode(' AND ', $conds);
// append ORDER and LIMIT (limit cannot be bound on some MySQL versions)
$query .= ' ORDER BY m.start_time DESC LIMIT ' . ((int)$limit);
$stmt = $pdo->prepare($query);
$stmt->execute($params);
jsonResponse($stmt->fetchAll());
?>

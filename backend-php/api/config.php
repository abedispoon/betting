<?php
// Simple config for local development
// Copy this to config.local.php and set DB credentials there to keep secrets out of repo
$db = [
    'host' => '127.0.0.1',
    'port' => 3306,
    'dbname' => 'central_bet_africa',
    'user' => 'root',
    'pass' => '',
    'charset' => 'utf8mb4'
];

function getPDO() {
    global $db;
    static $pdo = null;
    if ($pdo) return $pdo;
    $dsn = "mysql:host={$db['host']};port={$db['port']};dbname={$db['dbname']};charset={$db['charset']}";
    $pdo = new PDO($dsn, $db['user'], $db['pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    return $pdo;
}

function jsonResponse($data, $status=200) {
    header('Content-Type: application/json');
    http_response_code($status);
    echo json_encode($data);
    exit;
}

function getJsonInput() {
    $json = file_get_contents('php://input');
    return json_decode($json, true);
}

?>

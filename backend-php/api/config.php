<?php
// Simple config for local development
// If present, load local override to keep secrets out of the repo
if (file_exists(__DIR__ . '/config.local.php')) {
    require __DIR__ . '/config.local.php';
}

// Default DB config (can be overridden by config.local.php)
if (!isset($db) || !is_array($db)) {
    $db = [
        'host' => '127.0.0.1',
        'port' => 3306,
        'dbname' => 'central_bet_africa',
        'user' => 'root',
        'pass' => '',
        'charset' => 'utf8mb4'
    ];
}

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

// Handle CORS (allow local dev from Vite and others)
// Preflight
if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    http_response_code(204);
    exit;
}

function jsonResponse($data, $status=200) {
    header('Content-Type: application/json');
    // CORS for actual responses
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    http_response_code($status);
    echo json_encode($data);
    exit;
}

function getJsonInput() {
    $json = file_get_contents('php://input');
    return json_decode($json, true);
}

?>

<?php
require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../_auth.php';
$user = requireAuth();
unset($user['password_hash']);
jsonResponse($user);
?>

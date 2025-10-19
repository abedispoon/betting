# Simple API sanity check script for local backend
# Usage: From project root run: powershell -ExecutionPolicy Bypass -File backend-php\scripts\check-api.ps1
# Requires the PHP server running at http://127.0.0.1:8000 and MySQL seeded via seed.php

$base = 'http://127.0.0.1:8000'
$loginPayload = @{ username = 'jean'; password = 'pass123' } | ConvertTo-Json
Write-Host "Logging in as 'jean'..."
try {
    $login = Invoke-RestMethod -Method Post -Uri "$base/auth/login.php" -ContentType 'application/json' -Body $loginPayload -ErrorAction Stop
} catch {
    Write-Error "Login failed: $_"
    exit 2
}
if ($null -eq $login.token) {
    Write-Error "Login did not return a token. Response: $($login | ConvertTo-Json -Depth 5)"
    exit 3
}
$token = $login.token
Write-Host "Received token: $token"
$hdr = @{ Authorization = "Bearer $token" }

# Helper
function TryCall([string]$path) {
    $url = "$base/$path"
    try {
        $res = Invoke-RestMethod -Method Get -Uri $url -Headers $hdr -ErrorAction Stop
        Write-Host "[$path] OK - Type: $($res.GetType().Name)"
        return $res
    } catch {
        Write-Error "[$path] FAILED: $_"
        return $null
    }
}

# Call endpoints
$me = TryCall 'auth/me.php'
$balance = TryCall 'account/balance.php'
$bets = TryCall 'bets/history.php'
$tx = TryCall 'account/transactions.php'

Write-Host "\nSummary:" 
if ($me) { Write-Host "User: $($me.username) / $($me.full_name)" } else { Write-Host "User: FAILED" }
if ($balance) { Write-Host "Balance: $($balance.balance) $($balance.currency)" } else { Write-Host "Balance: FAILED" }
if ($bets) { Write-Host "Bets count: $($bets.Length)" } else { Write-Host "Bets: FAILED" }
if ($tx) { Write-Host "Transactions count: $($tx.Length)" } else { Write-Host "Transactions: FAILED" }

Write-Host "\nIf all endpoints returned successfully, the frontend should display DB-sourced data when VITE_USE_REAL_API=true and the dev server is restarted."
# Integration test script for local PHP API
# Usage: run this in PowerShell while the PHP server is running (see README)

$base = "http://127.0.0.1:8000"
 # Integration test script for local PHP API
 # Usage: run this in PowerShell while the PHP server is running (see README)

 $base = "http://127.0.0.1:8000"
 $seedFile = "backend-php/seeded_users.json"

 function Read-SeedUser {
     param($file)
     if (Test-Path $file) {
         try {
             $json = Get-Content $file -Raw | ConvertFrom-Json
             if ($json -and $json.Count -gt 0) { return $json[0] }
         } catch {
             Write-Warning ("Failed to parse {0}: {1}" -f $file, $_.Exception.Message)
         }
     }
     return @{ username = 'jean'; password = 'pass123' }
 }

 $user = Read-SeedUser -file $seedFile
 Write-Output "Using user: $($user.username)"

 $loginPayload = @{ username = $user.username; password = $user.password } | ConvertTo-Json
 Write-Output "Logging in..."
 try {
     $login = Invoke-RestMethod -Method Post -Uri "$base/auth/login.php" -ContentType 'application/json' -Body $loginPayload -ErrorAction Stop
     $token = $login.token
     if (-not $token) { Write-Error "Login did not return token"; exit 2 }
     Write-Output "Token acquired (truncated): $($token.Substring(0,16))..."
 } catch {
     Write-Error "Login failed: $_"
     exit 2
 }

 $hdr = @{ Authorization = "Bearer $token" }

 Write-Output "Fetching matches..."
 try {
     $matches = Invoke-RestMethod -Uri "$base/matches/list.php" -ErrorAction Stop
     if (-not $matches) { Write-Error "No matches returned"; exit 3 }
     $m = $matches | Select-Object -First 1
     Write-Output "First match:"; $m | ConvertTo-Json -Depth 5 | Write-Output
 } catch {
     Write-Error "Failed to get matches: $_"
     exit 3
 }

 # parse odds object (some endpoints may return a JSON string)
 $odds = $null
 if ($m.odds -is [string]) {
     try { $odds = $m.odds | ConvertFrom-Json } catch { $odds = $null }
 } else { $odds = $m.odds }

 if (-not $odds) { Write-Warning "Odds not available, skipping place bet" } else {
     $selection = @{ match_id = $m.id; market = '1X2'; selection = '1'; odds = $odds.home }
     $payload = @{ stake = 10; selections = @($selection) } | ConvertTo-Json -Depth 5
     Write-Output "Placing bet with payload:"; $payload | Write-Output
     try {
         $place = Invoke-RestMethod -Method Post -Uri "$base/bets/place.php" -Headers $hdr -ContentType 'application/json' -Body $payload -ErrorAction Stop
         Write-Output "Place response:"; $place | ConvertTo-Json -Depth 5 | Write-Output
     } catch { Write-Error "Place bet failed: $_" }
 }

 Write-Output "Checking balance..."
 try {
     $bal = Invoke-RestMethod -Uri "$base/account/balance.php" -Headers $hdr -ErrorAction Stop
     $bal | ConvertTo-Json -Depth 5 | Write-Output
 } catch { Write-Error "Balance check failed: $_" }

 Write-Output "Transactions (last 5):"
 try {
     $tx = Invoke-RestMethod -Uri "$base/account/transactions.php" -Headers $hdr -ErrorAction Stop
     $tx | Select-Object -First 5 | ConvertTo-Json -Depth 5 | Write-Output
 } catch { Write-Error "Transactions fetch failed: $_" }

 Write-Output "Bet history (last 5):"
 try {
     $bets = Invoke-RestMethod -Uri "$base/bets/history.php" -Headers $hdr -ErrorAction Stop
     $bets | Select-Object -First 5 | ConvertTo-Json -Depth 5 | Write-Output
 } catch { Write-Error "Bet history fetch failed: $_" }

 Write-Output "Integration script completed."
         Write-Output "Placing bet with payload:"; $payload | Write-Output

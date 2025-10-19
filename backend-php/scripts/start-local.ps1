# Start-local.ps1
# Automates: import DB, run seeder, start PHP server, start Vite dev

param(
  [string]$dbUser = "root",
  [string]$dbPass = "",
  [string]$dbFile = "backend-php/db/init.sql",
  [int]$phpPort = 8000,
  [int]$vitePort = 8080
)

Write-Host "1) Importing DB schema from $dbFile"
Get-Content $dbFile | & mysql -u $dbUser -p$dbPass
if ($LASTEXITCODE -ne 0) {
  Write-Host "DB import may have failed. Check credentials and that MySQL is running." -ForegroundColor Red
}

Write-Host "2) Running seeder"
php backend-php/db/seed.php

Write-Host "3) Starting PHP built-in server on port $phpPort"
Start-Process -NoNewWindow -FilePath php -ArgumentList "-S 127.0.0.1:$phpPort -t backend-php/api"

Write-Host "4) Starting Vite dev server"
Start-Process -NoNewWindow -FilePath npm -ArgumentList "run dev"

Write-Host "Completed. Open the app in your browser once Vite is ready."

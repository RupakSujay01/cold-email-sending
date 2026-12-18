# One-time setup on Windows. Run in PowerShell inside this folder:  .\setup.ps1
$ErrorActionPreference = "Stop"
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "Node.js not found. Install it first:  winget install OpenJS.NodeJS.LTS   (then reopen PowerShell)" -ForegroundColor Yellow; exit 1 }
npm install
npx playwright install chromium
Write-Host "`nRunning self-check (needs internet for Google Fonts)..." -ForegroundColor Cyan
node tools/selfcheck.js
Write-Host "`nOptional, for .mp4 video:  winget install Gyan.FFmpeg" -ForegroundColor DarkGray

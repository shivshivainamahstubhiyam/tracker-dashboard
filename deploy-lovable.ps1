# Deploy to Lovable.dev - PowerShell Script

Write-Host "🚀 Deploying Tracker Dashboard to Lovable.dev..." -ForegroundColor Cyan

# Check if lovable CLI is installed
$lovableInstalled = Get-Command lovable -ErrorAction SilentlyContinue
if (-not $lovableInstalled) {
    Write-Host "📦 Installing Lovable CLI..." -ForegroundColor Yellow
    npm install -g lovable-cli
}

# Login check
Write-Host "🔐 Checking Lovable authentication..." -ForegroundColor Cyan
lovable whoami
if ($LASTEXITCODE -ne 0) {
    lovable login
}

# Build the project
Write-Host "🔨 Building project..." -ForegroundColor Cyan
npm run build

# Deploy to Lovable
Write-Host "🌐 Deploying to Lovable..." -ForegroundColor Cyan
lovable deploy

Write-Host "✅ Deployment complete!" -ForegroundColor Green
Write-Host "📱 Your app is live at: https://tracker-dashboard.lovable.app" -ForegroundColor Green

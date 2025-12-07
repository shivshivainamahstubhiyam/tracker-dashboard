# GitHub Deployment Guide

## Deploy to GitHub Pages

### Prerequisites
- GitHub account
- Git installed locally

## Quick Deploy Steps

### 1. Initialize Git Repository

```bash
cd tracker-dashboard
git init
git add .
git commit -m "Initial commit: Unified Tracker Dashboard"
```

### 2. Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `tracker-dashboard`
3. Description: "Unified YouTube, News, and LinkedIn Tracker Dashboard"
4. Make it Public or Private
5. **Do NOT** initialize with README (we already have files)
6. Click "Create repository"

### 3. Push to GitHub

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/tracker-dashboard.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 4. Deploy to GitHub Pages (Optional)

#### Option A: Using GitHub Actions (Recommended)

The `.github/workflows/deploy.yml` file is already configured. Just push and it will auto-deploy!

```bash
git push origin main
```

Your site will be live at: `https://YOUR_USERNAME.github.io/tracker-dashboard/`

#### Option B: Manual Deploy

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Source: **GitHub Actions**
4. The workflow will automatically deploy on push

### 5. Configure Repository Secrets

For Supabase integration:

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add these secrets:
   - Name: `VITE_SUPABASE_URL`
   - Value: `https://xvtdbvmbbadvhqhpvvoj.supabase.co`
   
4. Add another secret:
   - Name: `VITE_SUPABASE_ANON_KEY`
   - Value: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2dGRidm1iYmFkdmhxaHB2dm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwODU2MjMsImV4cCI6MjA4MDY2MTYyM30.k_dgD2soP310N_UDtpojaODK-dQwjqB12zi9RaZ7Df8`

## Deployment Workflow

The GitHub Actions workflow automatically:
- ✅ Installs dependencies
- ✅ Runs tests
- ✅ Builds the project
- ✅ Deploys to GitHub Pages

## Update Your Deployment

```bash
# Make changes to your code
git add .
git commit -m "Update tracker features"
git push origin main
```

GitHub Actions will automatically redeploy!

## Troubleshooting

### Push Rejected
```bash
git pull origin main --rebase
git push origin main
```

### Build Fails
- Check GitHub Actions logs
- Verify all dependencies in package.json
- Ensure tests pass locally: `npm test`

### Pages Not Loading
- Wait 2-3 minutes after first deploy
- Check GitHub Actions status
- Verify base path in vite.config.ts

## Custom Domain

1. Go to **Settings** → **Pages**
2. Add your custom domain
3. Update DNS records:
   - Type: `CNAME`
   - Name: `www`
   - Value: `YOUR_USERNAME.github.io`

## Resources
- GitHub Pages: https://pages.github.com
- GitHub Actions: https://docs.github.com/actions

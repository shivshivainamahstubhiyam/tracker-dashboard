# Lovable.dev Deployment Guide

## Overview
Deploy your Tracker Dashboard to Lovable.dev for instant hosting and sharing.

## Prerequisites
- Lovable.dev account (sign up at https://lovable.dev)
- GitHub account (for repository connection)

## Deployment Steps

### Option 1: Direct Deploy from Lovable.dev

1. **Go to Lovable.dev**
   - Visit https://lovable.dev
   - Sign in with your GitHub account

2. **Create New Project**
   - Click "New Project"
   - Select "Import from GitHub"
   - Choose your tracker-dashboard repository

3. **Configure Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Add Environment Variables**
   ```
   VITE_SUPABASE_URL=https://xvtdbvmbbadvhqhpvvoj.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2dGRidm1iYmFkdmhxaHB2dm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwODU2MjMsImV4cCI6MjA4MDY2MTYyM30.k_dgD2soP310N_UDtpojaODK-dQwjqB12zi9RaZ7Df8
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app will be live at `https://your-project.lovable.app`

### Option 2: Deploy via CLI

```bash
# Install Lovable CLI
npm install -g lovable-cli

# Login to Lovable
lovable login

# Initialize project
lovable init

# Deploy
lovable deploy
```

## Configuration Files

### lovable.json
```json
{
  "name": "tracker-dashboard",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install",
  "devCommand": "npm run dev"
}
```

## Post-Deployment

### Update Supabase Settings
1. Go to your Supabase Dashboard
2. Navigate to Authentication → URL Configuration
3. Add your Lovable URL to allowed redirect URLs:
   - `https://your-project.lovable.app`
   - `https://your-project.lovable.app/**`

### Test Your Deployment
1. Visit your Lovable URL
2. Test all three trackers (YouTube, News, LinkedIn)
3. Verify Supabase connection works
4. Test the chatbot functionality

## Continuous Deployment

Lovable automatically redeploys when you push to your main branch:

```bash
git add .
git commit -m "Update tracker dashboard"
git push origin main
```

## Custom Domain (Optional)

1. Go to Lovable Dashboard
2. Select your project
3. Click "Domains"
4. Add your custom domain
5. Update DNS records as instructed

## Troubleshooting

### Build Fails
- Check build logs in Lovable dashboard
- Verify all dependencies are in package.json
- Ensure environment variables are set

### App Not Loading
- Check browser console for errors
- Verify Supabase credentials
- Check network tab for failed requests

### Environment Variables Not Working
- Ensure variables start with `VITE_`
- Redeploy after adding new variables
- Check Lovable dashboard settings

## Monitoring

### View Logs
```bash
lovable logs
```

### Check Build Status
```bash
lovable status
```

## Resources
- Lovable Documentation: https://docs.lovable.dev
- Support: https://lovable.dev/support
- Community: https://discord.gg/lovable

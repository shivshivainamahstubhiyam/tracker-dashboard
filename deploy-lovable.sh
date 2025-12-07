#!/bin/bash

# Lovable Deployment Script for Tracker Dashboard

echo "🚀 Deploying Tracker Dashboard to Lovable.dev..."

# Check if lovable CLI is installed
if ! command -v lovable &> /dev/null
then
    echo "📦 Installing Lovable CLI..."
    npm install -g lovable-cli
fi

# Login check
echo "🔐 Checking Lovable authentication..."
lovable whoami || lovable login

# Build the project
echo "🔨 Building project..."
npm run build

# Deploy to Lovable
echo "🌐 Deploying to Lovable..."
lovable deploy

echo "✅ Deployment complete!"
echo "📱 Your app is live at: https://tracker-dashboard.lovable.app"

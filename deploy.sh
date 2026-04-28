#!/bin/bash

# Gail Shop - Quick Vercel Deployment Script
# This script helps you deploy to Vercel quickly

echo "🚀 Gail Shop - Vercel Deployment Helper"
echo "========================================"
echo ""

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "🔧 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: Gail Shop PWA"
fi

echo ""
echo "✅ Prerequisites check complete!"
echo ""
echo "📋 Choose deployment method:"
echo ""
echo "1) Deploy using Vercel CLI (Recommended)"
echo "2) Instructions for GitHub + Vercel"
echo ""
read -p "Select option (1 or 2): " choice

case $choice in
    1)
        echo ""
        echo "🚀 Starting Vercel deployment..."
        echo ""
        vercel --prod
        echo ""
        echo "✅ Deployment complete! Your site is live!"
        ;;
    2)
        echo ""
        echo "📖 GitHub + Vercel Deployment Instructions:"
        echo ""
        echo "1. Create a GitHub repository (https://github.com/new)"
        echo ""
        echo "2. Add GitHub remote:"
        echo "   git remote add origin https://github.com/YOUR_USERNAME/activity-reymart.git"
        echo ""
        echo "3. Push your code:"
        echo "   git branch -M main"
        echo "   git push -u origin main"
        echo ""
        echo "4. Go to Vercel Dashboard (https://vercel.com)"
        echo ""
        echo "5. Click 'New Project' and import your GitHub repo"
        echo ""
        echo "6. Click 'Deploy' and wait for completion ✅"
        echo ""
        ;;
    *)
        echo "Invalid option!"
        ;;
esac

echo ""
echo "📚 For more details, see VERCEL_DEPLOYMENT.md"

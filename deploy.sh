#!/bin/bash

# Bankist Project Deployment Script
# This script deploys the Bankist project to GitHub Pages

echo "🚀 Deploying Bankist Project to GitHub Pages..."

# Create a temporary directory for deployment
mkdir -p /tmp/bankist-deploy
cp -r starter/* /tmp/bankist-deploy/

# Navigate to the temporary directory
cd /tmp/bankist-deploy

# Initialize git repository
git init
git add .
git config user.name "OpenClaw Assistant"
git config user.email "assistant@openclaw.ai"
git commit -m "Deploy Bankist project"

# Force push to GitHub Pages branch
git push --force https://github.com/dalivd/bankist-project.git main:gh-pages

echo "✅ Deployment completed successfully!"
echo "🌐 Your Bankist app is now live at: https://dalivd.github.io/bankist-project/"

# Clean up
rm -rf /tmp/bankist-deploy
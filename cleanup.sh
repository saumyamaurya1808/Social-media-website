#!/bin/bash

# Cleanup script for deployment
# This removes unnecessary files and directories

echo "🧹 Cleaning up project for deployment..."

# Remove node_modules
echo "Removing node_modules..."
rm -rf node_modules
rm -rf client/node_modules
rm -rf server/node_modules

# Remove build artifacts
echo "Removing build artifacts..."
rm -rf client/dist
rm -rf server/dist

# Remove package-lock.json files (they will be regenerated)
echo "Removing package-lock.json files..."
rm -f package-lock.json
rm -f client/package-lock.json
rm -f server/package-lock.json

# Remove log files
echo "Removing log files..."
rm -f *.log
rm -f npm-debug.log*
rm -f yarn-debug.log*
rm -f yarn-error.log*

# Remove IDE files (if present)
echo "Removing IDE files..."
rm -rf .vscode
rm -rf .idea
rm -f *.swp
rm -f *.swo

echo "✅ Cleanup complete!"
echo ""
echo "Next steps:"
echo "1. Run: npm run install-all"
echo "2. Run: npm run build"
echo "3. Run: npm start"

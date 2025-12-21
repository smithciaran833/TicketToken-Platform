#!/bin/bash

echo "🏟️ Setting up TicketToken Venue App"
echo "=================================="

echo "📦 Installing dependencies..."
npm install

echo "🔧 Setting up permissions for camera..."
# Android permissions are handled in AndroidManifest.xml
# iOS permissions are handled in Info.plist

echo "🎯 Setting up app configuration..."
# Create config file for venue settings

echo "✅ Venue app setup complete!"
echo ""
echo "🚀 To run:"
echo "   npm run android"
echo "   npm run ios"

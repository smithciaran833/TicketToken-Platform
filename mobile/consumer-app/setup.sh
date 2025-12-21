#!/bin/bash

echo "📱 Setting up TicketToken Consumer App"
echo "===================================="

# Check dependencies
if ! command -v npx &> /dev/null; then
    echo "❌ Node.js and npm required. Please install Node.js first."
    exit 1
fi

if ! command -v react-native &> /dev/null; then
    echo "📦 Installing React Native CLI..."
    npm install -g react-native-cli
fi

echo "📦 Installing dependencies..."
npm install

echo "🔧 Setting up iOS (if on macOS)..."
if [[ "$OSTYPE" == "darwin"* ]]; then
    if command -v pod &> /dev/null; then
        cd ios && pod install && cd ..
        echo "✅ iOS pods installed"
    else
        echo "⚠️  CocoaPods not found. Install with: sudo gem install cocoapods"
    fi
fi

echo "🤖 Setting up Android..."
if [ -d "android" ]; then
    cd android
    ./gradlew clean
    cd ..
    echo "✅ Android setup complete"
fi

echo "🎯 Creating app icon..."
# In a real implementation, you would generate app icons here

echo "✅ Setup complete!"
echo ""
echo "🚀 To run the app:"
echo "   npm run android  # For Android"
echo "   npm run ios      # For iOS (macOS only)"
echo ""
echo "📱 For development:"
echo "   npm start        # Start Metro bundler"

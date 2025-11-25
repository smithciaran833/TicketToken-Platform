#!/bin/bash

echo "📦 TicketToken Platform Setup"
echo "============================="
echo "Installing dependencies for all components..."
echo ""

# Smart contracts
if [ -d "contracts" ] && [ -f "contracts/Anchor.toml" ]; then
    echo "🦀 Setting up smart contracts..."
    cd contracts
    anchor build 2>/dev/null || echo "⚠️ Anchor build failed (check contracts)"
    cd ..
fi

# Backend services
if [ -d "backend/services" ]; then
    echo "⚙️ Setting up backend services..."
    for service in backend/services/*/; do
        if [ -f "$service/package.json" ]; then
            echo "  📦 Installing $(basename $service)..."
            cd "$service" && npm install --silent && cd - > /dev/null
        fi
    done
fi

# Frontend apps
if [ -d "frontend" ]; then
    echo "🌐 Setting up frontend apps..."
    for app in frontend/*/; do
        if [ -f "$app/package.json" ]; then
            echo "  📦 Installing $(basename $app)..."
            cd "$app" && npm install --silent && cd - > /dev/null
        fi
    done
fi

# Mobile apps
if [ -d "mobile" ]; then
    echo "📱 Setting up mobile apps..."
    for app in mobile/*/; do
        if [ -f "$app/package.json" ]; then
            echo "  📦 Installing $(basename $app)..."
            cd "$app" && npm install --silent && cd - > /dev/null
        fi
    done
fi

echo ""
echo "✅ Setup complete!"
echo "Use ./navigate.sh to explore the project"

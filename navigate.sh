#!/bin/bash

# TicketToken Navigation Helper
echo "🎫 TicketToken Platform Navigation"
echo "================================="

case "$1" in
    contracts)
        cd contracts && echo "📜 Smart Contracts" && ls -la programs/
        ;;
    backend)
        cd backend && echo "⚙️ Backend Services" && ls -la services/
        ;;
    frontend)
        cd frontend && echo "🌐 Frontend Apps" && ls -la
        ;;
    mobile)
        cd mobile && echo "📱 Mobile Apps" && ls -la
        ;;
    docs)
        cd docs && echo "📚 Documentation" && ls -la *.md
        ;;
    scripts)
        cd scripts && echo "📋 Scripts" && ls -la
        ;;
    *)
        echo "Usage: ./navigate.sh [contracts|backend|frontend|mobile|docs|scripts]"
        echo ""
        echo "Available sections:"
        echo "  contracts  - Smart contracts ($(find contracts/programs -mindepth 1 -maxdepth 1 -type d 2>/dev/null | wc -l) found)"
        echo "  backend    - Backend services ($(find backend/services -mindepth 1 -maxdepth 1 -type d 2>/dev/null | wc -l) found)"
        echo "  frontend   - Frontend apps ($(find frontend -mindepth 1 -maxdepth 1 -type d 2>/dev/null | wc -l) found)"
        echo "  mobile     - Mobile apps ($(find mobile -mindepth 1 -maxdepth 1 -type d 2>/dev/null | wc -l) found)"
        echo "  docs       - Documentation"
        echo "  scripts    - Utility scripts"
        ;;
esac

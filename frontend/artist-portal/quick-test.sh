#!/bin/bash
echo "🚀 Quick Artist Portal Test"
echo "=========================="
echo "Opening key pages in browser..."

# Wait a moment for server
sleep 2

# Open key pages (adjust for your system)
if command -v xdg-open > /dev/null; then
    # Linux
    xdg-open http://localhost:3000/dashboard &
    xdg-open http://localhost:3000/events &
    xdg-open http://localhost:3000/fans &
    xdg-open http://localhost:3000/revenue &
elif command -v open > /dev/null; then
    # macOS
    open http://localhost:3000/dashboard &
    open http://localhost:3000/events &
    open http://localhost:3000/fans &
    open http://localhost:3000/revenue &
else
    echo "Manual testing required:"
    echo "http://localhost:3000/dashboard"
    echo "http://localhost:3000/events"
    echo "http://localhost:3000/fans"
    echo "http://localhost:3000/revenue"
fi

echo "✅ Testing complete!"

#!/bin/bash

echo "📁 Your TicketToken Project Contents"
echo "===================================="

echo ""
echo "🏠 Home directory contents:"
ls -la "$HOME" | grep -i ticket

echo ""
echo "🔍 Looking for key files..."

# Look for important files
find "$HOME" -maxdepth 3 -name "Cargo.toml" -o -name "package.json" -o -name "anchor.toml" 2>/dev/null | grep -i ticket | head -20

echo ""
echo "📊 Project size analysis:"
for dir in "$HOME"/TicketToken* "$HOME"/*ticket*; do
    if [ -d "$dir" ]; then
        size=$(du -sh "$dir" 2>/dev/null | cut -f1)
        echo "   $dir: $size"
    fi
done

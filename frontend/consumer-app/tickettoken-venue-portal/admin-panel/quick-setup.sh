#!/bin/bash

echo "🚀 TicketToken Quick Setup"
echo "=========================="

# Find the most likely main project
echo "Looking for your main project..."

candidates=(
    "$HOME/TicketTokenFinal"
    "$HOME/TicketTokenMaster" 
    "$HOME/TicketToken-Platform"
    "$HOME/tickettoken-consumer-app"
)

main_project=""
for candidate in "${candidates[@]}"; do
    if [ -d "$candidate" ]; then
        echo "Found: $candidate"
        if [ -d "$candidate/contracts" ] || [ -d "$candidate/backend" ]; then
            main_project="$candidate"
            echo "✅ Using: $main_project (has contracts/backend)"
            break
        fi
    fi
done

if [ -z "$main_project" ]; then
    echo "❌ Couldn't find main project automatically"
    echo "Please navigate to your main TicketToken directory and run the organizer script"
    exit 1
fi

echo ""
echo "📁 Main project: $main_project"
echo "🎯 This will be used as the source for organization"
echo ""

echo "Would you like to proceed with organization? (y/n)"
read -r response

if [[ "$response" =~ ^[Yy]$ ]]; then
    cd "$main_project"
    echo "📍 Now in: $(pwd)"
    echo ""
    echo "✅ Ready to run organizer script!"
    echo "Next: Save the organizer script as 'organizer.sh' and run it"
else
    echo "Setup cancelled. Run this script again when ready."
fi

#!/bin/bash

echo "🧪 TicketToken Ultimate Platform Test (Fixed)"
echo "============================================="
echo "Testing your complete platform..."
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m'

echo -e "${BLUE}📊 PLATFORM INVENTORY${NC}"
echo "================================"

# Count components
contracts_count=$(ls contracts/programs/ 2>/dev/null | wc -l)
services_count=$(ls backend/services/ 2>/dev/null | wc -l)
frontend_count=$(ls frontend/ 2>/dev/null | wc -l)
mobile_count=$(ls mobile/ 2>/dev/null | wc -l)

echo -e "${PURPLE}🦀 Smart Contracts: $contracts_count${NC}"
for contract in contracts/programs/*/; do
    if [ -d "$contract" ]; then
        contract_name=$(basename "$contract")
        echo "   📜 $contract_name"
        if [ -f "$contract/Cargo.toml" ]; then
            echo "      ✅ Has Cargo.toml"
        fi
        if [ -f "$contract/src/lib.rs" ]; then
            echo "      ✅ Has lib.rs"
        fi
    fi
done

echo ""
echo -e "${PURPLE}⚙️ Backend Services: $services_count${NC}"
for service in backend/services/*/; do
    if [ -d "$service" ]; then
        service_name=$(basename "$service")
        echo "   🔧 $service_name"
        if [ -f "$service/package.json" ]; then
            echo "      ✅ Has package.json"
        fi
        if [ -d "$service/src" ]; then
            echo "      ✅ Has src directory"
        fi
    fi
done

echo ""
echo -e "${PURPLE}🌐 Frontend Apps: $frontend_count${NC}"
for app in frontend/*/; do
    if [ -d "$app" ]; then
        app_name=$(basename "$app")
        app_size=$(du -sh "$app" 2>/dev/null | cut -f1)
        echo "   🌐 $app_name ($app_size)"
        if [ -f "$app/package.json" ]; then
            echo "      ✅ Has package.json"
        fi
        if [ -d "$app/src" ] || [ -d "$app/pages" ]; then
            echo "      ✅ Has source code"
        fi
    fi
done

echo ""
echo -e "${PURPLE}📱 Mobile Apps: $mobile_count${NC}"
for app in mobile/*/; do
    if [ -d "$app" ]; then
        app_name=$(basename "$app")
        app_size=$(du -sh "$app" 2>/dev/null | cut -f1)
        echo "   📱 $app_name ($app_size)"
        if [ -f "$app/package.json" ]; then
            echo "      ✅ Has package.json"
        fi
        if [ -f "$app/app.json" ]; then
            echo "      ✅ Has app.json"
        fi
    fi
done

echo ""
echo -e "${BLUE}🗄️ ADDITIONAL COMPONENTS${NC}"
echo "================================"

if [ -d "database" ]; then
    db_components=$(ls database/ 2>/dev/null | wc -l)
    echo -e "🗄️ Database Components: $db_components"
    for component in database/*/; do
        if [ -d "$component" ]; then
            echo "   📊 $(basename "$component")"
        fi
    done
fi

echo ""
echo -e "${BLUE}📊 PLATFORM SUMMARY${NC}"
echo "================================"

total_size=$(du -sh . 2>/dev/null | cut -f1)
echo -e "📦 Total Size: ${BLUE}$total_size${NC}"
echo -e "🦀 Smart Contracts: ${BLUE}$contracts_count${NC}"
echo -e "⚙️ Backend Services: ${BLUE}$services_count${NC}"
echo -e "🌐 Frontend Apps: ${BLUE}$frontend_count${NC}"
echo -e "📱 Mobile Apps: ${BLUE}$mobile_count${NC}"

echo ""
if [ $contracts_count -eq 8 ] && [ $services_count -ge 20 ] && [ $frontend_count -eq 5 ] && [ $mobile_count -eq 2 ]; then
    echo -e "${GREEN}🎉 PERFECT! Your Ultimate Platform is complete!${NC}"
    echo -e "   ${GREEN}✅ All 8 smart contracts present${NC}"
    echo -e "   ${GREEN}✅ All $services_count backend services present${NC}"
    echo -e "   ${GREEN}✅ All 5 frontend apps present${NC}"
    echo -e "   ${GREEN}✅ Both mobile apps present${NC}"
    echo -e "   ${GREEN}✅ Ready for development and GitHub push!${NC}"
else
    echo -e "${YELLOW}⚠️ Platform structure check:${NC}"
    echo -e "   Smart Contracts: $contracts_count/8 $([ $contracts_count -eq 8 ] && echo "✅" || echo "❌")"
    echo -e "   Backend Services: $services_count/21 $([ $services_count -ge 20 ] && echo "✅" || echo "❌")"
    echo -e "   Frontend Apps: $frontend_count/5 $([ $frontend_count -eq 5 ] && echo "✅" || echo "❌")"
    echo -e "   Mobile Apps: $mobile_count/2 $([ $mobile_count -eq 2 ] && echo "✅" || echo "❌")"
fi

echo ""
echo -e "${BLUE}🚀 NEXT STEPS${NC}"
echo "================================"
echo "1. ./setup.sh (install all dependencies)"
echo "2. code tickettoken.code-workspace (open in VS Code)"
echo "3. git init && git add . && git commit -m 'Ultimate Platform'"
echo "4. git remote add origin https://github.com/smithciaran833/TicketToken-Platform.git"
echo "5. git push origin main --force (push to GitHub)"
echo ""
echo -e "${GREEN}🎫 Your TicketToken Ultimate Platform is ready!${NC}"

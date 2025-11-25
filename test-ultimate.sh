#!/bin/bash

# TicketToken Ultimate Platform Comprehensive Test
# Tests all 8 contracts, 21 services, 5 frontend apps, 2 mobile apps

echo "🧪 TicketToken Ultimate Platform Test"
echo "====================================="
echo "Testing your complete 16GB platform..."
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m'

# Test counters
TOTAL_TESTS=0
PASSED_TESTS=0
FAILED_TESTS=0
WARNINGS=0

# Component counters
CONTRACT_TESTS=0
CONTRACT_PASSED=0
BACKEND_TESTS=0
BACKEND_PASSED=0
FRONTEND_TESTS=0
FRONTEND_PASSED=0
MOBILE_TESTS=0
MOBILE_PASSED=0

# Test function
run_test() {
    local component="$1"
    local test_name="$2"
    local test_command="$3"
    local test_type="${4:-CRITICAL}"
    
    TOTAL_TESTS=$((TOTAL_TESTS + 1))
    
    echo -e "${CYAN}🔍 [$component] $test_name${NC}"
    
    if eval "$test_command" >/dev/null 2>&1; then
        echo -e "   ${GREEN}✅ PASS${NC}"
        PASSED_TESTS=$((PASSED_TESTS + 1))
        return 0
    else
        if [ "$test_type" = "CRITICAL" ]; then
            echo -e "   ${RED}❌ FAIL${NC}"
            FAILED_TESTS=$((FAILED_TESTS + 1))
        else
            echo -e "   ${YELLOW}⚠️  WARNING${NC}"
            WARNINGS=$((WARNINGS + 1))
        fi
        return 1
    fi
}

echo -e "${BLUE}📊 PHASE 1: STRUCTURE VERIFICATION${NC}"
echo "================================"

# Check main directories
dirs=("contracts" "backend" "frontend" "mobile" "database" "docs" "scripts")
for dir in "${dirs[@]}"; do
    if [ -d "$dir" ]; then
        run_test "STRUCTURE" "$dir directory exists" "true"
    else
        run_test "STRUCTURE" "$dir directory exists" "false"
    fi
done

echo ""
echo -e "${BLUE}🦀 PHASE 2: SMART CONTRACTS (8 Total)${NC}"
echo "================================"

if [ -d "contracts/programs" ]; then
    for contract_dir in contracts/programs/*/; do
        if [ -d "$contract_dir" ]; then
            contract_name=$(basename "$contract_dir")
            echo -e "${PURPLE}Testing contract: $contract_name${NC}"
            
            CONTRACT_TESTS=$((CONTRACT_TESTS + 3))
            
            # Test Cargo.toml
            if run_test "CONTRACT" "$contract_name - Cargo.toml valid" "[ -f '$contract_dir/Cargo.toml' ] && cd '$contract_dir' && cargo check --manifest-path Cargo.toml" "WARNING"; then
                CONTRACT_PASSED=$((CONTRACT_PASSED + 1))
            fi
            
            # Test source code
            if run_test "CONTRACT" "$contract_name - Source exists" "[ -f '$contract_dir/src/lib.rs' ] || [ -f '$contract_dir/src/main.rs' ]"; then
                CONTRACT_PASSED=$((CONTRACT_PASSED + 1))
            fi
            
            # Test build
            if run_test "CONTRACT" "$contract_name - Build test" "cd '$contract_dir' && cargo build" "WARNING"; then
                CONTRACT_PASSED=$((CONTRACT_PASSED + 1))
            fi
        fi
    done
    
    echo -e "${BLUE}Smart contracts found: $(ls contracts/programs/ | wc -w)${NC}"
else
    echo -e "${RED}❌ No contracts directory found${NC}"
fi

echo ""
echo -e "${BLUE}⚙️ PHASE 3: BACKEND SERVICES (21 Total)${NC}"
echo "================================"

if [ -d "backend/services" ]; then
    for service_dir in backend/services/*/; do
        if [ -d "$service_dir" ]; then
            service_name=$(basename "$service_dir")
            echo -e "${PURPLE}Testing service: $service_name${NC}"
            
            BACKEND_TESTS=$((BACKEND_TESTS + 3))
            
            # Test package.json
            if run_test "BACKEND" "$service_name - package.json valid" "[ -f '$service_dir/package.json' ] && cd '$service_dir' && node -e 'JSON.parse(require(\"fs\").readFileSync(\"package.json\"))'"; then
                BACKEND_PASSED=$((BACKEND_PASSED + 1))
            fi
            
            # Test dependencies
            if run_test "BACKEND" "$service_name - Dependencies check" "cd '$service_dir' && npm install --dry-run" "WARNING"; then
                BACKEND_PASSED=$((BACKEND_PASSED + 1))
            fi
            
            # Test src directory
            if run_test "BACKEND" "$service_name - Source exists" "[ -d '$service_dir/src' ]"; then
                BACKEND_PASSED=$((BACKEND_PASSED + 1))
            fi
        fi
    done
    
    echo -e "${BLUE}Backend services found: $(ls backend/services/ | wc -w)${NC}"
else
    echo -e "${RED}❌ No backend/services directory found${NC}"
fi

echo ""
echo -e "${BLUE}🌐 PHASE 4: FRONTEND APPS (5 Total)${NC}"
echo "================================"

if [ -d "frontend" ]; then
    for app_dir in frontend/*/; do
        if [ -d "$app_dir" ]; then
            app_name=$(basename "$app_dir")
            echo -e "${PURPLE}Testing frontend: $app_name${NC}"
            
            FRONTEND_TESTS=$((FRONTEND_TESTS + 4))
            
            # Test package.json
            if run_test "FRONTEND" "$app_name - package.json valid" "[ -f '$app_dir/package.json' ] && cd '$app_dir' && node -e 'JSON.parse(require(\"fs\").readFileSync(\"package.json\"))'"; then
                FRONTEND_PASSED=$((FRONTEND_PASSED + 1))
            fi
            
            # Test React/Next.js
            if run_test "FRONTEND" "$app_name - React/Next.js setup" "cd '$app_dir' && grep -q 'react\\|next' package.json"; then
                FRONTEND_PASSED=$((FRONTEND_PASSED + 1))
            fi
            
            # Test dependencies
            if run_test "FRONTEND" "$app_name - Dependencies check" "cd '$app_dir' && npm install --dry-run" "WARNING"; then
                FRONTEND_PASSED=$((FRONTEND_PASSED + 1))
            fi
            
            # Test source
            if run_test "FRONTEND" "$app_name - Source exists" "[ -d '$app_dir/src' ] || [ -d '$app_dir/pages' ] || [ -d '$app_dir/components' ]"; then
                FRONTEND_PASSED=$((FRONTEND_PASSED + 1))
            fi
            
            # Show size
            app_size=$(du -sh "$app_dir" 2>/dev/null | cut -f1)
            echo -e "   ${BLUE}Size: $app_size${NC}"
        fi
    done
    
    echo -e "${BLUE}Frontend apps found: $(ls frontend/ | wc -w)${NC}"
else
    echo -e "${RED}❌ No frontend directory found${NC}"
fi

echo ""
echo -e "${BLUE}📱 PHASE 5: MOBILE APPS (2 Total)${NC}"
echo "================================"

if [ -d "mobile" ]; then
    for app_dir in mobile/*/; do
        if [ -d "$app_dir" ]; then
            app_name=$(basename "$app_dir")
            echo -e "${PURPLE}Testing mobile: $app_name${NC}"
            
            MOBILE_TESTS=$((MOBILE_TESTS + 4))
            
            # Test package.json
            if run_test "MOBILE" "$app_name - package.json valid" "[ -f '$app_dir/package.json' ] && cd '$app_dir' && node -e 'JSON.parse(require(\"fs\").readFileSync(\"package.json\"))'"; then
                MOBILE_PASSED=$((MOBILE_PASSED + 1))
            fi
            
            # Test Expo/RN
            if run_test "MOBILE" "$app_name - Expo/RN setup" "cd '$app_dir' && grep -q 'expo\\|react-native' package.json"; then
                MOBILE_PASSED=$((MOBILE_PASSED + 1))
            fi
            
            # Test app.json
            if run_test "MOBILE" "$app_name - app.json exists" "[ -f '$app_dir/app.json' ]"; then
                MOBILE_PASSED=$((MOBILE_PASSED + 1))
            fi
            
            # Test dependencies
            if run_test "MOBILE" "$app_name - Dependencies check" "cd '$app_dir' && npm install --dry-run" "WARNING"; then
                MOBILE_PASSED=$((MOBILE_PASSED + 1))
            fi
        fi
    done
    
    echo -e "${BLUE}Mobile apps found: $(ls mobile/ | wc -w)${NC}"
else
    echo -e "${RED}❌ No mobile directory found${NC}"
fi

echo ""
echo -e "${BLUE}🗄️ PHASE 6: DATABASE & INFRASTRUCTURE${NC}"
echo "================================"

# Test database
if [ -d "database" ]; then
    run_test "DATABASE" "Database directory exists" "true"
    echo -e "${BLUE}Database components: $(ls database/ | wc -w)${NC}"
else
    run_test "DATABASE" "Database directory exists" "false" "WARNING"
fi

# Test infrastructure
if [ -d "infrastructure" ]; then
    run_test "INFRA" "Infrastructure exists" "true"
    if [ -f "infrastructure/docker-compose.yml" ]; then
        run_test "INFRA" "Docker compose exists" "true"
    fi
else
    run_test "INFRA" "Infrastructure exists" "false" "WARNING"
fi

# Test utilities
files=("navigate.sh" "setup.sh" "README.md" "tickettoken.code-workspace")
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        run_test "UTILS" "$file exists" "true"
    else
        run_test "UTILS" "$file exists" "false" "WARNING"
    fi
done

echo ""
echo -e "${BLUE}🔧 PHASE 7: ENVIRONMENT CHECK${NC}"
echo "================================"

# Check tools
tools=("node" "npm" "cargo" "anchor" "git")
for tool in "${tools[@]}"; do
    if command -v "$tool" >/dev/null 2>&1; then
        if [ "$tool" = "node" ]; then
            version=$(node --version)
            run_test "ENV" "$tool installed ($version)" "true"
        else
            run_test "ENV" "$tool installed" "true"
        fi
    else
        run_test "ENV" "$tool installed" "false" "WARNING"
    fi
done

echo ""
echo -e "${GREEN}📊 ULTIMATE PLATFORM TEST RESULTS${NC}"
echo "================================"

# Component summaries
echo -e "${BLUE}📋 Results by Component:${NC}"
echo -e "   🦀 Smart Contracts: ${GREEN}$CONTRACT_PASSED${NC}/${BLUE}$CONTRACT_TESTS${NC} tests passed"
echo -e "   ⚙️ Backend Services: ${GREEN}$BACKEND_PASSED${NC}/${BLUE}$BACKEND_TESTS${NC} tests passed"
echo -e "   🌐 Frontend Apps: ${GREEN}$FRONTEND_PASSED${NC}/${BLUE}$FRONTEND_TESTS${NC} tests passed"
echo -e "   📱 Mobile Apps: ${GREEN}$MOBILE_PASSED${NC}/${BLUE}$MOBILE_TESTS${NC} tests passed"

echo ""
echo -e "${BLUE}📊 Overall Results:${NC}"
echo -e "Total Tests: ${BLUE}$TOTAL_TESTS${NC}"
echo -e "Passed: ${GREEN}$PASSED_TESTS${NC}"
echo -e "Failed: ${RED}$FAILED_TESTS${NC}"
echo -e "Warnings: ${YELLOW}$WARNINGS${NC}"

if [ $TOTAL_TESTS -gt 0 ]; then
    success_rate=$(( (PASSED_TESTS * 100) / TOTAL_TESTS ))
    echo -e "Success Rate: ${BLUE}$success_rate%${NC}"
fi

# Platform inventory
ultimate_size=$(du -sh . 2>/dev/null | cut -f1)
echo ""
echo -e "${PURPLE}🎫 Your Ultimate Platform:${NC}"
echo -e "   📦 Total Size: $ultimate_size"
echo -e "   🦀 Smart Contracts: $(ls contracts/programs/ 2>/dev/null | wc -w)"
echo -e "   ⚙️ Backend Services: $(ls backend/services/ 2>/dev/null | wc -w)"
echo -e "   🌐 Frontend Apps: $(ls frontend/ 2>/dev/null | wc -w)"
echo -e "   📱 Mobile Apps: $(ls mobile/ 2>/dev/null | wc -w)"

echo ""
if [ $FAILED_TESTS -eq 0 ] && [ $WARNINGS -lt 5 ]; then
    echo -e "${GREEN}🎉 EXCELLENT! Your Ultimate Platform is working great!${NC}"
    echo -e "   ${GREEN}✅ Ready for development${NC}"
    echo -e "   ${GREEN}✅ Ready to push to GitHub${NC}"
elif [ $FAILED_TESTS -eq 0 ]; then
    echo -e "${YELLOW}✅ GOOD! Platform works with minor warnings.${NC}"
    echo -e "   ${GREEN}✅ Ready for development${NC}"
    echo -e "   ${YELLOW}⚠️ Address warnings for optimal setup${NC}"
else
    echo -e "${YELLOW}⚠️ Some issues found. Fix before pushing to GitHub.${NC}"
    echo -e "   ${RED}❌ $FAILED_TESTS critical failures to fix${NC}"
fi

echo ""
echo -e "${BLUE}🚀 NEXT STEPS${NC}"
echo "================================"
if [ $FAILED_TESTS -eq 0 ]; then
    echo "1. ./setup.sh (install dependencies)"
    echo "2. code tickettoken.code-workspace (open in VS Code)"
    echo "3. git add . && git commit -m 'Ultimate Platform Ready'"
    echo "4. git push origin main (push to GitHub)"
    echo "5. Start Week 18+ development! 🎫"
else
    echo "1. Fix the failed tests above"
    echo "2. ./setup.sh (install dependencies)"
    echo "3. Re-run this test: ./test-ultimate.sh"
    echo "4. When clean, push to GitHub"
fi

echo ""
echo -e "${GREEN}🎫 Your 16GB TicketToken Ultimate Platform test complete!${NC}"

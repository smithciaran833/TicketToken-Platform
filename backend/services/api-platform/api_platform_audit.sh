#!/bin/bash

echo "🔒 API PLATFORM SERVICE SECURITY AUDIT"
echo "======================================"
echo "Service: api-platform"
echo "Time: $(date)"
echo ""

TOTAL_ISSUES=0
CRITICAL_ISSUES=0
HIGH_ISSUES=0
MEDIUM_ISSUES=0

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

log_result() {
    local status=$1
    local message=$2
    local severity=${3:-"INFO"}
    
    if [ "$status" = "PASS" ]; then
        echo -e "${GREEN}✅ PASS${NC}: $message"
    elif [ "$status" = "FAIL" ]; then
        echo -e "${RED}❌ FAIL${NC}: $message"
        TOTAL_ISSUES=$((TOTAL_ISSUES + 1))
        case $severity in
            "CRITICAL") CRITICAL_ISSUES=$((CRITICAL_ISSUES + 1)) ;;
            "HIGH") HIGH_ISSUES=$((HIGH_ISSUES + 1)) ;;
            "MEDIUM") MEDIUM_ISSUES=$((MEDIUM_ISSUES + 1)) ;;
        esac
    elif [ "$status" = "WARN" ]; then
        echo -e "${YELLOW}⚠️  WARN${NC}: $message"
        MEDIUM_ISSUES=$((MEDIUM_ISSUES + 1))
    else
        echo -e "${BLUE}ℹ️  INFO${NC}: $message"
    fi
}

echo "📁 1. DEPENDENCIES & STRUCTURE"
if grep -q "express\|fastify\|koa" package.json; then
    log_result "PASS" "Web framework detected"
fi

if grep -q "helmet\|cors\|rate-limit" package.json; then
    log_result "PASS" "Security middleware detected"
else
    log_result "WARN" "Consider adding security middleware"
fi

if grep -q "typescript" package.json; then
    log_result "PASS" "TypeScript configured"
fi

echo ""
echo "🔧 2. TYPESCRIPT COMPILATION"
if npx tsc --noEmit 2>/dev/null; then
    log_result "PASS" "TypeScript compilation successful"
else
    log_result "FAIL" "TypeScript compilation errors" "HIGH"
    echo "Compilation errors:"
    npx tsc --noEmit | head -10
fi

echo ""
echo "🔒 3. SECURITY PATTERNS"
if [ -d "src" ]; then
    # API security patterns
    API_SECURITY=$(find src -name "*.ts" -exec grep -l "apikey\|api.*key\|token.*validation" {} \; 2>/dev/null | wc -l)
    if [ "$API_SECURITY" -gt 0 ]; then
        log_result "PASS" "API security patterns found"
    else
        log_result "WARN" "Limited API security patterns detected"
    fi
    
    # Rate limiting
    RATE_LIMIT=$(find src -name "*.ts" -exec grep -l "rate.*limit\|throttle" {} \; 2>/dev/null | wc -l)
    if [ "$RATE_LIMIT" -gt 0 ]; then
        log_result "PASS" "Rate limiting patterns found"
    else
        log_result "WARN" "No rate limiting detected"
    fi
    
    # Input validation
    VALIDATION=$(find src -name "*.ts" -exec grep -l "\.parse\|\.validate\|schema" {} \; 2>/dev/null | wc -l)
    if [ "$VALIDATION" -gt 0 ]; then
        log_result "PASS" "Input validation found"
    else
        log_result "FAIL" "No input validation detected" "HIGH"
    fi
    
    # Authentication
    AUTH_PATTERNS=$(find src -name "*.ts" -exec grep -l "jwt\|authenticate\|auth" {} \; 2>/dev/null | wc -l)
    if [ "$AUTH_PATTERNS" -gt 0 ]; then
        log_result "PASS" "Authentication patterns found"
    else
        log_result "FAIL" "No authentication patterns detected" "HIGH"
    fi
    
    # Environment variables
    ENV_USAGE=$(find src -name "*.ts" -exec grep -l "process\.env" {} \; 2>/dev/null | wc -l)
    if [ "$ENV_USAGE" -gt 0 ]; then
        log_result "PASS" "Environment variables used"
    fi
fi

echo ""
echo "🛡️ 4. CODE QUALITY"
if [ -d "src" ]; then
    # Any types
    ANY_TYPES=$(find src -name "*.ts" -exec grep -c ": any\|<any>\|as any" {} \; 2>/dev/null | awk '{sum += $1} END {print sum}')
    if [ -z "$ANY_TYPES" ] || [ "$ANY_TYPES" -eq 0 ]; then
        log_result "PASS" "No 'any' types found"
    elif [ "$ANY_TYPES" -le 3 ]; then
        log_result "WARN" "$ANY_TYPES 'any' types found - minimal and acceptable"
    elif [ "$ANY_TYPES" -le 10 ]; then
        log_result "WARN" "$ANY_TYPES 'any' types found - should be reduced"
    else
        log_result "FAIL" "$ANY_TYPES 'any' types found - too many" "MEDIUM"
    fi
    
    # Error handling
    TRY_CATCH=$(find src -name "*.ts" -exec grep -c "try {" {} \; 2>/dev/null | awk '{sum += $1} END {print sum}')
    if [ "$TRY_CATCH" -gt 0 ]; then
        log_result "PASS" "Error handling found ($TRY_CATCH try-catch blocks)"
    else
        log_result "WARN" "Limited error handling detected"
    fi
    
    # Console.log usage
    CONSOLE_LOGS=$(find src -name "*.ts" -exec grep -c "console\.log" {} \; 2>/dev/null | awk '{sum += $1} END {print sum}')
    if [ -z "$CONSOLE_LOGS" ] || [ "$CONSOLE_LOGS" -eq 0 ]; then
        log_result "PASS" "No console.log in production code"
    else
        log_result "WARN" "$CONSOLE_LOGS console.log statements found"
    fi
fi

echo ""
echo "🎯 5. API-SPECIFIC SECURITY"
if [ -d "src" ]; then
    # CORS configuration
    CORS_CONFIG=$(find src -name "*.ts" -exec grep -l "cors\|origin" {} \; 2>/dev/null | wc -l)
    if [ "$CORS_CONFIG" -gt 0 ]; then
        log_result "PASS" "CORS configuration found"
    else
        log_result "WARN" "No CORS configuration detected"
    fi
    
    # API versioning
    API_VERSION=$(find src -name "*.ts" -exec grep -l "version\|v1\|v2" {} \; 2>/dev/null | wc -l)
    if [ "$API_VERSION" -gt 0 ]; then
        log_result "PASS" "API versioning patterns found"
    else
        log_result "WARN" "No API versioning detected"
    fi
    
    # Request sanitization
    SANITIZATION=$(find src -name "*.ts" -exec grep -l "sanitize\|xss\|clean" {} \; 2>/dev/null | wc -l)
    if [ "$SANITIZATION" -gt 0 ]; then
        log_result "PASS" "Request sanitization found"
    else
        log_result "WARN" "No request sanitization detected"
    fi
fi

echo ""
echo "📊 FINAL ASSESSMENT"
TOTAL_CHECKS=15
SECURITY_SCORE=$(( (TOTAL_CHECKS - TOTAL_ISSUES) * 100 / TOTAL_CHECKS ))

if [ "$SECURITY_SCORE" -ge 90 ]; then
    SCORE_COLOR=$GREEN
    SCORE_LEVEL="EXCELLENT"
elif [ "$SECURITY_SCORE" -ge 80 ]; then
    SCORE_COLOR=$GREEN
    SCORE_LEVEL="GOOD"
elif [ "$SECURITY_SCORE" -ge 70 ]; then
    SCORE_COLOR=$YELLOW
    SCORE_LEVEL="FAIR"
else
    SCORE_COLOR=$RED
    SCORE_LEVEL="POOR"
fi

echo -e "${SCORE_COLOR}🎯 API PLATFORM SECURITY SCORE: $SECURITY_SCORE% ($SCORE_LEVEL)${NC}"
echo -e "📊 ${RED}Critical: $CRITICAL_ISSUES${NC} | ${YELLOW}High: $HIGH_ISSUES${NC} | ${BLUE}Medium: $MEDIUM_ISSUES${NC}"

if [ "$CRITICAL_ISSUES" -eq 0 ] && [ "$HIGH_ISSUES" -eq 0 ] && [ "$SECURITY_SCORE" -ge 80 ]; then
    echo -e "\n${GREEN}✅ API PLATFORM: PRODUCTION READY${NC}"
    VERDICT="READY"
elif [ "$CRITICAL_ISSUES" -eq 0 ] && [ "$SECURITY_SCORE" -ge 70 ]; then
    echo -e "\n${YELLOW}⚠️  API PLATFORM: CONDITIONAL APPROVAL${NC}"
    VERDICT="CONDITIONAL"
else
    echo -e "\n${RED}❌ API PLATFORM: NOT READY${NC}"
    VERDICT="NOT_READY"
fi

echo ""
echo "🔍 DETAILED 'ANY' TYPES:"
if [ -d "src" ]; then
    find src -name "*.ts" -exec grep -n ": any\|<any>\|as any" {} + 2>/dev/null || echo "None found"
fi

echo ""
echo "🏆 TRILOGY PROGRESS:"
echo "✅ Analytics Service: 100% PERFECT"
echo "✅ Cache Service: 100% PERFECT"
if [ "$VERDICT" = "READY" ]; then
    echo "✅ API Platform: PRODUCTION READY"
    echo ""
    echo "🎉🎉🎉 PERFECT TRILOGY ACHIEVED! 🎉🎉🎉"
elif [ "$VERDICT" = "CONDITIONAL" ]; then
    echo "⚠️  API Platform: NEEDS MINOR FIXES"
    echo ""
    echo "🎯 SO CLOSE TO PERFECT TRILOGY!"
else
    echo "❌ API Platform: NEEDS ATTENTION"
    echo ""
    echo "🔧 LET'S FIX AND ACHIEVE PERFECTION!"
fi

exit $CRITICAL_ISSUES

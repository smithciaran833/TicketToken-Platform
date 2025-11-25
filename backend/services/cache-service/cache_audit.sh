#!/bin/bash

echo "🔒 CACHE SERVICE SECURITY AUDIT"
echo "==============================="
echo "Service: cache-service"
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
if grep -q "redis\|ioredis" package.json; then
    log_result "PASS" "Redis client detected"
else
    log_result "FAIL" "No Redis client in cache service" "HIGH"
fi

if grep -q "helmet\|express-rate-limit" package.json; then
    log_result "PASS" "Security libraries detected"
else
    log_result "WARN" "Consider adding security libraries"
fi

echo ""
echo "🔧 2. TYPESCRIPT COMPILATION"
if npx tsc --noEmit 2>/dev/null; then
    log_result "PASS" "TypeScript compilation successful"
else
    log_result "FAIL" "TypeScript compilation errors" "HIGH"
fi

echo ""
echo "🔒 3. SECURITY PATTERNS"
if [ -d "src" ]; then
    # Cache-specific security
    CACHE_SECURITY=$(find src -name "*.ts" -exec grep -l "ttl\|expire\|evict" {} \; 2>/dev/null | wc -l)
    if [ "$CACHE_SECURITY" -gt 0 ]; then
        log_result "PASS" "Cache TTL/expiration patterns found"
    else
        log_result "WARN" "No cache expiration patterns detected"
    fi
    
    # Redis connection security
    REDIS_AUTH=$(find src -name "*.ts" -exec grep -l "password\|auth" {} \; 2>/dev/null | wc -l)
    if [ "$REDIS_AUTH" -gt 0 ]; then
        log_result "PASS" "Redis authentication patterns found"
    else
        log_result "WARN" "No Redis authentication detected"
    fi
    
    # Input validation
    VALIDATION=$(find src -name "*.ts" -exec grep -l "\.parse\|\.validate\|schema" {} \; 2>/dev/null | wc -l)
    if [ "$VALIDATION" -gt 0 ]; then
        log_result "PASS" "Input validation found"
    else
        log_result "FAIL" "No input validation detected" "HIGH"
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
    elif [ "$ANY_TYPES" -le 5 ]; then
        log_result "WARN" "$ANY_TYPES 'any' types found"
    else
        log_result "FAIL" "$ANY_TYPES 'any' types - too many" "MEDIUM"
    fi
    
    # Error handling
    TRY_CATCH=$(find src -name "*.ts" -exec grep -c "try {" {} \; 2>/dev/null | awk '{sum += $1} END {print sum}')
    if [ "$TRY_CATCH" -gt 0 ]; then
        log_result "PASS" "Error handling found ($TRY_CATCH try-catch blocks)"
    else
        log_result "WARN" "Limited error handling detected"
    fi
fi

echo ""
echo "🎯 5. CACHE-SPECIFIC SECURITY"
if [ -d "src" ]; then
    # Memory leak prevention
    MEMORY_PATTERNS=$(find src -name "*.ts" -exec grep -l "maxmemory\|memory.*limit\|size.*limit" {} \; 2>/dev/null | wc -l)
    if [ "$MEMORY_PATTERNS" -gt 0 ]; then
        log_result "PASS" "Memory management patterns found"
    else
        log_result "WARN" "No memory limit patterns detected"
    fi
    
    # Key sanitization
    KEY_VALIDATION=$(find src -name "*.ts" -exec grep -l "sanitize\|validate.*key\|key.*check" {} \; 2>/dev/null | wc -l)
    if [ "$KEY_VALIDATION" -gt 0 ]; then
        log_result "PASS" "Key validation patterns found"
    else
        log_result "WARN" "No key sanitization detected"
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

echo -e "${SCORE_COLOR}🎯 CACHE SERVICE SECURITY SCORE: $SECURITY_SCORE% ($SCORE_LEVEL)${NC}"
echo -e "📊 ${RED}Critical: $CRITICAL_ISSUES${NC} | ${YELLOW}High: $HIGH_ISSUES${NC} | ${BLUE}Medium: $MEDIUM_ISSUES${NC}"

if [ "$CRITICAL_ISSUES" -eq 0 ] && [ "$HIGH_ISSUES" -eq 0 ] && [ "$SECURITY_SCORE" -ge 80 ]; then
    echo -e "\n${GREEN}✅ CACHE SERVICE: PRODUCTION READY${NC}"
    VERDICT="READY"
elif [ "$CRITICAL_ISSUES" -eq 0 ] && [ "$SECURITY_SCORE" -ge 70 ]; then
    echo -e "\n${YELLOW}⚠️  CACHE SERVICE: CONDITIONAL APPROVAL${NC}"
    VERDICT="CONDITIONAL"
else
    echo -e "\n${RED}❌ CACHE SERVICE: NOT READY${NC}"
    VERDICT="NOT_READY"
fi

echo ""
echo "🔍 DETAILED 'ANY' TYPES:"
if [ -d "src" ]; then
    find src -name "*.ts" -exec grep -n ": any\|<any>\|as any" {} + 2>/dev/null || echo "None found"
fi

exit $CRITICAL_ISSUES

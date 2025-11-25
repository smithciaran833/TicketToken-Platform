#!/bin/bash

# TicketToken Analytics Service Security Audit
set -e

SERVICE_NAME="analytics-service"
TIMESTAMP=$(date '+%Y%m%d_%H%M%S')
REPORT_FILE="audit_report_${TIMESTAMP}.md"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}🔒 TICKETTOKEN ANALYTICS SERVICE AUDIT${NC}"
echo -e "${BLUE}=====================================${NC}"
echo "Service: $SERVICE_NAME"
echo "Time: $(date)"
echo ""

# Initialize counters
TOTAL_ISSUES=0
CRITICAL_ISSUES=0
HIGH_ISSUES=0
MEDIUM_ISSUES=0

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

echo -e "\n${BLUE}📁 1. DEPENDENCY SECURITY${NC}"
if [ -f "package.json" ]; then
    if npm audit --audit-level=high 2>/dev/null >/dev/null; then
        log_result "PASS" "No high/critical vulnerabilities in dependencies"
    else
        log_result "FAIL" "High/critical vulnerabilities found - run 'npm audit' for details" "HIGH"
    fi
    
    # Check for security libraries
    if grep -q "helmet\|express-rate-limit\|bcrypt\|jsonwebtoken" package.json; then
        log_result "PASS" "Security libraries detected"
    else
        log_result "WARN" "Consider adding security libraries (helmet, rate-limiting)"
    fi
fi

echo -e "\n${BLUE}🔧 2. TYPESCRIPT COMPILATION${NC}"
if npx tsc --noEmit 2>/dev/null; then
    log_result "PASS" "TypeScript compilation successful"
else
    log_result "FAIL" "TypeScript compilation errors" "HIGH"
    echo "Run 'npx tsc --noEmit' to see specific errors"
fi

echo -e "\n${BLUE}🔒 3. SECURITY PATTERNS${NC}"
# Authentication
AUTH_COUNT=$(find src -name "*.ts" -exec grep -l "jwt\|authenticate\|authorization" {} \; 2>/dev/null | wc -l)
if [ "$AUTH_COUNT" -gt 0 ]; then
    log_result "PASS" "Authentication patterns found in $AUTH_COUNT files"
else
    log_result "FAIL" "No authentication patterns detected" "HIGH"
fi

# Input validation
VALIDATION_COUNT=$(find src -name "*.ts" -exec grep -l "\.parse\|\.validate\|schema.*validate" {} \; 2>/dev/null | wc -l)
if [ "$VALIDATION_COUNT" -gt 5 ]; then
    log_result "PASS" "Strong input validation patterns ($VALIDATION_COUNT files)"
elif [ "$VALIDATION_COUNT" -gt 0 ]; then
    log_result "WARN" "Some input validation found, but could be more comprehensive"
else
    log_result "FAIL" "No input validation patterns detected" "HIGH"
fi

# Environment variables
ENV_COUNT=$(find src -name "*.ts" -exec grep -l "process\.env" {} \; 2>/dev/null | wc -l)
if [ "$ENV_COUNT" -gt 0 ]; then
    log_result "PASS" "Environment variables used in $ENV_COUNT files"
    
    # Check for proper env validation
    ENV_VALIDATION=$(find src -name "*.ts" -exec grep -l "process\.env.*\|\|.*throw\|process\.env.*!$" {} \; 2>/dev/null | wc -l)
    if [ "$ENV_VALIDATION" -gt 0 ]; then
        log_result "PASS" "Environment variable validation detected"
    else
        log_result "WARN" "Environment variables used but validation could be improved"
    fi
else
    log_result "WARN" "No environment variable usage detected"
fi

echo -e "\n${BLUE}🛡️ 4. CODE QUALITY${NC}"
# Any types
ANY_TYPES=$(find src -name "*.ts" -exec grep -c ": any\|<any>\|as any" {} \; 2>/dev/null | awk '{sum += $1} END {print sum}')
if [ -z "$ANY_TYPES" ] || [ "$ANY_TYPES" -eq 0 ]; then
    log_result "PASS" "No 'any' types found"
elif [ "$ANY_TYPES" -le 3 ]; then
    log_result "WARN" "$ANY_TYPES 'any' types found - acceptable but could improve type safety"
else
    log_result "FAIL" "$ANY_TYPES 'any' types found - improve type safety" "MEDIUM"
fi

# Console.log usage
CONSOLE_LOGS=$(find src -name "*.ts" -exec grep -c "console\.log" {} \; 2>/dev/null | awk '{sum += $1} END {print sum}')
if [ -z "$CONSOLE_LOGS" ] || [ "$CONSOLE_LOGS" -eq 0 ]; then
    log_result "PASS" "No console.log statements in production code"
else
    log_result "WARN" "$CONSOLE_LOGS console.log statements found - use structured logging"
fi

echo -e "\n${BLUE}🏗️ 5. PRODUCTION READINESS${NC}"
# Health endpoint
if find src -name "*.ts" -exec grep -l "/health\|healthcheck" {} \; 2>/dev/null | grep -q .; then
    log_result "PASS" "Health check endpoint detected"
else
    log_result "WARN" "No health check endpoint found"
fi

# Error handling
TRY_CATCH=$(find src -name "*.ts" -exec grep -c "try {" {} \; 2>/dev/null | awk '{sum += $1} END {print sum}')
if [ -n "$TRY_CATCH" ] && [ "$TRY_CATCH" -gt 0 ]; then
    log_result "PASS" "Error handling patterns found ($TRY_CATCH try-catch blocks)"
else
    log_result "WARN" "Limited error handling detected"
fi

echo -e "\n${BLUE}📊 6. FINAL ASSESSMENT${NC}"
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

echo -e "\n${SCORE_COLOR}🎯 SECURITY SCORE: $SECURITY_SCORE% ($SCORE_LEVEL)${NC}"
echo -e "📊 ${RED}Critical: $CRITICAL_ISSUES${NC} | ${YELLOW}High: $HIGH_ISSUES${NC} | ${BLUE}Medium: $MEDIUM_ISSUES${NC}"

# Production verdict
if [ "$CRITICAL_ISSUES" -eq 0 ] && [ "$HIGH_ISSUES" -eq 0 ] && [ "$SECURITY_SCORE" -ge 80 ]; then
    echo -e "\n${GREEN}✅ PRODUCTION READY${NC}: Analytics service meets security standards!"
    VERDICT="READY"
elif [ "$CRITICAL_ISSUES" -eq 0 ] && [ "$SECURITY_SCORE" -ge 70 ]; then
    echo -e "\n${YELLOW}⚠️  CONDITIONAL APPROVAL${NC}: Fix high-priority issues before production"
    VERDICT="CONDITIONAL"
else
    echo -e "\n${RED}❌ NOT READY${NC}: Critical/high issues must be resolved"
    VERDICT="NOT_READY"
fi

echo -e "\n${BLUE}📋 NEXT STEPS:${NC}"
if [ "$VERDICT" = "READY" ]; then
    echo "✅ Analytics service approved for production"
    echo "✅ Proceed to audit cache-service and api-platform"
    echo "✅ Document this security baseline for other services"
elif [ "$VERDICT" = "CONDITIONAL" ]; then
    echo "1. Fix high-priority security issues"
    echo "2. Re-run audit to verify fixes"
    echo "3. Then proceed to other services"
else
    echo "1. Address critical and high-priority issues immediately"
    echo "2. Review security patterns implementation"
    echo "3. Re-audit before proceeding"
fi

echo -e "\n${BLUE}🔍 For detailed analysis, run:${NC}"
echo "  find src -name '*.ts' -exec grep -l 'pattern' {} \\;"
echo "  npm audit"
echo "  npx tsc --noEmit"

exit $CRITICAL_ISSUES

#!/bin/bash

# TicketToken Ticket Service Security Audit - Final Version
set -e

SERVICE_NAME="ticket-service"
TIMESTAMP=$(date '+%Y%m%d_%H%M%S')
REPORT_FILE="security_report_${TIMESTAMP}.md"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}🎫 TICKET SERVICE SECURITY AUDIT${NC}"
echo -e "${BLUE}=================================${NC}"
echo "Started at: $(date)"
echo ""

# Initialize counters
TOTAL_ISSUES=0
CRITICAL_ISSUES=0
HIGH_ISSUES=0
MEDIUM_ISSUES=0

# Create report
cat > "$REPORT_FILE" << 'EOH'
# Ticket Service Security Audit Report
**Generated:** $(date)
**Service:** Ticket Service (NFT/Blockchain Integration)

## Executive Summary
EOH

log_result() {
    local status=$1
    local message=$2
    local severity=${3:-"INFO"}
    
    if [ "$status" = "PASS" ]; then
        echo -e "${GREEN}✅ PASS${NC}: $message"
        echo "- ✅ **PASS**: $message" >> "$REPORT_FILE"
    elif [ "$status" = "FAIL" ]; then
        echo -e "${RED}❌ FAIL${NC}: $message"
        echo "- ❌ **FAIL**: $message" >> "$REPORT_FILE"
        TOTAL_ISSUES=$((TOTAL_ISSUES + 1))
        case $severity in
            "CRITICAL") CRITICAL_ISSUES=$((CRITICAL_ISSUES + 1)) ;;
            "HIGH") HIGH_ISSUES=$((HIGH_ISSUES + 1)) ;;
            "MEDIUM") MEDIUM_ISSUES=$((MEDIUM_ISSUES + 1)) ;;
        esac
    elif [ "$status" = "WARN" ]; then
        echo -e "${YELLOW}⚠️  WARN${NC}: $message"
        echo "- ⚠️ **WARN**: $message" >> "$REPORT_FILE"
        MEDIUM_ISSUES=$((MEDIUM_ISSUES + 1))
        TOTAL_ISSUES=$((TOTAL_ISSUES + 1))
    else
        echo -e "${BLUE}ℹ️  INFO${NC}: $message"
        echo "- ℹ️ **INFO**: $message" >> "$REPORT_FILE"
    fi
}

echo -e "\n${BLUE}📁 1. PROJECT STRUCTURE CHECK${NC}"
echo "## 1. Project Structure" >> "$REPORT_FILE"

if [ -f "package.json" ]; then
    log_result "PASS" "package.json found"
    
    if [ -f "tsconfig.json" ]; then
        log_result "PASS" "TypeScript configuration found"
    else
        log_result "FAIL" "tsconfig.json missing" "HIGH"
    fi
    
    if [ -d "src" ]; then
        log_result "PASS" "Source directory exists"
    else
        log_result "FAIL" "src/ directory missing" "HIGH"
    fi
else
    log_result "FAIL" "package.json not found" "CRITICAL"
    exit 1
fi

echo -e "\n${BLUE}🔍 2. DEPENDENCY SECURITY${NC}"
echo "## 2. Dependency Security" >> "$REPORT_FILE"

if command -v npm >/dev/null 2>&1; then
    if npm audit --audit-level=moderate > /dev/null 2>&1; then
        log_result "PASS" "No moderate+ vulnerabilities in dependencies"
    else
        log_result "FAIL" "Security vulnerabilities found in dependencies" "HIGH"
    fi
    
    if [ -f "package-lock.json" ]; then
        log_result "PASS" "package-lock.json exists (dependencies locked)"
    else
        log_result "WARN" "package-lock.json missing" "MEDIUM"
    fi
else
    log_result "INFO" "npm not available"
fi

echo -e "\n${BLUE}🎯 3. TYPESCRIPT COMPILATION${NC}"
echo "## 3. TypeScript Compilation" >> "$REPORT_FILE"

if [ -f "tsconfig.json" ] && command -v npx >/dev/null 2>&1; then
    if npx tsc --noEmit --skipLibCheck 2>/dev/null; then
        log_result "PASS" "TypeScript compilation successful"
    else
        log_result "FAIL" "TypeScript compilation errors found" "HIGH"
    fi
else
    log_result "INFO" "TypeScript compilation check skipped"
fi

echo -e "\n${BLUE}⚡ 4. TYPE SAFETY ANALYSIS${NC}"
echo "## 4. Type Safety Analysis" >> "$REPORT_FILE"

if [ -d "src" ]; then
    ANY_COUNT=$(find src -name "*.ts" -exec grep -c ": any\|<any>\|as any" {} \; 2>/dev/null | awk '{sum += $1} END {print sum+0}')
    
    if [ "$ANY_COUNT" -eq 0 ]; then
        log_result "PASS" "Perfect type safety - zero 'any' types"
    elif [ "$ANY_COUNT" -le 3 ]; then
        log_result "PASS" "$ANY_COUNT 'any' types - excellent"
    elif [ "$ANY_COUNT" -le 10 ]; then
        log_result "WARN" "$ANY_COUNT 'any' types - should improve" "MEDIUM"
    else
        log_result "FAIL" "$ANY_COUNT 'any' types - too many" "MEDIUM"
    fi
    
    ERROR_HANDLING=$(grep -r "catch.*unknown\|catch.*Error" src/ 2>/dev/null | wc -l)
    if [ "$ERROR_HANDLING" -gt 0 ]; then
        log_result "PASS" "Proper error type handling found"
    else
        log_result "WARN" "No proper error type handling detected" "MEDIUM"
    fi
fi

echo -e "\n${BLUE}🔐 5. BLOCKCHAIN SECURITY PATTERNS${NC}"
echo "## 5. Blockchain Security Patterns" >> "$REPORT_FILE"

if [ -d "src" ]; then
    WALLET_SECURITY=$(grep -r "publicKey\|signature\|transaction" src/ 2>/dev/null | wc -l)
    if [ "$WALLET_SECURITY" -gt 0 ]; then
        log_result "PASS" "Blockchain/wallet integration detected"
        
        SIG_VERIFY=$(grep -r "verify.*signature\|validateSignature\|verifySignature" src/ 2>/dev/null | wc -l)
        if [ "$SIG_VERIFY" -gt 0 ]; then
            log_result "PASS" "Signature verification patterns found"
        else
            log_result "FAIL" "No signature verification found" "CRITICAL"
        fi
        
        TX_VALIDATION=$(grep -r "validateTransaction\|verifyTransaction" src/ 2>/dev/null | wc -l)
        if [ "$TX_VALIDATION" -gt 0 ]; then
            log_result "PASS" "Transaction validation found"
        else
            log_result "WARN" "No explicit transaction validation" "MEDIUM"
        fi
    else
        log_result "INFO" "No blockchain integration detected"
    fi
    
    NFT_PATTERNS=$(grep -r "metadata\|tokenAccount\|mint" src/ 2>/dev/null | wc -l)
    if [ "$NFT_PATTERNS" -gt 0 ]; then
        log_result "PASS" "NFT-related patterns detected"
    else
        log_result "WARN" "No NFT patterns found" "MEDIUM"
    fi
fi

echo -e "\n${BLUE}🛡️ 6. AUTHENTICATION & AUTHORIZATION${NC}"
echo "## 6. Authentication & Authorization" >> "$REPORT_FILE"

if [ -d "src" ]; then
    JWT_USAGE=$(grep -r "jwt\|jsonwebtoken" src/ 2>/dev/null | wc -l)
    if [ "$JWT_USAGE" -gt 0 ]; then
        log_result "PASS" "JWT authentication detected"
        
        JWT_VERIFY=$(grep -r "jwt\.verify\|verify.*token" src/ 2>/dev/null | wc -l)
        if [ "$JWT_VERIFY" -gt 0 ]; then
            log_result "PASS" "JWT verification implemented"
        else
            log_result "FAIL" "JWT used but no verification found" "CRITICAL"
        fi
    else
        log_result "WARN" "No JWT authentication patterns found" "MEDIUM"
    fi
    
    AUTH_MIDDLEWARE=$(grep -r "requireAuth\|authenticate\|authorize" src/ 2>/dev/null | wc -l)
    if [ "$AUTH_MIDDLEWARE" -gt 0 ]; then
        log_result "PASS" "Authorization middleware patterns found"
    else
        log_result "WARN" "No authorization middleware detected" "MEDIUM"
    fi
fi

echo -e "\n${BLUE}✅ 7. INPUT VALIDATION${NC}"
echo "## 7. Input Validation" >> "$REPORT_FILE"

if [ -d "src" ]; then
    ZOD_USAGE=$(grep -r "z\." src/ 2>/dev/null | grep -c "parse\|safeParse" 2>/dev/null || echo "0")
    JOI_USAGE=$(grep -r "Joi\." src/ 2>/dev/null | grep -c "validate" 2>/dev/null || echo "0")
    VALIDATION_TOTAL=$((ZOD_USAGE + JOI_USAGE))
    
    if [ "$VALIDATION_TOTAL" -gt 0 ]; then
        log_result "PASS" "Input validation library usage detected ($VALIDATION_TOTAL instances)"
    else
        log_result "FAIL" "No input validation library usage detected" "HIGH"
    fi
    
    PARAM_QUERIES=$(grep -r "\$[0-9]\|parameterized" src/ 2>/dev/null | wc -l)
    if [ "$PARAM_QUERIES" -gt 0 ]; then
        log_result "PASS" "Parameterized queries detected"
    else
        log_result "WARN" "No parameterized query patterns found" "MEDIUM"
    fi
fi
echo -e "\n${BLUE}🔒 8. SECRETS & ENVIRONMENT${NC}"
echo "## 8. Secrets & Environment Security" >> "$REPORT_FILE"

SECRETS_FOUND=0
if [ -d "src" ]; then
    if grep -rE "api[_-]?key['\"]?\s*[:=]\s*['\"][a-zA-Z0-9_-]{20,}['\"]" src/ 2>/dev/null | grep -v test >/dev/null 2>&1; then
        SECRETS_FOUND=$((SECRETS_FOUND + 1))
    fi
    if grep -rE "secret['\"]?\s*[:=]\s*['\"][a-zA-Z0-9_-]{20,}['\"]" src/ 2>/dev/null | grep -v test >/dev/null 2>&1; then
if [ "$ENV_VALIDATION" -gt 0 ]; then
    fi
    if grep -rE "sk_live_[a-zA-Z0-9]+" src/ 2>/dev/null >/dev/null 2>&1; then
        SECRETS_FOUND=$((SECRETS_FOUND + 1))
    fi
fi

if [ "$SECRETS_FOUND" -eq 0 ]; then
    log_result "PASS" "No hardcoded secrets detected"
else
    log_result "FAIL" "$SECRETS_FOUND potential hardcoded secrets found" "CRITICAL"
fi

ENV_VALIDATION=$(grep -r "process\.env" src/ 2>/dev/null | grep -c "throw\|error\|required" 2>/dev/null || echo "0")
if [ "$ENV_VALIDATION" -gt 0 ]; then
    log_result "PASS" "Environment variable validation detected"
else
    log_result "WARN" "No environment variable validation found" "MEDIUM"
fi

echo -e "\n${BLUE}📊 9. LOGGING & ERROR HANDLING${NC}"
echo "## 9. Logging & Error Handling" >> "$REPORT_FILE"

if [ -d "src" ]; then
    WINSTON_USAGE=$(grep -r "winston\|logger\." src/ 2>/dev/null | wc -l)
    CONSOLE_LOG=$(grep -r "console\.log" src/ 2>/dev/null | grep -v test | wc -l)
    
    if [ "$WINSTON_USAGE" -gt 0 ]; then
        log_result "PASS" "Structured logging library usage detected"
    else
        log_result "WARN" "No structured logging library detected" "MEDIUM"
    fi
    
    if [ "$CONSOLE_LOG" -gt 0 ]; then
        log_result "WARN" "$CONSOLE_LOG console.log statements found" "LOW"
    else
        log_result "PASS" "No console.log statements in production code"
    fi
    
    TRY_CATCH=$(grep -r "try {" src/ 2>/dev/null | wc -l)
    CATCH_COUNT=$(grep -r "} catch" src/ 2>/dev/null | wc -l)
    
    if [ "$TRY_CATCH" -eq "$CATCH_COUNT" ] && [ "$TRY_CATCH" -gt 0 ]; then
        log_result "PASS" "Proper try-catch error handling found"
    elif [ "$TRY_CATCH" -eq 0 ]; then
        log_result "WARN" "No error handling patterns found" "MEDIUM"
    else
        log_result "WARN" "Unmatched try-catch blocks" "MEDIUM"
    fi
fi

echo -e "\n${BLUE}📈 10. SECURITY SCORE CALCULATION${NC}"
echo "## 10. Security Score Summary" >> "$REPORT_FILE"

TOTAL_CHECKS=25
SECURITY_SCORE=$(( (TOTAL_CHECKS - TOTAL_ISSUES) * 100 / TOTAL_CHECKS ))

if [ "$SECURITY_SCORE" -ge 90 ]; then
    SCORE_COLOR=$GREEN
    SCORE_LEVEL="EXCELLENT"
elif [ "$SECURITY_SCORE" -ge 75 ]; then
    SCORE_COLOR=$YELLOW
    SCORE_LEVEL="GOOD"
elif [ "$SECURITY_SCORE" -ge 60 ]; then
    SCORE_COLOR=$YELLOW
    SCORE_LEVEL="FAIR"
else
    SCORE_COLOR=$RED
    SCORE_LEVEL="POOR"
fi

echo -e "${SCORE_COLOR}🎯 SECURITY SCORE: $SECURITY_SCORE% ($SCORE_LEVEL)${NC}"
echo ""
echo -e "📊 ${RED}Critical: $CRITICAL_ISSUES${NC} | ${YELLOW}High: $HIGH_ISSUES${NC} | ${BLUE}Medium: $MEDIUM_ISSUES${NC}"
echo ""

cat >> "$REPORT_FILE" << 'EOS'

### Security Score: $SECURITY_SCORE% ($SCORE_LEVEL)

**Issue Breakdown:**
- 🔴 Critical: $CRITICAL_ISSUES
- 🟠 High: $HIGH_ISSUES  
- 🟡 Medium: $MEDIUM_ISSUES

**Total Issues:** $TOTAL_ISSUES
EOS

echo -e "\n${BLUE}🚀 PRODUCTION READINESS${NC}"

if [ "$CRITICAL_ISSUES" -eq 0 ] && [ "$HIGH_ISSUES" -eq 0 ] && [ "$SECURITY_SCORE" -ge 90 ]; then
    echo -e "${GREEN}✅ PRODUCTION READY${NC}: Ticket service meets security standards"
    echo -e "\n**PRODUCTION STATUS: ✅ READY**" >> "$REPORT_FILE"
elif [ "$CRITICAL_ISSUES" -eq 0 ] && [ "$SECURITY_SCORE" -ge 75 ]; then
    echo -e "${YELLOW}⚠️  CONDITIONAL APPROVAL${NC}: Address remaining issues"
    echo -e "\n**PRODUCTION STATUS: ⚠️ CONDITIONAL**" >> "$REPORT_FILE"
else
    echo -e "${RED}❌ NOT READY${NC}: Critical security issues must be resolved"
    echo -e "\n**PRODUCTION STATUS: ❌ BLOCKED**" >> "$REPORT_FILE"
fi

echo ""
echo -e "${BLUE}📄 Report saved to: $REPORT_FILE${NC}"
echo "Completed at: $(date)"

if [ "$CRITICAL_ISSUES" -gt 0 ] || [ "$HIGH_ISSUES" -gt 3 ]; then
    exit 1
else
    exit 0
fi

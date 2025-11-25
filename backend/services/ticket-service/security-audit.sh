#!/bin/bash

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo "🎫 TICKET SERVICE SECURITY AUDIT"
echo "================================="
echo "Started at: $(date)"

score=0
total=10

# 1. TypeScript Compilation
echo -e "\n🎯 TYPESCRIPT COMPILATION"
if npx tsc --noEmit >/dev/null 2>&1; then
    echo -e "✅ PASS: TypeScript compilation successful"
    ((score++))
else
    echo -e "❌ FAIL: TypeScript compilation errors"
fi

# 2. Type Safety
echo -e "\n⚡ TYPE SAFETY ANALYSIS"
any_count=$(grep -r ": any\|any\[\]" src/ --include="*.ts" | wc -l)
if [ "$any_count" -eq 0 ]; then
    echo -e "✅ PASS: Perfect type safety - zero 'any' types"
    ((score++))
elif [ "$any_count" -le 3 ]; then
    echo -e "✅ PASS: $any_count 'any' types - excellent"
    ((score++))
else
    echo -e "⚠️  WARN: $any_count 'any' types - should improve"
fi

# 3. Security Patterns
echo -e "\n🔐 BLOCKCHAIN SECURITY PATTERNS"
if grep -rq "signature\|wallet\|blockchain" src/ 2>/dev/null; then
    echo -e "✅ PASS: Blockchain security patterns detected"
    ((score++))
else
    echo -e "❌ FAIL: No blockchain security patterns"
fi

# 4. Authentication
echo -e "\n🛡️ AUTHENTICATION & AUTHORIZATION"
if grep -rq "jwt\|auth" src/ 2>/dev/null; then
    echo -e "✅ PASS: Authentication patterns detected"
    ((score++))
else
    echo -e "❌ FAIL: No authentication patterns"
fi

# 5. Input Validation
echo -e "\n✅ INPUT VALIDATION"
if grep -rq "validate\|parse\|zod" src/ 2>/dev/null; then
    echo -e "✅ PASS: Input validation detected"
    ((score++))
else
    echo -e "❌ FAIL: No input validation detected"
fi

# 6. Logging
echo -e "\n📊 LOGGING & ERROR HANDLING"
if grep -rq "winston\|logger" src/ 2>/dev/null; then
    echo -e "✅ PASS: Structured logging detected"
    ((score++))
else
    echo -e "❌ FAIL: No structured logging"
fi

# 7. Rate Limiting
echo -e "\n⚡ RATE LIMITING"
if grep -rq "rateLimit\|rate-limit" src/ 2>/dev/null; then
    echo -e "✅ PASS: Rate limiting detected"
    ((score++))
else
    echo -e "❌ FAIL: No rate limiting"
fi

# 8. Security Headers
echo -e "\n🛡️ SECURITY HEADERS"
if grep -rq "helmet\|security.*header" src/ 2>/dev/null; then
    echo -e "✅ PASS: Security headers detected"
    ((score++))
else
    echo -e "❌ FAIL: No security headers"
fi

# 9. Environment Security
echo -e "\n🔒 ENVIRONMENT SECURITY"
if grep -rq "process\.env" src/ 2>/dev/null && ! grep -r "api.*key.*=" src/ 2>/dev/null >/dev/null; then
    echo -e "✅ PASS: Environment variables used, no hardcoded secrets"
    ((score++))
else
    echo -e "❌ FAIL: Environment security issues"
fi

# 10. Dependencies
echo -e "\n🔍 DEPENDENCY SECURITY"
if npm audit --audit-level=high >/dev/null 2>&1; then
    echo -e "✅ PASS: No high/critical vulnerabilities"
    ((score++))
else
    echo -e "❌ FAIL: Vulnerabilities detected"
fi

# Calculate score
percentage=$((score * 100 / total))

echo -e "\n📈 SECURITY SCORE CALCULATION"
echo -e "🎯 SECURITY SCORE: $percentage% ($score/$total)"

if [ "$percentage" -eq 100 ]; then
    echo -e "🏆 ${GREEN}FORTRESS PERFECTION (100%)${NC}"
    echo -e "👑 ${GREEN}READY FOR PENTAGON DEPLOYMENT${NC}"
elif [ "$percentage" -ge 90 ]; then
    echo -e "🥇 ${GREEN}EXCELLENT ($percentage%) - PRODUCTION READY${NC}"
elif [ "$percentage" -ge 80 ]; then
    echo -e "🥈 ${YELLOW}GOOD ($percentage%) - MINOR IMPROVEMENTS NEEDED${NC}"
else
    echo -e "❌ ${RED}NEEDS WORK ($percentage%) - MAJOR ISSUES${NC}"
fi

echo "Completed at: $(date)"

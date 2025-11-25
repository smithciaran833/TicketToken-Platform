#!/bin/bash
# Quick Analytics Audit
echo "🔒 Analytics Service Quick Audit"
echo "================================"

# Check basic structure
echo "📁 Project Structure:"
[ -f package.json ] && echo "✅ package.json exists" || echo "❌ package.json missing"
[ -d src ] && echo "✅ src directory exists" || echo "❌ src directory missing"
[ -f tsconfig.json ] && echo "✅ tsconfig.json exists" || echo "❌ tsconfig.json missing"

# Check TypeScript files
if [ -d src ]; then
    TS_COUNT=$(find src -name "*.ts" | wc -l)
    echo "ℹ️  Found $TS_COUNT TypeScript files"
fi

# Quick security checks
echo -e "\n🔒 Security Quick Check:"
if [ -d src ]; then
    # Auth patterns
    AUTH=$(find src -name "*.ts" -exec grep -l "jwt\|auth" {} \; 2>/dev/null | wc -l)
    echo "🔑 Authentication patterns: $AUTH files"
    
    # Validation patterns  
    VALID=$(find src -name "*.ts" -exec grep -l "parse\|validate" {} \; 2>/dev/null | wc -l)
    echo "✅ Validation patterns: $VALID files"
    
    # SQL safety
    SQL_BAD=$(find src -name "*.ts" -exec grep -l "SELECT.*+" {} \; 2>/dev/null | wc -l)
    echo "⚠️  Potential SQL injection: $SQL_BAD files"
    
    # Secrets check
    SECRETS=$(find src -name "*.ts" -exec grep -l "api.*key.*=" {} \; 2>/dev/null | wc -l)
    echo "🔐 Potential hardcoded secrets: $SECRETS files"
fi

echo -e "\n📊 Quick Assessment:"
echo "Run full audit for complete analysis"

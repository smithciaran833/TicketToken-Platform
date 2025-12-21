#!/bin/bash

# Backup current homepage
cp src/app/page.tsx src/app/page.tsx.backup.$(date +%Y%m%d_%H%M%S)

# Fix the overflow issue and add proper spacing
sed -i 's/overflow: '\''hidden'\'',//' src/app/page.tsx

# Add better spacing after hero section
sed -i 's/pb: { xs: 8, md: 10 },/pb: { xs: 12, md: 16 },/' src/app/page.tsx

# Add margin to main content areas
sed -i 's/sx={{ py: 4 }}/sx={{ py: 6 }}/' src/app/page.tsx

echo "✅ Fixed homepage layout issues"

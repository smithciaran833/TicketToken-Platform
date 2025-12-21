#!/bin/bash

# Backup the current file
cp src/app/page.tsx src/app/page.tsx.backup

# Add the icons import if not already there
if ! grep -q "TrendingDown" src/app/page.tsx; then
  sed -i '/import {/,/} from '\''@mui\/icons-material'\''/ {
    /} from '\''@mui\/icons-material'\''/i\
  TrendingDown,\
  Event,\
  Security,\
  Support,
  }' src/app/page.tsx
fi

# Add icon to Lower Fees section
sed -i '/90%/{
N
N
N
a\                <TrendingDown sx={{ fontSize: 40, color: '\''primary.main'\'', mb: 1 }} />
}' src/app/page.tsx

# Add icon to Events Available section
sed -i '/{events.length}+/{
N
N
N
a\                <Event sx={{ fontSize: 40, color: '\''primary.main'\'', mb: 1 }} />
}' src/app/page.tsx

# Add icon to Fraud Protected section
sed -i '/100%/{
N
N
N
a\                <Security sx={{ fontSize: 40, color: '\''primary.main'\'', mb: 1 }} />
}' src/app/page.tsx

# Add icon to Support section
sed -i '/24\/7/{
N
N
N
a\                <Support sx={{ fontSize: 40, color: '\''primary.main'\'', mb: 1 }} />
}' src/app/page.tsx

echo "✅ Added icons to stats section!"

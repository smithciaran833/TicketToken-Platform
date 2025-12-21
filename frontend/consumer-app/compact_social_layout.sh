#!/bin/bash

# Update the Social page to be more compact
sed -i 's/py: 4/py: 2/' src/app/social/page.tsx
sed -i 's/mb: 4/mb: 2/' src/app/social/page.tsx
sed -i 's/p: 6/p: 3/' src/app/social/page.tsx
sed -i 's/spacing={3}/spacing={2}/' src/app/social/page.tsx
sed -i 's/height="120"/height="80"/' src/app/social/page.tsx
sed -i 's/py: 3/py: 2/' src/app/social/page.tsx

# Change the grid layout to be more compact
sed -i 's/xs={12} md={4}/xs={12} lg={3}/' src/app/social/page.tsx
sed -i 's/xs={12} md={8}/xs={12} lg={9}/' src/app/social/page.tsx

echo "✅ Made Social page more compact!"

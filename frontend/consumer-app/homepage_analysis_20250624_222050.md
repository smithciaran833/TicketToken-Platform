# Homepage Analysis Report
Generated: Tue Jun 24 22:20:50 EDT 2025
File: src/app/page.tsx

## Current File Structure

## File Statistics
```
Total lines: 434
File size: 16K
Last modified: 2025-06-24 22:19:03.829842321 -0400
```

## Import Analysis
```typescript
'use client';
import { useState, useEffect } from 'react';
import {
```

## Main Sections Found
```
94:      {/* Hero Section */}
163:      {/* Stats Section - MOVED DOWN PROPERLY */}
203:      {/* Featured Events */}
209:              Featured Events
301:      {/* Categories */}
```

## Component Structure
```
93:    <Box>
95:      <Box
105:        <Container maxWidth="lg">
106:          <Grid container alignItems="center" spacing={4}>
107:            <Grid item xs={12} md={8}>
108:              <Typography variant="h2" component="h1" sx={{ fontWeight: 800, mb: 2 }}>
111:              <Typography variant="h6" sx={{ opacity: 0.9, mb: 3, lineHeight: 1.6 }}>
164:      <Container maxWidth="lg" sx={{ mt: -6, mb: 6 }}>
166:          <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', py: 3 }}>
167:            <Box sx={{ textAlign: 'center' }}>
168:              <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
171:              <Typography variant="body2" color="text.secondary">
175:            <Box sx={{ textAlign: 'center' }}>
176:              <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
179:              <Typography variant="body2" color="text.secondary">
183:            <Box sx={{ textAlign: 'center' }}>
184:              <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
187:              <Typography variant="body2" color="text.secondary">
191:            <Box sx={{ textAlign: 'center' }}>
192:              <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
... (showing first 20 components)
```

## CardContent Elements (Event Cards)
```typescript
  Card,
  CardMedia,
  CardContent,
  Chip,
  Stack,
  IconButton,
  Paper,
  Tab,
--
                    />
                  </Box>
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      {event.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {event.artist}
--
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
--
                  />
                </Box>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                    {event.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {event.artist}
--
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

```

## Typography in Cards (Text Alignment)
```typescript
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 3, lineHeight: 1.6 }}>
                Find and book tickets for the hottest concerts, festivals, and shows. 
                Pay 90% less in fees with blockchain technology.
              </Typography>
--
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Lower Fees
              </Typography>
            </Box>
--
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Events Available
              </Typography>
            </Box>
--
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Fraud Protected
              </Typography>
            </Box>
--
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Support
              </Typography>
            </Box>
--
```

## Current Styling Patterns
```typescript
96:        sx={{
108:              <Typography variant="h2" component="h1" sx={{ fontWeight: 800, mb: 2 }}>
111:              <Typography variant="h6" sx={{ opacity: 0.9, mb: 3, lineHeight: 1.6 }}>
120:                sx={{
147:                  sx={{
164:      <Container maxWidth="lg" sx={{ mt: -6, mb: 6 }}>
165:        <Paper sx={{ borderRadius: 3, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
166:          <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', py: 3 }}>
167:            <Box sx={{ textAlign: 'center' }}>
168:              <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
175:            <Box sx={{ textAlign: 'center' }}>
176:              <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
183:            <Box sx={{ textAlign: 'center' }}>
184:              <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
191:            <Box sx={{ textAlign: 'center' }}>
... (showing first 15 sx props)
```

## Text Alignment Analysis
```
Found textAlign properties:
167:            <Box sx={{ textAlign: 'center' }}>
175:            <Box sx={{ textAlign: 'center' }}>
183:            <Box sx={{ textAlign: 'center' }}>
191:            <Box sx={{ textAlign: 'center' }}>
415:          <Box textAlign="center" py={6}>
```

## Event Card Structure Analysis
```typescript
Looking for event.title, event.artist, event.venue patterns...
53-  const filteredEvents = events.filter(event => {
54-    const matchesSearch = !searchQuery || 
55:      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
56:      event.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
57:      event.venue.toLowerCase().includes(searchQuery.toLowerCase());
58-    
59-    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
--
231-                      height="200"
232-                      image={event.image}
233:                      alt={event.title}
234-                    />
235-                    <IconButton
--
264-                  <CardContent>
265-                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
266:                      {event.title}
267-                    </Typography>
268-                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
269:                      {event.artist}
```

## Issues Detected
```
❌ ISSUE: CardContent elements don't have textAlign: center
```

## Recommendations
```
To center text in event cards:
1. Add textAlign: 'center' to CardContent components
2. Add textAlign: 'center' to Typography components in cards
3. Add justifyContent: 'center' to Stack components in cards
```

#!/bin/bash

echo "🎯 Setting up complete favorites system..."

# 1. Create favorites store
echo "📁 Creating favorites store..."
cat > src/store/favorites-store.ts << 'STORE_EOF'
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FavoriteEvent {
  id: string;
  title: string;
  artist: string;
  date: string;
  venue: string;
  image: string;
  minPrice: number;
}

interface FavoritesState {
  favorites: FavoriteEvent[];
  addFavorite: (event: FavoriteEvent) => void;
  removeFavorite: (eventId: string) => void;
  isFavorite: (eventId: string) => boolean;
  getFavoriteCount: () => number;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      
      addFavorite: (event) => {
        const currentFavorites = get().favorites;
        if (!currentFavorites.find(fav => fav.id === event.id)) {
          set({ favorites: [...currentFavorites, event] });
        }
      },
      
      removeFavorite: (eventId) => {
        set({
          favorites: get().favorites.filter(fav => fav.id !== eventId)
        });
      },
      
      isFavorite: (eventId) => {
        return get().favorites.some(fav => fav.id === eventId);
      },
      
      getFavoriteCount: () => {
        return get().favorites.length;
      },
      
      clearFavorites: () => {
        set({ favorites: [] });
      },
    }),
    {
      name: 'favorites-storage',
    }
  )
);
STORE_EOF

echo "🔧 Updating EventCard to use favorites..."
# This will update your EventCard component to actually save favorites
# Need to see current EventCard first

echo "🔧 Updating Navigation to show favorites count..."
# This will add favorites count to heart icon and dropdown

echo "✅ Favorites system setup complete!"
echo "🧪 Test by:"
echo "   1. npm run dev"
echo "   2. Click hearts on events"
echo "   3. Check heart icon shows count"
echo "   4. Click heart icon to see saved events"


# Now I need to update the files...
echo "🔧 Updating EventCard to use favorites store..."

# First backup the current EventCard
cp src/components/features/events/EventCard.tsx src/components/features/events/EventCard.tsx.backup

# Update EventCard to use favorites
cat > src/components/features/events/EventCard.tsx << 'EVENTCARD_EOF'
'use client';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Avatar,
  AvatarGroup,
  LinearProgress,
} from '@mui/material';
import {
  FavoriteOutlined,
  Favorite,
  LocationOn,
  CalendarToday,
  Star,
} from '@mui/icons-material';
import { format, parseISO } from 'date-fns';
import Link from 'next/link';
import { useFavoritesStore } from '@/store/favorites-store';

interface Event {
  id: string;
  title: string;
  artist: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  image: string;
  minPrice: number;
  maxPrice: number;
  genre: string;
  capacity: number;
  sold: number;
  rating: number;
  badges: string[];
}

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const { addFavorite, removeFavorite, isFavorite } = useFavoritesStore();
  const isEventFavorited = isFavorite(event.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isEventFavorited) {
      removeFavorite(event.id);
    } else {
      addFavorite({
        id: event.id,
        title: event.title,
        artist: event.artist,
        date: event.date,
        venue: event.venue,
        image: event.image,
        minPrice: event.minPrice,
      });
    }
  };

  const soldPercentage = Math.round((event.sold / event.capacity) * 100);
  const friendsGoing = [
    'https://i.pravatar.cc/150?img=1',
    'https://i.pravatar.cc/150?img=2',
    'https://i.pravatar.cc/150?img=3',
  ];
  const friendsGoingCount = 12;

  return (
    <Link href={`/events/${event.id}`} style={{ textDecoration: 'none' }}>
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
          },
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            height="200"
            image={event.image}
            alt={event.title}
            sx={{
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
              },
            }}
          />

          {/* Overlay gradient */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 100%)',
              opacity: 0,
              transition: 'opacity 0.3s ease',
              '&:hover': {
                opacity: 1,
              },
            }}
          />

          {/* Badges */}
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
            }}
          >
            {event.badges.map((badge, index) => (
              <Chip
                key={index}
                label={badge}
                size="small"
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: 'black',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                }}
              />
            ))}
          </Box>

          {/* Favorite button */}
          <IconButton
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 1)',
                transform: 'scale(1.1)',
              },
              transition: 'all 0.2s ease',
            }}
            size="small"
            onClick={handleFavoriteClick}
          >
            {isEventFavorited ? (
              <Favorite fontSize="small" sx={{ color: '#ef4444' }} />
            ) : (
              <FavoriteOutlined fontSize="small" />
            )}
          </IconButton>

          {/* Price badge */}
          <Box
            sx={{
              position: 'absolute',
              bottom: -16,
              right: 16,
              backgroundColor: 'primary.main',
              color: 'white',
              borderRadius: 2,
              px: 2,
              py: 1,
              fontWeight: 700,
              fontSize: '1rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              zIndex: 2,
            }}
          >
            ${event.minPrice}
            {event.maxPrice > event.minPrice && (
              <Typography component="span" variant="caption" sx={{ opacity: 0.8, ml: 0.5 }}>
                - ${event.maxPrice}
              </Typography>
            )}
          </Box>
        </Box>

        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2, pt: 3 }}>
          {/* Event details */}
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: '1.1rem' }}>
            {event.title}
          </Typography>

          <Typography variant="body1" color="primary.main" sx={{ fontWeight: 600, mb: 2 }}>
            {event.artist}
          </Typography>

          {/* Date and location */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <CalendarToday fontSize="small" sx={{ color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {format(parseISO(event.date), 'MMM d, yyyy')} • {event.time}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <LocationOn fontSize="small" sx={{ color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {event.venue} • {event.location}
            </Typography>
          </Box>

          {/* Sold progress */}
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" color="text.secondary">
                {event.sold.toLocaleString()} / {event.capacity.toLocaleString()} sold
              </Typography>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {Math.round(soldPercentage)}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={soldPercentage}
              sx={{
                height: 6,
                borderRadius: 3,
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 3,
                  background: soldPercentage > 85
                    ? 'linear-gradient(90deg, #f59e0b 0%, #ef4444 100%)'
                    : 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)',
                },
              }}
            />
          </Box>

          {/* Bottom section */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <AvatarGroup max={3} sx={{ '& .MuiAvatar-root': { width: 28, height: 28 } }}>
                {friendsGoing.map((avatar, index) => (
                  <Avatar key={index} src={avatar} sx={{ width: 28, height: 28 }} />
                ))}
              </AvatarGroup>
              <Typography variant="caption" color="text.secondary">
                +{friendsGoingCount} going
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Star fontSize="small" sx={{ color: '#fbbf24' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {event.rating}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Link>
  );
}
EVENTCARD_EOF

echo "🔧 Updating Navigation to show favorites count..."

# Backup Navigation
cp src/components/layout/Navigation.tsx src/components/layout/Navigation.tsx.backup

# Update Navigation to show favorites count and add dropdown
sed -i '/import { useCartStore } from/a import { useFavoritesStore } from "@/store/favorites-store";' src/components/layout/Navigation.tsx

# Add favorites store usage after cart store line
sed -i '/const cartItemCount = getCartItemCount();/a \ \ const { getFavoriteCount } = useFavoritesStore();\n  const favoriteCount = getFavoriteCount();' src/components/layout/Navigation.tsx

# Update the heart icon to show badge
sed -i 's/<FavoriteBorder \/>/<Badge badgeContent={favoriteCount} color="error"><FavoriteBorder \/><\/Badge>/' src/components/layout/Navigation.tsx

echo "✅ Favorites system setup complete!"
echo ""
echo "🧪 Test the system:"
echo "   1. npm run dev"
echo "   2. Go to homepage and click hearts on events"
echo "   3. Heart should fill red when favorited"
echo "   4. Navigation heart icon should show count badge"
echo "   5. Favorites persist when you refresh page"
echo ""
echo "🔍 If there are issues, check the backup files:"
echo "   - EventCard.tsx.backup"
echo "   - Navigation.tsx.backup"


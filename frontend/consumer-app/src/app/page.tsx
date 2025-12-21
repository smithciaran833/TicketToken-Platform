'use client';
import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Button,
  TextField,
  InputAdornment,
  Container,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Stack,
  IconButton,
  Paper,
  Tab,
  Tabs,
} from '@mui/material';
import {
  Search,
  LocationOn,
  CalendarToday,
  FavoriteBorder,
  Favorite,
  LocalFireDepartment,
} from '@mui/icons-material';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEventsStore } from '@/store/events-store';

export default function HomePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams?.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favoriteEvents, setFavoriteEvents] = useState<Set<string>>(new Set());

  const { events, featured, fetchEvents } = useEventsStore();

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const categories = [
    { id: 'all', name: 'All Events', icon: '🎵' },
    { id: 'Electronic', name: 'Electronic', icon: '🎧' },
    { id: 'Hip-Hop', name: 'Hip-Hop', icon: '🎤' },
    { id: 'Pop', name: 'Pop', icon: '⭐' },
    { id: 'Latin', name: 'Latin', icon: '🌟' },
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = !searchQuery || 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.venue.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (eventId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newFavorites = new Set(favoriteEvents);
    if (newFavorites.has(eventId)) {
      newFavorites.delete(eventId);
    } else {
      newFavorites.add(eventId);
    }
    setFavoriteEvents(newFavorites);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleEventClick = (eventId: string) => {
    router.push(`/events/${eventId}`);
  };

  const formatPrice = (price: number) => {
    return `$${price}`;
  };

  const getSoldPercentage = (sold: number, capacity: number) => {
    return Math.round((sold / capacity) * 100);
  };

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 6, md: 8 },
          pb: { xs: 12, md: 16 },
          position: 'relative',
          
        }}
      >
        <Container maxWidth="lg">
          <Grid container alignItems="center" spacing={4}>
            <Grid item xs={12} md={8}>
              <Typography variant="h2" component="h1" sx={{ fontWeight: 800, mb: 2 }}>
                Discover Amazing Events
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 3, lineHeight: 1.6 }}>
                Find and book tickets for the hottest concerts, festivals, and shows. 
                Pay 90% less in fees with blockchain technology.
              </Typography>
              
              {/* Search Bar */}
              <Paper
                component="form"
                onSubmit={handleSearch}
                sx={{
                  p: 1,
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                }}
              >
                <TextField
                  fullWidth
                  placeholder="Search for events, artists, or venues..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search />
                      </InputAdornment>
                    ),
                    sx: { border: 'none', '& fieldset': { border: 'none' } }
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  sx={{
                    ml: 1,
                    px: 3,
                    py: 1.5,
                    borderRadius: 2,
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  }}
                >
                  Search
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section - MOVED DOWN PROPERLY */}
      <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
        <Paper sx={{ borderRadius: 3, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', py: 3 }}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
                90%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Lower Fees
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
                {events.length}+
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Events Available
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
                100%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Fraud Protected
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
                24/7
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Support
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>

      {/* Featured Events */}
      {featured.length > 0 && (
        <Container maxWidth="lg" sx={{ py: 6 }}>
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
            <LocalFireDepartment color="error" />
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Featured Events
            </Typography>
          </Stack>
          
          <Grid container spacing={3}>
            {featured.map((event) => (
              <Grid item xs={12} md={4} key={event.id}>
                <Card 
                  sx={{ 
                    height: '100%',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                    }
                  }}
                  onClick={() => handleEventClick(event.id)}
                >
                  <Box sx={{ position: 'relative' }}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={event.image}
                      alt={event.title}
                    />
                    <IconButton
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        bgcolor: 'rgba(255,255,255,0.9)',
                        '&:hover': { bgcolor: 'white' }
                      }}
                      onClick={(e) => toggleFavorite(event.id, e)}
                    >
                      {favoriteEvents.has(event.id) ? (
                        <Favorite color="error" />
                      ) : (
                        <FavoriteBorder />
                      )}
                    </IconButton>
                    <Chip
                      label="Featured"
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 8,
                        left: 8,
                        bgcolor: 'error.main',
                        color: 'white',
                        fontWeight: 600
                      }}
                    />
                  </Box>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      {event.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {event.artist}
                    </Typography>
                    
                    <Stack spacing={1} sx={{ mb: 2 }}>
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                        <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2">{event.date}</Typography>
                      </Stack>
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                        <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2">{event.venue}</Typography>
                      </Stack>
                    </Stack>

                    <Stack direction="row" justifyContent="center" alignItems="center" spacing={2}>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                        From {formatPrice(event.price)}
                      </Typography>
                      <Chip
                        label={`${getSoldPercentage(event.sold, event.capacity)}% sold`}
                        size="small"
                        color={getSoldPercentage(event.sold, event.capacity) > 80 ? 'error' : 'success'}
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      )}

      {/* Categories */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 4 }}>
          Browse by Category
        </Typography>
        
        <Tabs
          value={selectedCategory}
          onChange={(_, newValue) => setSelectedCategory(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ mb: 4 }}
        >
          {categories.map((category) => (
            <Tab
              key={category.id}
              value={category.id}
              label={
                <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                  <span>{category.icon}</span>
                  <span>{category.name}</span>
                </Stack>
              }
              sx={{ textTransform: 'none', fontWeight: 600 }}
            />
          ))}
        </Tabs>

        {/* Events Grid */}
        <Grid container spacing={3} sx={{ pb: 6 }}>
          {filteredEvents.map((event) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={event.id}>
              <Card 
                sx={{ 
                  height: '100%',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                  }
                }}
                onClick={() => handleEventClick(event.id)}
              >
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="160"
                    image={event.image}
                    alt={event.title}
                  />
                  <IconButton
                    sx={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      bgcolor: 'rgba(255,255,255,0.9)',
                      '&:hover': { bgcolor: 'white' }
                    }}
                    onClick={(e) => toggleFavorite(event.id, e)}
                  >
                    {favoriteEvents.has(event.id) ? (
                      <Favorite color="error" />
                    ) : (
                      <FavoriteBorder />
                    )}
                  </IconButton>
                  <Chip
                    label={event.category}
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 8,
                      left: 8,
                      bgcolor: 'primary.main',
                      color: 'white',
                      fontWeight: 600
                    }}
                  />
                </Box>
                <CardContent sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                    {event.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {event.artist}
                  </Typography>
                  
                  <Stack spacing={0.5} sx={{ mb: 2 }}>
                    <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="center">
                      <CalendarToday sx={{ fontSize: 14, color: 'text.secondary' }} />
                      <Typography variant="caption">{event.date}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="center">
                      <LocationOn sx={{ fontSize: 14, color: 'text.secondary' }} />
                      <Typography variant="caption">{event.venue}</Typography>
                    </Stack>
                  </Stack>

                  <Stack direction="row" justifyContent="center" alignItems="center" spacing={2}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.main' }}>
                      {formatPrice(event.price)}+
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {getSoldPercentage(event.sold, event.capacity)}% sold
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filteredEvents.length === 0 && (
          <Box textAlign="center" py={6}>
            <Typography variant="h6" color="text.secondary">
              No events found matching your criteria
            </Typography>
            <Button 
              variant="outlined" 
              sx={{ mt: 2 }}
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            >
              Clear Filters
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
}

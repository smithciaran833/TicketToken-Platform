'use client';
import { useRouter } from "next/navigation";
import { useState, use } from 'react';
import { useCartStore } from "@/store/cart-store";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  Avatar,
  Container,
  Stack,
  IconButton,
  LinearProgress,
  Paper,
  Alert,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  FavoriteOutlined,
  Share,
  LocationOn,
  CalendarToday,
  People,
  Star,
  CheckCircle,
  Security,
  Add,
  Remove,
  MusicNote,
  ShoppingCart,
} from '@mui/icons-material';

interface TicketTier {
  id: string;
  name: string;
  price: number;
  description: string;
  perks: string[];
  available: number;
  total: number;
  color: string;
}

export default function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { addToCart } = useCartStore();
  
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});

  const event = {
    id: id,
    title: 'Ultra Music Festival',
    subtitle: 'World\'s Premier Electronic Music Festival',
    venue: 'Bayfront Park',
    location: 'Miami, FL',
    date: '2025-03-28',
    time: '2:00 PM',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop',
    category: 'Electronic',
    capacity: 50000,
    sold: 35000,
    rating: 4.8,
  };

  const ticketTiers: TicketTier[] = [
    {
      id: 'ga',
      name: 'General Admission',
      price: 299,
      description: '3-day festival pass',
      perks: ['All stage access', 'Festival grounds'],
      available: 1250,
      total: 5000,
      color: '#10b981'
    },
    {
      id: 'vip',
      name: 'VIP Experience',
      price: 699,
      description: 'Premium experience',
      perks: ['VIP entrance', 'Premium bar', 'VIP restrooms'],
      available: 89,
      total: 500,
      color: '#f59e0b'
    }
  ];

  const handleQuantityChange = (tierId: string, change: number) => {
    setQuantities(prev => ({
      ...prev,
      [tierId]: Math.max(0, Math.min(8, (prev[tierId] || 0) + change))
    }));
  };

  const handleAddToCart = (tierId: string) => {
    const quantity = quantities[tierId] || 1;
    const tier = ticketTiers.find(t => t.id === tierId);
    
    if (tier) {
      addToCart({
        tierId: tier.id,
        tierName: tier.name,
        price: tier.price,
        color: tier.color,
        eventId: event.id,
        eventTitle: event.title,
        eventDate: event.date,
        eventVenue: event.venue,
        eventLocation: event.location,
        eventImage: event.image,
        maxQuantity: tier.available,
      }, quantity);

      setQuantities(prev => ({ ...prev, [tierId]: 0 }));
      console.log(`Added ${quantity} ${tier.name} ticket(s) to cart`);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Box
          sx={{
            height: 400,
            borderRadius: 2,
            overflow: 'hidden',
            backgroundImage: `url(${event.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative',
            display: 'flex',
            alignItems: 'flex-end',
          }}
        >
          <Box
            sx={{
              background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
              width: '100%',
              p: 4,
            }}
          >
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
              <Chip label={event.category} color="primary" />
              <Stack direction="row" spacing={0.5} alignItems="center">
                <Star sx={{ color: '#fbbf24', fontSize: 20 }} />
                <Typography color="white" variant="body2">
                  {event.rating}
                </Typography>
              </Stack>
            </Stack>
            
            <Typography variant="h3" color="white" gutterBottom fontWeight="bold">
              {event.title}
            </Typography>
            <Typography variant="h6" color="white" sx={{ opacity: 0.9 }}>
              {event.subtitle}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                Event Details
              </Typography>
              
              <Stack spacing={2}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <CalendarToday color="primary" />
                  <Box>
                    <Typography variant="body1" fontWeight="medium">
                      March 28-30, 2025
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Doors open at 1:00 PM
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                  <LocationOn color="primary" />
                  <Box>
                    <Typography variant="body1" fontWeight="medium">
                      {event.venue}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {event.location}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                  <People color="primary" />
                  <Box>
                    <Typography variant="body1" fontWeight="medium">
                      {event.sold.toLocaleString()} / {event.capacity.toLocaleString()} attending
                    </Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={(event.sold / event.capacity) * 100}
                      sx={{ width: 200, mt: 0.5 }}
                    />
                  </Box>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ position: 'sticky', top: 20 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Select Tickets
              </Typography>
              
              <Stack spacing={3}>
                {ticketTiers.map((tier) => (
                  <Paper
                    key={tier.id}
                    variant="outlined"
                    sx={{ p: 2 }}
                  >
                    <Stack spacing={2}>
                      <Box>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                          <Box>
                            <Typography variant="subtitle1" fontWeight="bold">
                              {tier.name}
                            </Typography>
                            <Typography variant="h6" color={tier.color} fontWeight="bold">
                              ${tier.price}
                            </Typography>
                          </Box>
                          <Chip
                            label={`${tier.available} left`}
                            size="small"
                            color={tier.available < 50 ? 'error' : 'success'}
                          />
                        </Stack>
                        
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          {tier.description}
                        </Typography>
                      </Box>

                      <Box>
                        <Typography variant="caption" fontWeight="bold" display="block" gutterBottom>
                          INCLUDES:
                        </Typography>
                        {tier.perks.map((perk, index) => (
                          <Typography key={index} variant="caption" display="block" color="text.secondary">
                            • {perk}
                          </Typography>
                        ))}
                      </Box>

                      <Box>
                        <Typography variant="caption" fontWeight="bold" display="block" gutterBottom>
                          QUANTITY:
                        </Typography>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <IconButton
                            size="small"
                            onClick={() => handleQuantityChange(tier.id, -1)}
                            disabled={!quantities[tier.id]}
                          >
                            <Remove />
                          </IconButton>
                          <Typography sx={{ minWidth: 20, textAlign: 'center' }}>
                            {quantities[tier.id] || 0}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() => handleQuantityChange(tier.id, 1)}
                            disabled={(quantities[tier.id] || 0) >= 8}
                          >
                            <Add />
                          </IconButton>
                        </Stack>
                      </Box>

                      <Stack spacing={1}>
                        <Button
                          variant="contained"
                          fullWidth
                          onClick={() => handleAddToCart(tier.id)}
                          disabled={!quantities[tier.id]}
                          startIcon={<ShoppingCart />}
                          sx={{ backgroundColor: tier.color }}
                        >
                          Add to Cart
                        </Button>
                      </Stack>
                    </Stack>
                  </Paper>
                ))}
              </Stack>

              <Alert 
                icon={<Security />} 
                severity="info" 
                sx={{ mt: 3 }}
              >
                <Typography variant="caption">
                  Secure checkout powered by Stripe.
                </Typography>
              </Alert>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}

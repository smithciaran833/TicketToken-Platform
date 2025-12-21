'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Stack,
  Avatar,
  IconButton,
  Paper,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tabs,
  Tab,
  Divider,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Slider,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Badge,
  LinearProgress,
  Tooltip,
} from '@mui/material';
import {
  Search,
  FilterList,
  Sort,
  LocationOn,
  CalendarToday,
  Star,
  Verified,
  TrendingUp,
  TrendingDown,
  LocalOffer,
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  Share,
  Report,
  Security,
  Schedule,
  AttachMoney,
  Person,
  Message,
  History,
  Gavel,
  Bolt,
  CheckCircle,
  Warning,
  Info,
  Close,
  Send,
} from '@mui/icons-material';
import { format, parseISO, differenceInDays } from 'date-fns';

interface MarketplaceListing {
  id: string;
  eventId: string;
  eventTitle: string;
  eventImage: string;
  eventDate: string;
  eventVenue: string;
  eventLocation: string;
  originalPrice: number;
  currentPrice: number;
  quantity: number;
  tierName: string;
  seatInfo?: string;
  seller: {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    totalSales: number;
    verifiedSeller: boolean;
  };
  listedDate: string;
  priceHistory: { price: number; date: string }[];
  acceptsOffers: boolean;
  instantBuy: boolean;
  trending: 'up' | 'down' | 'stable';
  views: number;
  watchers: number;
  timeLeft?: string;
  negotiable: boolean;
  lastPriceChange?: string;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel({ children, value, index }: TabPanelProps) {
  return (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

export default function MarketplacePage() {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState(0);
  const [listings, setListings] = useState<MarketplaceListing[]>([]);
  const [filteredListings, setFilteredListings] = useState<MarketplaceListing[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [filterCategory, setFilterCategory] = useState('all');
  const [priceRange, setPriceRange] = useState<number[]>([0, 1000]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedListing, setSelectedListing] = useState<MarketplaceListing | null>(null);
  const [showOfferDialog, setShowOfferDialog] = useState(false);
  const [showBuyDialog, setShowBuyDialog] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');
  const [offerMessage, setOfferMessage] = useState('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // Mock data
  useEffect(() => {
    const mockListings: MarketplaceListing[] = [
      {
        id: 'listing-1',
        eventId: '1',
        eventTitle: 'Ultra Music Festival',
        eventImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop',
        eventDate: '2025-03-28',
        eventVenue: 'Bayfront Park',
        eventLocation: 'Miami, FL',
        originalPrice: 350,
        currentPrice: 425,
        quantity: 2,
        tierName: 'VIP Experience',
        seatInfo: 'VIP Area - Section A',
        seller: {
          id: 'seller-1',
          name: 'Alex Thompson',
          avatar: 'https://i.pravatar.cc/150?img=1',
          rating: 4.8,
          totalSales: 23,
          verifiedSeller: true,
        },
        listedDate: '2025-01-20',
        priceHistory: [
          { price: 450, date: '2025-01-20' },
          { price: 425, date: '2025-01-25' },
        ],
        acceptsOffers: true,
        instantBuy: true,
        trending: 'down',
        views: 156,
        watchers: 12,
        negotiable: true,
        lastPriceChange: '5 days ago',
      },
      {
        id: 'listing-2',
        eventId: '2',
        eventTitle: 'Drake World Tour',
        eventImage: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=300&h=200&fit=crop',
        eventDate: '2025-07-15',
        eventVenue: 'FTX Arena',
        eventLocation: 'Miami, FL',
        originalPrice: 75,
        currentPrice: 150,
        quantity: 1,
        tierName: 'General Admission',
        seller: {
          id: 'seller-2',
          name: 'Sarah Johnson',
          avatar: 'https://i.pravatar.cc/150?img=2',
          rating: 4.9,
          totalSales: 45,
          verifiedSeller: true,
        },
        listedDate: '2025-01-18',
        priceHistory: [
          { price: 125, date: '2025-01-18' },
          { price: 150, date: '2025-01-22' },
        ],
        acceptsOffers: false,
        instantBuy: true,
        trending: 'up',
        views: 89,
        watchers: 8,
        negotiable: false,
      },
      {
        id: 'listing-3',
        eventId: '5',
        eventTitle: 'Rolling Loud Miami',
        eventImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=200&fit=crop',
        eventDate: '2025-05-10',
        eventVenue: 'Hard Rock Stadium',
        eventLocation: 'Miami Gardens, FL',
        originalPrice: 300,
        currentPrice: 380,
        quantity: 4,
        tierName: '3-Day Pass',
        seller: {
          id: 'seller-3',
          name: 'Mike Rodriguez',
          avatar: 'https://i.pravatar.cc/150?img=3',
          rating: 4.6,
          totalSales: 12,
          verifiedSeller: false,
        },
        listedDate: '2025-01-22',
        priceHistory: [
          { price: 380, date: '2025-01-22' },
        ],
        acceptsOffers: true,
        instantBuy: true,
        trending: 'stable',
        views: 67,
        watchers: 5,
        negotiable: true,
      },
      {
        id: 'listing-4',
        eventId: '1',
        eventTitle: 'Ultra Music Festival',
        eventImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop',
        eventDate: '2025-03-28',
        eventVenue: 'Bayfront Park',
        eventLocation: 'Miami, FL',
        originalPrice: 150,
        currentPrice: 200,
        quantity: 1,
        tierName: 'General Admission',
        seller: {
          id: 'seller-4',
          name: 'Emma Wilson',
          avatar: 'https://i.pravatar.cc/150?img=4',
          rating: 5.0,
          totalSales: 8,
          verifiedSeller: true,
        },
        listedDate: '2025-01-24',
        priceHistory: [
          { price: 200, date: '2025-01-24' },
        ],
        acceptsOffers: true,
        instantBuy: true,
        trending: 'up',
        views: 234,
        watchers: 18,
        negotiable: true,
        timeLeft: '2 days left',
      },
    ];

    setListings(mockListings);
    setFilteredListings(mockListings);
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = listings;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(listing =>
        listing.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.eventVenue.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.tierName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (filterCategory !== 'all') {
      // In real app, this would filter by event category
    }

    // Price range filter
    filtered = filtered.filter(listing =>
      listing.currentPrice >= priceRange[0] && listing.currentPrice <= priceRange[1]
    );

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.currentPrice - b.currentPrice;
        case 'price-high':
          return b.currentPrice - a.currentPrice;
        case 'newest':
          return new Date(b.listedDate).getTime() - new Date(a.listedDate).getTime();
        case 'ending-soon':
          return a.timeLeft ? -1 : 1;
        case 'popular':
          return b.views - a.views;
        default:
          return 0;
      }
    });

    setFilteredListings(filtered);
  }, [listings, searchQuery, filterCategory, priceRange, sortBy]);

  const handleMakeOffer = (listing: MarketplaceListing) => {
    setSelectedListing(listing);
    setShowOfferDialog(true);
  };

  const handleBuyNow = (listing: MarketplaceListing) => {
    setSelectedListing(listing);
    setShowBuyDialog(true);
  };

  const handleSubmitOffer = () => {
    if (selectedListing && offerAmount) {
      console.log(`Offer $${offerAmount} for ${selectedListing.eventTitle}`, offerMessage);
      setShowOfferDialog(false);
      setOfferAmount('');
      setOfferMessage('');
    }
  };

  const handleConfirmPurchase = () => {
    if (selectedListing) {
      console.log(`Purchasing ${selectedListing.eventTitle} for $${selectedListing.currentPrice}`);
      setShowBuyDialog(false);
      // Would redirect to payment/checkout
    }
  };

  const toggleFavorite = (listingId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(listingId)) {
        newFavorites.delete(listingId);
      } else {
        newFavorites.add(listingId);
      }
      return newFavorites;
    });
  };

  const getTrendingIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp color="success" fontSize="small" />;
      case 'down': return <TrendingDown color="error" fontSize="small" />;
      default: return null;
    }
  };

  const getDaysUntilEvent = (eventDate: string) => {
    return differenceInDays(parseISO(eventDate), new Date());
  };

  const getMarketStats = () => {
    const totalListings = listings.length;
    const avgPrice = listings.reduce((sum, l) => sum + l.currentPrice, 0) / totalListings;
    const topSeller = listings.reduce((top, l) => l.seller.totalSales > (top?.seller.totalSales || 0) ? l : top, listings[0]);
    
    return {
      totalListings,
      avgPrice: Math.round(avgPrice),
      topSeller: topSeller?.seller.name || 'N/A',
      trending: listings.filter(l => l.trending === 'up').length,
    };
  };

  const stats = getMarketStats();

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
          Marketplace
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
          Buy and sell tickets with guaranteed authenticity and fair prices
        </Typography>

        {/* Market Stats */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Grid container spacing={4}>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
                  {stats.totalListings}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Active Listings
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: 'success.main' }}>
                  ${stats.avgPrice}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Average Price
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: 'warning.main' }}>
                  {stats.trending}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Trending Up
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: 'info.main' }}>
                  98%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Verified Tickets
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Search and Filters */}
        <Paper sx={{ p: 2 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search events, artists, or venues..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            
            <Grid item xs={12} md={2}>
              <FormControl fullWidth>
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <MenuItem value="newest">Newest First</MenuItem>
                  <MenuItem value="price-low">Price: Low to High</MenuItem>
                  <MenuItem value="price-high">Price: High to Low</MenuItem>
                  <MenuItem value="ending-soon">Ending Soon</MenuItem>
                  <MenuItem value="popular">Most Popular</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={2}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={filterCategory}
                  label="Category"
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <MenuItem value="all">All Events</MenuItem>
                  <MenuItem value="electronic">Electronic</MenuItem>
                  <MenuItem value="hip-hop">Hip-Hop</MenuItem>
                  <MenuItem value="pop">Pop</MenuItem>
                  <MenuItem value="latin">Latin</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={2}>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<FilterList />}
                onClick={() => setShowFilters(!showFilters)}
              >
                Filters
              </Button>
            </Grid>
            
            <Grid item xs={12} md={2}>
              <Button
                variant="contained"
                fullWidth
                onClick={() => router.push('/my-tickets')}
              >
                Sell Tickets
              </Button>
            </Grid>
          </Grid>

          {/* Advanced Filters */}
          {showFilters && (
            <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography gutterBottom>Price Range</Typography>
                  <Slider
                    value={priceRange}
                    onChange={(_, newValue) => setPriceRange(newValue as number[])}
                    valueLabelDisplay="auto"
                    min={0}
                    max={1000}
                    valueLabelFormat={(value) => `$${value}`}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack spacing={2}>
                    <FormControlLabel
                      control={<Switch />}
                      label="Verified Sellers Only"
                    />
                    <FormControlLabel
                      control={<Switch />}
                      label="Accepts Offers"
                    />
                    <FormControlLabel
                      control={<Switch />}
                      label="Instant Buy Available"
                    />
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          )}
        </Paper>
      </Box>

      {/* Listings Grid */}
      {filteredListings.length === 0 ? (
        <Paper sx={{ p: 6, textAlign: 'center' }}>
          <Typography variant="h5" color="text.secondary" gutterBottom>
            No listings found
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Try adjusting your search criteria or check back later for new listings.
          </Typography>
          <Button variant="contained" onClick={() => router.push('/')}>
            Browse Events
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {filteredListings.map((listing) => (
            <Grid item xs={12} sm={6} lg={4} key={listing.id}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                  }
                }}
              >
                {/* Event Image */}
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="160"
                    image={listing.eventImage}
                    alt={listing.eventTitle}
                  />
                  
                  {/* Status Badges */}
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ position: 'absolute', top: 8, left: 8 }}
                  >
                    {listing.seller.verifiedSeller && (
                      <Chip
                        label="Verified"
                        size="small"
                        icon={<Verified />}
                        sx={{ bgcolor: 'success.main', color: 'white' }}
                      />
                    )}
                    {listing.timeLeft && (
                      <Chip
                        label={listing.timeLeft}
                        size="small"
                        sx={{ bgcolor: 'warning.main', color: 'white' }}
                      />
                    )}
                  </Stack>

                  {/* Top Right Actions */}
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ position: 'absolute', top: 8, right: 8 }}
                  >
                    <IconButton
                      size="small"
                      sx={{ bgcolor: 'rgba(255,255,255,0.9)' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(listing.id);
                      }}
                    >
                      {favorites.has(listing.id) ? (
                        <Favorite color="error" />
                      ) : (
                        <FavoriteBorder />
                      )}
                    </IconButton>
                    <IconButton
                      size="small"
                      sx={{ bgcolor: 'rgba(255,255,255,0.9)' }}
                    >
                      <Share />
                    </IconButton>
                  </Stack>

                  {/* Price Badge */}
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: -16,
                      right: 16,
                      bgcolor: 'primary.main',
                      color: 'white',
                      borderRadius: 2,
                      px: 2,
                      py: 1,
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                      zIndex: 2,
                    }}
                  >
                    ${listing.currentPrice}
                    {listing.quantity > 1 && (
                      <Typography variant="caption" sx={{ ml: 0.5 }}>
                        each
                      </Typography>
                    )}
                  </Box>
                </Box>

                <CardContent sx={{ p: 3, pt: 4 }}>
                  {/* Event Info */}
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {listing.eventTitle}
                  </Typography>
                  
                  <Typography variant="body1" color="primary.main" sx={{ fontWeight: 600, mb: 1 }}>
                    {listing.tierName}
                    {listing.quantity > 1 && ` (${listing.quantity} tickets)`}
                  </Typography>

                  <Stack spacing={1} sx={{ mb: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2">
                        {format(parseISO(listing.eventDate), 'MMM d, yyyy')}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        ({getDaysUntilEvent(listing.eventDate)} days)
                      </Typography>
                    </Stack>
                    
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2">{listing.eventVenue}</Typography>
                    </Stack>

                    {listing.seatInfo && (
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Person sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2">{listing.seatInfo}</Typography>
                      </Stack>
                    )}
                  </Stack>

                  {/* Price Info */}
                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        Original: ${listing.originalPrice}
                      </Typography>
                      {getTrendingIcon(listing.trending)}
                      {listing.lastPriceChange && (
                        <Typography variant="caption" color="text.secondary">
                          Changed {listing.lastPriceChange}
                        </Typography>
                      )}
                    </Stack>
                    
                    <Typography variant="body2" color={listing.currentPrice > listing.originalPrice ? 'warning.main' : 'success.main'}>
                      {listing.currentPrice > listing.originalPrice ? '+' : ''}
                      {Math.round(((listing.currentPrice - listing.originalPrice) / listing.originalPrice) * 100)}% 
                      {listing.currentPrice > listing.originalPrice ? ' above' : ' below'} original
                    </Typography>
                  </Box>

                  {/* Seller Info */}
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                    <Avatar src={listing.seller.avatar} sx={{ width: 32, height: 32 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {listing.seller.name}
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <Star sx={{ fontSize: 14, color: 'warning.main' }} />
                        <Typography variant="caption">
                          {listing.seller.rating} ({listing.seller.totalSales} sales)
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>

                  {/* Action Buttons */}
                  <Stack spacing={1}>
                    {listing.instantBuy && (
                      <Button
                        variant="contained"
                        fullWidth
                        startIcon={<Bolt />}
                        onClick={() => handleBuyNow(listing)}
                        sx={{ fontWeight: 600 }}
                      >
                        Buy Now - ${listing.currentPrice * listing.quantity}
                      </Button>
                    )}
                    
                    {listing.acceptsOffers && (
                      <Button
                        variant="outlined"
                        fullWidth
                        startIcon={<LocalOffer />}
                        onClick={() => handleMakeOffer(listing)}
                      >
                        Make Offer
                        {listing.negotiable && (
                          <Typography variant="caption" sx={{ ml: 1 }}>
                            (Negotiable)
                          </Typography>
                        )}
                      </Button>
                    )}
                  </Stack>

                  {/* Engagement Stats */}
                  <Stack direction="row" justifyContent="space-between" sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                    <Typography variant="caption" color="text.secondary">
                      {listing.views} views
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {listing.watchers} watching
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Listed {format(parseISO(listing.listedDate), 'MMM d')}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Make Offer Dialog */}
      <Dialog
        open={showOfferDialog}
        onClose={() => setShowOfferDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Make an Offer</DialogTitle>
        <DialogContent>
          {selectedListing && (
            <Box>
              <Typography variant="body1" gutterBottom>
                {selectedListing.eventTitle} - {selectedListing.tierName}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Current Price: ${selectedListing.currentPrice} • Original: ${selectedListing.originalPrice}
              </Typography>
              
              <TextField
                fullWidth
                label="Your Offer"
                type="number"
                value={offerAmount}
                onChange={(e) => setOfferAmount(e.target.value)}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                }}
                helperText={`Minimum suggested: $${Math.round(selectedListing.originalPrice * 0.8)}`}
                sx={{ mb: 2 }}
              />
              
              <TextField
                fullWidth
                label="Message to Seller (Optional)"
                multiline
                rows={3}
                value={offerMessage}
                onChange={(e) => setOfferMessage(e.target.value)}
                placeholder="Add a personal message to increase your chances..."
              />

              <Alert severity="info" sx={{ mt: 2 }}>
                Your offer will be valid for 24 hours. The seller can accept, counter, or decline.
              </Alert>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowOfferDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSubmitOffer}
            disabled={!offerAmount || parseFloat(offerAmount) <= 0}
          >
            Submit Offer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Buy Now Dialog */}
      <Dialog
        open={showBuyDialog}
        onClose={() => setShowBuyDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Confirm Purchase</DialogTitle>
        <DialogContent>
          {selectedListing && (
            <Box>
              <Typography variant="h6" gutterBottom>
                {selectedListing.eventTitle}
              </Typography>
              <Typography variant="body1" color="primary.main" gutterBottom>
                {selectedListing.tierName} • Quantity: {selectedListing.quantity}
              </Typography>
              
              <Divider sx={{ my: 2 }} />
              
              <Stack spacing={1} sx={{ mb: 2 }}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography>Ticket Price:</Typography>
                  <Typography>${selectedListing.currentPrice} x {selectedListing.quantity}</Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography>Service Fee:</Typography>
                  <Typography>${Math.round(selectedListing.currentPrice * selectedListing.quantity * 0.05)}</Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between" sx={{ fontWeight: 600 }}>
                  <Typography>Total:</Typography>
                  <Typography>${Math.round(selectedListing.currentPrice * selectedListing.quantity * 1.05)}</Typography>
                </Stack>
              </Stack>

              <Alert severity="success" icon={<Security />} sx={{ mb: 2 }}>
                <Typography variant="body2">
                  ✓ Verified authentic ticket<br />
                  ✓ 100% money-back guarantee<br />
                  ✓ Instant delivery after payment
                </Typography>
              </Alert>

              {/* Seller Info */}
              <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Avatar src={selectedListing.seller.avatar} />
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {selectedListing.seller.name}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <Star sx={{ fontSize: 16, color: 'warning.main' }} />
                      <Typography variant="body2">
                        {selectedListing.seller.rating} • {selectedListing.seller.totalSales} sales
                      </Typography>
                      {selectedListing.seller.verifiedSeller && (
                        <Verified sx={{ fontSize: 16, color: 'success.main', ml: 1 }} />
                      )}
                    </Stack>
                  </Box>
                </Stack>
              </Paper>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowBuyDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleConfirmPurchase}
            size="large"
            sx={{ fontWeight: 600 }}
          >
            Complete Purchase
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

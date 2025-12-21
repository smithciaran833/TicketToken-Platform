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
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tabs,
  Tab,
  Paper,
  Divider,
  Alert,
  Avatar,
  Badge,
  Tooltip,
  Fab,
  Menu,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  QrCode,
  Share,
  SwapHoriz,
  Sell,
  Download,
  CalendarMonth,
  LocationOn,
  AccessTime,
  Person,
  Email,
  Phone,
  ContentCopy,
  CheckCircle,
  Cancel,
  Warning,
  Star,
  PhotoCamera,
  Loyalty,
  AccountBalanceWallet,
  MoreVert,
  FilterList,
  Search,
  SortByAlpha,
  DateRange,
  Category,
  CloudDownload,
  Refresh,
  Edit,
  Delete,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';
import { format, parseISO, isAfter, isBefore, addHours } from 'date-fns';

interface Ticket {
  id: string;
  eventId: string;
  eventTitle: string;
  eventImage: string;
  artist: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  tierName: string;
  seatInfo?: string;
  quantity: number;
  price: number;
  totalPaid: number;
  purchaseDate: string;
  qrCode: string;
  status: 'valid' | 'used' | 'expired' | 'cancelled' | 'refunded';
  transferable: boolean;
  refundable: boolean;
  nftCollectible?: {
    available: boolean;
    claimed: boolean;
    tokenId?: string;
  };
  exclusiveContent?: {
    photos: string[];
    videos: string[];
    perks: string[];
  };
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

export default function MyTicketsPage() {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState(0);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<Ticket[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [filterBy, setFilterBy] = useState('all');
  
  // Dialogs
  const [qrDialogOpen, setQrDialogOpen] = useState(false);
  const [transferDialogOpen, setTransferDialogOpen] = useState(false);
  const [resellDialogOpen, setResellDialogOpen] = useState(false);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  
  // Transfer form
  const [transferEmail, setTransferEmail] = useState('');
  const [transferMessage, setTransferMessage] = useState('');
  
  // Resell form
  const [resellPrice, setResellPrice] = useState('');
  
  // Review form
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  // Mock data - in real app this would come from API/blockchain
  useEffect(() => {
    const mockTickets: Ticket[] = [
      {
        id: 'ticket-1',
        eventId: '1',
        eventTitle: 'Ultra Music Festival',
        eventImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop',
        artist: 'Tiësto, Calvin Harris, David Guetta',
        venue: 'Bayfront Park',
        location: 'Miami, FL',
        date: '2025-03-28',
        time: '2:00 PM',
        tierName: 'VIP Experience',
        seatInfo: 'VIP Area - Section A',
        quantity: 2,
        price: 350,
        totalPaid: 700,
        purchaseDate: '2025-01-15',
        qrCode: 'QR-ULTRA-VIP-001',
        status: 'valid',
        transferable: true,
        refundable: true,
        nftCollectible: {
          available: false,
          claimed: false,
        },
      },
      {
        id: 'ticket-2',
        eventId: '2',
        eventTitle: 'Drake World Tour',
        eventImage: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=225&fit=crop',
        artist: 'Drake',
        venue: 'FTX Arena',
        location: 'Miami, FL',
        date: '2024-12-15',
        time: '8:00 PM',
        tierName: 'General Admission',
        quantity: 1,
        price: 75,
        totalPaid: 75,
        purchaseDate: '2024-11-01',
        qrCode: 'QR-DRAKE-GA-002',
        status: 'used',
        transferable: false,
        refundable: false,
        nftCollectible: {
          available: true,
          claimed: false,
        },
        exclusiveContent: {
          photos: ['backstage1.jpg', 'stage2.jpg'],
          videos: ['highlights.mp4'],
          perks: ['Signed poster', 'Exclusive playlist'],
        },
      },
      {
        id: 'ticket-3',
        eventId: '5',
        eventTitle: 'Rolling Loud Miami',
        eventImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=225&fit=crop',
        artist: 'Travis Scott, Future, 21 Savage',
        venue: 'Hard Rock Stadium',
        location: 'Miami Gardens, FL',
        date: '2025-05-10',
        time: '2:00 PM',
        tierName: '3-Day Pass',
        quantity: 1,
        price: 300,
        totalPaid: 300,
        purchaseDate: '2025-02-01',
        qrCode: 'QR-ROLLING-3DAY-003',
        status: 'valid',
        transferable: true,
        refundable: false,
        nftCollectible: {
          available: false,
          claimed: false,
        },
      },
    ];
    
    setTickets(mockTickets);
    setFilteredTickets(mockTickets);
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = tickets;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(ticket =>
        ticket.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.venue.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (filterBy !== 'all') {
      const now = new Date();
      switch (filterBy) {
        case 'upcoming':
          filtered = filtered.filter(ticket => 
            isAfter(parseISO(ticket.date), now) && ticket.status === 'valid'
          );
          break;
        case 'past':
          filtered = filtered.filter(ticket => 
            isBefore(parseISO(ticket.date), now) || ticket.status === 'used'
          );
          break;
        case 'collectibles':
          filtered = filtered.filter(ticket => 
            ticket.nftCollectible?.available || ticket.nftCollectible?.claimed
          );
          break;
        default:
          if (filterBy !== 'all') {
            filtered = filtered.filter(ticket => ticket.status === filterBy);
          }
      }
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'price':
          return b.price - a.price;
        case 'alphabetical':
          return a.eventTitle.localeCompare(b.eventTitle);
        case 'purchase':
          return new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime();
        default:
          return 0;
      }
    });

    setFilteredTickets(filtered);
  }, [tickets, searchQuery, filterBy, sortBy]);

  const handleShowQR = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setQrDialogOpen(true);
  };

  const handleTransfer = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setTransferDialogOpen(true);
  };

  const handleResell = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setResellDialogOpen(true);
  };

  const handleReview = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setReviewDialogOpen(true);
  };

  const handleClaimNFT = (ticket: Ticket) => {
    // In real app, this would mint the NFT
    console.log('Claiming NFT for ticket:', ticket.id);
    setTickets(prev => prev.map(t => 
      t.id === ticket.id 
        ? { ...t, nftCollectible: { ...t.nftCollectible!, claimed: true, tokenId: `NFT-${ticket.id}` }}
        : t
    ));
  };

  const handleDownloadQR = (ticket: Ticket) => {
    // Create a simple QR code representation
    const qrData = `TICKET:${ticket.id}:${ticket.qrCode}:${ticket.eventId}`;
    const blob = new Blob([qrData], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket-${ticket.eventTitle.replace(/\s+/g, '-')}-qr.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const getStatusChip = (status: Ticket['status']) => {
    const configs = {
      valid: { label: 'Valid', color: 'success' as const, icon: <CheckCircle /> },
      used: { label: 'Used', color: 'default' as const, icon: <CheckCircle /> },
      expired: { label: 'Expired', color: 'error' as const, icon: <Warning /> },
      cancelled: { label: 'Cancelled', color: 'error' as const, icon: <Cancel /> },
      refunded: { label: 'Refunded', color: 'warning' as const, icon: <Warning /> },
    };
    
    const config = configs[status];
    return (
      <Chip
        label={config.label}
        color={config.color}
        size="small"
        icon={config.icon}
      />
    );
  };

  const isEventPast = (ticket: Ticket) => {
    return isBefore(addHours(parseISO(`${ticket.date}T${ticket.time}`), 6), new Date());
  };

  const getTabCounts = () => {
    const now = new Date();
    return {
      all: tickets.length,
      upcoming: tickets.filter(t => isAfter(parseISO(t.date), now) && t.status === 'valid').length,
      past: tickets.filter(t => isBefore(parseISO(t.date), now) || t.status === 'used').length,
      collectibles: tickets.filter(t => t.nftCollectible?.available || t.nftCollectible?.claimed).length,
    };
  };

  const tabCounts = getTabCounts();

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
          My Tickets
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Manage your tickets, view QR codes, and access exclusive content
        </Typography>
      </Box>

      {/* Search and Filters */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search events, artists, or venues..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Filter</InputLabel>
              <Select
                value={filterBy}
                label="Filter"
                onChange={(e) => setFilterBy(e.target.value)}
                startAdornment={<FilterList sx={{ mr: 1 }} />}
              >
                <MenuItem value="all">All Tickets ({tabCounts.all})</MenuItem>
                <MenuItem value="upcoming">Upcoming ({tabCounts.upcoming})</MenuItem>
                <MenuItem value="past">Past Events ({tabCounts.past})</MenuItem>
                <MenuItem value="valid">Valid</MenuItem>
                <MenuItem value="used">Used</MenuItem>
                <MenuItem value="collectibles">Collectibles ({tabCounts.collectibles})</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Sort by</InputLabel>
              <Select
                value={sortBy}
                label="Sort by"
                onChange={(e) => setSortBy(e.target.value)}
                startAdornment={<SortByAlpha sx={{ mr: 1 }} />}
              >
                <MenuItem value="date">Event Date</MenuItem>
                <MenuItem value="purchase">Purchase Date</MenuItem>
                <MenuItem value="price">Price</MenuItem>
                <MenuItem value="alphabetical">Alphabetical</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          
          <Grid item xs={12} md={2}>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<Refresh />}
              onClick={() => {
                setSearchQuery('');
                setFilterBy('all');
                setSortBy('date');
              }}
            >
              Reset
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Tickets Grid */}
      {filteredTickets.length === 0 ? (
        <Paper sx={{ p: 6, textAlign: 'center' }}>
          <Typography variant="h5" color="text.secondary" gutterBottom>
            {tickets.length === 0 ? 'No tickets yet' : 'No tickets match your filters'}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {tickets.length === 0 
              ? 'Start exploring events to purchase your first tickets!'
              : 'Try adjusting your search or filter criteria'
            }
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => router.push('/')}
          >
            Browse Events
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {filteredTickets.map((ticket) => (
            <Grid item xs={12} lg={6} key={ticket.id}>
              <Card
                sx={{
                  height: '100%',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                  }
                }}
              >
                {/* Status Badge */}
                <Box sx={{ position: 'absolute', top: 16, right: 16, zIndex: 2 }}>
                  {getStatusChip(ticket.status)}
                </Box>

                {/* NFT Badge */}
                {ticket.nftCollectible?.available && (
                  <Box sx={{ position: 'absolute', top: 16, left: 16, zIndex: 2 }}>
                    <Chip
                      label={ticket.nftCollectible.claimed ? 'NFT Claimed' : 'NFT Available'}
                      color={ticket.nftCollectible.claimed ? 'success' : 'primary'}
                      size="small"
                      icon={<Loyalty />}
                    />
                  </Box>
                )}

                <Grid container>
                  {/* Event Image */}
                  <Grid item xs={12} md={4}>
                    <CardMedia
                      component="img"
                      height={200}
                      image={ticket.eventImage}
                      alt={ticket.eventTitle}
                      sx={{ height: { xs: 200, md: '100%' } }}
                    />
                  </Grid>

                  {/* Ticket Details */}
                  <Grid item xs={12} md={8}>
                    <CardContent sx={{ p: 3, height: '100%' }}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                          {ticket.eventTitle}
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
                          {ticket.artist}
                        </Typography>
                        <Typography variant="h6" color="primary.main" sx={{ fontWeight: 600 }}>
                          {ticket.tierName}
                        </Typography>
                      </Box>

                      {/* Event Info */}
                      <Stack spacing={1} sx={{ mb: 3 }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <CalendarMonth sx={{ fontSize: 18, color: 'text.secondary' }} />
                          <Typography variant="body2">
                            {format(parseISO(ticket.date), 'EEEE, MMMM d, yyyy')} at {ticket.time}
                          </Typography>
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <LocationOn sx={{ fontSize: 18, color: 'text.secondary' }} />
                          <Typography variant="body2">
                            {ticket.venue}, {ticket.location}
                          </Typography>
                        </Stack>
                        {ticket.seatInfo && (
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Person sx={{ fontSize: 18, color: 'text.secondary' }} />
                            <Typography variant="body2">{ticket.seatInfo}</Typography>
                          </Stack>
                        )}
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            Quantity: {ticket.quantity} • Total: ${ticket.totalPaid}
                          </Typography>
                        </Stack>
                      </Stack>

                      {/* Action Buttons */}
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        <Button
                          variant="contained"
                          startIcon={<QrCode />}
                          onClick={() => handleShowQR(ticket)}
                          disabled={ticket.status !== 'valid'}
                        >
                          QR Code
                        </Button>

                        {ticket.transferable && ticket.status === 'valid' && (
                          <Button
                            variant="outlined"
                            startIcon={<SwapHoriz />}
                            onClick={() => handleTransfer(ticket)}
                          >
                            Transfer
                          </Button>
                        )}

                        {ticket.status === 'valid' && (
                          <Button
                            variant="outlined"
                            startIcon={<Sell />}
                            onClick={() => handleResell(ticket)}
                          >
                            Resell
                          </Button>
                        )}

                        {isEventPast(ticket) && ticket.status === 'used' && (
                          <Button
                            variant="outlined"
                            startIcon={<Star />}
                            onClick={() => handleReview(ticket)}
                          >
                            Review
                          </Button>
                        )}

                        {ticket.nftCollectible?.available && !ticket.nftCollectible.claimed && (
                          <Button
                            variant="contained"
                            color="secondary"
                            startIcon={<Loyalty />}
                            onClick={() => handleClaimNFT(ticket)}
                          >
                            Claim NFT
                          </Button>
                        )}

                        <IconButton
                          onClick={() => handleDownloadQR(ticket)}
                          disabled={ticket.status !== 'valid'}
                        >
                          <CloudDownload />
                        </IconButton>
                      </Stack>

                      {/* Exclusive Content */}
                      {ticket.exclusiveContent && (
                        <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                            🎁 Exclusive Content Available
                          </Typography>
                          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                            {ticket.exclusiveContent.photos.length > 0 && (
                              <Chip
                                label={`${ticket.exclusiveContent.photos.length} Photos`}
                                size="small"
                                icon={<PhotoCamera />}
                                variant="outlined"
                              />
                            )}
                            {ticket.exclusiveContent.videos.length > 0 && (
                              <Chip
                                label={`${ticket.exclusiveContent.videos.length} Videos`}
                                size="small"
                                variant="outlined"
                              />
                            )}
                            {ticket.exclusiveContent.perks.map((perk, index) => (
                              <Chip
                                key={index}
                                label={perk}
                                size="small"
                                color="primary"
                                variant="outlined"
                              />
                            ))}
                          </Stack>
                        </Box>
                      )}
                    </CardContent>
                  </Grid>
                </Grid>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* QR Code Dialog */}
      <Dialog
        open={qrDialogOpen}
        onClose={() => setQrDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">Ticket QR Code</Typography>
            <IconButton onClick={() => setQrDialogOpen(false)}>
              <Cancel />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          {selectedTicket && (
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" gutterBottom>
                {selectedTicket.eventTitle}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {selectedTicket.tierName} • Quantity: {selectedTicket.quantity}
              </Typography>
              
              {/* Mock QR Code */}
              <Paper
                sx={{
                  width: 300,
                  height: 300,
                  margin: '24px auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'grey.100',
                  position: 'relative',
                }}
              >
                <Box
                  sx={{
                    width: 200,
                    height: 200,
                    backgroundColor: 'white',
                    border: '2px solid',
                    borderColor: 'grey.300',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    textAlign: 'center',
                    p: 2,
                  }}
                >
                  QR CODE
                  <br />
                  {selectedTicket.qrCode}
                  <br />
                  <QrCode sx={{ fontSize: 40, mt: 1 }} />
                </Box>
              </Paper>

              <Alert severity="info" sx={{ mt: 2, textAlign: 'left' }}>
                <Typography variant="body2">
                  <strong>Instructions:</strong>
                  <br />• Show this QR code at the venue entrance
                  <br />• Keep your phone charged and brightness high
                  <br />• Have backup screenshot ready
                  <br />• Arrive early to avoid lines
                </Typography>
              </Alert>

              <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 3 }}>
                <Button
                  variant="outlined"
                  startIcon={<Download />}
                  onClick={() => handleDownloadQR(selectedTicket)}
                >
                  Download
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Share />}
                >
                  Share
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<ContentCopy />}
                  onClick={() => navigator.clipboard.writeText(selectedTicket.qrCode)}
                >
                  Copy Code
                </Button>
              </Stack>
            </Box>
          )}
        </DialogContent>
      </Dialog>

      {/* Transfer Dialog */}
      <Dialog
        open={transferDialogOpen}
        onClose={() => setTransferDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Transfer Ticket</DialogTitle>
        <DialogContent>
          {selectedTicket && (
            <Box>
              <Typography variant="body1" gutterBottom>
                Transfer "{selectedTicket.eventTitle}" to someone else
              </Typography>
              
              <TextField
                fullWidth
                label="Recipient Email"
                type="email"
                value={transferEmail}
                onChange={(e) => setTransferEmail(e.target.value)}
                sx={{ mb: 2, mt: 2 }}
                required
              />
              
              <TextField
                fullWidth
                label="Personal Message (Optional)"
                multiline
                rows={3}
                value={transferMessage}
                onChange={(e) => setTransferMessage(e.target.value)}
                placeholder="Add a personal message for the recipient..."
              />

              <Alert severity="warning" sx={{ mt: 2 }}>
                Once transferred, you will no longer have access to this ticket.
              </Alert>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTransferDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={!transferEmail}
            onClick={() => {
              console.log('Transferring ticket:', selectedTicket?.id, 'to:', transferEmail);
              setTransferDialogOpen(false);
              setTransferEmail('');
              setTransferMessage('');
            }}
          >
            Transfer Ticket
          </Button>
        </DialogActions>
      </Dialog>

      {/* Resell Dialog */}
      <Dialog
        open={resellDialogOpen}
        onClose={() => setResellDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Resell Ticket</DialogTitle>
        <DialogContent>
          {selectedTicket && (
            <Box>
              <Typography variant="body1" gutterBottom>
                List "{selectedTicket.eventTitle}" on the marketplace
              </Typography>
              
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Original Price: ${selectedTicket.price} • Max Price: ${selectedTicket.price * 2}
              </Typography>
              
              <TextField
                fullWidth
                label="Resale Price"
                type="number"
                value={resellPrice}
                onChange={(e) => setResellPrice(e.target.value)}
                InputProps={{
                  startAdornment: <Typography>$</Typography>,
                }}
                helperText={`Enter a price between $${selectedTicket.price * 0.5} and $${selectedTicket.price * 2}`}
                sx={{ mb: 2 }}
              />

              <Alert severity="info" sx={{ mt: 2 }}>
                • Platform fee: 5% of sale price
                <br />• Artist royalty: 2% of sale price
                <br />• You receive: {resellPrice ? `$${(parseFloat(resellPrice) * 0.93).toFixed(2)}` : '$0.00'}
              </Alert>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setResellDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={!resellPrice || parseFloat(resellPrice) < (selectedTicket?.price || 0) * 0.5}
            onClick={() => {
              console.log('Listing ticket for resale:', selectedTicket?.id, 'at:', resellPrice);
              setResellDialogOpen(false);
              setResellPrice('');
            }}
          >
            List for Sale
          </Button>
        </DialogActions>
      </Dialog>

      {/* Review Dialog */}
      <Dialog
        open={reviewDialogOpen}
        onClose={() => setReviewDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Review Event</DialogTitle>
        <DialogContent>
          {selectedTicket && (
            <Box>
              <Typography variant="body1" gutterBottom>
                How was "{selectedTicket.eventTitle}"?
              </Typography>
              
              <Box sx={{ mb: 3, textAlign: 'center' }}>
                <Typography variant="body2" gutterBottom>Rating</Typography>
                <Stack direction="row" spacing={1} justifyContent="center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <IconButton
                      key={star}
                      onClick={() => setRating(star)}
                      sx={{ color: star <= rating ? 'warning.main' : 'grey.300' }}
                    >
                      <Star />
                    </IconButton>
                  ))}
                </Stack>
              </Box>
              
              <TextField
                fullWidth
                label="Review (Optional)"
                multiline
                rows={4}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share your experience with other fans..."
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={rating === 0}
            onClick={() => {
              console.log('Submitting review:', { rating, reviewText, ticketId: selectedTicket?.id });
              setReviewDialogOpen(false);
              setRating(0);
              setReviewText('');
            }}
          >
            Submit Review
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

#!/bin/bash

cat > src/app/social/page.tsx << 'NEWEOF'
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
  AvatarGroup,
  IconButton,
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Badge,
  Divider,
  TextField,
  InputAdornment,
} from '@mui/material';
import {
  People,
  PersonAdd,
  Message,
  Share,
  LocationOn,
  CalendarToday,
  Search,
  Group,
  Chat,
  Event,
  TrendingUp,
  LocalFireDepartment,
  Add,
} from '@mui/icons-material';
import { format, parseISO } from 'date-fns';

export default function SocialPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  // Mock data
  const events = [
    {
      id: '1',
      title: 'Ultra Music Festival',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=200&fit=crop',
      date: '2025-03-28',
      venue: 'Bayfront Park',
      location: 'Miami, FL',
      totalAttendees: 2847,
      trending: true,
      friends: 2,
      newPosts: 12,
      attendees: [
        { id: '1', name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/150?img=2', isOnline: true, mutualFriends: 5 },
        { id: '2', name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=3', isOnline: false, mutualFriends: 3 },
        { id: '3', name: 'Mike Rodriguez', avatar: 'https://i.pravatar.cc/150?img=4', isOnline: true, mutualFriends: 8 },
        { id: '4', name: 'Emma Williams', avatar: 'https://i.pravatar.cc/150?img=5', isOnline: true, mutualFriends: 4 },
        { id: '5', name: 'David Kim', avatar: 'https://i.pravatar.cc/150?img=6', isOnline: false, mutualFriends: 2 },
        { id: '6', name: 'Lisa Wang', avatar: 'https://i.pravatar.cc/150?img=7', isOnline: true, mutualFriends: 6 },
      ],
    },
    {
      id: '2',
      title: 'Rolling Loud Miami',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=200&fit=crop',
      date: '2025-05-10',
      venue: 'Hard Rock Stadium',
      location: 'Miami Gardens, FL',
      totalAttendees: 1256,
      trending: false,
      friends: 1,
      newPosts: 5,
      attendees: [
        { id: '7', name: 'Jessica Lopez', avatar: 'https://i.pravatar.cc/150?img=8', isOnline: true, mutualFriends: 2 },
        { id: '8', name: 'Marcus Johnson', avatar: 'https://i.pravatar.cc/150?img=9', isOnline: false, mutualFriends: 1 },
      ],
    },
    {
      id: '3',
      title: 'Miami Music Week',
      image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400&h=200&fit=crop',
      date: '2025-04-12',
      venue: 'Virginia Key Beach',
      location: 'Miami, FL',
      totalAttendees: 890,
      trending: false,
      friends: 0,
      newPosts: 2,
      attendees: [],
    },
  ];

  useEffect(() => {
    setSelectedEvent(events[0]);
  }, []);

  const stats = [
    { label: 'Your Events', value: events.length, color: 'primary.main' },
    { label: 'Friends Online', value: events.flatMap(e => e.attendees).filter(a => a.isOnline).length, color: 'success.main' },
    { label: 'New Messages', value: 76, color: 'info.main' },
    { label: 'Total Connections', value: 45, color: 'warning.main' },
  ];

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
          Social
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
          Connect with 4,993 fellow music lovers
        </Typography>
        
        <TextField
          placeholder="Search events..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: <InputAdornment position="start"><Search /></InputAdornment>,
          }}
          sx={{ width: 300 }}
        />
      </Box>

      {/* Quick Stats */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h5" sx={{ textAlign: 'center', mb: 3, fontWeight: 600 }}>
          Your Activity
        </Typography>
        <Grid container spacing={3}>
          {stats.map((stat, index) => (
            <Grid item xs={6} md={3} key={index}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ fontWeight: 800, color: stat.color, mb: 1 }}>
                  {stat.value}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Your Events */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, textAlign: 'center' }}>
          Your Events
        </Typography>
        <Grid container spacing={3}>
          {events.map((event) => (
            <Grid item xs={12} md={4} key={event.id}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  border: selectedEvent?.id === event.id ? '2px solid' : '1px solid',
                  borderColor: selectedEvent?.id === event.id ? 'primary.main' : 'grey.300',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                  }
                }}
                onClick={() => setSelectedEvent(event)}
              >
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="120"
                    image={event.image}
                    alt={event.title}
                  />
                  {event.trending && (
                    <Chip
                      label="🔥 Trending"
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
                  )}
                </Box>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {event.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {format(parseISO(event.date), 'MMM d')} • {event.venue}
                  </Typography>
                  <Stack direction="row" spacing={1} justifyContent="center">
                    <Chip
                      label={`${event.totalAttendees.toLocaleString()} going`}
                      size="small"
                      variant="outlined"
                    />
                    <Chip
                      label={`${event.friends} friends`}
                      size="small"
                      color="primary"
                    />
                    {event.newPosts > 0 && (
                      <Chip
                        label={`${event.newPosts} posts`}
                        size="small"
                        color="success"
                      />
                    )}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Selected Event Details */}
      {selectedEvent && (
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, textAlign: 'center' }}>
            {selectedEvent.title} - Social Hub
          </Typography>

          {/* Quick Actions */}
          <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 4 }}>
            <Button variant="contained" startIcon={<Chat />}>
              Group Chat (45)
            </Button>
            <Button variant="outlined" startIcon={<Add />}>
              Create Post
            </Button>
            <Button variant="outlined" startIcon={<Share />}>
              Invite Friends
            </Button>
            <Button variant="outlined" startIcon={<People />}>
              See All Attendees
            </Button>
          </Stack>

          {/* People Going */}
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, textAlign: 'center' }}>
            People You Might Know ({selectedEvent.attendees.length}+ attending)
          </Typography>
          <Grid container spacing={2}>
            {selectedEvent.attendees.map((person) => (
              <Grid item xs={12} sm={6} md={4} key={person.id}>
                <Card sx={{ p: 2, textAlign: 'center' }}>
                  <Badge
                    color={person.isOnline ? 'success' : 'default'}
                    variant="dot"
                    sx={{ mb: 2 }}
                  >
                    <Avatar
                      src={person.avatar}
                      sx={{ width: 60, height: 60, mx: 'auto' }}
                    />
                  </Badge>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {person.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                    {person.mutualFriends} mutual friends
                  </Typography>
                  <Stack direction="row" spacing={1} justifyContent="center">
                    <IconButton color="primary" size="small">
                      <PersonAdd />
                    </IconButton>
                    <IconButton size="small">
                      <Message />
                    </IconButton>
                  </Stack>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>
      )}

      {/* Friends Online */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, textAlign: 'center' }}>
          Friends Online
        </Typography>
        <List>
          {events.flatMap(e => e.attendees).filter(a => a.isOnline).slice(0, 6).map((friend) => (
            <ListItem key={friend.id}>
              <ListItemAvatar>
                <Badge color="success" variant="dot">
                  <Avatar src={friend.avatar} />
                </Badge>
              </ListItemAvatar>
              <ListItemText
                primary={friend.name}
                secondary="Active now"
              />
              <IconButton>
                <Message />
              </IconButton>
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
}
NEWEOF

echo "✅ Fixed Social layout - no more white space!"

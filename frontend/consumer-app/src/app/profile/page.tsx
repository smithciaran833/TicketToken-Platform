'use client';
import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  Button,
  Grid,
  TextField,
  Switch,
  FormControlLabel,
  Divider,
  Stack,
  Chip,
} from '@mui/material';
import {
  Edit,
  Camera,
  Verified,
  Star,
  Event,
  AttachMoney,
} from '@mui/icons-material';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Kevin Smith',
    email: 'kevin@example.com',
    phone: '+1 (555) 123-4567',
    bio: 'Electronic music enthusiast and festival goer. Love discovering new artists and attending live shows.',
    location: 'Miami, FL',
    joinDate: '2024-01-15',
  });

  const stats = {
    eventsAttended: 23,
    ticketsOwned: 45,
    totalSpent: 2340,
    favoriteGenre: 'Electronic',
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Profile Card */}
        <Grid item xs={12} md={4}>
          <Card sx={{ textAlign: 'center', p: 3 }}>
            <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
              <Avatar
                sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
                src="https://i.pravatar.cc/150?img=5"
              />
              <Button
                size="small"
                sx={{
                  position: 'absolute',
                  bottom: 16,
                  right: -8,
                  minWidth: 32,
                  height: 32,
                  borderRadius: '50%',
                }}
              >
                <Camera fontSize="small" />
              </Button>
            </Box>
            
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
              {profile.name}
              <Verified sx={{ color: 'primary.main', ml: 1, fontSize: 20 }} />
            </Typography>
            
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Member since {new Date(profile.joinDate).toLocaleDateString('en-US', { 
                month: 'long', 
                year: 'numeric' 
              })}
            </Typography>

            <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 3 }}>
              <Chip label="Verified" color="success" size="small" />
              <Chip label="VIP Member" color="primary" size="small" />
            </Stack>

            <Button
              variant={isEditing ? "outlined" : "contained"}
              startIcon={<Edit />}
              onClick={() => setIsEditing(!isEditing)}
              fullWidth
            >
              {isEditing ? 'Cancel Edit' : 'Edit Profile'}
            </Button>
          </Card>

          {/* Stats Card */}
          <Card sx={{ mt: 2, p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Your Stats
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" color="primary.main" sx={{ fontWeight: 700 }}>
                    {stats.eventsAttended}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Events Attended
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" color="success.main" sx={{ fontWeight: 700 }}>
                    ${stats.totalSpent}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Spent
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Card>
        </Grid>

        {/* Profile Details */}
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
              Profile Information
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={profile.name}
                  disabled={!isEditing}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email"
                  value={profile.email}
                  disabled={!isEditing}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone"
                  value={profile.phone}
                  disabled={!isEditing}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Location"
                  value={profile.location}
                  disabled={!isEditing}
                  onChange={(e) => setProfile({...profile, location: e.target.value})}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Bio"
                  multiline
                  rows={3}
                  value={profile.bio}
                  disabled={!isEditing}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                />
              </Grid>
            </Grid>

            {isEditing && (
              <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button variant="outlined" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button variant="contained" onClick={() => setIsEditing(false)}>
                  Save Changes
                </Button>
              </Box>
            )}
          </Card>

          {/* Privacy Settings */}
          <Card sx={{ p: 3, mt: 3 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
              Privacy Settings
            </Typography>
            
            <Stack spacing={2}>
              <FormControlLabel
                control={<Switch defaultChecked />}
                label="Show my attendance on social"
              />
              <FormControlLabel
                control={<Switch defaultChecked />}
                label="Allow friend requests"
              />
              <FormControlLabel
                control={<Switch />}
                label="Show me in search results"
              />
              <FormControlLabel
                control={<Switch defaultChecked />}
                label="Email notifications"
              />
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}

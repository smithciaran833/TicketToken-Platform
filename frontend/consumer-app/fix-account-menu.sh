#!/bin/bash

echo "🎯 Setting up Account Menu functionality..."

# 1. Create Profile page
echo "📄 Creating Profile page..."
mkdir -p src/app/profile
cat > src/app/profile/page.tsx << 'PROFILE_EOF'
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
PROFILE_EOF

# 2. Create Settings page
echo "⚙️ Creating Settings page..."
mkdir -p src/app/settings
cat > src/app/settings/page.tsx << 'SETTINGS_EOF'
'use client';
import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
  Button,
  Divider,
  Stack,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Slider,
} from '@mui/material';
import {
  Notifications,
  Security,
  Payment,
  Language,
  Palette,
  Volume2,
} from '@mui/icons-material';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    marketingEmails: true,
    priceAlerts: true,
    friendRequests: true,
    twoFactorAuth: false,
    biometricLogin: true,
    autoLogin: true,
    language: 'en',
    theme: 'auto',
    currency: 'USD',
    soundEffects: true,
    volume: 75,
  });

  const handleToggle = (setting: string) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting as keyof typeof prev]
    }));
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Settings
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Customize your TicketToken experience
      </Typography>

      {/* Notifications */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Notifications sx={{ mr: 2, color: 'primary.main' }} />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Notifications
            </Typography>
          </Box>

          <Stack spacing={2}>
            <FormControlLabel
              control={
                <Switch 
                  checked={settings.emailNotifications}
                  onChange={() => handleToggle('emailNotifications')}
                />
              }
              label="Email notifications"
            />
            <FormControlLabel
              control={
                <Switch 
                  checked={settings.pushNotifications}
                  onChange={() => handleToggle('pushNotifications')}
                />
              }
              label="Push notifications"
            />
            <FormControlLabel
              control={
                <Switch 
                  checked={settings.smsNotifications}
                  onChange={() => handleToggle('smsNotifications')}
                />
              }
              label="SMS notifications"
            />
            <FormControlLabel
              control={
                <Switch 
                  checked={settings.marketingEmails}
                  onChange={() => handleToggle('marketingEmails')}
                />
              }
              label="Marketing emails"
            />
            <FormControlLabel
              control={
                <Switch 
                  checked={settings.priceAlerts}
                  onChange={() => handleToggle('priceAlerts')}
                />
              }
              label="Price drop alerts"
            />
          </Stack>
        </CardContent>
      </Card>

      {/* Security */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Security sx={{ mr: 2, color: 'primary.main' }} />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Security
            </Typography>
          </Box>

          <Stack spacing={2}>
            <FormControlLabel
              control={
                <Switch 
                  checked={settings.twoFactorAuth}
                  onChange={() => handleToggle('twoFactorAuth')}
                />
              }
              label="Two-factor authentication"
            />
            <FormControlLabel
              control={
                <Switch 
                  checked={settings.biometricLogin}
                  onChange={() => handleToggle('biometricLogin')}
                />
              }
              label="Biometric login"
            />
            <FormControlLabel
              control={
                <Switch 
                  checked={settings.autoLogin}
                  onChange={() => handleToggle('autoLogin')}
                />
              }
              label="Keep me logged in"
            />
          </Stack>

          <Box sx={{ mt: 3 }}>
            <Button variant="outlined" color="error">
              Change Password
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Palette sx={{ mr: 2, color: 'primary.main' }} />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Preferences
            </Typography>
          </Box>

          <Stack spacing={3}>
            <FormControl fullWidth>
              <InputLabel>Language</InputLabel>
              <Select
                value={settings.language}
                label="Language"
                onChange={(e) => setSettings(prev => ({...prev, language: e.target.value}))}
              >
                <MenuItem value="en">English</MenuItem>
                <MenuItem value="es">Español</MenuItem>
                <MenuItem value="fr">Français</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Theme</InputLabel>
              <Select
                value={settings.theme}
                label="Theme"
                onChange={(e) => setSettings(prev => ({...prev, theme: e.target.value}))}
              >
                <MenuItem value="light">Light</MenuItem>
                <MenuItem value="dark">Dark</MenuItem>
                <MenuItem value="auto">Auto</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Currency</InputLabel>
              <Select
                value={settings.currency}
                label="Currency"
                onChange={(e) => setSettings(prev => ({...prev, currency: e.target.value}))}
              >
                <MenuItem value="USD">USD ($)</MenuItem>
                <MenuItem value="EUR">EUR (€)</MenuItem>
                <MenuItem value="GBP">GBP (£)</MenuItem>
              </Select>
            </FormControl>

            <Box>
              <Typography variant="body2" sx={{ mb: 2 }}>
                Sound Effects Volume: {settings.volume}%
              </Typography>
              <Slider
                value={settings.volume}
                onChange={(_, value) => setSettings(prev => ({...prev, volume: value as number}))}
                valueLabelDisplay="auto"
                min={0}
                max={100}
              />
            </Box>
          </Stack>
        </CardContent>
      </Card>

      {/* Save Button */}
      <Card>
        <CardContent sx={{ p: 3 }}>
          <Alert severity="info" sx={{ mb: 3 }}>
            Settings are automatically saved when you make changes.
          </Alert>
          <Button variant="contained" size="large">
            Export Settings
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
}
SETTINGS_EOF

# 3. Create Wallet page
echo "💳 Creating Wallet page..."
mkdir -p src/app/wallet
cat > src/app/wallet/page.tsx << 'WALLET_EOF'
'use client';
import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Grid,
  Stack,
  Chip,
  Divider,
  Alert,
  Avatar,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
} from '@mui/material';
import {
  AccountBalanceWallet,
  Add,
  Refresh,
  Send,
  Receipt,
  Security,
  ContentCopy,
  QrCode,
} from '@mui/icons-material';

export default function WalletPage() {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress] = useState('7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgHkm');

  const walletBalance = {
    sol: 2.45,
    usdc: 150.75,
    usd: 389.23,
  };

  const recentTransactions = [
    {
      id: '1',
      type: 'purchase',
      description: 'Ultra Music Festival - VIP Ticket',
      amount: -75.00,
      date: '2025-01-24',
      status: 'completed',
    },
    {
      id: '2',
      type: 'sale',
      description: 'Miami Music Week - GA Ticket',
      amount: +45.00,
      date: '2025-01-23',
      status: 'completed',
    },
    {
      id: '3',
      type: 'deposit',
      description: 'USDC Deposit',
      amount: +100.00,
      date: '2025-01-22',
      status: 'completed',
    },
  ];

  const handleConnectWallet = () => {
    setIsConnected(true);
    // In real app, this would connect to Phantom wallet
  };

  const handleDisconnectWallet = () => {
    setIsConnected(false);
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddress);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Wallet
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Manage your crypto wallet and view transaction history
      </Typography>

      <Grid container spacing={4}>
        {/* Wallet Connection */}
        <Grid item xs={12} md={8}>
          {!isConnected ? (
            <Card sx={{ p: 4, textAlign: 'center' }}>
              <AccountBalanceWallet sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                Connect Your Wallet
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Connect your Phantom wallet to buy tickets with crypto and manage your digital assets.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<AccountBalanceWallet />}
                onClick={handleConnectWallet}
              >
                Connect Phantom Wallet
              </Button>
            </Card>
          ) : (
            <>
              {/* Wallet Info */}
              <Card sx={{ mb: 3 }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                        <AccountBalanceWallet />
                      </Avatar>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          Phantom Wallet
                        </Typography>
                        <Chip label="Connected" color="success" size="small" />
                      </Box>
                    </Box>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={handleDisconnectWallet}
                    >
                      Disconnect
                    </Button>
                  </Box>

                  <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 2, mb: 3 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Wallet Address
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {walletAddress.slice(0, 20)}...{walletAddress.slice(-8)}
                      </Typography>
                      <IconButton size="small" onClick={copyAddress}>
                        <ContentCopy fontSize="small" />
                      </IconButton>
                      <IconButton size="small">
                        <QrCode fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>

                  <Grid container spacing={2}>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                          {walletBalance.sol}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          SOL
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: 'success.main' }}>
                          {walletBalance.usdc}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          USDC
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h5" sx={{ fontWeight: 700 }}>
                          ${walletBalance.usd}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          USD Value
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>

                  <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                    <Button variant="contained" startIcon={<Add />} fullWidth>
                      Add Funds
                    </Button>
                    <Button variant="outlined" startIcon={<Send />} fullWidth>
                      Send
                    </Button>
                    <Button variant="outlined" startIcon={<Refresh />} fullWidth>
                      Refresh
                    </Button>
                  </Stack>
                </CardContent>
              </Card>

              {/* Transaction History */}
              <Card>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Recent Transactions
                  </Typography>
                  <List>
                    {recentTransactions.map((tx, index) => (
                      <Box key={tx.id}>
                        <ListItem sx={{ px: 0 }}>
                          <ListItemAvatar>
                            <Avatar sx={{ 
                              bgcolor: tx.type === 'purchase' ? 'error.light' : 
                                      tx.type === 'sale' ? 'success.light' : 'primary.light'
                            }}>
                              <Receipt />
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={tx.description}
                            secondary={new Date(tx.date).toLocaleDateString()}
                          />
                          <ListItemSecondaryAction>
                            <Typography
                              variant="body1"
                              sx={{
                                fontWeight: 600,
                                color: tx.amount > 0 ? 'success.main' : 'error.main'
                              }}
                            >
                              {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount)}
                            </Typography>
                          </ListItemSecondaryAction>
                        </ListItem>
                        {index < recentTransactions.length - 1 && <Divider />}
                      </Box>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </>
          )}
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Security
              </Typography>
              <Alert severity="success" sx={{ mb: 2 }}>
                Your wallet is secured with military-grade encryption.
              </Alert>
              <Stack spacing={2}>
                <Button variant="outlined" startIcon={<Security />} fullWidth>
                  Backup Wallet
                </Button>
                <Button variant="outlined" startIcon={<QrCode />} fullWidth>
                  Show QR Code
                </Button>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Quick Actions
              </Typography>
              <Stack spacing={1}>
                <Button variant="text" fullWidth sx={{ justifyContent: 'flex-start' }}>
                  View All Transactions
                </Button>
                <Button variant="text" fullWidth sx={{ justifyContent: 'flex-start' }}>
                  Export History
                </Button>
                <Button variant="text" fullWidth sx={{ justifyContent: 'flex-start' }}>
                  Wallet Settings
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
WALLET_EOF

# 4. Update Navigation to actually navigate
echo "🔧 Updating Navigation to navigate to pages..."

# Backup Navigation
cp src/components/layout/Navigation.tsx src/components/layout/Navigation.tsx.backup

# Add router import if not already there
grep -q "useRouter" src/components/layout/Navigation.tsx || sed -i '/import.*next\/navigation/a import { useRouter } from "next/navigation";' src/components/layout/Navigation.tsx

# Add router usage
grep -q "const router = useRouter" src/components/layout/Navigation.tsx || sed -i '/const theme = useTheme();/a \ \ const router = useRouter();' src/components/layout/Navigation.tsx

# Update menu items to navigate
sed -i 's/<MenuItem onClick={handleClose}>Profile<\/MenuItem>/<MenuItem onClick={() => { handleClose(); router.push("\/profile"); }}>Profile<\/MenuItem>/' src/components/layout/Navigation.tsx
sed -i 's/<MenuItem onClick={handleClose}>Settings<\/MenuItem>/<MenuItem onClick={() => { handleClose(); router.push("\/settings"); }}>Settings<\/MenuItem>/' src/components/layout/Navigation.tsx
sed -i 's/<MenuItem onClick={handleClose}>Wallet<\/MenuItem>/<MenuItem onClick={() => { handleClose(); router.push("\/wallet"); }}>Wallet<\/MenuItem>/' src/components/layout/Navigation.tsx
sed -i 's/<MenuItem onClick={handleClose}>Logout<\/MenuItem>/<MenuItem onClick={() => { handleClose(); alert("Logged out!"); }}>Logout<\/MenuItem>/' src/components/layout/Navigation.tsx

echo "✅ Account menu setup complete!"
echo ""
echo "🧪 Test the account menu:"
echo "   1. npm run dev"
echo "   2. Click the account circle (K) in top-right"
echo "   3. Click Profile → should go to /profile"
echo "   4. Click Settings → should go to /settings"
echo "   5. Click Wallet → should go to /wallet"
echo "   6. Click Logout → should show alert"
echo ""
echo "📁 Created pages:"
echo "   - /profile - User profile management"
echo "   - /settings - App preferences"
echo "   - /wallet - Crypto wallet management"


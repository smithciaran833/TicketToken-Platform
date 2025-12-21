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

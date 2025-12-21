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

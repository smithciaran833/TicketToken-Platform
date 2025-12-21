'use client';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  Stack,
  IconButton,
  Divider,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  YouTube,
  LinkedIn,
  Email,
  Phone,
} from '@mui/icons-material';

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'grey.900',
        color: 'white',
        pt: 6,
        pb: 3,
        mt: 8,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand */}
          <Grid item xs={12} md={3}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
              🎫 TicketToken
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, opacity: 0.8 }}>
              The future of ticketing. Pay 90% less in fees with blockchain technology.
            </Typography>
            <Stack direction="row" spacing={1}>
              <IconButton sx={{ color: 'white' }}>
                <Facebook />
              </IconButton>
              <IconButton sx={{ color: 'white' }}>
                <Twitter />
              </IconButton>
              <IconButton sx={{ color: 'white' }}>
                <Instagram />
              </IconButton>
              <IconButton sx={{ color: 'white' }}>
                <YouTube />
              </IconButton>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Quick Links
            </Typography>
            <Stack spacing={1}>
              <Link href="/" color="inherit" underline="hover">Browse Events</Link>
              <Link href="/my-tickets" color="inherit" underline="hover">My Tickets</Link>
              <Link href="/marketplace" color="inherit" underline="hover">Marketplace</Link>
              <Link href="/collection" color="inherit" underline="hover">Collection</Link>
            </Stack>
          </Grid>

          {/* Support */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Support
            </Typography>
            <Stack spacing={1}>
              <Link href="/help" color="inherit" underline="hover">Help Center</Link>
              <Link href="/contact" color="inherit" underline="hover">Contact Us</Link>
              <Link href="/refunds" color="inherit" underline="hover">Refunds</Link>
              <Link href="/safety" color="inherit" underline="hover">Safety</Link>
            </Stack>
          </Grid>

          {/* Company */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Company
            </Typography>
            <Stack spacing={1}>
              <Link href="/about" color="inherit" underline="hover">About Us</Link>
              <Link href="/careers" color="inherit" underline="hover">Careers</Link>
              <Link href="/press" color="inherit" underline="hover">Press</Link>
              <Link href="/investors" color="inherit" underline="hover">Investors</Link>
            </Stack>
          </Grid>

          {/* Legal */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Legal & Privacy
            </Typography>
            <Stack spacing={1}>
              <Link href="/terms" color="inherit" underline="hover">Terms of Service</Link>
              <Link href="/privacy" color="inherit" underline="hover">Privacy Policy</Link>
              <Link href="/cookies" color="inherit" underline="hover">Cookie Policy</Link>
              <Link href="/accessibility" color="inherit" underline="hover">Accessibility</Link>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'grey.700' }} />

        {/* Bottom section */}
        <Grid container justifyContent="space-between" alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              © 2025 TicketToken, Inc. All rights reserved.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={3} justifyContent={{ xs: 'flex-start', md: 'flex-end' }}>
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                Built on Solana
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                Powered by Web3
              </Typography>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

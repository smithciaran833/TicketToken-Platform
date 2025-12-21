'use client';
import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
  Avatar,
  Badge,
  InputBase,
  alpha,
} from '@mui/material';
import {
  Menu as MenuIcon,
  AccountCircle,
  ShoppingCart,
  FavoriteBorder,
  Notifications,
  Search as SearchIcon,
} from '@mui/icons-material';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';
import { useFavoritesStore } from "@/store/favorites-store";

export function Navigation() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [profileAnchor, setProfileAnchor] = useState<null | HTMLElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const router = useRouter();

  // Get cart item count
  const { getCartItemCount } = useCartStore();
  const cartItemCount = getCartItemCount();
  const { getFavoriteCount } = useFavoritesStore();
  const favoriteCount = getFavoriteCount();

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfile = (event: React.MouseEvent<HTMLElement>) => {
    setProfileAnchor(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setProfileAnchor(null);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleCartClick = () => {
    if (cartItemCount > 0) {
      router.push('/checkout');
    }
  };

  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'background.paper', color: 'text.primary' }}>
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography
            variant="h5"
            component={Link}
            href="/"
            sx={{
              textDecoration: 'none',
              color: 'inherit',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            🎫 TicketToken
          </Typography>
        </Box>

        {/* Desktop Navigation */}
        {!isMobile ? (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              color="inherit"
              component={Link}
              href="/"
              sx={{
                borderRadius: 3,
                px: 3,
                '&:hover': {
                  backgroundColor: 'rgba(99, 102, 241, 0.1)',
                }
              }}
            >
              Discover
            </Button>
            <Button
              color="inherit"
              component={Link}
              href="/my-tickets"
              sx={{
                borderRadius: 3,
                px: 3,
                '&:hover': {
                  backgroundColor: 'rgba(99, 102, 241, 0.1)',
                }
              }}
            >
              My Tickets
            </Button>
            <Button
              color="inherit"
              component={Link}
              href="/marketplace"
              sx={{
                borderRadius: 3,
                px: 3,
                '&:hover': {
                  backgroundColor: 'rgba(99, 102, 241, 0.1)',
                }
              }}
            >
              Marketplace
            </Button>
            <Button
              color="inherit"
              component={Link}
              href="/social"
              sx={{
                borderRadius: 3,
                px: 3,
                '&:hover': {
                  backgroundColor: 'rgba(99, 102, 241, 0.1)',
                }
              }}
            >
              Social
            </Button>
          </Box>
        ) : (
          <IconButton
            color="inherit"
            onClick={handleMenu}
            sx={{
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
              }
            }}
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* Search Bar (Desktop only) */}
        {!isMobile && (
          <Box
            component="form"
            onSubmit={handleSearch}
            sx={{
              position: 'relative',
              borderRadius: 3,
              backgroundColor: alpha(theme.palette.grey[500], 0.1),
              '&:hover': {
                backgroundColor: alpha(theme.palette.grey[500], 0.15),
              },
              marginLeft: 0,
              width: '100%',
              maxWidth: 300,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Box
              sx={{
                padding: theme.spacing(0, 2),
                height: '100%',
                position: 'absolute',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SearchIcon />
            </Box>
            <InputBase
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{
                color: 'inherit',
                width: '100%',
                '& .MuiInputBase-input': {
                  padding: theme.spacing(1, 1, 1, 0),
                  paddingLeft: `calc(1em + ${theme.spacing(4)})`,
                  transition: theme.transitions.create('width'),
                  width: '100%',
                },
              }}
            />
          </Box>
        )}

        {/* Right Side Icons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton
            color="inherit"
            sx={{
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
              }
            }}
          >
            <Badge badgeContent={favoriteCount} color="error"><FavoriteBorder /></Badge>
          </IconButton>

          <IconButton
            color="inherit"
            sx={{
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
              }
            }}
          >
            <Badge badgeContent={2} color="error">
              <Notifications />
            </Badge>
          </IconButton>

          {/* Cart Icon with Count */}
          <IconButton
            color="inherit"
            onClick={handleCartClick}
            sx={{
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
              }
            }}
          >
            <Badge badgeContent={cartItemCount} color="primary">
              <ShoppingCart />
            </Badge>
          </IconButton>

          <IconButton
            onClick={handleProfile}
            sx={{
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
              }
            }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              }}
            >
              K
            </Avatar>
          </IconButton>
        </Box>

        {/* Mobile Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          PaperProps={{
            sx: {
              borderRadius: 3,
              mt: 1,
              minWidth: 200,
            }
          }}
        >
          <MenuItem onClick={handleClose} component={Link} href="/">
            Discover
          </MenuItem>
          <MenuItem onClick={handleClose} component={Link} href="/my-tickets">
            My Tickets
          </MenuItem>
          <MenuItem onClick={handleClose} component={Link} href="/marketplace">
            Marketplace
          </MenuItem>
          <MenuItem onClick={handleClose} component={Link} href="/social">
            Social
          </MenuItem>
        </Menu>

        {/* Profile Menu */}
        <Menu
          anchorEl={profileAnchor}
          open={Boolean(profileAnchor)}
          onClose={handleClose}
          PaperProps={{
            sx: {
              borderRadius: 3,
              mt: 1,
              minWidth: 200,
            }
          }}
        >
          <MenuItem onClick={() => { handleClose(); router.push("/profile"); }}>Profile</MenuItem>
          <MenuItem onClick={() => { handleClose(); router.push("/settings"); }}>Settings</MenuItem>
          <MenuItem onClick={() => { handleClose(); router.push("/wallet"); }}>Wallet</MenuItem>
          <MenuItem onClick={() => { handleClose(); alert("Logged out!"); }}>Logout</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}

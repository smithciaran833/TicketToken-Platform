'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Divider,
  Stack,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  TextField,
  Chip,
  Alert,
  CircularProgress,
  Collapse,
} from '@mui/material';
import {
  ArrowBack,
  CreditCard,
  AccountBalanceWallet,
  Lock,
  CheckCircle,
  Email,
  Phone,
  Person,
  Edit,
  Delete,
} from '@mui/icons-material';
import { useCartStore } from '@/store/cart-store';
import { useAuthStore } from '@/store/auth-store';

const steps = ['Review Order', 'Payment Method', 'Confirmation'];

interface CheckoutFormData {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  paymentMethod: 'card' | 'crypto';
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  walletAddress: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getCartTotal, getCartItemCount, updateQuantity, removeFromCart, clearCart } = useCartStore();
  const { user } = useAuthStore();
  
  const [activeStep, setActiveStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState<CheckoutFormData>({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    phone: '',
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    walletAddress: user?.walletAddress || '',
  });

  const cartTotal = getCartTotal();
  const cartItemCount = getCartItemCount();
  const serviceFee = Math.round(cartTotal * 0.03); // 3% service fee
  const processingFee = 2.99;
  const finalTotal = cartTotal + serviceFee + processingFee;

  useEffect(() => {
    if (cartItemCount === 0) {
      router.push('/');
    }
  }, [cartItemCount, router]);

  const handleNext = () => {
    if (activeStep === 0) {
      // Validate contact info
      if (!formData.email || !formData.firstName || !formData.lastName) {
        alert('Please fill in all required fields');
        return;
      }
    }
    
    if (activeStep === 1) {
      // Process payment
      handlePayment();
      return;
    }
    
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Move to confirmation step
      setActiveStep(2);
      
      // Clear cart after successful payment
      setTimeout(() => {
        clearCart();
      }, 5000);
      
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleInputChange = (field: keyof CheckoutFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (cartItemCount === 0) {
    return null; // Will redirect in useEffect
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => router.back()}
          sx={{ mb: 2 }}
        >
          Back to Event
        </Button>
        
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Checkout
        </Typography>
        
        <Stepper activeStep={activeStep} sx={{ mt: 3 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      <Grid container spacing={4}>
        {/* Main Content */}
        <Grid item xs={12} lg={8}>
          {/* Step 0: Review Order */}
          {activeStep === 0 && (
            <Stack spacing={3}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Order Summary
                </Typography>
                
                <Stack spacing={2}>
                  {items.map((item) => (
                    <Box key={`${item.eventId}-${item.tierId}`}>
                      <Grid container spacing={2} alignItems="center">
                        <Grid item xs={12} sm={2}>
                          <Box
                            component="img"
                            src={item.eventImage}
                            alt={item.eventTitle}
                            sx={{
                              width: '100%',
                              height: 60,
                              objectFit: 'cover',
                              borderRadius: 1,
                            }}
                          />
                        </Grid>
                        
                        <Grid item xs={12} sm={6}>
                          <Typography variant="subtitle1" fontWeight={600}>
                            {item.eventTitle}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {item.tierName}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {item.eventVenue} • {item.eventDate}
                          </Typography>
                        </Grid>
                        
                        <Grid item xs={12} sm={2}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Button
                              size="small"
                              onClick={() => updateQuantity(item.tierId, item.eventId, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                            >
                              -
                            </Button>
                            <Typography>{item.quantity}</Typography>
                            <Button
                              size="small"
                              onClick={() => updateQuantity(item.tierId, item.eventId, item.quantity + 1)}
                              disabled={item.quantity >= 10}
                            >
                              +
                            </Button>
                          </Box>
                        </Grid>
                        
                        <Grid item xs={12} sm={2}>
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Typography variant="subtitle1" fontWeight={600}>
                              ${(item.price * item.quantity).toLocaleString()}
                            </Typography>
                            <Button
                              size="small"
                              color="error"
                              onClick={() => removeFromCart(item.tierId, item.eventId)}
                            >
                              <Delete />
                            </Button>
                          </Box>
                        </Grid>
                      </Grid>
                      
                      <Divider sx={{ mt: 2 }} />
                    </Box>
                  ))}
                </Stack>
              </Paper>

              {/* Contact Information */}
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Contact Information
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      InputProps={{
                        startAdornment: <Email sx={{ mr: 1, color: 'text.secondary' }} />,
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="First Name"
                      required
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      InputProps={{
                        startAdornment: <Person sx={{ mr: 1, color: 'text.secondary' }} />,
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Last Name"
                      required
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      InputProps={{
                        startAdornment: <Phone sx={{ mr: 1, color: 'text.secondary' }} />,
                      }}
                    />
                  </Grid>
                </Grid>
              </Paper>
            </Stack>
          )}

          {/* Step 1: Payment Method */}
          {activeStep === 1 && (
            <Stack spacing={3}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Payment Method
                </Typography>
                
                <FormControl component="fieldset">
                  <RadioGroup
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value as 'card' | 'crypto')}
                  >
                    <FormControlLabel
                      value="card"
                      control={<Radio />}
                      label={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CreditCard />
                          <Typography>Credit/Debit Card</Typography>
                          <Chip label="Recommended" size="small" color="primary" />
                        </Box>
                      }
                    />
                    <FormControlLabel
                      value="crypto"
                      control={<Radio />}
                      label={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <AccountBalanceWallet />
                          <Typography>Solana Wallet (SOL/USDC)</Typography>
                          <Chip label="3% Discount" size="small" color="success" />
                        </Box>
                      }
                    />
                  </RadioGroup>
                </FormControl>

                {/* Card Payment Form */}
                <Collapse in={formData.paymentMethod === 'card'}>
                  <Box sx={{ mt: 3 }}>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Card Number"
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                        />
                      </Grid>
                      
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Expiry Date"
                          placeholder="MM/YY"
                          value={formData.expiryDate}
                          onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                        />
                      </Grid>
                      
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="CVV"
                          placeholder="123"
                          value={formData.cvv}
                          onChange={(e) => handleInputChange('cvv', e.target.value)}
                        />
                      </Grid>
                    </Grid>
                  </Box>
                </Collapse>

                {/* Crypto Payment */}
                <Collapse in={formData.paymentMethod === 'crypto'}>
                  <Box sx={{ mt: 3 }}>
                    <Alert severity="info" sx={{ mb: 2 }}>
                      Connect your Solana wallet to pay with SOL or USDC and receive a 3% discount!
                    </Alert>
                    
                    <Button
                      variant="outlined"
                      fullWidth
                      size="large"
                      startIcon={<AccountBalanceWallet />}
                      sx={{ py: 2 }}
                    >
                      Connect Solana Wallet
                    </Button>
                  </Box>
                </Collapse>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 3 }}>
                  <Lock fontSize="small" color="success" />
                  <Typography variant="body2" color="text.secondary">
                    Your payment information is secured with 256-bit SSL encryption
                  </Typography>
                </Box>
              </Paper>
            </Stack>
          )}

          {/* Step 2: Confirmation */}
          {activeStep === 2 && (
            <Paper sx={{ p: 4, textAlign: 'center' }}>
              <CheckCircle sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
              
              <Typography variant="h4" fontWeight={600} gutterBottom>
                Payment Successful!
              </Typography>
              
              <Typography variant="body1" color="text.secondary" paragraph>
                Your tickets have been purchased successfully. You will receive a confirmation email 
                with your tickets and QR codes shortly.
              </Typography>

              <Alert severity="success" sx={{ mb: 3 }}>
                <Typography variant="subtitle2" fontWeight={600}>
                  Order #{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </Typography>
                <Typography variant="body2">
                  Confirmation sent to {formData.email}
                </Typography>
              </Alert>

              <Stack direction="row" spacing={2} justifyContent="center">
                <Button
                  variant="contained"
                  onClick={() => router.push('/my-tickets')}
                  size="large"
                >
                  View My Tickets
                </Button>
                
                <Button
                  variant="outlined"
                  onClick={() => router.push('/')}
                  size="large"
                >
                  Browse More Events
                </Button>
              </Stack>
            </Paper>
          )}

          {/* Navigation Buttons */}
          {activeStep < 2 && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                onClick={handleBack}
                disabled={activeStep === 0}
                size="large"
              >
                Back
              </Button>
              
              <Button
                variant="contained"
                onClick={handleNext}
                disabled={isProcessing}
                size="large"
                sx={{ minWidth: 120 }}
              >
                {isProcessing ? (
                  <CircularProgress size={24} color="inherit" />
                ) : activeStep === 1 ? (
                  'Complete Payment'
                ) : (
                  'Continue'
                )}
              </Button>
            </Box>
          )}
        </Grid>

        {/* Order Summary Sidebar */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ position: 'sticky', top: 20 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Order Summary
              </Typography>
              
              <Stack spacing={2}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">
                    Tickets ({cartItemCount})
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    ${cartTotal.toLocaleString()}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    Service Fee
                  </Typography>
                  <Typography variant="body2">
                    ${serviceFee.toLocaleString()}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    Processing Fee
                  </Typography>
                  <Typography variant="body2">
                    ${processingFee}
                  </Typography>
                </Box>

                {formData.paymentMethod === 'crypto' && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="success.main">
                      Crypto Discount (3%)
                    </Typography>
                    <Typography variant="body2" color="success.main">
                      -${Math.round(finalTotal * 0.03)}
                    </Typography>
                  </Box>
                )}
                
                <Divider />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6" fontWeight={600}>
                    Total
                  </Typography>
                  <Typography variant="h6" fontWeight={600}>
                    ${formData.paymentMethod === 'crypto' 
                      ? Math.round(finalTotal * 0.97).toLocaleString()
                      : finalTotal.toLocaleString()
                    }
                  </Typography>
                </Box>

                <Alert severity="info" sx={{ mt: 2 }}>
                  <Typography variant="caption">
                    By completing this purchase, you agree to our Terms of Service and Privacy Policy.
                  </Typography>
                </Alert>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}

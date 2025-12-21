export const CATEGORIES = [
  'Electronic',
  'Hip-Hop',
  'Pop',
  'Rock',
  'Latin',
  'Jazz',
  'Classical',
  'Country',
  'R&B',
  'Alternative',
] as const;

export const PRICE_RANGES = [
  { label: 'Under $50', min: 0, max: 50 },
  { label: '$50 - $100', min: 50, max: 100 },
  { label: '$100 - $200', min: 100, max: 200 },
  { label: '$200 - $500', min: 200, max: 500 },
  { label: 'Over $500', min: 500, max: Infinity },
] as const;

export const LOCATIONS = [
  'Miami, FL',
  'Miami Beach, FL',
  'Miami Gardens, FL',
  'Homestead, FL',
  'Fort Lauderdale, FL',
  'Orlando, FL',
  'Tampa, FL',
  'Jacksonville, FL',
] as const;

export const SOLANA_NETWORK = process.env.NEXT_PUBLIC_SOLANA_NETWORK || 'devnet';
export const SOLANA_RPC_URL = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || 'https://api.devnet.solana.com';

export const FEES = {
  SERVICE_FEE_PERCENTAGE: 0.03, // 3%
  PROCESSING_FEE: 2.99,
  CRYPTO_DISCOUNT_PERCENTAGE: 0.03, // 3% discount for crypto
} as const;

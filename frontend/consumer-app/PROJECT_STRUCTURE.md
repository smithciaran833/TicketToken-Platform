# TicketToken Consumer App Structure

## 📁 Directory Structure

```
src/
├── app/                    # Next.js App Router
│   ├── checkout/          # Checkout page
│   ├── events/[id]/       # Event details pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── features/          # Feature-specific components
│   │   └── events/        # Event-related components
│   └── layout/            # Layout components
├── constants/             # App constants
├── hooks/                 # Custom React hooks
├── lib/                   # Utility libraries
├── store/                 # Zustand stores
├── types/                 # TypeScript type definitions
└── utils/                 # Utility functions
```

## 🏪 State Management (Zustand Stores)

- **auth-store.ts** - User authentication and wallet state
- **cart-store.ts** - Shopping cart with persistence
- **events-store.ts** - Events data and filtering
- **event-data-store.ts** - Individual event details and ticket tiers

## 🎯 Key Features Implemented

### ✅ Event Discovery
- Event listing with filtering
- Search functionality
- Category and price filtering
- Event cards with social proof

### ✅ Event Details
- Comprehensive event information
- Multiple ticket tiers
- Quantity selection
- Add to cart functionality
- Social proof and statistics

### ✅ Shopping Cart
- Persistent cart state
- Quantity management
- Price calculations
- Cross-page cart persistence

### ✅ Checkout Process
- Multi-step checkout flow
- Contact information collection
- Payment method selection (Card/Crypto)
- Order confirmation

## 🚀 Next Steps

1. **Wallet Integration** - Connect Solana wallet adapters
2. **Payment Processing** - Integrate Stripe and Solana payments
3. **API Integration** - Connect to backend services
4. **User Authentication** - Implement login/signup
5. **Ticket Management** - My tickets page
6. **NFT Features** - Post-event collectibles

## 🔧 Development Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run lint       # Run ESLint
npm run type-check # TypeScript type checking
```

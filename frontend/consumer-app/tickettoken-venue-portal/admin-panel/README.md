# TicketToken Admin Portal

A comprehensive blockchain-powered ticketing platform administration dashboard built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Administration
- **Real-time Dashboard** - Mission control style monitoring
- **User Management** - Comprehensive user administration  
- **Venue Management** - Partner venue oversight
- **Event Management** - Event lifecycle management
- **Financial Oversight** - Revenue tracking and analytics
- **Security Center** - Threat monitoring and compliance
- **Support Center** - Customer support ticket management

### Technical Features
- **Blockchain Integration** - Solana-based smart contracts
- **Real-time Updates** - Live data streaming
- **Advanced Analytics** - Comprehensive reporting
- **Mobile Responsive** - Works on all devices
- **Dark/Light Mode** - Theme switching support
- **Role-based Access** - Granular permissions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Context + Hooks
- **Authentication**: Custom JWT implementation
- **Database**: PostgreSQL (via API)
- **Blockchain**: Solana

## 📁 Project Structure

```
src/
├── app/                    # Next.js 14 App Router pages
│   ├── dashboard/         # Main dashboard
│   ├── users/            # User management
│   ├── venues/           # Venue administration
│   ├── analytics/        # Analytics & reporting
│   ├── financial/        # Financial oversight
│   ├── security/         # Security center
│   ├── settings/         # Platform settings
│   └── support/          # Support center
├── components/            # Reusable components
│   ├── layout/           # Layout components
│   └── ui/               # UI components
├── contexts/             # React contexts
├── hooks/                # Custom hooks
├── lib/                  # Utilities and API clients
└── types/                # TypeScript definitions
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm/yarn/pnpm
- TicketToken backend API running

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd admin-panel
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Default Login Credentials
- **Email**: admin@tickettoken.io
- **Password**: admin2024

## 🔧 Configuration

### Environment Variables

Key environment variables you need to configure:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# Authentication  
NEXTAUTH_SECRET=your-jwt-secret

# Blockchain
NEXT_PUBLIC_SOLANA_NETWORK=devnet
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com

# External Services
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### API Integration

The admin portal connects to the TicketToken backend API. Ensure your API is running and accessible at the configured URL.

**API Endpoints Used:**
- `/api/auth/*` - Authentication
- `/api/admin/dashboard/*` - Dashboard data
- `/api/admin/users/*` - User management
- `/api/admin/venues/*` - Venue management
- `/api/admin/analytics/*` - Analytics data
- `/api/admin/financial/*` - Financial data
- `/api/admin/security/*` - Security events
- `/api/admin/support/*` - Support tickets

## 📊 Features Overview

### Dashboard
- Real-time platform metrics
- Critical alerts monitoring  
- System status overview
- Live activity stream
- Performance KPIs

### User Management
- User search and filtering
- Account status management
- Role and permission assignment
- Activity monitoring
- Bulk operations

### Venue Management  
- Venue onboarding approval
- Partner venue oversight
- Performance analytics
- Revenue tracking
- Communication tools

### Analytics
- Revenue analytics
- User growth metrics
- Event performance
- Geographic insights
- Custom reporting

### Financial Management
- Transaction monitoring
- Revenue reconciliation
- Payout management
- Refund processing
- Financial reporting

### Security Center
- Threat detection
- Audit logging
- Compliance monitoring
- Access control
- Incident response

### Support Center
- Ticket management
- Response tracking
- Customer communication
- Knowledge base
- Performance metrics

## 🎨 Customization

### Styling
The application uses Tailwind CSS for styling. Customize the theme in:
- `tailwind.config.js` - Tailwind configuration
- `src/app/globals.css` - Global styles
- `src/app/theme-override.css` - Theme overrides

### Components
All components are built with TypeScript and follow consistent patterns:
- Props interfaces defined in component files
- Responsive design by default
- Accessibility features included
- Consistent spacing and typography

### Adding New Features
1. Create new pages in `src/app/`
2. Add API endpoints in `src/lib/api.ts`
3. Define types in `src/types/index.ts`
4. Create reusable components in `src/components/`
5. Add navigation links in sidebar component

## 🔐 Security Features

- JWT-based authentication
- Role-based access control
- Session management
- API request validation
- XSS protection
- CSRF protection
- Secure headers

## 📱 Mobile Support

The admin portal is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Progressive Web App (PWA) ready

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Docker Deployment
```bash
docker build -t tickettoken-admin .
docker run -p 3000:3000 tickettoken-admin
```

### Vercel Deployment
```bash
vercel deploy
```

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 📈 Performance

- **Lighthouse Score**: 95+
- **First Contentful Paint**: <1.5s
- **Time to Interactive**: <3s
- **Bundle Size**: Optimized chunks
- **Image Optimization**: Next.js built-in
- **Code Splitting**: Automatic

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is proprietary to TicketToken, Inc.

## 🆘 Support

For technical support or questions:
- Email: dev@tickettoken.io
- Documentation: [docs.tickettoken.io](https://docs.tickettoken.io)
- Issues: GitHub Issues

## 🔄 Changelog

### Version 1.0.0 (Current)
- Initial admin portal release
- Complete dashboard implementation
- User and venue management
- Analytics and financial oversight
- Security and support centers
- Responsive design
- TypeScript integration

---

**Built with ❤️ by the TicketToken Team**

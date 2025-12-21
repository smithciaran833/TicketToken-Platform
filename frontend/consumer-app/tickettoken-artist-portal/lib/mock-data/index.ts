import { Artist, RevenueMetrics, Event, FanProfile, Campaign } from '../types';

export const mockArtist: Artist = {
  id: '1',
  name: 'DJ Synthwave',
  email: 'dj@synthwave.com',
  avatar: '/images/artist-avatar.jpg',
  verified: true,
  joinedDate: '2024-01-15',
  socialLinks: {
    spotify: 'https://spotify.com/djsynthwave',
    instagram: '@djsynthwave',
    twitter: '@djsynthwave'
  }
};

export const mockRevenueMetrics: RevenueMetrics = {
  totalEarnings: {
    allTime: 485000,
    thisMonth: 45200,
    thisYear: 312000,
    currency: 'USD'
  },
  primarySales: {
    gross: 420000,
    net: 395000,
    platformFee: 12600
  },
  resaleRoyalties: {
    total: 65000,
    percentage: 15,
    transactionCount: 2847
  },
  pendingPayouts: {
    amount: 18500,
    nextPayoutDate: '2025-01-15',
    holdingPeriod: 7
  }
};

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Neon Nights Miami',
    description: 'An electrifying night of synthwave and electronic beats',
    artist: 'DJ Synthwave',
    date: '2025-02-15T20:00:00Z',
    venue: {
      name: 'LIV Nightclub',
      location: 'Miami Beach, FL',
      capacity: 2000
    },
    ticketTiers: [
      {
        id: '1',
        name: 'General Admission',
        description: 'Access to main floor',
        price: 75,
        quantity: 1200,
        sold: 890,
        perks: ['Entry', 'Dance Floor Access'],
        color: '#3B82F6'
      },
      {
        id: '2',
        name: 'VIP Experience',
        description: 'Premium access with perks',
        price: 150,
        quantity: 400,
        sold: 320,
        perks: ['VIP Area', 'Premium Bar', 'Meet & Greet'],
        color: '#F59E0B'
      },
      {
        id: '3',
        name: 'Ultra VIP',
        description: 'Ultimate experience package',
        price: 300,
        quantity: 100,
        sold: 85,
        perks: ['Private Booth', 'Bottle Service', 'Backstage Access', 'Signed Merchandise'],
        color: '#8B5CF6'
      }
    ],
    status: 'live',
    salesMetrics: {
      totalSold: 1295,
      totalRevenue: 156750,
      salesVelocity: 23.5,
      selloutPrediction: '3 days'
    }
  },
  {
    id: '2',
    title: 'Sunset Sessions',
    description: 'Outdoor summer vibes',
    artist: 'DJ Synthwave',
    date: '2025-03-22T18:00:00Z',
    venue: {
      name: 'Bayfront Park',
      location: 'Miami, FL',
      capacity: 5000
    },
    ticketTiers: [
      {
        id: '4',
        name: 'Lawn Pass',
        description: 'General lawn access',
        price: 50,
        quantity: 3500,
        sold: 0,
        perks: ['Lawn Access', 'Food Vendors'],
        color: '#10B981'
      },
      {
        id: '5',
        name: 'Premium View',
        description: 'Elevated viewing area',
        price: 120,
        quantity: 800,
        sold: 0,
        perks: ['Premium Viewing', 'Fast Track Entry', 'Premium Restrooms'],
        color: '#F59E0B'
      }
    ],
    status: 'published',
    salesMetrics: {
      totalSold: 0,
      totalRevenue: 0,
      salesVelocity: 0,
      selloutPrediction: 'On track'
    }
  }
];

export const mockFans: FanProfile[] = [
  {
    id: '1',
    email: 'sarah@example.com',
    demographics: {
      age: 26,
      gender: 'female',
      location: {
        city: 'Miami',
        state: 'FL',
        country: 'USA'
      }
    },
    behaviorMetrics: {
      totalEventsAttended: 8,
      totalSpent: 1200,
      averageTicketPrice: 150,
      lastEventDate: '2024-12-15',
      fanSince: '2023-03-10'
    },
    engagementScore: 85,
    lifetimeValue: 1800,
    churnRisk: 'low'
  },
  {
    id: '2',
    email: 'mike@example.com',
    demographics: {
      age: 32,
      gender: 'male',
      location: {
        city: 'Orlando',
        state: 'FL',
        country: 'USA'
      }
    },
    behaviorMetrics: {
      totalEventsAttended: 3,
      totalSpent: 450,
      averageTicketPrice: 150,
      lastEventDate: '2024-06-20',
      fanSince: '2024-01-15'
    },
    engagementScore: 45,
    lifetimeValue: 900,
    churnRisk: 'medium'
  }
];

export const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Neon Nights Launch',
    type: 'social',
    status: 'active',
    metrics: {
      reach: 125000,
      engagement: 8500,
      conversions: 450,
      roi: 3.2
    },
    startDate: '2025-01-10',
    endDate: '2025-02-15'
  },
  {
    id: '2',
    name: 'VIP Presale Email',
    type: 'email',
    status: 'completed',
    metrics: {
      reach: 15000,
      engagement: 3200,
      conversions: 180,
      roi: 5.8
    },
    startDate: '2025-01-05',
    endDate: '2025-01-07'
  }
];

// Time series data for charts
export const mockRevenueTimeline = [
  { date: '2024-07', revenue: 28000, events: 3 },
  { date: '2024-08', revenue: 35000, events: 4 },
  { date: '2024-09', revenue: 42000, events: 5 },
  { date: '2024-10', revenue: 38000, events: 4 },
  { date: '2024-11', revenue: 48000, events: 6 },
  { date: '2024-12', revenue: 55000, events: 7 },
  { date: '2025-01', revenue: 45200, events: 5 }
];

export const mockGeographicData = [
  { city: 'Miami', state: 'FL', fans: 2840, revenue: 145000 },
  { city: 'Orlando', state: 'FL', fans: 1250, revenue: 68000 },
  { city: 'Tampa', state: 'FL', fans: 890, revenue: 42000 },
  { city: 'Jacksonville', state: 'FL', fans: 650, revenue: 28000 },
  { city: 'Atlanta', state: 'GA', fans: 580, revenue: 35000 }
];

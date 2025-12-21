import { ArtistEvent, EventInvitation, VenueRequest } from '../types/artist-events';

export const mockArtistEvents: ArtistEvent[] = [
  {
    id: '1',
    title: 'Neon Nights Miami',
    description: 'An electrifying night of synthwave and electronic beats',
    artist: 'DJ Synthwave',
    date: '2025-02-15T20:00:00Z',
    venue: {
      id: 'liv-1',
      name: 'LIV Nightclub',
      location: 'Miami Beach, FL',
      capacity: 2000,
      contactEmail: 'bookings@livnightclub.com',
      contactPhone: '+1 (305) 674-4680'
    },
    ticketTiers: [
      {
        id: '1',
        name: 'General Admission',
        price: 75,
        quantity: 1200,
        sold: 890,
        color: '#3B82F6',
        perks: ['Entry', 'Dance Floor Access']
      },
      {
        id: '2',
        name: 'VIP Experience',
        price: 150,
        quantity: 400,
        sold: 320,
        color: '#F59E0B',
        perks: ['VIP Area', 'Premium Bar', 'Meet & Greet']
      },
      {
        id: '3',
        name: 'Ultra VIP',
        price: 300,
        quantity: 100,
        sold: 85,
        color: '#8B5CF6',
        perks: ['Private Booth', 'Bottle Service', 'Backstage Access']
      }
    ],
    status: 'live',
    artistShare: 70, // Artist gets 70% of revenue
    
    artistPromotion: {
      customDescription: 'Join me for an unforgettable night of synthwave magic!',
      socialMediaAssets: ['/promo/neon-nights-1.jpg', '/promo/neon-nights-2.jpg'],
      exclusiveContent: [
        {
          id: 'content-1',
          type: 'video',
          title: 'Behind the Scenes: Studio Session',
          description: 'Exclusive look at my latest track creation',
          releaseDate: '2025-01-10',
          accessTiers: ['2', '3'], // VIP and Ultra VIP only
          engagementStats: { views: 1200, likes: 340, shares: 89 }
        }
      ],
      fanPerks: ['Early entry for VIP', 'Signed poster for Ultra VIP']
    },
    
    venueSettings: {
      pricing: [], // Set by venue
      capacity: 2000,
      ageRestriction: '21+',
      doors: '19:00',
      soundcheck: '17:00'
    },
    
    salesMetrics: {
      totalSold: 1295,
      totalRevenue: 156750,
      artistRevenue: 109725, // 70% of total
      salesVelocity: 23.5,
      selloutPrediction: '3 days'
    },
    
    fanEngagement: {
      socialShares: 450,
      contentViews: 2800,
      presaleSignups: 150,
      artistTrafficShare: 65 // 65% of ticket sales came from artist promotion
    }
  },
  {
    id: '2',
    title: 'Sunset Sessions',
    description: 'Outdoor summer vibes',
    artist: 'DJ Synthwave',
    date: '2025-03-22T18:00:00Z',
    venue: {
      id: 'bayfront-1',
      name: 'Bayfront Park',
      location: 'Miami, FL',
      capacity: 5000,
      contactEmail: 'events@bayfront.com',
      contactPhone: '+1 (305) 358-7550'
    },
    ticketTiers: [
      {
        id: '4',
        name: 'Lawn Pass',
        price: 50,
        quantity: 3500,
        sold: 450,
        color: '#10B981',
        perks: ['Lawn Access', 'Food Vendors']
      },
      {
        id: '5',
        name: 'Premium View',
        price: 120,
        quantity: 800,
        sold: 120,
        color: '#F59E0B',
        perks: ['Premium Viewing', 'Fast Track Entry']
      }
    ],
    status: 'promoting',
    artistShare: 60,
    
    artistPromotion: {
      customDescription: 'Catch the sunset with epic beats!',
      socialMediaAssets: ['/promo/sunset-1.jpg'],
      exclusiveContent: [],
      fanPerks: ['Sunset photo opportunity']
    },
    
    venueSettings: {
      pricing: [],
      capacity: 5000,
      ageRestriction: 'all_ages',
      doors: '17:00'
    },
    
    salesMetrics: {
      totalSold: 570,
      totalRevenue: 71400,
      artistRevenue: 42840,
      salesVelocity: 12.3,
      selloutPrediction: 'On track'
    },
    
    fanEngagement: {
      socialShares: 180,
      contentViews: 950,
      presaleSignups: 89,
      artistTrafficShare: 72
    }
  }
];

export const mockEventInvitations: EventInvitation[] = [
  {
    id: '1',
    venueId: 'space-miami',
    venueName: 'SPACE Miami',
    proposedDate: '2025-04-18T22:00:00Z',
    proposedFee: 15000,
    revenueShare: 65,
    message: 'We would love to have you headline our anniversary celebration!',
    status: 'pending',
    sentDate: '2025-01-08',
    expiresDate: '2025-01-22'
  },
  {
    id: '2',
    venueId: 'story-miami',
    venueName: 'Story Miami',
    proposedDate: '2025-05-25T21:00:00Z',
    proposedFee: 20000,
    revenueShare: 70,
    message: 'Memorial Day weekend - prime slot available',
    status: 'pending',
    sentDate: '2025-01-10',
    expiresDate: '2025-01-24'
  }
];

export const mockVenueRequests: VenueRequest[] = [
  {
    id: '1',
    venueId: 'e11even',
    venueName: 'E11EVEN Miami',
    requestedDates: ['2025-06-15', '2025-06-22', '2025-06-29'],
    message: 'Looking to do a monthly residency. Flexible on dates.',
    artistFee: 12000,
    status: 'pending',
    submittedDate: '2025-01-05'
  }
];

// Updated revenue data to reflect venue splits
export const mockArtistRevenueMetrics = {
  totalEarnings: {
    allTime: 340000, // Artist's share only
    thisMonth: 31500,
    thisYear: 218000,
    currency: 'USD' as const
  },
  primarySales: {
    gross: 485000, // Total sales across all events
    artistShare: 310000, // Artist's cut
    venueShare: 175000 // Venue's cut
  },
  resaleRoyalties: {
    total: 30000, // Artist gets royalties
    percentage: 15,
    transactionCount: 1847
  },
  pendingPayouts: {
    amount: 12400,
    nextPayoutDate: '2025-01-15',
    holdingPeriod: 3 // Faster for artists
  },
  upcomingPayouts: [
    {
      eventId: '1',
      eventName: 'Neon Nights Miami',
      amount: 8500,
      payoutDate: '2025-02-17' // 2 days after event
    }
  ]
};

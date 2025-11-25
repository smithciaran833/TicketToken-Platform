import { 
  RevenueStream, 
  EventRevenue, 
  RevenueForecasting, 
  PayoutSchedule,
  RevenueComparison,
  MarketingROI,
  FinancialReport,
  TaxDocument
} from '../types/revenue-analytics';

export const mockRevenueStreams: RevenueStream[] = [
  {
    id: 'primary_sales',
    source: 'primary_sales',
    name: 'Primary Ticket Sales',
    description: 'Revenue share from initial ticket sales',
    amount: 310000,
    percentage: 68.5,
    trend: 'increasing',
    monthlyGrowth: 12.3,
    yearlyGrowth: 45.7,
    projectedAnnual: 465000
  },
  {
    id: 'resale_royalties',
    source: 'resale_royalties',
    name: 'Resale Royalties',
    description: 'Automatic royalties from secondary market sales',
    amount: 85000,
    percentage: 18.8,
    trend: 'increasing',
    monthlyGrowth: 18.9,
    yearlyGrowth: 67.2,
    projectedAnnual: 142000
  },
  {
    id: 'exclusive_content',
    source: 'exclusive_content',
    name: 'Exclusive Content',
    description: 'Revenue from premium fan content',
    amount: 32000,
    percentage: 7.1,
    trend: 'increasing',
    monthlyGrowth: 25.4,
    yearlyGrowth: 89.3,
    projectedAnnual: 60000
  },
  {
    id: 'meet_greet',
    source: 'meet_greet',
    name: 'Meet & Greet',
    description: 'VIP experiences and personal interactions',
    amount: 18000,
    percentage: 4.0,
    trend: 'stable',
    monthlyGrowth: 3.2,
    yearlyGrowth: 15.8,
    projectedAnnual: 25000
  },
  {
    id: 'merchandise',
    source: 'merchandise',
    name: 'Merchandise',
    description: 'Physical and digital merchandise sales',
    amount: 7200,
    percentage: 1.6,
    trend: 'stable',
    monthlyGrowth: 1.8,
    yearlyGrowth: 8.4,
    projectedAnnual: 9500
  }
];

export const mockEventRevenues: EventRevenue[] = [
  {
    eventId: '1',
    eventName: 'Neon Nights Miami',
    eventDate: '2025-02-15',
    venue: {
      name: 'LIV Nightclub',
      location: 'Miami Beach, FL',
      split: 30 // Venue takes 30%
    },
    ticketSales: {
      gross: 156750,
      artistShare: 109725, // 70%
      venueShare: 47025, // 30%
      platformFee: 4702, // 3% of gross
      net: 152048 // gross - platform fee
    },
    breakdown: [
      {
        tierName: 'General Admission',
        ticketsSold: 890,
        price: 75,
        revenue: 66750,
        percentage: 42.6
      },
      {
        tierName: 'VIP Experience',
        ticketsSold: 320,
        price: 150,
        revenue: 48000,
        percentage: 30.6
      },
      {
        tierName: 'Ultra VIP',
        ticketsSold: 85,
        price: 300,
        revenue: 25500,
        percentage: 16.3
      }
    ],
    additionalRevenue: {
      merchandise: 3200,
      meetGreet: 8500,
      exclusiveContent: 1800
    },
    resaleMetrics: {
      resoldTickets: 127,
      resaleVolume: 23400,
      royaltiesEarned: 3510, // 15% royalty
      averageMarkup: 42 // % above face value
    },
    expenses: {
      travel: 2500,
      accommodation: 1800,
      crew: 4200,
      equipment: 1500,
      marketing: 3200,
      other: 800,
      total: 14000
    },
    netProfit: 112735,
    profitMargin: 71.9,
    roi: 805.3 // % return on expenses
  },
  {
    eventId: '2',
    eventName: 'Sunset Sessions',
    eventDate: '2025-03-22',
    venue: {
      name: 'Bayfront Park',
      location: 'Miami, FL',
      split: 40 // Venue takes 40%
    },
    ticketSales: {
      gross: 71400,
      artistShare: 42840, // 60%
      venueShare: 28560, // 40%
      platformFee: 2142,
      net: 69258
    },
    breakdown: [
      {
        tierName: 'Lawn Pass',
        ticketsSold: 450,
        price: 50,
        revenue: 22500,
        percentage: 31.5
      },
      {
        tierName: 'Premium View',
        ticketsSold: 120,
        price: 120,
        revenue: 14400,
        percentage: 20.2
      }
    ],
    additionalRevenue: {
      merchandise: 1200,
      exclusiveContent: 400
    },
    resaleMetrics: {
      resoldTickets: 45,
      resaleVolume: 6800,
      royaltiesEarned: 1020,
      averageMarkup: 28
    },
    expenses: {
      travel: 800,
      accommodation: 600,
      crew: 2200,
      marketing: 1500,
      other: 400,
      total: 5500
    },
    netProfit: 39360,
    profitMargin: 55.1,
    roi: 715.6
  }
];

export const mockRevenueForecasting: RevenueForecasting = {
  timeframe: 'yearly',
  scenarios: {
    conservative: {
      revenue: 680000,
      confidence: 85,
      assumptions: [
        'Current growth rate maintains',
        'No major venue cancellations',
        'Stable fan engagement',
        'Economic conditions remain stable'
      ]
    },
    likely: {
      revenue: 825000,
      confidence: 70,
      assumptions: [
        '15% growth in ticket prices',
        '3-4 new major venues',
        'Increased fan base by 25%',
        'Successful marketing campaigns'
      ]
    },
    optimistic: {
      revenue: 1200000,
      confidence: 45,
      assumptions: [
        'Viral breakthrough moment',
        'Major festival bookings',
        'Streaming platform partnership',
        'International expansion'
      ]
    }
  },
  growthDrivers: [
    {
      factor: 'Resale Royalty Expansion',
      impact: 35,
      probability: 80,
      description: 'Secondary market volume growing 67% yearly'
    },
    {
      factor: 'Premium Tier Adoption',
      impact: 28,
      probability: 75,
      description: 'More fans choosing VIP experiences'
    },
    {
      factor: 'Geographic Expansion',
      impact: 45,
      probability: 60,
      description: 'New markets in Atlanta, Nashville, Charlotte'
    },
    {
      factor: 'Exclusive Content Platform',
      impact: 22,
      probability: 85,
      description: 'Fan content subscriptions and NFT collectibles'
    }
  ],
  risks: [
    {
      factor: 'Market Saturation',
      impact: -15,
      probability: 30,
      mitigation: 'Diversify into new genres and demographics'
    },
    {
      factor: 'Economic Downturn',
      impact: -25,
      probability: 20,
      mitigation: 'Focus on affordable tier options'
    },
    {
      factor: 'Venue Competition',
      impact: -12,
      probability: 40,
      mitigation: 'Lock in multi-year venue partnerships'
    }
  ],
  recommendations: [
    {
      priority: 'high',
      action: 'Launch exclusive content subscription',
      expectedImpact: 25,
      timeframe: '3 months',
      difficulty: 'medium'
    },
    {
      priority: 'high',
      action: 'Expand to Atlanta market',
      expectedImpact: 35,
      timeframe: '6 months',
      difficulty: 'medium'
    },
    {
      priority: 'medium',
      action: 'Increase VIP tier pricing',
      expectedImpact: 15,
      timeframe: '1 month',
      difficulty: 'easy'
    }
  ]
};

export const mockPayoutSchedule: PayoutSchedule[] = [
  {
    id: 'payout-1',
    eventId: '1',
    eventName: 'Neon Nights Miami',
    amount: 113225,
    currency: 'USD',
    status: 'completed',
    scheduledDate: '2025-02-17',
    actualDate: '2025-02-17',
    method: 'bank_transfer',
    fees: 490,
    netAmount: 112735,
    breakdown: {
      ticketSales: 109725,
      resaleRoyalties: 3510,
      additionalRevenue: 13500,
      deductions: 14000
    },
    taxInfo: {
      taxableAmount: 112735,
      withheld: 0,
      form1099Generated: true
    }
  },
  {
    id: 'payout-2',
    eventId: '2',
    eventName: 'Sunset Sessions',
    amount: 44260,
    currency: 'USD',
    status: 'pending',
    scheduledDate: '2025-03-24',
    method: 'crypto_wallet',
    fees: 150,
    netAmount: 44110,
    breakdown: {
      ticketSales: 42840,
      resaleRoyalties: 1020,
      additionalRevenue: 1600,
      deductions: 5500
    },
    taxInfo: {
      taxableAmount: 44110,
      withheld: 0,
      form1099Generated: false
    }
  }
];

export const mockRevenueComparison: RevenueComparison = {
  period: 'Last 12 Months vs Previous 12 Months',
  metrics: {
    totalRevenue: {
      current: 452300,
      previous: 287400,
      change: 164900,
      changePercent: 57.4
    },
    eventsCount: {
      current: 18,
      previous: 12,
      change: 6
    },
    averageEventRevenue: {
      current: 25128,
      previous: 23950,
      change: 1178,
      changePercent: 4.9
    },
    fanEngagement: {
      current: 76,
      previous: 62,
      change: 14
    },
    profitMargin: {
      current: 68.2,
      previous: 61.5,
      change: 6.7
    }
  },
  topPerformingEvents: [
    {
      eventName: 'Miami Music Week Takeover',
      revenue: 185000,
      profitMargin: 74.2,
      fanCount: 1850
    },
    {
      eventName: 'Ultra After Party',
      revenue: 145000,
      profitMargin: 69.8,
      fanCount: 1200
    },
    {
      eventName: 'New Year\'s Eve Spectacular',
      revenue: 125000,
      profitMargin: 71.5,
      fanCount: 1000
    }
  ],
  insights: [
    'Revenue growth primarily driven by resale royalties (+67%)',
    'VIP tier adoption increased by 43% year-over-year',
    'Miami market showing exceptional loyalty and spending',
    'Social media engagement correlates with 23% higher ticket sales'
  ],
  recommendations: [
    'Increase VIP tier pricing by 15% based on strong demand',
    'Expand exclusive content offerings for superfans',
    'Launch Atlanta and Nashville markets Q2 2025',
    'Develop artist merchandise line for additional revenue'
  ]
};

export const mockMarketingROI: MarketingROI[] = [
  {
    campaignId: 'social-1',
    campaignName: 'Instagram VIP Presale',
    channel: 'social_media',
    spend: 3200,
    attributedRevenue: 48500,
    attributedTickets: 325,
    roi: 1515.6,
    costPerTicket: 9.85,
    conversionRate: 12.8,
    timeframe: {
      start: '2025-01-15',
      end: '2025-02-15',
      duration: 31
    },
    metrics: {
      impressions: 125000,
      clicks: 4200,
      engagement: 8900,
      reach: 89000
    },
    performance: 'excellent'
  },
  {
    campaignId: 'email-1',
    campaignName: 'Fan List Early Access',
    channel: 'email',
    spend: 850,
    attributedRevenue: 28900,
    attributedTickets: 185,
    roi: 3400.0,
    costPerTicket: 4.59,
    conversionRate: 23.4,
    timeframe: {
      start: '2025-01-10',
      end: '2025-01-12',
      duration: 2
    },
    metrics: {
      impressions: 15000,
      clicks: 3510,
      engagement: 3200
    },
    performance: 'excellent'
  },
  {
    campaignId: 'influencer-1',
    campaignName: 'Miami EDM Influencers',
    channel: 'influencer',
    spend: 5000,
    attributedRevenue: 32000,
    attributedTickets: 215,
    roi: 640.0,
    costPerTicket: 23.26,
    conversionRate: 8.9,
    timeframe: {
      start: '2025-01-20',
      end: '2025-02-10',
      duration: 21
    },
    metrics: {
      impressions: 85000,
      clicks: 2400,
      engagement: 5600,
      reach: 68000
    },
    performance: 'good'
  }
];

export const mockFinancialReport: FinancialReport = {
  period: {
    start: '2024-01-01',
    end: '2024-12-31',
    type: 'yearly'
  },
  summary: {
    totalRevenue: 452300,
    totalExpenses: 89500,
    netIncome: 362800,
    profitMargin: 80.2,
    taxLiability: 90700, // 25% estimated
    cashFlow: 272100
  },
  revenueBreakdown: mockRevenueStreams,
  expenseBreakdown: [
    {
      category: 'Travel & Accommodation',
      amount: 28500,
      percentage: 31.8,
      trend: 'increasing'
    },
    {
      category: 'Crew & Staff',
      amount: 24200,
      percentage: 27.0,
      trend: 'stable'
    },
    {
      category: 'Marketing & Promotion',
      amount: 18900,
      percentage: 21.1,
      trend: 'increasing'
    },
    {
      category: 'Equipment & Production',
      amount: 12400,
      percentage: 13.9,
      trend: 'stable'
    },
    {
      category: 'Other',
      amount: 5500,
      percentage: 6.1,
      trend: 'stable'
    }
  ],
  keyMetrics: {
    revenuePerEvent: 25128,
    revenuePerFan: 148,
    fanLifetimeValue: 1850,
    customerAcquisitionCost: 12.50,
    paybackPeriod: 2.3
  },
  yearOverYear: {
    revenueGrowth: 57.4,
    profitGrowth: 62.8,
    eventGrowth: 50.0,
    fanGrowth: 45.2
  },
  goals: [
    {
      name: 'Annual Revenue Target',
      target: 500000,
      actual: 452300,
      progress: 90.5,
      onTrack: true
    },
    {
      name: 'Profit Margin Target',
      target: 75.0,
      actual: 80.2,
      progress: 107.0,
      onTrack: true
    },
    {
      name: 'Events Per Year',
      target: 20,
      actual: 18,
      progress: 90.0,
      onTrack: true
    },
    {
      name: 'New Fan Acquisition',
      target: 2000,
      actual: 1850,
      progress: 92.5,
      onTrack: true
    }
  ]
};

export const mockTaxDocuments: TaxDocument[] = [
  {
    id: 'tax-1',
    type: '1099-MISC',
    year: 2024,
    amount: 362800,
    issuer: 'TicketToken Inc.',
    category: 'Artist Revenue',
    downloadUrl: '/tax-docs/1099-misc-2024.pdf',
    generatedDate: '2025-01-15',
    description: 'Annual artist revenue from ticket sales and royalties'
  },
  {
    id: 'tax-2',
    type: 'Invoice',
    year: 2024,
    amount: 113225,
    issuer: 'LIV Nightclub',
    category: 'Event Revenue',
    downloadUrl: '/tax-docs/liv-feb-2024.pdf',
    generatedDate: '2024-02-17',
    description: 'Neon Nights Miami - Revenue breakdown'
  }
];

// Time series data for charts
export const mockRevenueTimeSeries = [
  { month: '2024-01', revenue: 18500, events: 2, expenses: 4200, profit: 14300 },
  { month: '2024-02', revenue: 28900, events: 3, expenses: 6500, profit: 22400 },
  { month: '2024-03', revenue: 45200, events: 4, expenses: 8900, profit: 36300 },
  { month: '2024-04', revenue: 52800, events: 3, expenses: 7200, profit: 45600 },
  { month: '2024-05', revenue: 38900, events: 2, expenses: 5800, profit: 33100 },
  { month: '2024-06', revenue: 41200, events: 3, expenses: 7100, profit: 34100 },
  { month: '2024-07', revenue: 35600, events: 2, expenses: 6200, profit: 29400 },
  { month: '2024-08', revenue: 48500, events: 4, expenses: 9200, profit: 39300 },
  { month: '2024-09', revenue: 55200, events: 3, expenses: 8100, profit: 47100 },
  { month: '2024-10', revenue: 42800, events: 2, expenses: 6800, profit: 36000 },
  { month: '2024-11', revenue: 51900, events: 3, expenses: 7900, profit: 44000 },
  { month: '2024-12', revenue: 92800, events: 5, expenses: 11600, profit: 81200 }
];

export const mockRevenueBySource = [
  { source: 'Primary Sales', amount: 310000, percentage: 68.5, color: '#8B5CF6' },
  { source: 'Resale Royalties', amount: 85000, percentage: 18.8, color: '#10B981' },
  { source: 'Exclusive Content', amount: 32000, percentage: 7.1, color: '#F59E0B' },
  { source: 'Meet & Greet', amount: 18000, percentage: 4.0, color: '#EF4444' },
  { source: 'Merchandise', amount: 7200, percentage: 1.6, color: '#6B7280' }
];

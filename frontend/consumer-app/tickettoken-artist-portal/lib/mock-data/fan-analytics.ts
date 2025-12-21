import { FanProfile, FanSegment, GeographicInsight, FanEngagementMetrics, TourPlanningInsight } from '../types/fan-analytics';

export const mockFanProfiles: FanProfile[] = [
  {
    id: '1',
    email: 'sarah.johnson@gmail.com',
    firstName: 'Sarah',
    lastName: 'Johnson',
    avatar: '/avatars/sarah.jpg',
    demographics: {
      age: 26,
      gender: 'female',
      location: {
        city: 'Miami',
        state: 'FL',
        country: 'USA',
        coordinates: [25.7617, -80.1918],
        timezone: 'America/New_York'
      }
    },
    behaviorMetrics: {
      totalEventsAttended: 12,
      totalSpent: 2400,
      averageTicketPrice: 200,
      preferredTiers: ['VIP Experience', 'Ultra VIP'],
      attendanceFrequency: 8, // 8 events per year
      lastEventDate: '2024-12-15',
      fanSince: '2022-03-10',
      loyaltyScore: 92
    },
    socialData: {
      spotifyConnected: true,
      instagramConnected: true,
      twitterConnected: false,
      spotifyTopListenerRank: 5, // Top 5%
      socialInfluence: 2800,
      sharesPerEvent: 3.2
    },
    preferences: {
      genres: ['Electronic/EDM', 'House', 'Techno'],
      venues: ['LIV Nightclub', 'Space Miami'],
      eventTypes: ['concert', 'exclusive_show'],
      communicationPrefs: {
        email: true,
        sms: true,
        push: true
      },
      contentInterests: ['behind-the-scenes', 'new-music', 'exclusive-mixes']
    },
    engagementScore: 89,
    lifetimeValue: 3600,
    churnRisk: 'low',
    tags: ['superfan', 'vip-lover', 'social-sharer', 'early-adopter'],
    customAttributes: {
      favoriteTrack: 'Neon Dreams',
      attendedFirstShow: true,
      hasVIPMembership: true
    }
  },
  {
    id: '2',
    email: 'mike.rodriguez@yahoo.com',
    firstName: 'Mike',
    lastName: 'Rodriguez',
    demographics: {
      age: 32,
      gender: 'male',
      location: {
        city: 'Orlando',
        state: 'FL',
        country: 'USA',
        coordinates: [28.5383, -81.3792]
      }
    },
    behaviorMetrics: {
      totalEventsAttended: 5,
      totalSpent: 750,
      averageTicketPrice: 150,
      preferredTiers: ['General Admission', 'VIP Experience'],
      attendanceFrequency: 3,
      lastEventDate: '2024-08-20',
      fanSince: '2023-01-15',
      loyaltyScore: 65
    },
    socialData: {
      spotifyConnected: true,
      instagramConnected: false,
      twitterConnected: true,
      spotifyTopListenerRank: 15,
      socialInfluence: 890,
      sharesPerEvent: 1.8
    },
    preferences: {
      genres: ['Electronic/EDM', 'Progressive'],
      venues: ['Bayfront Park'],
      eventTypes: ['festival', 'concert'],
      communicationPrefs: {
        email: true,
        sms: false,
        push: true
      },
      contentInterests: ['new-music', 'event-announcements']
    },
    engagementScore: 72,
    lifetimeValue: 1200,
    churnRisk: 'medium',
    tags: ['casual-fan', 'price-conscious', 'festival-lover'],
    customAttributes: {
      referredFriends: 2,
      prefersWeekends: true
    }
  },
  {
    id: '3',
    email: 'jessica.kim@hotmail.com',
    firstName: 'Jessica',
    lastName: 'Kim',
    demographics: {
      age: 24,
      gender: 'female',
      location: {
        city: 'Tampa',
        state: 'FL',
        country: 'USA',
        coordinates: [27.9506, -82.4572]
      }
    },
    behaviorMetrics: {
      totalEventsAttended: 3,
      totalSpent: 450,
      averageTicketPrice: 150,
      preferredTiers: ['General Admission'],
      attendanceFrequency: 2,
      lastEventDate: '2024-06-10',
      fanSince: '2024-01-05',
      loyaltyScore: 45
    },
    socialData: {
      spotifyConnected: false,
      instagramConnected: true,
      twitterConnected: false,
      socialInfluence: 1200,
      sharesPerEvent: 2.5
    },
    preferences: {
      genres: ['Electronic/EDM'],
      venues: ['Bayfront Park'],
      eventTypes: ['concert'],
      communicationPrefs: {
        email: false,
        sms: true,
        push: true
      },
      contentInterests: ['event-announcements']
    },
    engagementScore: 58,
    lifetimeValue: 900,
    churnRisk: 'high',
    tags: ['new-fan', 'young-professional', 'at-risk'],
    customAttributes: {
      discoveredVia: 'instagram',
      firstEvent: 'Sunset Sessions'
    }
  }
  // Add more diverse fan profiles...
];

export const mockFanSegments: FanSegment[] = [
  {
    id: 'superfans',
    name: 'Superfans',
    description: 'Top 10% by spending and engagement - your most valuable fans',
    color: '#8B5CF6',
    criteria: {
      totalSpent: { min: 1500 },
      engagementLevel: 'high',
      eventsAttended: { min: 8 }
    },
    fanCount: 342,
    averageSpend: 2800,
    averageEngagement: 91,
    growthRate: 12.5,
    conversionRate: 95,
    marketingRecommendations: [
      'Exclusive pre-sale access',
      'VIP experiences and meet & greets',
      'Limited edition merchandise',
      'Behind-the-scenes content'
    ],
    automatedActions: {
      emailCampaigns: ['VIP_PRESALE', 'EXCLUSIVE_CONTENT'],
      exclusiveOffers: true,
      contentAccess: ['backstage', 'studio-sessions', 'unreleased-tracks']
    }
  },
  {
    id: 'vip-lovers',
    name: 'VIP Lovers',
    description: 'Fans who consistently choose premium experiences',
    color: '#F59E0B',
    criteria: {
      preferredTiers: ['VIP Experience', 'Ultra VIP'],
      totalSpent: { min: 800 }
    },
    fanCount: 567,
    averageSpend: 1850,
    averageEngagement: 78,
    growthRate: 8.3,
    conversionRate: 87,
    marketingRecommendations: [
      'Premium tier promotions',
      'Upgrade incentives',
      'VIP-only events',
      'Luxury partnerships'
    ]
  },
  {
    id: 'local-fans',
    name: 'Local Miami Fans',
    description: 'Your home base - frequent attendees from Miami area',
    color: '#10B981',
    criteria: {
      location: ['Miami', 'Miami Beach', 'Coral Gables'],
      eventsAttended: { min: 3 }
    },
    fanCount: 1240,
    averageSpend: 1200,
    averageEngagement: 82,
    growthRate: 15.2,
    conversionRate: 92,
    marketingRecommendations: [
      'Local venue partnerships',
      'Community events',
      'Miami-exclusive shows',
      'Local influencer collaborations'
    ]
  },
  {
    id: 'new-fans',
    name: 'New Fans',
    description: 'Recent discoveries - high potential for growth',
    color: '#3B82F6',
    criteria: {
      fanSince: { after: '2024-01-01' },
      eventsAttended: { max: 2 }
    },
    fanCount: 890,
    averageSpend: 180,
    averageEngagement: 45,
    growthRate: 35.8,
    conversionRate: 28,
    marketingRecommendations: [
      'Welcome series emails',
      'First-timer discounts',
      'Fan education content',
      'Social proof campaigns'
    ]
  },
  {
    id: 'at-risk',
    name: 'At Risk Fans',
    description: 'Haven\'t engaged recently - need re-activation',
    color: '#EF4444',
    criteria: {
      lastEvent: { outside: 180 }, // 6 months
      churnRisk: 'high'
    },
    fanCount: 234,
    averageSpend: 650,
    averageEngagement: 32,
    growthRate: -5.2,
    conversionRate: 15,
    marketingRecommendations: [
      'Win-back campaigns',
      'Special comeback offers',
      'Nostalgia content',
      'Personal outreach'
    ]
  },
  {
    id: 'social-sharers',
    name: 'Social Sharers',
    description: 'High social influence - your brand ambassadors',
    color: '#EC4899',
    criteria: {
      tags: ['social-sharer']
    },
    fanCount: 445,
    averageSpend: 950,
    averageEngagement: 88,
    growthRate: 18.7,
    conversionRate: 72,
    marketingRecommendations: [
      'Ambassador programs',
      'Shareable content creation',
      'Social media contests',
      'Influencer partnerships'
    ]
  }
];

export const mockGeographicInsights: GeographicInsight[] = [
  {
    location: {
      city: 'Miami',
      state: 'FL',
      country: 'USA',
      coordinates: [25.7617, -80.1918]
    },
    fanCount: 2840,
    averageSpend: 1450,
    averageEngagement: 84,
    topTiers: ['VIP Experience', 'Ultra VIP', 'General Admission'],
    lastEventAttendance: '2024-12-15',
    travelDistance: 0,
    marketPotential: 'high',
    suggestedVenues: [
      { name: 'LIV Nightclub', capacity: 2000, estimatedDemand: 95 },
      { name: 'Story Miami', capacity: 1500, estimatedDemand: 88 }
    ]
  },
  {
    location: {
      city: 'Orlando',
      state: 'FL',
      country: 'USA',
      coordinates: [28.5383, -81.3792]
    },
    fanCount: 1250,
    averageSpend: 890,
    averageEngagement: 72,
    topTiers: ['General Admission', 'VIP Experience'],
    lastEventAttendance: '2024-08-20',
    travelDistance: 235,
    marketPotential: 'high',
    suggestedVenues: [
      { name: 'Orlando Amphitheater', capacity: 5000, estimatedDemand: 78 },
      { name: 'Club Space Orlando', capacity: 1200, estimatedDemand: 85 }
    ]
  },
  {
    location: {
      city: 'Tampa',
      state: 'FL',
      country: 'USA',
      coordinates: [27.9506, -82.4572]
    },
    fanCount: 890,
    averageSpend: 720,
    averageEngagement: 65,
    topTiers: ['General Admission'],
    lastEventAttendance: '2024-06-10',
    travelDistance: 280,
    marketPotential: 'medium',
    suggestedVenues: [
      { name: 'The Ritz Tampa', capacity: 800, estimatedDemand: 92 },
      { name: 'Amalie Arena', capacity: 15000, estimatedDemand: 45 }
    ]
  },
  {
    location: {
      city: 'Atlanta',
      state: 'GA',
      country: 'USA',
      coordinates: [33.7490, -84.3880]
    },
    fanCount: 580,
    averageSpend: 950,
    averageEngagement: 68,
    topTiers: ['VIP Experience'],
    travelDistance: 650,
    marketPotential: 'high',
    suggestedVenues: [
      { name: 'Tabernacle', capacity: 2600, estimatedDemand: 65 },
      { name: 'Opera Nightclub', capacity: 1000, estimatedDemand: 88 }
    ]
  },
  {
    location: {
      city: 'Nashville',
      state: 'TN',
      country: 'USA',
      coordinates: [36.1627, -86.7816]
    },
    fanCount: 320,
    averageSpend: 780,
    averageEngagement: 61,
    topTiers: ['General Admission'],
    travelDistance: 890,
    marketPotential: 'medium'
  }
];

export const mockFanEngagementMetrics: FanEngagementMetrics = {
  overallEngagement: {
    averageScore: 76,
    trend: 'increasing',
    benchmarkComparison: 112 // 12% above average
  },
  engagementChannels: {
    email: {
      openRate: 34.5,
      clickRate: 8.7,
      unsubscribeRate: 1.2,
      bestSendTime: 'Tuesday 10:00 AM EST'
    },
    social: {
      mentions: 1250,
      hashtags: ['#neonnights', '#synthwave', '#miamiedm'],
      userGeneratedContent: 340,
      viralPosts: [
        { platform: 'Instagram', reach: 25000, engagement: 2100 },
        { platform: 'TikTok', reach: 45000, engagement: 3800 },
        { platform: 'Twitter', reach: 12000, engagement: 890 }
      ],
      bestPostTimes: ['Friday 7:00 PM', 'Saturday 2:00 PM', 'Sunday 11:00 AM']
    },
    events: {
      attendanceRate: 68.5,
      repeatAttendanceRate: 84.2,
      referralRate: 23.4,
      noshowRate: 4.8
    },
    content: {
      exclusiveContentViews: 15600,
      downloadRate: 31.2,
      shareRate: 18.9,
      commentRate: 12.4
    }
  },
  cohortAnalysis: [
    { month: '2024-07', newFans: 156, activeFans: 2340, churnedFans: 23, reactivatedFans: 12, retentionRate: 92.3 },
    { month: '2024-08', newFans: 203, activeFans: 2485, churnedFans: 31, reactivatedFans: 18, retentionRate: 91.8 },
    { month: '2024-09', newFans: 189, activeFans: 2580, churnedFans: 28, reactivatedFans: 15, retentionRate: 93.1 },
    { month: '2024-10', newFans: 234, activeFans: 2720, churnedFans: 19, reactivatedFans: 22, retentionRate: 94.2 },
    { month: '2024-11', newFans: 267, activeFans: 2890, churnedFans: 25, reactivatedFans: 19, retentionRate: 93.8 },
    { month: '2024-12', newFans: 298, activeFans: 3050, churnedFans: 22, reactivatedFans: 28, retentionRate: 94.5 }
  ]
};

export const mockTourPlanningInsights: TourPlanningInsight = {
  recommendedCities: [
    {
      city: 'Atlanta',
      state: 'GA',
      fanCount: 580,
      averageSpend: 950,
      demandScore: 88,
      estimatedAttendance: 1200,
      suggestedVenues: [
        { name: 'Tabernacle', capacity: 2600, suitabilityScore: 92, estimatedRevenue: 125000 },
        { name: 'Opera Nightclub', capacity: 1000, suitabilityScore: 96, estimatedRevenue: 95000 }
      ],
      bestTimeframe: 'March-April 2025',
      marketingChannels: ['Instagram', 'Local Radio', 'Venue Partnerships']
    },
    {
      city: 'Charlotte',
      state: 'NC',
      fanCount: 420,
      averageSpend: 850,
      demandScore: 75,
      estimatedAttendance: 900,
      suggestedVenues: [
        { name: 'The Fillmore Charlotte', capacity: 2000, suitabilityScore: 88, estimatedRevenue: 85000 }
      ],
      bestTimeframe: 'April-May 2025',
      marketingChannels: ['Social Media', 'College Partnerships']
    },
    {
      city: 'Nashville',
      state: 'TN',
      fanCount: 320,
      averageSpend: 780,
      demandScore: 71,
      estimatedAttendance: 650,
      suggestedVenues: [
        { name: 'Marathon Music Works', capacity: 1500, suitabilityScore: 85, estimatedRevenue: 62000 }
      ],
      bestTimeframe: 'May-June 2025',
      marketingChannels: ['Music Blogs', 'Local Artists Collaboration']
    }
  ],
  tourRouteOptimization: {
    route: ['Miami', 'Orlando', 'Tampa', 'Atlanta', 'Charlotte', 'Nashville'],
    totalDistance: 1240,
    estimatedRevenue: 485000,
    optimalDuration: 14,
    seasonalFactors: ['Spring break timing', 'Festival season', 'Weather considerations']
  }
};

// Generate more fan profiles for testing
export const generateMockFans = (count: number): FanProfile[] => {
  const cities = [
    { name: 'Miami', state: 'FL', coords: [25.7617, -80.1918] },
    { name: 'Orlando', state: 'FL', coords: [28.5383, -81.3792] },
    { name: 'Tampa', state: 'FL', coords: [27.9506, -82.4572] },
    { name: 'Atlanta', state: 'GA', coords: [33.7490, -84.3880] },
    { name: 'Jacksonville', state: 'FL', coords: [30.3322, -81.6557] },
    { name: 'Fort Lauderdale', state: 'FL', coords: [26.1224, -80.1373] }
  ];
  
  const firstNames = ['Sarah', 'Mike', 'Jessica', 'David', 'Ashley', 'Chris', 'Amanda', 'Ryan', 'Lauren', 'Alex'];
  const lastNames = ['Johnson', 'Rodriguez', 'Kim', 'Davis', 'Wilson', 'Brown', 'Garcia', 'Miller', 'Martinez', 'Anderson'];
  
  return Array.from({ length: count }, (_, i) => {
    const city = cities[Math.floor(Math.random() * cities.length)];
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const eventsAttended = Math.floor(Math.random() * 15) + 1;
    const avgPrice = 50 + Math.floor(Math.random() * 200);
    
    return {
      id: `generated-${i}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
      firstName,
      lastName,
      demographics: {
        age: 18 + Math.floor(Math.random() * 25),
        gender: Math.random() > 0.5 ? 'female' : 'male',
        location: {
          city: city.name,
          state: city.state,
          country: 'USA',
          coordinates: city.coords as [number, number]
        }
      },
      behaviorMetrics: {
        totalEventsAttended: eventsAttended,
        totalSpent: eventsAttended * avgPrice,
        averageTicketPrice: avgPrice,
        preferredTiers: ['General Admission'],
        attendanceFrequency: Math.floor(eventsAttended / 2),
        lastEventDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
        fanSince: new Date(Date.now() - Math.random() * 730 * 24 * 60 * 60 * 1000).toISOString(),
        loyaltyScore: Math.floor(Math.random() * 100)
      },
      socialData: {
        spotifyConnected: Math.random() > 0.4,
        instagramConnected: Math.random() > 0.3,
        twitterConnected: Math.random() > 0.7,
        socialInfluence: Math.floor(Math.random() * 5000),
        sharesPerEvent: Math.random() * 5
      },
      preferences: {
        genres: ['Electronic/EDM'],
        venues: ['LIV Nightclub'],
        eventTypes: ['concert'],
        communicationPrefs: {
          email: Math.random() > 0.2,
          sms: Math.random() > 0.5,
          push: Math.random() > 0.3
        },
        contentInterests: ['new-music']
      },
      engagementScore: Math.floor(Math.random() * 100),
      lifetimeValue: eventsAttended * avgPrice * 1.5,
      churnRisk: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low',
      tags: [],
      customAttributes: {}
    } as FanProfile;
  });
};

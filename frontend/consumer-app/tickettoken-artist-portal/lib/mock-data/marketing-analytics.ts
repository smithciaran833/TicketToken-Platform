import { 
  MarketingCampaign, 
  SocialMediaIntegration, 
  EmailCampaign,
  InfluencerCampaign,
  MarketingAutomation,
  MarketingInsights,
  ContentCalendar,
  SocialContentTemplate
} from '../types/marketing-analytics';

export const mockMarketingCampaigns: MarketingCampaign[] = [
  {
    id: 'campaign-1',
    name: 'Neon Nights Miami - VIP Presale',
    type: 'social',
    status: 'completed',
    objective: 'ticket_sales',
    
    targeting: {
      fanSegments: ['superfans', 'vip-lovers', 'local-fans'],
      demographics: {
        ageRange: { min: 21, max: 35 },
        locations: ['Miami', 'Miami Beach', 'Fort Lauderdale']
      },
      interests: ['Electronic Music', 'Nightlife', 'VIP Experiences'],
      behaviors: ['Previous VIP Purchase', 'High Engagement'],
      lookalike: true
    },
    
    budget: {
      total: 5000,
      daily: 500,
      currency: 'USD',
      bidStrategy: 'highest_value'
    },
    
    creative: {
      images: ['/campaigns/neon-nights-1.jpg', '/campaigns/neon-nights-2.jpg'],
      videos: ['/campaigns/neon-nights-video.mp4'],
      copy: {
        headline: '🌟 VIP PRESALE: Neon Nights Miami',
        description: 'Get exclusive VIP access before anyone else. Limited spots available!',
        callToAction: 'Get VIP Access Now',
        hashtags: ['#NeonNights', '#MiamiEDM', '#VIPExperience', '#DJSynthwave']
      },
      landingPage: '/events/neon-nights-vip',
      trackingPixel: 'fb_pixel_123456'
    },
    
    schedule: {
      startDate: '2025-01-15T09:00:00Z',
      endDate: '2025-02-15T23:59:59Z',
      timezone: 'America/New_York',
      optimalTiming: true
    },
    
    performance: {
      reach: 125000,
      impressions: 345000,
      clicks: 8500,
      engagement: 12400,
      conversions: 485,
      revenue: 72750,
      costPerClick: 0.59,
      costPerConversion: 10.31,
      roi: 1455,
      viralityScore: 2.8
    },
    
    automation: {
      autoOptimize: true,
      bidAdjustments: true,
      audienceExpansion: true,
      creativeRotation: true,
      stopConditions: {
        maxSpend: 6000,
        minROI: 500
      }
    }
  },
  {
    id: 'campaign-2',
    name: 'TikTok Viral Challenge',
    type: 'social',
    status: 'active',
    objective: 'awareness',
    
    targeting: {
      fanSegments: ['new-fans', 'social-sharers'],
      demographics: {
        ageRange: { min: 16, max: 28 },
        locations: ['United States', 'Canada']
      },
      interests: ['EDM', 'Dance Music', 'Viral Content'],
      behaviors: ['Content Creator', 'High Social Engagement']
    },
    
    budget: {
      total: 3000,
      daily: 200,
      currency: 'USD'
    },
    
    creative: {
      videos: ['/campaigns/tiktok-challenge.mp4'],
      copy: {
        headline: '🔥 #SynthwaveChallenge is HERE!',
        description: 'Dance to my latest track and win VIP tickets! Use our sound and tag 3 friends 💃',
        callToAction: 'Join The Challenge',
        hashtags: ['#SynthwaveChallenge', '#DJSynthwave', '#MiamiVibes', '#EDMChallenge']
      }
    },
    
    schedule: {
      startDate: '2025-01-20T12:00:00Z',
      endDate: '2025-02-05T23:59:59Z',
      timezone: 'America/New_York',
      optimalTiming: true
    },
    
    performance: {
      reach: 580000,
      impressions: 1200000,
      clicks: 45000,
      engagement: 89000,
      conversions: 125,
      revenue: 18750,
      costPerClick: 0.067,
      costPerConversion: 24.00,
      roi: 625,
      viralityScore: 4.7
    },
    
    automation: {
      autoOptimize: true,
      bidAdjustments: true,
      audienceExpansion: true,
      creativeRotation: false,
      stopConditions: {
        maxSpend: 4000,
        minROI: 300
      }
    }
  }
];

export const mockSocialIntegrations: SocialMediaIntegration[] = [
  {
    platform: 'instagram',
    connected: true,
    username: '@djsynthwave',
    accountId: 'ig_123456789',
    followers: 145000,
    
    metrics: {
      engagementRate: 8.4,
      reachRate: 23.7,
      impressionGrowth: 15.2,
      followerGrowth: 12.8,
      bestPostTimes: ['Friday 7:00 PM', 'Saturday 2:00 PM', 'Sunday 11:00 AM'],
      topHashtags: ['#djsynthwave', '#miamiedm', '#synthwave', '#electronicmusic'],
      audienceDemographics: {
        ageGroups: [
          { range: '18-24', percentage: 35 },
          { range: '25-34', percentage: 42 },
          { range: '35-44', percentage: 18 },
          { range: '45+', percentage: 5 }
        ],
        genderSplit: { male: 58, female: 40, other: 2 },
        topLocations: [
          { city: 'Miami', percentage: 28 },
          { city: 'Los Angeles', percentage: 15 },
          { city: 'New York', percentage: 12 },
          { city: 'Atlanta', percentage: 8 },
          { city: 'Orlando', percentage: 6 }
        ]
      }
    },
    
    automation: {
      autoPost: true,
      crossPost: true,
      hashtagSuggestions: true,
      optimalTiming: true,
      contentCuration: false,
      responseTemplates: [
        'Thanks for the support! 🔥',
        'See you at the show! 💃',
        'More music coming soon! 🎵'
      ]
    },
    
    content: {
      templates: [], // Will be populated separately
      scheduled: [],
      drafts: []
    }
  },
  {
    platform: 'tiktok',
    connected: true,
    username: '@djsynthwave_official',
    accountId: 'tk_987654321',
    followers: 89000,
    
    metrics: {
      engagementRate: 12.8,
      reachRate: 45.3,
      impressionGrowth: 28.9,
      followerGrowth: 35.4,
      bestPostTimes: ['Wednesday 8:00 PM', 'Friday 9:00 PM', 'Saturday 3:00 PM'],
      topHashtags: ['#synthwave', '#edm', '#dj', '#electronic'],
      audienceDemographics: {
        ageGroups: [
          { range: '16-20', percentage: 45 },
          { range: '21-25', percentage: 35 },
          { range: '26-30', percentage: 15 },
          { range: '31+', percentage: 5 }
        ],
        genderSplit: { male: 52, female: 46, other: 2 },
        topLocations: [
          { city: 'Miami', percentage: 22 },
          { city: 'Los Angeles', percentage: 18 },
          { city: 'New York', percentage: 14 },
          { city: 'Chicago', percentage: 9 },
          { city: 'Houston', percentage: 7 }
        ]
      }
    },
    
    automation: {
      autoPost: false,
      crossPost: false,
      hashtagSuggestions: true,
      optimalTiming: true,
      contentCuration: true,
      responseTemplates: [
        'Thank you! 🙏',
        'Love the energy! ⚡',
        'Keep dancing! 💃'
      ]
    },
    
    content: {
      templates: [],
      scheduled: [],
      drafts: []
    }
  }
];

export const mockContentTemplates: SocialContentTemplate[] = [
  {
    id: 'template-1',
    name: 'Event Announcement',
    platform: ['instagram', 'twitter', 'facebook'],
    type: 'event_announcement',
    template: '🎵 {{eventName}} is coming to {{venue}} on {{date}}! \n\nGet ready for an unforgettable night of {{genre}} music! \n\nTickets available now: {{ticketLink}}',
    media: {
      type: 'image',
      required: true,
      specifications: {
        width: 1080,
        height: 1080,
        format: ['jpg', 'png']
      }
    },
    hashtags: {
      required: ['#{{eventName}}', '#{{venue}}'],
      suggested: ['#{{genre}}', '#{{city}}EDM', '#LiveMusic'],
      trending: []
    },
    timing: {
      relativeTo: 'ticket_release',
      offset: 0,
      optimal: true
    },
    performance: {
      averageEngagement: 8.5,
      averageReach: 25000,
      bestVariations: ['With lineup graphic', 'Video teaser']
    }
  },
  {
    id: 'template-2',
    name: 'Behind the Scenes',
    platform: ['instagram', 'tiktok'],
    type: 'behind_scenes',
    template: 'Studio vibes 🎛️ Working on something special for you all... \n\nGuess the track! First one to get it right wins tickets to my next show 👀',
    media: {
      type: 'video',
      required: true,
      specifications: {
        width: 1080,
        height: 1920,
        duration: 30,
        format: ['mp4', 'mov']
      }
    },
    hashtags: {
      required: ['#StudioLife', '#BehindTheScenes'],
      suggested: ['#NewMusic', '#Producer', '#EDMProducer'],
      trending: []
    },
    timing: {
      relativeTo: 'event_date',
      offset: -168, // 1 week before
      optimal: true
    },
    performance: {
      averageEngagement: 12.3,
      averageReach: 18000,
      bestVariations: ['With sound preview', 'Time-lapse creation']
    }
  }
];

export const mockEmailCampaigns: EmailCampaign[] = [
  {
    id: 'email-1',
    name: 'VIP Presale Announcement',
    type: 'presale_alert',
    status: 'sent',
    
    audience: {
      segments: ['superfans', 'vip-lovers'],
      excludeSegments: ['unsubscribed'],
      estimatedReach: 2500,
      filters: {
        engagementLevel: 'high',
        tierPreference: ['VIP Experience', 'Ultra VIP']
      }
    },
    
    content: {
      subject: '🌟 EXCLUSIVE: VIP Presale starts NOW!',
      preheader: 'Get your VIP tickets before anyone else...',
      template: 'vip_presale_template',
      personalization: {
        useFanName: true,
        useLocation: true,
        useLastEvent: true,
        usePurchaseHistory: true,
        customFields: []
      },
      media: ['/email/vip-presale-hero.jpg'],
      callToAction: {
        primary: { 
          text: 'Get VIP Tickets Now', 
          url: '/events/neon-nights/vip-presale',
          trackingCode: 'vip_presale_primary'
        },
        secondary: { 
          text: 'View Event Details', 
          url: '/events/neon-nights',
          trackingCode: 'vip_presale_secondary'
        }
      }
    },
    
    schedule: {
      sendTime: '2025-01-15T10:00:00Z',
      timezone: 'America/New_York',
      sendOptimized: true,
      abTest: {
        enabled: true,
        testType: 'subject',
        splitPercentage: 20,
        variants: [
          '🌟 EXCLUSIVE: VIP Presale starts NOW!',
          '⚡ Your VIP tickets are waiting...'
        ],
        winnerMetric: 'open_rate'
      }
    },
    
    automation: {
      followUpSequence: [
        {
          delay: 24,
          condition: 'no_open',
          content: 'Don\'t miss out! VIP presale ends soon...'
        }
      ],
      triggered: false
    },
    
    performance: {
      sent: 2500,
      delivered: 2485,
      bounced: 15,
      opened: 1118,
      clicked: 267,
      unsubscribed: 8,
      complained: 2,
      converted: 89,
      revenue: 13350,
      openRate: 45.0,
      clickRate: 23.9,
      conversionRate: 33.3,
      roi: 1570
    }
  }
];

export const mockInfluencerCampaigns: InfluencerCampaign[] = [
  {
    id: 'influencer-1',
    campaignName: 'Miami EDM Influencer Takeover',
    eventId: '1',
    influencer: {
      name: 'Miami Nights',
      username: '@miaminights_edm',
      platform: 'instagram',
      followers: 85000,
      engagementRate: 6.8,
      audienceMatch: 78,
      previousCollabs: 0,
      rating: 4.5
    },
    
    agreement: {
      type: 'paid',
      compensation: 2500,
      currency: 'USD',
      deliverables: {
        posts: 2,
        stories: 5,
        reels: 1
      },
      timeline: {
        startDate: '2025-01-20',
        deliveryDates: ['2025-01-25', '2025-02-10'],
        approvalDeadline: '2025-01-23'
      },
      requirements: {
        hashtags: ['#NeonNights', '#DJSynthwave', '#MiamiEDM'],
        mentions: ['@djsynthwave', '@livnightclub'],
        disclosures: ['#ad', '#sponsored'],
        contentGuidelines: ['Show event branding', 'Include ticket link'],
        approvalRequired: true
      },
      exclusivity: {
        categoryExclusion: ['Competing DJs', 'Other EDM Events'],
        timeframe: 30,
        competitorExclusion: ['Other Miami Venues']
      }
    },
    
    tracking: {
      uniqueCode: 'MIAMINIGHTS25',
      trackingUrl: 'bit.ly/neon-nights-miami',
      qrCode: '/qr/influencer-miami-nights.png'
    },
    
    content: {
      submittedContent: [
        {
          postId: 'post-1',
          platform: 'instagram',
          url: 'instagram.com/p/ABC123',
          submissionDate: '2025-01-24',
          approvalStatus: 'approved'
        }
      ],
      approvedContent: [
        {
          postId: 'post-1',
          publishDate: '2025-01-25',
          performance: {
            views: 45000,
            likes: 3200,
            comments: 180,
            shares: 95,
            saves: 340,
            clicks: 850,
            reach: 38000
          }
        }
      ]
    },
    
    performance: {
      totalReach: 38000,
      totalEngagement: 3815,
      trafficGenerated: 850,
      conversions: 45,
      revenue: 6750,
      costPerConversion: 55.56,
      roi: 270,
      brandMentions: 12,
      hashtagUsage: 89
    },
    
    status: 'live'
  }
];

export const mockMarketingAutomation: MarketingAutomation[] = [
  {
    id: 'automation-1',
    name: 'New Fan Welcome Series',
    type: 'welcome_series',
    status: 'active',
    
    trigger: {
      event: 'fan_signup',
      conditions: {
        segmentMembership: ['new-fans']
      }
    },
    
    sequence: [
      {
        step: 1,
        delay: 1, // 1 hour after signup
        action: {
          type: 'email',
          content: 'Welcome to the Synthwave family! Here\'s what you can expect...',
          personalization: true
        }
      },
      {
        step: 2,
        delay: 48, // 2 days later
        action: {
          type: 'email',
          content: 'Here are my top 5 tracks to get you started...',
          personalization: true
        }
      },
      {
        step: 3,
        delay: 168, // 1 week later
        action: {
          type: 'email',
          content: 'Special discount on your first event ticket!',
          personalization: true
        }
      }
    ],
    
    goals: {
      primary: 'conversion',
      metrics: {
        targetConversionRate: 25,
        targetRevenue: 5000
      }
    },
    
    performance: {
      enrolled: 450,
      completed: 312,
      dropoffPoints: [
        { step: 1, percentage: 15 },
        { step: 2, percentage: 8 },
        { step: 3, percentage: 12 }
      ],
      conversions: 89,
      revenue: 13350,
      averageCompletionTime: 192,
      roi: 445
    }
  }
];

export const mockMarketingInsights: MarketingInsights = {
  overview: {
    totalCampaigns: 12,
    activeCampaigns: 4,
    totalSpend: 25000,
    totalRevenue: 185000,
    overallROI: 740,
    avgConversionRate: 12.8
  },
  
  channelPerformance: [
    {
      channel: 'Email Marketing',
      campaigns: 6,
      spend: 2500,
      revenue: 89000,
      roi: 3560,
      conversionRate: 28.5,
      recommendation: 'increase'
    },
    {
      channel: 'Instagram Ads',
      campaigns: 4,
      spend: 12000,
      revenue: 78000,
      roi: 650,
      conversionRate: 8.9,
      recommendation: 'maintain'
    },
    {
      channel: 'Influencer Marketing',
      campaigns: 3,
      spend: 8500,
      revenue: 25000,
      roi: 294,
      conversionRate: 5.2,
      recommendation: 'decrease'
    },
    {
      channel: 'TikTok Ads',
      campaigns: 2,
      spend: 2000,
      revenue: 15000,
      roi: 750,
      conversionRate: 15.8,
      recommendation: 'increase'
    }
  ],
  
  audienceInsights: {
    bestPerformingSegments: [
      {
        segment: 'Superfans',
        conversionRate: 45.2,
        averageOrderValue: 185,
        engagementRate: 12.8
      },
      {
        segment: 'VIP Lovers',
        conversionRate: 38.7,
        averageOrderValue: 220,
        engagementRate: 9.5
      }
    ],
    underperformingSegments: [
      {
        segment: 'New Fans',
        issues: ['Low brand familiarity', 'Price sensitivity'],
        recommendations: ['Educational content', 'First-timer discounts']
      }
    ]
  },
  
  contentAnalysis: {
    topPerformingContent: [
      {
        type: 'Behind the Scenes Video',
        platform: 'TikTok',
        engagement: 15.8,
        conversions: 89,
        characteristics: ['Authentic', 'Music preview', 'Studio footage']
      },
      {
        type: 'Event Announcement',
        platform: 'Instagram',
        engagement: 8.4,
        conversions: 156,
        characteristics: ['High-quality visuals', 'Clear CTA', 'Urgency']
      }
    ],
    contentGaps: [
      {
        contentType: 'User Generated Content',
        opportunity: 'Fan testimonials and dance videos',
        expectedImpact: 25
      }
    ]
  },
  
  optimizationOpportunities: [
    {
      opportunity: 'Increase TikTok budget allocation',
      currentPerformance: 750,
      potentialImprovement: 35,
      effort: 'low',
      impact: 'high',
      timeframe: '1 week'
    },
    {
      opportunity: 'A/B test email send times',
      currentPerformance: 45,
      potentialImprovement: 15,
      effort: 'low',
      impact: 'medium',
      timeframe: '2 weeks'
    }
  ],
  
  competitorAnalysis: [
    {
      competitor: 'DJ Neptune',
      platform: 'Instagram',
      followers: 120000,
      engagementRate: 6.2,
      postFrequency: 5,
      contentTypes: ['Studio sessions', 'Event photos', 'Fan interactions'],
      insights: ['Strong behind-scenes content', 'High fan interaction']
    }
  ]
};

export const mockContentCalendar: ContentCalendar = {
  month: '2025-02',
  events: [
    {
      eventId: '1',
      eventName: 'Neon Nights Miami',
      eventDate: '2025-02-15',
      marketingMilestones: {
        announceDate: '2025-01-15',
        presaleDate: '2025-01-20',
        generalSaleDate: '2025-01-25',
        reminderDates: ['2025-02-01', '2025-02-10', '2025-02-14'],
        countdownStart: '2025-02-08'
      },
      contentPlan: [
        {
          date: '2025-01-15',
          type: 'Event Announcement',
          platform: ['instagram', 'twitter', 'facebook'],
          content: 'Main event announcement with venue and date',
          status: 'posted'
        },
        {
          date: '2025-01-20',
          type: 'Presale Alert',
          platform: ['instagram', 'email'],
          content: 'VIP presale access notification',
          status: 'posted'
        }
      ]
    }
  ],
  campaigns: [
    {
      campaignId: 'campaign-1',
      campaignName: 'Neon Nights Miami - VIP Presale',
      startDate: '2025-01-15',
      endDate: '2025-02-15',
      platforms: ['instagram', 'facebook'],
      status: 'completed'
    }
  ],
  milestones: [
    {
      date: '2025-02-01',
      type: 'performance_report',
      description: 'Monthly marketing performance review',
      assignee: 'Marketing Team'
    }
  ]
};

import { 
  ExclusiveContent, 
  NFTExperience, 
  VirtualExperience,
  ContentAnalytics
} from '../types/content-management';

export const mockExclusiveContent: ExclusiveContent[] = [
  {
    id: 'content-1',
    title: 'Behind the Beats: Studio Session #1',
    description: 'Get an exclusive look at how I created my latest track "Neon Dreams". Watch the entire creative process from start to finish.',
    type: 'video',
    category: 'studio_session',
    
    content: {
      primaryFile: {
        url: '/content/studio-session-1.mp4',
        filename: 'studio-session-1.mp4',
        size: 250000000,
        duration: 1800,
        format: 'mp4',
        quality: 'high'
      },
      thumbnail: '/content/studio-session-1-thumb.jpg',
      preview: '/content/studio-session-1-preview.mp4'
    },
    
    accessRules: {
      tierRequired: ['VIP Experience', 'Ultra VIP'],
      downloadAllowed: true,
      shareAllowed: false
    },
    
    metadata: {
      createdDate: '2025-01-10T14:30:00Z',
      publishDate: '2025-01-15T12:00:00Z',
      tags: ['studio', 'production', 'neon-dreams', 'behind-scenes'],
      relatedEvents: ['1'],
      explicit: false,
      language: 'English'
    },
    
    engagement: {
      views: 2847,
      uniqueViewers: 2103,
      downloads: 456,
      shares: 123,
      likes: 789,
      comments: [],
      averageWatchTime: 1620,
      completionRate: 78.5
    },
    
    status: 'published',
    visibility: 'tier_exclusive'
  },
  {
    id: 'content-2',
    title: 'Exclusive Track: "Midnight Drive" (Unreleased)',
    description: 'Be the first to hear my latest creation! This track won\'t be released publicly for another month.',
    type: 'audio',
    category: 'unreleased_track',
    
    content: {
      primaryFile: {
        url: '/content/midnight-drive-exclusive.mp3',
        filename: 'midnight-drive-exclusive.mp3',
        size: 8500000,
        duration: 215,
        format: 'mp3',
        quality: 'lossless'
      },
      thumbnail: '/content/midnight-drive-artwork.jpg'
    },
    
    accessRules: {
      fanSegmentRequired: ['superfans', 'vip-lovers'],
      downloadAllowed: true,
      shareAllowed: false,
      expiryDate: '2025-03-01T00:00:00Z'
    },
    
    metadata: {
      createdDate: '2025-01-20T16:45:00Z',
      publishDate: '2025-01-22T18:00:00Z',
      tags: ['unreleased', 'exclusive', 'synthwave', 'midnight'],
      explicit: false,
      language: 'English'
    },
    
    engagement: {
      views: 1456,
      uniqueViewers: 1398,
      downloads: 892,
      shares: 45,
      likes: 1234,
      comments: [],
      averageWatchTime: 198,
      completionRate: 89.2
    },
    
    status: 'published',
    visibility: 'fans_only'
  },
  {
    id: 'content-3',
    title: 'Live Q&A: Ask Me Anything!',
    description: 'Join me for a live Q&A session where I answer your questions about music, life, and upcoming projects.',
    type: 'livestream',
    category: 'q_and_a',
    
    content: {
      thumbnail: '/content/qna-livestream-thumb.jpg'
    },
    
    accessRules: {
      tierRequired: ['General Admission', 'VIP Experience', 'Ultra VIP'],
      downloadAllowed: false,
      shareAllowed: true
    },
    
    metadata: {
      createdDate: '2025-01-25T10:00:00Z',
      publishDate: '2025-01-30T20:00:00Z',
      tags: ['live', 'qna', 'interactive', 'fan-engagement'],
      explicit: false,
      language: 'English'
    },
    
    engagement: {
      views: 0,
      uniqueViewers: 0,
      downloads: 0,
      shares: 67,
      likes: 234,
      comments: []
    },
    
    status: 'scheduled',
    visibility: 'fans_only'
  }
];

export const mockNFTExperiences: NFTExperience[] = [
  {
    id: 'nft-1',
    name: 'Neon Nights Collectible Ticket',
    description: 'Your ticket to Neon Nights Miami transforms into a unique collectible NFT with exclusive perks.',
    type: 'dynamic_nft',
    
    nftDetails: {
      blockchain: 'solana',
      rarity: 'rare',
      edition: {
        current: 1295,
        total: 2000
      },
      traits: [
        { name: 'Event', value: 'Neon Nights Miami', rarity: 100 },
        { name: 'Venue', value: 'LIV Nightclub', rarity: 100 },
        { name: 'Tier', value: 'VIP Experience', rarity: 25 },
        { name: 'Background', value: 'Neon Purple', rarity: 15 }
      ]
    },
    
    unlockConditions: {
      eventAttendance: ['1'],
      tierPurchase: ['VIP Experience', 'Ultra VIP']
    },
    
    utility: {
      ticketDiscount: 10,
      exclusiveContent: ['backstage-content'],
      meetGreetPriority: true,
      resaleRoyalty: 5
    },
    
    engagement: {
      holders: 1295,
      transfers: 47,
      floorPrice: 0.5,
      totalVolume: 23.4
    },
    
    status: 'active'
  }
];

export const mockVirtualExperiences: VirtualExperience[] = [
  {
    id: 'virtual-1',
    name: 'Studio Hangout Session',
    description: 'Join me in my studio for an intimate hangout session. Watch me work on new tracks and ask questions.',
    type: 'studio_tour',
    
    schedule: {
      startTime: '2025-02-05T19:00:00Z',
      duration: 90,
      timezone: 'America/New_York'
    },
    
    access: {
      capacity: 50,
      ticketPrice: 25,
      accessTiers: ['VIP Experience', 'Ultra VIP'],
      requiresRSVP: true
    },
    
    participants: {
      registered: 50,
      attended: 47,
      waitlist: 23
    },
    
    engagement: {
      averageAttendanceTime: 82,
      satisfactionRating: 4.8,
      chatMessages: 342
    },
    
    status: 'completed'
  }
];

export const mockContentAnalytics: ContentAnalytics = {
  overview: {
    totalContent: 15,
    totalViews: 45678,
    totalEngagement: 12890,
    averageRating: 4.6,
    contentGrowthRate: 25.8,
    fanEngagementRate: 34.5
  },
  
  topPerforming: [
    {
      contentId: 'content-1',
      title: 'Behind the Beats: Studio Session #1',
      type: 'video',
      views: 2847,
      engagement: 789,
      conversionRate: 12.3
    },
    {
      contentId: 'content-2',
      title: 'Exclusive Track: "Midnight Drive"',
      type: 'audio',
      views: 1456,
      engagement: 1234,
      conversionRate: 8.9
    }
  ],
  
  categoryPerformance: [
    {
      category: 'studio_session',
      contentCount: 4,
      averageViews: 2100,
      averageEngagement: 650,
      fanPreference: 9.2
    },
    {
      category: 'unreleased_track',
      contentCount: 3,
      averageViews: 1800,
      averageEngagement: 890,
      fanPreference: 9.5
    },
    {
      category: 'q_and_a',
      contentCount: 2,
      averageViews: 1200,
      averageEngagement: 340,
      fanPreference: 7.8
    }
  ],
  
  audienceInsights: {
    mostActiveHours: ['7:00 PM', '8:00 PM', '9:00 PM'],
    preferredContentLength: {
      short: 35,
      medium: 45,
      long: 20
    },
    repeatViewerRate: 67.8
  },
  
  conversionMetrics: {
    contentToTicketSales: 18.5,
    contentToMerchandise: 12.3,
    contentToFollowRate: 25.7
  },
  
  contentGaps: [
    {
      requestedContent: 'Live Performance Footage',
      fanDemand: 89,
      estimatedEngagement: 2500
    },
    {
      requestedContent: 'Collaboration Process',
      fanDemand: 67,
      estimatedEngagement: 1800
    }
  ]
};

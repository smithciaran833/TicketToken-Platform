export interface ExclusiveContent {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'audio' | 'image' | 'document' | 'livestream' | 'interactive';
  category: 'behind_scenes' | 'new_music' | 'studio_session' | 'personal_message' | 'tutorial' | 'q_and_a' | 'unreleased_track' | 'remix_stems';
  
  content: {
    primaryFile?: {
      url: string;
      filename: string;
      size: number;
      duration?: number;
      format: string;
      quality?: 'low' | 'medium' | 'high' | 'lossless';
    };
    thumbnail?: string;
    preview?: string;
  };
  
  accessRules: {
    tierRequired?: string[];
    eventRequired?: string[];
    fanSegmentRequired?: string[];
    downloadAllowed: boolean;
    shareAllowed: boolean;
    expiryDate?: string;
  };
  
  metadata: {
    createdDate: string;
    publishDate?: string;
    tags: string[];
    relatedEvents?: string[];
    explicit: boolean;
    language: string;
  };
  
  engagement: {
    views: number;
    uniqueViewers: number;
    downloads: number;
    shares: number;
    likes: number;
    comments: ContentComment[];
    averageWatchTime?: number;
    completionRate?: number;
  };
  
  status: 'draft' | 'scheduled' | 'published' | 'archived';
  visibility: 'public' | 'fans_only' | 'tier_exclusive' | 'private';
}

export interface ContentComment {
  id: string;
  fanId: string;
  fanName: string;
  message: string;
  timestamp: string;
  likes: number;
  replies: ContentComment[];
}

export interface NFTExperience {
  id: string;
  name: string;
  description: string;
  type: 'dynamic_nft' | 'collectible_moment' | 'exclusive_access' | 'virtual_meetgreet';
  
  nftDetails: {
    blockchain: 'solana' | 'ethereum';
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
    edition: {
      current: number;
      total: number;
    };
    traits: {
      name: string;
      value: string;
      rarity: number;
    }[];
  };
  
  unlockConditions: {
    eventAttendance?: string[];
    tierPurchase?: string[];
    socialEngagement?: {
      platform: string;
      action: string;
      threshold: number;
    };
  };
  
  utility: {
    ticketDiscount?: number;
    exclusiveContent?: string[];
    meetGreetPriority?: boolean;
    resaleRoyalty?: number;
  };
  
  engagement: {
    holders: number;
    transfers: number;
    floorPrice?: number;
    totalVolume: number;
  };
  
  status: 'concept' | 'minting' | 'active' | 'sold_out';
}

export interface VirtualExperience {
  id: string;
  name: string;
  description: string;
  type: 'virtual_concert' | 'studio_tour' | 'masterclass' | 'meet_greet' | 'listening_party';
  
  schedule: {
    startTime: string;
    duration: number;
    timezone: string;
  };
  
  access: {
    capacity: number;
    ticketPrice?: number;
    accessTiers: string[];
    requiresRSVP: boolean;
  };
  
  participants: {
    registered: number;
    attended: number;
    waitlist: number;
  };
  
  engagement: {
    averageAttendanceTime: number;
    satisfactionRating: number;
    chatMessages: number;
  };
  
  status: 'planned' | 'scheduled' | 'live' | 'completed';
}

export interface ContentAnalytics {
  overview: {
    totalContent: number;
    totalViews: number;
    totalEngagement: number;
    averageRating: number;
    contentGrowthRate: number;
    fanEngagementRate: number;
  };
  
  topPerforming: {
    contentId: string;
    title: string;
    type: string;
    views: number;
    engagement: number;
    conversionRate: number;
  }[];
  
  categoryPerformance: {
    category: string;
    contentCount: number;
    averageViews: number;
    averageEngagement: number;
    fanPreference: number;
  }[];
  
  audienceInsights: {
    mostActiveHours: string[];
    preferredContentLength: {
      short: number;
      medium: number;
      long: number;
    };
    repeatViewerRate: number;
  };
  
  conversionMetrics: {
    contentToTicketSales: number;
    contentToMerchandise: number;
    contentToFollowRate: number;
  };
  
  contentGaps: {
    requestedContent: string;
    fanDemand: number;
    estimatedEngagement: number;
  }[];
}

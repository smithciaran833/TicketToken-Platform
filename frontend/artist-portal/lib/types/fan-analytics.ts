export interface FanProfile {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  demographics: {
    age?: number;
    gender?: string;
    location: {
      city: string;
      state: string;
      country: string;
      coordinates?: [number, number];
      timezone?: string;
    };
  };
  behaviorMetrics: {
    totalEventsAttended: number;
    totalSpent: number;
    averageTicketPrice: number;
    preferredTiers: string[];
    attendanceFrequency: number; // events per year
    lastEventDate: string;
    fanSince: string;
    loyaltyScore: number; // 0-100
  };
  socialData: {
    spotifyConnected: boolean;
    instagramConnected: boolean;
    twitterConnected: boolean;
    spotifyTopListenerRank?: number; // 1-100 percentile
    socialInfluence: number; // follower count
    sharesPerEvent: number;
  };
  preferences: {
    genres: string[];
    venues: string[];
    eventTypes: string[];
    communicationPrefs: {
      email: boolean;
      sms: boolean;
      push: boolean;
    };
    contentInterests: string[];
  };
  engagementScore: number; // 0-100
  lifetimeValue: number;
  churnRisk: 'low' | 'medium' | 'high';
  tags: string[];
  customAttributes: Record<string, any>;
}

export interface FanSegment {
  id: string;
  name: string;
  description: string;
  color: string;
  criteria: {
    totalSpent?: { min?: number; max?: number };
    eventsAttended?: { min?: number; max?: number };
    location?: string[];
    ageRange?: { min?: number; max?: number };
    fanSince?: { before?: string; after?: string };
    engagementLevel?: 'low' | 'medium' | 'high';
    preferredTiers?: string[];
    lastEvent?: { within?: number; outside?: number }; // days
    churnRisk?: 'low' | 'medium' | 'high';
    tags?: string[];
  };
  fanCount: number;
  averageSpend: number;
  averageEngagement: number;
  growthRate: number; // monthly %
  conversionRate: number; // % that buy tickets
  marketingRecommendations: string[];
  automatedActions?: {
    emailCampaigns: string[];
    exclusiveOffers: boolean;
    contentAccess: string[];
  };
}

export interface GeographicInsight {
  location: {
    city: string;
    state: string;
    country: string;
    coordinates: [number, number];
  };
  fanCount: number;
  averageSpend: number;
  averageEngagement: number;
  topTiers: string[];
  lastEventAttendance?: string;
  travelDistance?: number; // miles to venue
  marketPotential: 'high' | 'medium' | 'low';
  suggestedVenues?: {
    name: string;
    capacity: number;
    estimatedDemand: number;
  }[];
}

export interface FanEngagementMetrics {
  overallEngagement: {
    averageScore: number; // 0-100
    trend: 'increasing' | 'stable' | 'decreasing';
    benchmarkComparison: number; // vs similar artists
  };
  engagementChannels: {
    email: {
      openRate: number;
      clickRate: number;
      unsubscribeRate: number;
      bestSendTime: string;
    };
    social: {
      mentions: number;
      hashtags: string[];
      userGeneratedContent: number;
      viralPosts: { platform: string; reach: number; engagement: number }[];
      bestPostTimes: string[];
    };
    events: {
      attendanceRate: number; // of targeted fans
      repeatAttendanceRate: number;
      referralRate: number; // fans bringing friends
      noshowRate: number;
    };
    content: {
      exclusiveContentViews: number;
      downloadRate: number;
      shareRate: number;
      commentRate: number;
    };
  };
  cohortAnalysis: {
    month: string;
    newFans: number;
    activeFans: number;
    churnedFans: number;
    reactivatedFans: number;
    retentionRate: number;
  }[];
}

export interface FanJourney {
  stage: 'discovery' | 'interest' | 'first_purchase' | 'repeat_customer' | 'superfan' | 'at_risk';
  stageDescription: string;
  averageDuration: number; // days in stage
  nextStageConversion: number; // % that move to next stage
  recommendedActions: string[];
  automatedTriggers: {
    condition: string;
    action: string;
    timing: string;
  }[];
}

export interface TourPlanningInsight {
  recommendedCities: {
    city: string;
    state: string;
    fanCount: number;
    averageSpend: number;
    lastVisited?: string;
    demandScore: number; // 0-100
    estimatedAttendance: number;
    suggestedVenues: {
      name: string;
      capacity: number;
      suitabilityScore: number;
      estimatedRevenue: number;
    }[];
    bestTimeframe: string;
    marketingChannels: string[];
  }[];
  tourRouteOptimization: {
    route: string[];
    totalDistance: number;
    estimatedRevenue: number;
    optimalDuration: number; // days
    seasonalFactors: string[];
  };
}

// Core Types for Artist Portal

export interface Artist {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  verified: boolean;
  joinedDate: string;
  socialLinks: {
    spotify?: string;
    instagram?: string;
    twitter?: string;
  };
}

export interface RevenueMetrics {
  totalEarnings: {
    allTime: number;
    thisMonth: number;
    thisYear: number;
    currency: 'USD' | 'SOL' | 'USDC';
  };
  primarySales: {
    gross: number;
    net: number;
    platformFee: number;
  };
  resaleRoyalties: {
    total: number;
    percentage: number;
    transactionCount: number;
  };
  pendingPayouts: {
    amount: number;
    nextPayoutDate: string;
    holdingPeriod: number;
  };
}

export interface Event {
  id: string;
  title: string;
  description: string;
  artist: string;
  date: string;
  venue: {
    name: string;
    location: string;
    capacity: number;
  };
  ticketTiers: TicketTier[];
  status: 'draft' | 'published' | 'live' | 'completed' | 'cancelled';
  salesMetrics: {
    totalSold: number;
    totalRevenue: number;
    salesVelocity: number;
    selloutPrediction?: string;
  };
}

export interface TicketTier {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  sold: number;
  perks: string[];
  color: string;
}

export interface FanProfile {
  id: string;
  email: string;
  demographics: {
    age?: number;
    gender?: string;
    location: {
      city: string;
      state: string;
      country: string;
    };
  };
  behaviorMetrics: {
    totalEventsAttended: number;
    totalSpent: number;
    averageTicketPrice: number;
    lastEventDate: string;
    fanSince: string;
  };
  engagementScore: number;
  lifetimeValue: number;
  churnRisk: 'low' | 'medium' | 'high';
}

export interface DashboardWidget {
  id: string;
  type: 'metric' | 'chart' | 'table' | 'list' | 'map';
  title: string;
  size: 'small' | 'medium' | 'large' | 'xl';
  position: { x: number; y: number; w: number; h: number };
  data: any;
  config: {
    showTitle: boolean;
    refreshInterval?: number;
    customColors?: string[];
  };
}

export interface Campaign {
  id: string;
  name: string;
  type: 'email' | 'social' | 'influencer';
  status: 'draft' | 'active' | 'paused' | 'completed';
  metrics: {
    reach: number;
    engagement: number;
    conversions: number;
    roi: number;
  };
  startDate: string;
  endDate?: string;
}

export interface RevenueStream {
  id: string;
  source: 'primary_sales' | 'resale_royalties' | 'merchandise' | 'exclusive_content' | 'meet_greet' | 'sponsorship';
  name: string;
  description: string;
  amount: number;
  percentage: number; // of total revenue
  trend: 'increasing' | 'stable' | 'decreasing';
  monthlyGrowth: number;
  yearlyGrowth: number;
  projectedAnnual: number;
}

export interface EventRevenue {
  eventId: string;
  eventName: string;
  eventDate: string;
  venue: {
    name: string;
    location: string;
    split: number; // venue's percentage
  };
  ticketSales: {
    gross: number;
    artistShare: number;
    venueShare: number;
    platformFee: number;
    net: number;
  };
  breakdown: {
    tierName: string;
    ticketsSold: number;
    price: number;
    revenue: number;
    percentage: number;
  }[];
  additionalRevenue: {
    merchandise?: number;
    meetGreet?: number;
    exclusiveContent?: number;
    sponsorship?: number;
  };
  resaleMetrics: {
    resoldTickets: number;
    resaleVolume: number;
    royaltiesEarned: number;
    averageMarkup: number;
  };
  expenses: {
    travel?: number;
    accommodation?: number;
    crew?: number;
    equipment?: number;
    marketing?: number;
    other?: number;
    total: number;
  };
  netProfit: number;
  profitMargin: number;
  roi: number;
}

export interface RevenueForecasting {
  timeframe: 'monthly' | 'quarterly' | 'yearly';
  scenarios: {
    conservative: {
      revenue: number;
      confidence: number;
      assumptions: string[];
    };
    likely: {
      revenue: number;
      confidence: number;
      assumptions: string[];
    };
    optimistic: {
      revenue: number;
      confidence: number;
      assumptions: string[];
    };
  };
  growthDrivers: {
    factor: string;
    impact: number; // % increase
    probability: number; // % chance
    description: string;
  }[];
  risks: {
    factor: string;
    impact: number; // % decrease
    probability: number; // % chance
    mitigation: string;
  }[];
  recommendations: {
    priority: 'high' | 'medium' | 'low';
    action: string;
    expectedImpact: number;
    timeframe: string;
    difficulty: 'easy' | 'medium' | 'hard';
  }[];
}

export interface PayoutSchedule {
  id: string;
  eventId: string;
  eventName: string;
  amount: number;
  currency: 'USD' | 'SOL' | 'USDC';
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'disputed';
  scheduledDate: string;
  actualDate?: string;
  method: 'bank_transfer' | 'crypto_wallet' | 'paypal' | 'wire';
  fees: number;
  netAmount: number;
  breakdown: {
    ticketSales: number;
    resaleRoyalties: number;
    additionalRevenue: number;
    deductions: number;
  };
  taxInfo: {
    taxableAmount: number;
    withheld: number;
    form1099Generated: boolean;
  };
}

export interface RevenueComparison {
  period: string;
  metrics: {
    totalRevenue: {
      current: number;
      previous: number;
      change: number;
      changePercent: number;
    };
    eventsCount: {
      current: number;
      previous: number;
      change: number;
    };
    averageEventRevenue: {
      current: number;
      previous: number;
      change: number;
      changePercent: number;
    };
    fanEngagement: {
      current: number;
      previous: number;
      change: number;
    };
    profitMargin: {
      current: number;
      previous: number;
      change: number;
    };
  };
  topPerformingEvents: {
    eventName: string;
    revenue: number;
    profitMargin: number;
    fanCount: number;
  }[];
  insights: string[];
  recommendations: string[];
}

export interface MarketingROI {
  campaignId: string;
  campaignName: string;
  channel: 'social_media' | 'email' | 'influencer' | 'paid_ads' | 'pr' | 'organic';
  spend: number;
  attributedRevenue: number;
  attributedTickets: number;
  roi: number;
  costPerTicket: number;
  conversionRate: number;
  timeframe: {
    start: string;
    end: string;
    duration: number; // days
  };
  metrics: {
    impressions?: number;
    clicks?: number;
    engagement?: number;
    reach?: number;
  };
  performance: 'excellent' | 'good' | 'average' | 'poor';
}

export interface FinancialReport {
  period: {
    start: string;
    end: string;
    type: 'monthly' | 'quarterly' | 'yearly';
  };
  summary: {
    totalRevenue: number;
    totalExpenses: number;
    netIncome: number;
    profitMargin: number;
    taxLiability: number;
    cashFlow: number;
  };
  revenueBreakdown: RevenueStream[];
  expenseBreakdown: {
    category: string;
    amount: number;
    percentage: number;
    trend: 'increasing' | 'stable' | 'decreasing';
  }[];
  keyMetrics: {
    revenuePerEvent: number;
    revenuePerFan: number;
    fanLifetimeValue: number;
    customerAcquisitionCost: number;
    paybackPeriod: number; // months
  };
  yearOverYear: {
    revenueGrowth: number;
    profitGrowth: number;
    eventGrowth: number;
    fanGrowth: number;
  };
  goals: {
    name: string;
    target: number;
    actual: number;
    progress: number; // percentage
    onTrack: boolean;
  }[];
}

export interface TaxDocument {
  id: string;
  type: '1099-MISC' | '1099-K' | 'Invoice' | 'Receipt';
  year: number;
  amount: number;
  issuer: string;
  category: string;
  downloadUrl: string;
  generatedDate: string;
  description: string;
}

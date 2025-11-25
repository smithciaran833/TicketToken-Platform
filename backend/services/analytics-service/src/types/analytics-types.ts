// Analytics Service Type Definitions
export interface AttendanceMetadata {
  entryTime: Date;
  gate: string;
  scannerUsed: string;
  staffMember: string;
}

export interface AttendanceHeatmapData {
  timeSlots: Array<{
    timeSlot: string;
    count: number;
    percentage: number;
  }>;
  sections: Array<{
    sectionId: string;
    count: number;
    capacity: number;
    utilizationRate: number;
  }>;
  heatmapGrid: number[][];
}

export interface RevenueProjectionData {
  eventId: string;
  currentRevenue: number;
  projectedRevenue: number;
  confidence: number;
  methodology: string;
}

export interface EventData {
  id: string;
  title: string;
  date: Date;
  capacity: number;
  total_tickets: number;
  tickets_sold: number;
  ticketsSold: number;
  revenue: number;
  general_price: number;
  priceRange: {
    min: number;
    max: number;
  };
}

export interface SalesHistoryEntry {
  date: Date;
  tickets_sold: string;
  ticketsSold: number;
  revenue: number;
  tier: string;
  price: number;
}

export interface TrendData {
  industryTrends: Array<{
    category: string;
    trend: string;
    impact: number;
    confidence: number;
  }>;
  artistTrends: Array<{
    artistId: string;
    popularity: number;
    growthRate: number;
    fanEngagement: number;
  }>;
  marketTrends: Array<{
    market: string;
    demand: number;
    pricePoint: number;
    competition: number;
  }>;
  technologyTrends: Array<{
    technology: string;
    adoption: number;
    impact: string;
  }>;
  predictions: Array<{
    metric: string;
    currentValue: number;
    predictedValue: number;
    timeframe: string;
    confidence: number;
  }>;
}

export interface AuthenticatedUser {
  id: string;
  userId: string;
  email: string;
  role: string;
  tenantId: string;
  permissions: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  capacity: number;
  sold: number;
  revenue: number;
}

export interface OptimalPricingResult {
  recommendations: Array<{
    tierId: string;
    currentPrice: number;
    suggestedPrice: number;
    expectedIncrease: number;
    reasoning: string;
  }>;
  totalRevenue: number;
  projectedIncrease: number;
  confidence: number;
}

export interface DemographicCriteria {
  ageRange?: [number, number];
  location?: string[];
  purchaseHistory?: string;
  eventTypes?: string[];
  priceRange?: [number, number];
}

export interface PricingData {
  eventId: string;
  competitor: string;
  eventType: string;
  baseFee: number;
  serviceFee: number;
  totalFee: number;
  lastUpdated: Date;
  prices: Array<{
    tier: string;
    price: number;
    availability: boolean;
  }>;
  timestamp: Date;
}

export interface CityRecommendation {
  name: string;
  state: string;
  country: string;
  similarity: number;
  marketPotential: number;
  reasoning: string[];
}

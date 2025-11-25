// Secure type definitions to replace 'any' types

export interface EventData {
  id: string;
  name: string;
  date: Date;
  capacity: number;
  venue: string;
  category: string;
  price: number;
  artist: string;
}

export interface HistoricalData {
  eventId: string;
  date: Date;
  ticketsSold: number;
  revenue: number;
  demand: number;
}

export interface PricingTier {
  name: string;
  price: number;
  capacity: number;
  sold: number;
}

export interface OptimalLaunchResult {
  recommendedDate: Date;
  confidence: number;
  reasoning: string[];
  marketConditions: string;
}

export interface PredictionResult {
  timeframe: string;
  expectedDemand: number;
  confidence: number;
  factors: string[];
}

export interface OptimizationResult {
  tierPricing: Array<{
    tier: string;
    currentPrice: number;
    optimalPrice: number;
    impact: number;
  }>;
  totalRevenue: number;
  confidence: number;
}

export interface PeakDemandPeriod {
  start: Date;
  end: Date;
  intensity: number;
}

export interface RecommendationResult {
  action: string;
  timing: string;
  impact: string;
}

export interface ElasticityFactors {
  price: number;
  competition: number;
  timing: number;
}

export interface ExternalFactor {
  factor: string;
  impact: number;
  confidence: number;
}

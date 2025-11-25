import { z } from 'zod';

// Event analytics request schemas
export const EventAnalyticsRequestSchema = z.object({
  eventId: z.string().uuid(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  granularity: z.enum(['hour', 'day', 'week']).default('day')
});

export const AttendanceRequestSchema = z.object({
  eventId: z.string().uuid(),
  includeHeatmap: z.boolean().default(false),
  sectionFilter: z.array(z.string()).optional()
});

export const RevenueProjectionRequestSchema = z.object({
  eventId: z.string().uuid(),
  projectionDays: z.number().min(1).max(365).default(30),
  includeConfidenceInterval: z.boolean().default(true)
});

export const DemographicsRequestSchema = z.object({
  eventId: z.string().uuid(),
  criteria: z.object({
    ageRange: z.tuple([z.number().min(0), z.number().max(120)]).optional(),
    location: z.array(z.string()).optional(),
    purchaseHistory: z.string().optional(),
    eventTypes: z.array(z.string()).optional(),
    priceRange: z.tuple([z.number().min(0), z.number().max(10000)]).optional()
  }).optional()
});

export const PriceOptimizationRequestSchema = z.object({
  eventId: z.string().uuid(),
  targetMetric: z.enum(['revenue', 'attendance', 'profit']).default('revenue'),
  constraints: z.object({
    maxPriceIncrease: z.number().min(0).max(200).default(50),
    minPriceDecrease: z.number().min(0).max(50).default(20)
  }).optional()
});

export const CompetitorAnalysisRequestSchema = z.object({
  eventId: z.string().uuid(),
  includeHistorical: z.boolean().default(true),
  competitorFilter: z.array(z.string()).optional()
});

export const TrendAnalysisRequestSchema = z.object({
  timeframe: z.enum(['week', 'month', 'quarter', 'year']).default('month'),
  categories: z.array(z.enum(['industry', 'artist', 'market', 'technology'])).default(['industry', 'market']),
  includePredictions: z.boolean().default(false)
});

// Export types from schemas
export type EventAnalyticsRequest = z.infer<typeof EventAnalyticsRequestSchema>;
export type AttendanceRequest = z.infer<typeof AttendanceRequestSchema>;
export type RevenueProjectionRequest = z.infer<typeof RevenueProjectionRequestSchema>;
export type DemographicsRequest = z.infer<typeof DemographicsRequestSchema>;
export type PriceOptimizationRequest = z.infer<typeof PriceOptimizationRequestSchema>;
export type CompetitorAnalysisRequest = z.infer<typeof CompetitorAnalysisRequestSchema>;
export type TrendAnalysisRequest = z.infer<typeof TrendAnalysisRequestSchema>;

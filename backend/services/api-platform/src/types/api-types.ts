// API Platform Type Definitions
export interface RateLimitResponse {
  msBeforeNext: number;
  totalHits: number;
  remainingPoints: number;
}

export interface WebhookError extends Error {
  response?: {
    status: number;
    statusText: string;
  };
  code?: string;
  statusCode?: number;
}

export interface ApiTier {
  name: 'starter' | 'professional' | 'enterprise';
  requestsPerMinute: number;
  requestsPerDay: number;
  features: string[];
}

export interface HandlebarsHelper {
  (a: unknown, b: unknown): boolean;
}

export interface HandlebarsJsonHelper {
  (obj: unknown): string;
}

export interface SanitizedObject {
  [key: string]: unknown;
}

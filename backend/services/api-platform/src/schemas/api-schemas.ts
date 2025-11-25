import { z } from 'zod';

// API Key validation
export const CreateApiKeySchema = z.object({
  name: z.string().min(1).max(100),
  tier: z.enum(['free', 'basic', 'premium', 'enterprise']),
  permissions: z.array(z.string()).optional(),
  rateLimit: z.number().positive().optional()
});

// Webhook validation
export const WebhookSchema = z.object({
  url: z.string().url(),
  events: z.array(z.string()),
  secret: z.string().min(16).optional()
});

// Rate limit validation
export const RateLimitSchema = z.object({
  requests: z.number().positive(),
  window: z.number().positive(),
  keyId: z.string().uuid()
});

// General request validation
export const PaginationSchema = z.object({
  page: z.number().positive().default(1),
  limit: z.number().positive().max(100).default(20)
});

export type CreateApiKeyRequest = z.infer<typeof CreateApiKeySchema>;
export type WebhookRequest = z.infer<typeof WebhookSchema>;
export type RateLimitRequest = z.infer<typeof RateLimitSchema>;
export type PaginationRequest = z.infer<typeof PaginationSchema>;

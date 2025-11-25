// Cache Service Type Definitions
export interface CacheItem {
  value: unknown;
  ttl: number;
  timestamp: number;
}

export interface CacheStats {
  hits: number;
  misses: number;
  hitRate: number;
  totalKeys: number;
  memoryUsage: number;
  queueSize?: number;
  total?: number;
  distributionId?: string;
  lastHour?: number;
  [key: string]: unknown;
}

export interface QueryCacheItem {
  sql: string;
  params: unknown[];
  result: unknown;
  ttl: number;
  timestamp?: number;
}

export interface BlockchainCacheItem {
  signature?: string;
  slot?: number;
  blockTime?: number;
  status?: string;
  fee?: number;
  timestamp?: number;
  height?: number;
  rpcEndpoint?: string;
  [key: string]: unknown;
}

export interface CDNMetadata {
  contentType: string;
  cacheControl: string;
  lastModified: Date;
  etag: string;
  version?: string;
  type?: string;
  [key: string]: unknown;
}

export interface InvalidationData {
  eventId?: string;
  userId?: string;
  sellerId?: string;
  [key: string]: unknown;
}

export interface InvalidationRule {
  eventType: string;
  generatePatterns: (entityId: string, data?: InvalidationData) => string[];
}

export interface LogMetadata {
  [key: string]: unknown;
}

import { Request, Response, NextFunction } from 'express';
import { Redis } from 'ioredis';

interface RateLimitOptions {
  windowMs: number;
  max: number;
  keyGenerator?: (req: Request) => string;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
}

export class AdvancedRateLimit {
  private redis: Redis;

  constructor() {
    this.redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
  }

  create(options: RateLimitOptions) {
    return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
      const key = options.keyGenerator ? options.keyGenerator(req) : `ratelimit:${req.ip}`;
      const window = Math.floor(Date.now() / options.windowMs);
      const redisKey = `${key}:${window}`;

      try {
        const current = await this.redis.incr(redisKey);
        
        if (current === 1) {
          await this.redis.expire(redisKey, Math.ceil(options.windowMs / 1000));
        }

        if (current > options.max) {
          res.status(429).json({
            error: 'Too many requests',
            retryAfter: Math.ceil(options.windowMs / 1000)
          });
          return;
        }

        // Add rate limit headers
        res.setHeader('X-RateLimit-Limit', options.max);
        res.setHeader('X-RateLimit-Remaining', Math.max(0, options.max - current));
        res.setHeader('X-RateLimit-Reset', (Date.now() + options.windowMs).toString());

        next();
      } catch (error) {
        // Fail open - don't block on Redis errors
        next();
      }
    };
  }

  // Adaptive rate limiting based on user behavior
  createAdaptive() {
    return this.create({
      windowMs: 60000, // 1 minute
      max: 100, // Base limit
      keyGenerator: (req: Request) => {
        const userAgent = req.get('User-Agent') || 'unknown';
        const isMobile = /Mobile|Android|iPhone/.test(userAgent);
        const isBot = /bot|crawler|spider/i.test(userAgent);
        
        if (isBot) return `bot:${req.ip}`;
        if (isMobile) return `mobile:${req.ip}`;
        return `desktop:${req.ip}`;
      }
    });
  }
}

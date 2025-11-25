import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import compression from 'compression';
import morgan from 'morgan';
import { createServer } from 'http';
import { Server } from 'socket.io';
import Redis from 'ioredis';
import { Pool } from 'pg';
import { authenticateJWT, validateEventAccess } from './middleware/auth';
import { validateEventId } from './middleware/validation';
import dotenv from 'dotenv';
import winston from 'winston';

// Import all analytics modules
import { SalesTracker } from './realtime/salesTracking';
import { AttendanceMonitor } from './realtime/attendanceMonitor';
import { RevenueStream } from './realtime/revenueStream';
import { SocialMetrics } from './realtime/socialMetrics';
import { DemographicsEngine } from './reporting/demographicsEngine';
import { GeographicHeatmap } from './reporting/geographicHeatmap';
import { PurchasePatterns } from './reporting/purchasePatterns';
import { PriceOptimization } from './reporting/priceOptimization';
import { CompetitorAnalysis } from './reporting/competitorAnalysis';
import { DemandForecasting } from './predictive/demandForecasting';
import { RevenueProjection } from './predictive/revenueProjection';
import { TrendAnalysis } from './predictive/trendAnalysis';

dotenv.config();

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
    new winston.transports.Console({ format: winston.format.simple() })
  ]
});

class AnalyticsService {
  private app: express.Application;
  private server: import("http").Server | null = null;
  private io: Server;
  private redis: Redis;
  private db: Pool;
  private salesTracker: SalesTracker;
  private attendanceMonitor: AttendanceMonitor;
  private revenueStream: RevenueStream;
  private socialMetrics: SocialMetrics;
  private demographicsEngine: DemographicsEngine;
  private geographicHeatmap: GeographicHeatmap;
  private purchasePatterns: PurchasePatterns;
  private priceOptimization: PriceOptimization;
  private competitorAnalysis: CompetitorAnalysis;
  private demandForecasting: DemandForecasting;
  private revenueProjection: RevenueProjection;
  private trendAnalysis: TrendAnalysis;

  constructor() {
    this.app = express();
    this.server = createServer(this.app);
    this.io = new Server(this.server, {
      cors: { origin: process.env.CORS_ORIGIN || "https://app.tickettoken.io", methods: ["GET", "POST"] }
    });
    this.initializeDatabase();
    this.initializeRedis();
    this.initializeMiddleware();
    this.initializeAnalyticsModules();
    this.initializeRoutes();
  }

  private initializeDatabase(): void {
    this.db = new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      database: process.env.DB_NAME || 'tickettoken',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'password',
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }

  private initializeRedis(): void {
    this.redis = new Redis({
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      maxRetriesPerRequest: 3,
    });
  }

  private initializeMiddleware(): void {
    this.app.use(helmet());
    this.app.use(cors());
    this.app.use(compression());
    this.app.use(morgan('combined'));
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(rateLimit({ windowMs: 60 * 1000, max: 1000 }));
  }

  private initializeAnalyticsModules(): void {
    this.salesTracker = new SalesTracker(this.redis, this.db);
    this.attendanceMonitor = new AttendanceMonitor(this.redis, this.db);
    this.revenueStream = new RevenueStream(this.redis, this.db);
    this.socialMetrics = new SocialMetrics(this.db, this.redis);
    this.demographicsEngine = new DemographicsEngine(this.db, this.redis);
    this.geographicHeatmap = new GeographicHeatmap(this.db, this.redis);
    this.purchasePatterns = new PurchasePatterns(this.db, this.redis);
    this.priceOptimization = new PriceOptimization(this.db, this.redis);
    this.competitorAnalysis = new CompetitorAnalysis(this.db, this.redis);
    this.demandForecasting = new DemandForecasting(this.db, this.redis);
    this.revenueProjection = new RevenueProjection(this.db, this.redis);
    this.trendAnalysis = new TrendAnalysis(this.db, this.redis);
  }

  private initializeRoutes(): void {
    this.app.get('/health', (req, res) => {
      res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    this.app.get('/analytics/social/:eventId', 
      authenticateJWT, 
      validateEventId, 
      validateEventAccess,
      async (req, res) => {
        try {
          const metrics = await this.socialMetrics.trackSocialMetrics(req.params.eventId);
          res.json(metrics);
        } catch (error) {
          console.error('Social metrics error:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      }
    );

    this.app.get('/analytics/purchase-patterns/:eventId',
      authenticateJWT,
      validateEventId,
      validateEventAccess,
      async (req, res) => {
        try {
          const patterns = await this.purchasePatterns.analyzePurchasePatterns(req.params.eventId);
          res.json(patterns);
        } catch (error) {
          console.error('Purchase patterns error:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      }
    );

    this.app.get('/analytics/price-optimization/:eventId',
      authenticateJWT,
      validateEventId,
      validateEventAccess,
      async (req, res) => {
        try {
          const optimization = await this.priceOptimization.optimizePricing(req.params.eventId);
          res.json(optimization);
        } catch (error) {
          console.error('Price optimization error:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      }
    );

    this.app.get('/analytics/revenue-projection/:eventId',
      authenticateJWT,
      validateEventId,
      validateEventAccess,
      async (req, res) => {
        try {
          const projection = await this.revenueProjection.projectRevenue(req.params.eventId);
          res.json(projection);
        } catch (error) {
          console.error('Revenue projection error:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      }
    );

    this.app.get('/analytics/trends',
      authenticateJWT,
      async (req, res) => {
        try {
          const trends = await this.trendAnalysis.analyzeTrends();
          res.json(trends);
        } catch (error) {
          console.error('Trends analysis error:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      }
    );
  }

  public async start(): Promise<void> {
    const port = process.env.PORT || 3001;
    try {
      await this.db.query('SELECT 1');
      await this.redis.ping();
      this.server.listen(port, () => {
        logger.info(`Analytics service running on port ${port}`);
      });
    } catch (error) {
      logger.error('Failed to start:', error);
      process.exit(1);
    }
  }
}

const analyticsService = new AnalyticsService();
analyticsService.start().catch(console.error);

export default AnalyticsService;

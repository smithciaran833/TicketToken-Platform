import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import * as winston from 'winston';

// Create correlation-aware logger
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/correlation.log' })
  ]
});

export const correlationIdMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // Generate or use existing correlation ID
  const correlationId = req.headers['x-correlation-id'] as string || uuidv4();
  
  // Add to request headers
  req.headers['x-correlation-id'] = correlationId;
  
  // Add to response headers
  res.setHeader('X-Correlation-ID', correlationId);
  
  // Override console methods with correlation-aware logging
  const originalConsole = { ...console };
  
  console.log = (...args: unknown[]) => {
    logger.info(args.join(' '), { correlationId });
  };
  
  console.error = (...args: unknown[]) => {
    logger.error(args.join(' '), { correlationId });
  };
  
  console.warn = (...args: unknown[]) => {
    logger.warn(args.join(' '), { correlationId });
  };
  
  // Restore original console after request
  res.on('finish', () => {
    Object.assign(console, originalConsole);
  });
  
  next();
};

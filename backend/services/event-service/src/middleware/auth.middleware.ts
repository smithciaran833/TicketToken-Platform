import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { logger } from '../config/logger.config';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    logger.warn('Access denied: No token provided', { ip: req.ip, url: req.url });
    return res.status(401).json({ 
      success: false, 
      message: 'Access denied. No token provided.' 
    });
  }

  try {
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      logger.error('JWT_SECRET not configured');
      return res.status(500).json({ 
        success: false, 
        message: 'Server configuration error' 
      });
    }

    const decoded = jwt.verify(token, jwtSecret) as { id: string; email: string; role: string };
    req.user = decoded;
    
    logger.info('User authenticated successfully', { 
      userId: decoded.id, 
      email: decoded.email 
    });
    
    next();
  } catch (error) {
    logger.warn('Invalid token provided', { 
      ip: req.ip, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
    
    return res.status(403).json({ 
      success: false, 
      message: 'Invalid token.' 
    });
  }
};

export const requireRole = (role: string) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Authentication required' 
      });
    }

    if (req.user.role !== role && req.user.role !== 'admin') {
      logger.warn('Access denied: Insufficient permissions', { 
        userId: req.user.id, 
        requiredRole: role, 
        userRole: req.user.role 
      });
      
      return res.status(403).json({ 
        success: false, 
        message: 'Insufficient permissions' 
      });
    }

    next();
  };
};

export const optionalAuth = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return next(); // Continue without authentication
  }

  try {
    const jwtSecret = process.env.JWT_SECRET;
    if (jwtSecret) {
      const decoded = jwt.verify(token, jwtSecret) as { id: string; email: string; role: string };
      req.user = decoded;
    }
  } catch (error) {
    // Log but don't fail - optional auth
    logger.debug('Optional auth failed', { error: error instanceof Error ? error.message : 'Unknown' });
  }

  next();
};

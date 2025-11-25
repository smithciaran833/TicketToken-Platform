import { Request, Response, NextFunction } from 'express';
import { filterXSS } from 'xss';
import { SanitizedObject } from "../types/api-types";

export const sanitizeInput = (req: Request, res: Response, next: NextFunction): void => {
  // Sanitize request body
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeObject(req.body);
  }
  
  // Sanitize query parameters - cast to any for Express compatibility
  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeObject(req.query) as any;
  }
  
  next();
};

function sanitizeObject(obj: unknown): unknown {
  if (typeof obj === 'string') {
    return filterXSS(obj);
  }
  
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObject);
  }
  
  if (obj && typeof obj === 'object') {
    const sanitized: SanitizedObject = {};
    // Use Object.entries to avoid index signature issues
    Object.entries(obj).forEach(([key, value]) => {
      sanitized[key] = sanitizeObject(value);
    });
    return sanitized;
  }
  
  return obj;
}

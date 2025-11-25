import { Request, Response, NextFunction } from 'express';
import filterXSS from 'xss';

export const sanitizeInputs = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Sanitize request body
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeObject(req.body) as typeof req.body;
  }

  // Sanitize query parameters
  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeObject(req.query) as typeof req.query;
  }

  // Sanitize URL parameters
  if (req.params && typeof req.params === 'object') {
    req.params = sanitizeObject(req.params) as typeof req.params;
  }

  next();
};

function sanitizeObject(obj: Record<string, unknown>): Record<string, unknown> {
  if (typeof obj !== 'object' || obj === null) {
    return sanitizeValue(obj) as Record<string, unknown>;
  }

  const sanitized: Record<string, unknown> = {};
  
  for (const [key, value] of Object.entries(obj)) {
    const cleanKey = filterXSS(key);
    if (typeof value === 'object' && value !== null) {
      sanitized[cleanKey] = sanitizeObject(value as Record<string, unknown>);
    } else {
      sanitized[cleanKey] = sanitizeValue(value);
    }
  }
  
  return sanitized;
}

function sanitizeValue(value: unknown): unknown {
  if (typeof value === 'string') {
    return filterXSS(value);
  }
  return value;
}

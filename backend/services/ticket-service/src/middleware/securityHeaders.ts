import { Request, Response, NextFunction } from 'express';

export function advancedSecurityHeaders(req: Request, res: Response, next: NextFunction): void {
  // Strict Transport Security (2 years)
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  
  // Content Security Policy (Ultra-strict)
  res.setHeader('Content-Security-Policy', 
    "default-src 'none'; " +
    "script-src 'self' 'unsafe-inline' js.stripe.com; " +
    "style-src 'self' 'unsafe-inline' fonts.googleapis.com; " +
    "font-src 'self' fonts.gstatic.com; " +
    "img-src 'self' data: *.amazonaws.com; " +
    "connect-src 'self' api.stripe.com *.solana.com; " +
    "frame-ancestors 'none'; " +
    "base-uri 'self'; " +
    "form-action 'self'"
  );
  
  // Prevent MIME type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');
  
  // Prevent clickjacking
  res.setHeader('X-Frame-Options', 'DENY');
  
  // XSS Protection
  res.setHeader('X-XSS-Protection', '1; mode=block');
  
  // Referrer Policy
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Permissions Policy (restrict dangerous APIs)
  res.setHeader('Permissions-Policy', 
    'geolocation=(), microphone=(), camera=(), payment=(), usb=(), magnetometer=(), gyroscope=()'
  );
  
  // Remove server fingerprinting
  res.removeHeader('X-Powered-By');
  res.setHeader('Server', 'TicketToken');
  
  next();
}

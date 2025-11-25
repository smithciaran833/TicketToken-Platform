import express from 'express';
import { advancedSecurityHeaders } from './middleware/securityHeaders';
import { sanitizeInputs } from './middleware/inputSanitization';
import { correlationIdMiddleware } from './middleware/correlationId';
import { AdvancedRateLimit } from './middleware/advancedRateLimit';

const app = express();

// Enterprise+ Security Middleware Stack
app.use(correlationIdMiddleware);
app.use(advancedSecurityHeaders);
app.use(sanitizeInputs);

// Advanced rate limiting
const rateLimiter = new AdvancedRateLimit();
app.use(rateLimiter.createAdaptive());

// Standard middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    correlationId: req.headers["x-correlation-id"] as string 
  });
});

export default app;

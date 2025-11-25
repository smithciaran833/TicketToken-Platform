import request from 'supertest';
import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { TicketModule } from '../ticket.module';

describe('Enterprise+ Security Tests', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [TicketModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  describe('Advanced Security Headers', () => {
    it('should include all enterprise security headers', async () => {
      const response = await request(app.getHttpServer())
        .get('/health')
        .expect(200);

      expect(response.headers['strict-transport-security']).toContain('max-age=63072000');
      expect(response.headers['content-security-policy']).toContain("default-src 'none'");
      expect(response.headers['x-content-type-options']).toBe('nosniff');
      expect(response.headers['x-frame-options']).toBe('DENY');
      expect(response.headers['x-xss-protection']).toBe('1; mode=block');
      expect(response.headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
      expect(response.headers['permissions-policy']).toContain('geolocation=()');
      expect(response.headers['server']).toBe('TicketToken');
    });
  });

  describe('Advanced Rate Limiting', () => {
    it('should implement distributed rate limiting', async () => {
      const promises = Array(150).fill(0).map(() => 
        request(app.getHttpServer()).get('/health')
      );

      const responses = await Promise.all(promises);
      const rateLimited = responses.filter(r => r.status === 429);
      
      expect(rateLimited.length).toBeGreaterThan(0);
      
      // Check rate limit headers
      const successResponse = responses.find(r => r.status === 200);
      expect(successResponse?.headers['x-ratelimit-limit']).toBeDefined();
      expect(successResponse?.headers['x-ratelimit-remaining']).toBeDefined();
    });
  });

  describe('Input Sanitization', () => {
    it('should sanitize XSS attempts', async () => {
      const xssPayloads = [
        '<script>alert("xss")</script>',
        '<img src="x" onerror="alert(1)">',
        'javascript:alert(1)',
        '<svg onload="alert(1)">'
      ];

      for (const payload of xssPayloads) {
        const response = await request(app.getHttpServer())
          .post('/tickets/validate')
          .send({ qrData: payload, eventId: 'test' });
        
        // Should not contain the original malicious payload
        expect(JSON.stringify(response.body)).not.toContain('<script');
        expect(JSON.stringify(response.body)).not.toContain('onerror');
        expect(JSON.stringify(response.body)).not.toContain('javascript:');
      }
    });

    it('should prevent SQL injection', async () => {
      const sqlPayloads = [
        "'; DROP TABLE users; --",
        "1' OR '1'='1",
        "admin'--",
        "1; DELETE FROM tickets; --"
      ];

      for (const payload of sqlPayloads) {
        const response = await request(app.getHttpServer())
          .get(`/tickets/${payload}`)
          .expect(400);
      }
    });
  });

  describe('Correlation ID Tracking', () => {
    it('should add correlation IDs to responses', async () => {
      const response = await request(app.getHttpServer())
        .get('/health')
        .expect(200);

      expect(response.headers['x-correlation-id']).toBeDefined();
      expect(response.headers['x-correlation-id']).toMatch(/^[0-9a-f-]{36}$/); // UUID format
    });

    it('should preserve provided correlation IDs', async () => {
      const correlationId = 'test-correlation-123';
      
      const response = await request(app.getHttpServer())
        .get('/health')
        .set('X-Correlation-ID', correlationId)
        .expect(200);

      expect(response.headers['x-correlation-id']).toBe(correlationId);
    });
  });

  afterAll(async () => {
    await app.close();
  });
});

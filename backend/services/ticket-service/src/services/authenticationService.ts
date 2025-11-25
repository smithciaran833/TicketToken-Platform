import { Injectable, Logger } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

@Injectable()
export class AuthenticationService {
  private readonly logger = new Logger(AuthenticationService.name);
  private readonly jwtSecret: string;

  constructor() {
    this.jwtSecret = process.env.JWT_SECRET || (() => {
      throw new Error('JWT_SECRET environment variable is required');
    })();
  }

  verifyToken(token: string): { valid: boolean; payload?: JWTPayload; error?: string } {
    try {
      const payload = jwt.verify(token, this.jwtSecret) as JWTPayload;
      
      this.logger.log(`Token verified successfully for user: ${payload.userId}`);
      return { valid: true, payload };
    } catch (error) {
      this.logger.warn(`Token verification failed: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      return { valid: false, error: error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Token verification failed' };
    }
  }

  generateToken(userId: string, email: string, role: string): string {
    const payload: Omit<JWTPayload, 'iat' | 'exp'> = {
      userId,
      email,
      role
    };

    const token = jwt.sign(payload, this.jwtSecret, {
      expiresIn: '24h',
      issuer: 'tickettoken'
    });

    this.logger.log(`Generated token for user: ${userId}`);
    return token;
  }

  requireAuth(token?: string): { authorized: boolean; user?: JWTPayload; error?: string } {
    if (!token) {
      return { authorized: false, error: 'No token provided' };
    }

    const result = this.verifyToken(token);
    if (!result.valid || !result.payload) {
      return { 
        authorized: false, 
        ...(result.error && { error: result.error })
      };
    }

    return { authorized: true, user: result.payload };
  }
}

import { Injectable, Logger } from '@nestjs/common';

interface SecurityEvent {
  type: 'AUTHENTICATION_FAILURE' | 'RATE_LIMIT_HIT' | 'SUSPICIOUS_ACTIVITY' | 'DATA_BREACH_ATTEMPT';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  source: string;
  details: Record<string, unknown>;
  timestamp: Date;
}

@Injectable()
export class SecurityMonitoringService {
  private readonly logger = new Logger(SecurityMonitoringService.name);
  private securityEvents: SecurityEvent[] = [];

  logSecurityEvent(event: Omit<SecurityEvent, 'timestamp'>): void {
    const securityEvent: SecurityEvent = {
      ...event,
      timestamp: new Date()
    };

    this.securityEvents.push(securityEvent);
    
    // Log with appropriate level
    switch (event.severity) {
      case 'CRITICAL':
        this.logger.error(`SECURITY ALERT: ${event.type}`, event.details);
        this.sendAlert(securityEvent);
        break;
      case 'HIGH':
        this.logger.warn(`Security concern: ${event.type}`, event.details);
        break;
      default:
        this.logger.log(`Security event: ${event.type}`, event.details);
    }

    // Keep only last 1000 events
    if (this.securityEvents.length > 1000) {
      this.securityEvents = this.securityEvents.slice(-1000);
    }
  }

  private async sendAlert(event: SecurityEvent): Promise<void> {
    // In production, send to monitoring system (PagerDuty, Slack, etc.)
    this.logger.error(`🚨 CRITICAL SECURITY ALERT: ${event.type}`, {
      severity: event.severity,
      source: event.source,
      details: event.details,
      timestamp: event.timestamp
    });
  }

  getSecurityMetrics(): {
    totalEvents: number;
    criticalEvents: number;
    recentEvents: SecurityEvent[];
  } {
    const last24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const recentEvents = this.securityEvents.filter(e => e.timestamp >= last24Hours);
    const criticalEvents = recentEvents.filter(e => e.severity === 'CRITICAL').length;

    return {
      totalEvents: this.securityEvents.length,
      criticalEvents,
      recentEvents: recentEvents.slice(-50) // Last 50 events
    };
  }
}

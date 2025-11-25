import { ScanAttempt } from "../types/validation";
import { Logger } from '@nestjs/common';

export class FraudDetectionService {
  private readonly logger = new Logger(FraudDetectionService.name);
  private scanAttempts: ScanAttempt[] = [];
  private readonly MAX_SCAN_ATTEMPTS = 5;
  private readonly SCAN_WINDOW_MS = 60000; // 1 minute

  async validateTicketScan(
    ticketId: string,
    gateId: string,
    staffId: string,
    ipAddress?: string,
    userAgent?: string
  ): Promise<{ valid: boolean; reason?: string }> {
    try {
      // Check for suspicious scanning patterns
      const suspiciousActivity = await this.detectSuspiciousActivity(ticketId, gateId, staffId);
      
      if (suspiciousActivity.detected) {
        this.logger.warn(`Suspicious activity detected: ${suspiciousActivity.reason || 'Unknown reason'}`);
        return { 
          valid: false, 
          ...(suspiciousActivity.reason && { reason: suspiciousActivity.reason })
        };
      }

      // Record the scan attempt
      const result: 'success' | 'invalid' = 'success';
      
      const scanAttempt: ScanAttempt = {
        ticketId,
        gateId,
        staffId,
        timestamp: new Date(),
        result,
        ...(ipAddress && { ipAddress }),
        ...(userAgent && { userAgent })
      };

      this.recordScanAttempt(scanAttempt);

      return { valid: true };
    } catch (error) {
      this.logger.error(`Fraud detection failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return { valid: false, reason: 'Validation error' };
    }
  }

  private async detectSuspiciousActivity(
    ticketId: string,
    gateId: string,
    staffId: string
  ): Promise<{ detected: boolean; reason?: string }> {
    const now = new Date();
    const windowStart = new Date(now.getTime() - this.SCAN_WINDOW_MS);

    // Check for rapid scanning from same staff
    const recentScans = this.scanAttempts.filter(
      scan => scan.staffId === staffId &&
              scan.timestamp >= windowStart &&
              scan.timestamp <= now
    );

    if (recentScans.length >= this.MAX_SCAN_ATTEMPTS) {
      return {
        detected: true,
        reason: `Too many scan attempts from staff ${staffId} in the last minute`
      };
    }

    // Check for duplicate ticket scans
    const duplicateScans = this.scanAttempts.filter(
      scan => scan.ticketId === ticketId &&
              scan.result === 'success' &&
              scan.timestamp >= windowStart
    );

    if (duplicateScans.length > 0) {
      return {
        detected: true,
        reason: `Ticket ${ticketId} already scanned recently`
      };
    }

    return { detected: false };
  }

  private recordScanAttempt(attempt: ScanAttempt): void {
    this.scanAttempts.push(attempt);
    
    if (this.scanAttempts.length > 1000) {
      this.scanAttempts = this.scanAttempts.slice(-1000);
    }

    this.logger.log(`Scan recorded: ${attempt.ticketId} at gate ${attempt.gateId} - ${attempt.result}`);
  }

  getScanAttempts(): ScanAttempt[] {
    return this.scanAttempts;
  }

  async getScanHistory(ticketId: string): Promise<ScanAttempt[]> {
    return this.scanAttempts.filter(scan => scan.ticketId === ticketId);
  }

  async getGateActivity(gateId: string): Promise<ScanAttempt[]> {
    return this.scanAttempts.filter(scan => scan.gateId === gateId);
  }
}

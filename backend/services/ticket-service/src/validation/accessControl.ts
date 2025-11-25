import { AccessLog, ValidationContext } from "../types/validation";
import { Logger } from '@nestjs/common';

export class AccessControlService {
  private readonly logger = new Logger(AccessControlService.name);
  private accessLogs: AccessLog[] = [];

  async validateStaffAccess(
    staffId: string,
    action: string,
    resource: string,
    context?: ValidationContext
  ): Promise<boolean> {
    try {
      // Validate staff permissions
      const hasPermission = await this.checkStaffPermission(staffId, action, resource);
      
      // Log the access attempt
      const logEntry: AccessLog = {
        id: `access-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        staffId,
        action,
        resource,
        timestamp: new Date(),
        success: hasPermission,
        ...(context?.gateId && { gateId: context.gateId }),
        ...(context?.eventId && { eventId: context.eventId }),
        ...(context?.ipAddress && { ipAddress: context.ipAddress }),
        ...(context?.userAgent && { userAgent: context.userAgent })
      };
      
      this.logAccess(logEntry);
      
      return hasPermission;
    } catch (error) {
      this.logger.error(`Access validation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return false;
    }
  }

  private async checkStaffPermission(staffId: string, action: string, resource: string): Promise<boolean> {
    // In production, this would check against a database or permission service
    this.logger.log(`Checking permission for staff ${staffId}: ${action} on ${resource}`);
    return true; // Mock implementation
  }

  private logAccess(log: AccessLog): void {
    this.accessLogs.push(log);
    this.logger.log(`Access logged: ${log.staffId} ${log.action} ${log.resource} - ${log.success ? 'SUCCESS' : 'DENIED'}`);
  }

  getAccessLogs(): AccessLog[] {
    return this.accessLogs;
  }

  async getStaffAccessHistory(staffId: string): Promise<AccessLog[]> {
    return this.accessLogs.filter(log => log.staffId === staffId);
  }
}

export interface AccessLog {
  id: string;
  staffId: string;
  action: string;
  resource: string;
  gateId?: string;
  eventId?: string;
  timestamp: Date;
  success: boolean;
  ipAddress?: string;
  userAgent?: string;
}

export interface ScanAttempt {
  ticketId: string;
  gateId: string;
  staffId: string;
  timestamp: Date;
  result: 'success' | 'invalid';
  ipAddress?: string;
  userAgent?: string;
}

export interface ValidationContext {
  gateId?: string;
  eventId?: string;
  ipAddress?: string;
  userAgent?: string;
}

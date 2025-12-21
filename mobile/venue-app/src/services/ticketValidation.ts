interface ValidationResult {
  valid: boolean;
  reason?: string;
  eventName?: string;
  tier?: string;
  seatInfo?: string;
  holderName?: string;
  ticketId?: string;
  timestamp?: number;
}

// Mock validation service
export const validateTicket = async (qrData: string): Promise<ValidationResult> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));

  try {
    // Parse QR code data
    const ticketData = JSON.parse(qrData);
    
    // Mock validation logic
    const mockDatabase = {
      'ticket_001': {
        valid: true,
        eventName: 'Miami Electronic Music Festival',
        tier: 'VIP',
        seatInfo: 'Section VIP, Row A, Seat 15',
        holderName: 'John Doe',
        used: false
      },
      'ticket_002': {
        valid: true,
        eventName: 'Hip Hop Underground',
        tier: 'General Admission',
        seatInfo: 'General Admission',
        holderName: 'Jane Smith',
        used: false
      }
    };

    const ticket = mockDatabase[ticketData.ticketId as keyof typeof mockDatabase];
    
    if (!ticket) {
      return {
        valid: false,
        reason: 'Ticket not found in system'
      };
    }

    if (ticket.used) {
      return {
        valid: false,
        reason: 'Ticket already used'
      };
    }

    // Random validation scenarios for testing
    const random = Math.random();
    
    if (random < 0.1) {
      return {
        valid: false,
        reason: 'Ticket has been reported as fraudulent'
      };
    }
    
    if (random < 0.15) {
      return {
        valid: false,
        reason: 'Ticket transfer not yet confirmed'
      };
    }

    // Mark ticket as used (in real implementation, this would be an API call)
    ticket.used = true;

    return {
      valid: true,
      eventName: ticket.eventName,
      tier: ticket.tier,
      seatInfo: ticket.seatInfo,
      holderName: ticket.holderName,
      ticketId: ticketData.ticketId,
      timestamp: Date.now()
    };

  } catch (error) {
    return {
      valid: false,
      reason: 'Invalid QR code format'
    };
  }
};

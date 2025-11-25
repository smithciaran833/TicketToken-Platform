// Simplified Anchor IDL types for ticket_core
export interface TicketCore {
  address: string;
  metadata: {
    name: string;
    version: string;
    spec: string;
  };
  instructions: any[];  // Keep as any for Anchor compatibility
  accounts: any[];      // Keep as any for Anchor compatibility  
  types: any[];         // Keep as any for Anchor compatibility
}

export interface EventAccount {
  id: string;
  title: string;
  price: number;
  capacity: number;
  ticketsSold: number;
}

export interface TicketAccount {
  id: string;
  eventId: string;
  owner: string;
  isUsed: boolean;
}

// Simplified IDL for development - using any for Anchor compatibility
export const TICKET_CORE_IDL: TicketCore = {
  address: "11111111111111111111111111111111",
  metadata: {
    name: "ticket_core",
    version: "0.1.0",
    spec: "0.1.0"
  },
  instructions: [],  // Simplified for compatibility
  accounts: [],      // Simplified for compatibility
  types: []          // Simplified for compatibility
};

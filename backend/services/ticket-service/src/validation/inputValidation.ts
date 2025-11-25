import { z } from 'zod';

// Ticket schemas
export const MintTicketSchema = z.object({
  eventId: z.string().min(1).max(100),
  walletAddress: z.string().min(32).max(44),
  tierIndex: z.number().int().min(0).max(10),
  quantity: z.number().int().min(1).max(10)
});

export const ValidateTicketSchema = z.object({
  qrData: z.string().min(1),
  eventId: z.string().min(1).max(100)
});

export const TransferTicketSchema = z.object({
  ticketId: z.string().min(1).max(100),
  newOwner: z.string().min(32).max(44),
  signature: z.string().min(1)
});

// Validation middleware
export function validateInput<T>(schema: z.ZodSchema<T>) {
  return (data: unknown): { valid: boolean; data?: T; errors?: string[] } => {
    try {
      const validatedData = schema.parse(data);
      return { valid: true, data: validatedData };
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.errors.map(err => `${err.path.join('.')}: ${err.message}`);
        return { valid: false, errors };
      }
      return { valid: false, errors: ['Validation failed'] };
    }
  };
}

// Usage helper
export const validators = {
  mintTicket: validateInput(MintTicketSchema),
  validateTicket: validateInput(ValidateTicketSchema),
  transferTicket: validateInput(TransferTicketSchema)
};

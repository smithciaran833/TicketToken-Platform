import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

const EventIdSchema = z.object({
  eventId: z.string().uuid('Invalid event ID format')
});

export const validateEventId = (req: Request, res: Response, next: NextFunction) => {
  try {
    EventIdSchema.parse(req.params);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: 'Invalid parameters',
        details: error.errors
      });
    }
    next(error);
  }
};

import { Request, Response } from "express";
import { logger } from "../config/logger.config";
import { Router } from 'express';
import { EventService } from '../services/eventService';
import { generalRateLimit, eventCreateRateLimit } from "../middleware/rateLimit.middleware";

const router = Router();
const eventService = new EventService();

// GET /api/events - List all events
router.get('/events', async (req, res) => {
  try {
    const events = await eventService.getAllEvents();
    res.json({ success: true, events });
  } catch (error) {
    logger.error('Get events error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/events - Create new event
// Protected: Create event requires authentication and special rate limiting
router.use("/events", eventCreateRateLimit);
router.post('/events', async (req, res) => {
  try {
    const eventData = req.body;
    
    // Validate required fields
    const required = ['name', 'description', 'startTime', 'endTime', 'venue', 'maxAttendees', 'ticketPrice', 'organizerId'];
    for (const field of required) {
      if (!eventData[field]) {
        return res.status(400).json({ 
          success: false, 
          error: `Missing required field: ${field}` 
        });
      }
    }

    const result = await eventService.createEvent(eventData);
    
    if (result.success) {
      res.status(201).json(result);
    } else {
      res.status(400).json(result);
    }
  } catch (error) {
    logger.error('Create event error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/events/:id - Get specific event
router.get('/events/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const event = await eventService.getEventById(id);
    
    if (event) {
      res.json({ success: true, event });
    } else {
      res.status(404).json({ success: false, error: 'Event not found' });
    }
  } catch (error) {
    logger.error('Get event error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export { router as eventRoutes };

import express from 'express';
import { TicketService } from '../services/ticketService';
import { MintingService } from '../services/mintingService';
import { QRService } from '../services/qrService';

const router = express.Router();
const ticketService = new TicketService(new QRService());
const qrService = new QRService();

// Get ticket by ID
router.get('/:ticketId', async (req, res) => {
  try {
    const { ticketId } = req.params;
    const result = await ticketService.getTicketById(ticketId);
    
    if (!result.success) {
      return res.status(404).json({ 
        success: false, 
        error: 'Ticket not found' 
      });
    }
    
    return res.json({ success: true, data: result.data });
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
});

// Generate QR code
router.get('/:ticketId/qr', async (req, res) => {
  try {
    const { ticketId } = req.params;
    
    const ticket = await ticketService.getTicketById(ticketId);
    if (!ticket.success) {
      return res.status(404).json({ 
        success: false, 
        error: 'Ticket not found' 
      });
    }

    const qrData = {
      ticketId,
      eventId: ticket.data?.eventId,
      timestamp: new Date().toISOString()
    };

    const qrCode = await qrService.generateQRCode(JSON.stringify(qrData));
    
    return res.json({ 
      success: true, 
      data: { 
        ticketId, 
        qrCode,
        format: 'data:image/png;base64'
      } 
    });
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
});

export default router;

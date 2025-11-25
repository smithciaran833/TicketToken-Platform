import { Injectable, Logger } from '@nestjs/common';
import * as QRCode from 'qrcode';

@Injectable()
export class QRService {
  private readonly logger = new Logger(QRService.name);

  async generateQRCode(data: string, options?: QRCode.QRCodeToDataURLOptions): Promise<string> {
    try {
      const qrCodeDataURL = await QRCode.toDataURL(data, {
        errorCorrectionLevel: 'M',
        type: 'image/png',
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        ...options
      });

      return qrCodeDataURL;
    } catch (error) {
      this.logger.error(`Failed to generate QR code: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      throw new Error('QR code generation failed');
    }
  }

  async generateQRBuffer(data: string): Promise<Buffer> {
    try {
      const buffer = await QRCode.toBuffer(data, {
        errorCorrectionLevel: 'M',
        type: 'png',
        margin: 1
      });

      return buffer;
    } catch (error) {
      this.logger.error(`Failed to generate QR buffer: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      throw new Error('QR buffer generation failed');
    }
  }

  validateQRData(qrData: string): { valid: boolean; ticketId?: string; eventId?: string } {
    try {
      const decoded = JSON.parse(qrData);
      
      if (decoded.ticketId && decoded.eventId && decoded.timestamp) {
        return {
          valid: true,
          ticketId: decoded.ticketId,
          eventId: decoded.eventId
        };
      }

      return { valid: false };
    } catch (error) {
      this.logger.warn(`Invalid QR data format: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      return { valid: false };
    }
  }
}

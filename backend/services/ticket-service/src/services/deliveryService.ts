import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class DeliveryService {
  private readonly logger = new Logger(DeliveryService.name);
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'localhost',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async deliverTicket(
    ticketId: string,
    method: 'email' | 'sms',
    recipient: string
  ): Promise<{ success: boolean; message?: string }> {
    try {
      if (method === 'email') {
        return await this.sendEmail(ticketId, recipient);
      } else {
        return await this.sendSMS(ticketId, recipient);
      }
    } catch (error) {
      this.logger.error(`Delivery failed: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      return { success: false, message: 'Delivery failed' };
    }
  }

  private async sendEmail(ticketId: string, email: string): Promise<{ success: boolean; message?: string }> {
    try {
      await this.transporter.sendMail({
        from: process.env.FROM_EMAIL || 'noreply@tickettoken.io',
        to: email,
        subject: 'Your TicketToken Ticket',
        html: `<p>Your ticket ${ticketId} is ready!</p>`
      });

      this.logger.log(`Sent ticket email to ${email}`);
      return { success: true };
    } catch (error) {
      this.logger.error(`Failed to send ticket email: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      return { success: false, message: 'Email delivery failed' };
    }
  }

  private async sendSMS(ticketId: string, phone: string): Promise<{ success: boolean; message?: string }> {
    try {
      // SMS implementation would go here
      this.logger.log(`Would send SMS to ${phone} for ticket ${ticketId}`);
      return { success: true };
    } catch (error) {
      this.logger.error(`Failed to send SMS: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      return { success: false, message: 'SMS delivery failed' };
    }
  }

  private async sendConfirmationEmail(recipient: { email: string }): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: process.env.FROM_EMAIL || 'noreply@tickettoken.io',
        to: recipient.email,
        subject: 'Delivery Confirmation',
        html: '<p>Your ticket has been delivered successfully!</p>'
      });
    } catch (error) {
      this.logger.error(`Failed to send confirmation email: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
    }
  }

  async sendBulkDelivery(recipients: Array<{ email: string; ticketId: string }>): Promise<void> {
    for (const recipient of recipients) {
      try {
        await this.sendEmail(recipient.ticketId, recipient.email);
      } catch (error) {
        this.logger.error(`Failed to send to ${recipient.email}: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      }
    }
  }
}

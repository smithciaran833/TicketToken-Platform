import { Controller, Post, Get, Body, Param, HttpException, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { MintingService } from '../services/mintingService';
import { TicketService } from '../services/ticketService';
import { BatchService } from '../services/batchService';
import { DeliveryService } from '../services/deliveryService';
import { QRService } from '../services/qrService';
import { Logger } from '@nestjs/common';
import { validators } from '../validation/inputValidation';

@ApiTags('tickets')
@Controller('tickets')
export class TicketController {
  private readonly logger = new Logger(TicketController.name);

  constructor(
    private readonly mintingService: MintingService,
    private readonly ticketService: TicketService,
    private readonly batchService: BatchService,
    private readonly deliveryService: DeliveryService,
    private readonly qrService: QRService,
  ) {}

  private validateMintInput(data: unknown): { eventId: string; walletAddress: string; tierIndex: number; quantity: number } {
    const result = validators.mintTicket(data);
    if (!result.valid) {
      throw new HttpException(
        `Validation failed: ${result.errors?.join(', ')}`,
        HttpStatus.BAD_REQUEST
      );
    }
    return result.data!;
  }

  @Post('mint')
  @ApiOperation({ summary: 'Mint a single ticket' })
  async mintTicket(@Body() mintDto: {
    eventId: string;
    walletAddress: string;
    tierIndex: number;
    quantity: number;
  }): Promise<{ jobId: string; ticketId: string; status: string; message: string }> {
    try {
      // Validate input using our validation schemas
      const validatedData = this.validateMintInput(mintDto);
      
      const result = await this.mintingService.queueMinting(
        validatedData.eventId,
        validatedData.walletAddress,
        validatedData.tierIndex,
        validatedData.quantity
      );

      return {
        jobId: result.jobId,
        ticketId: result.ticketId,
        status: 'queued',
        message: 'Ticket minting queued successfully'
      };
    } catch (error) {
      this.logger.error(`Minting failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      throw new HttpException(
        'Failed to queue ticket minting',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('mint/:jobId/status')
  @ApiOperation({ summary: 'Check minting job status' })
  async getMintStatus(@Param('jobId') jobId: string): Promise<{
    jobId: string;
    status: string;
    ticketId: string;
    message: string;
  }> {
    try {
      const status = await this.mintingService.getJobStatus(jobId);
      
      return {
        jobId,
        status: status.state || 'unknown',
        ticketId: (status.data as Record<string, unknown>)?.ticketId as string || 'pending',
        message: (status.progress as Record<string, unknown>)?.message as string || 'Job status retrieved'
      };
    } catch (error) {
      this.logger.error(`Failed to get job status: ${error instanceof Error ? error.message : 'Unknown error'}`);
      throw new HttpException(
        'Failed to retrieve job status',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get(':ticketId/qr')
  @ApiOperation({ summary: 'Generate QR code for ticket' })
  async generateQR(@Param('ticketId') ticketId: string): Promise<{
    ticketId: string;
    qrCode: string;
    format: string;
    expiresAt: Date;
  }> {
    try {
      const ticket = await this.ticketService.getTicketById(ticketId);
      
      if (!ticket.success || !ticket.data) {
        throw new HttpException('Ticket not found', HttpStatus.NOT_FOUND);
      }

      const qrData = {
        ticketId,
        eventId: ticket.data.eventId,
        timestamp: new Date().toISOString(),
        version: '1.0'
      };

      const qrCode = await this.qrService.generateQRCode(JSON.stringify(qrData));

      return {
        ticketId,
        qrCode,
        format: 'data:image/png;base64',
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
      };
    } catch (error) {
      this.logger.error(`QR generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      throw new HttpException(
        'Failed to generate QR code',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Post('validate')
  @ApiOperation({ summary: 'Validate ticket QR code' })
  async validateTicket(@Body() validateDto: {
    qrData: string;
    eventId: string;
  }): Promise<{ valid: boolean; message: string; timestamp: Date }> {
    try {
      // Validate input
      const validationResult = validators.validateTicket(validateDto);
      if (!validationResult.valid) {
        throw new HttpException(
          `Validation failed: ${validationResult.errors?.join(', ')}`,
          HttpStatus.BAD_REQUEST
        );
      }

      const validation = this.qrService.validateQRData(validateDto.qrData);
      
      if (!validation.valid || validation.eventId !== validateDto.eventId) {
        return {
          valid: false,
          message: 'Invalid QR code or event mismatch',
          timestamp: new Date()
        };
      }

      return {
        valid: true,
        message: 'Valid ticket',
        timestamp: new Date()
      };
    } catch (error) {
      this.logger.error(`Validation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return {
        valid: false,
        message: 'Validation error',
        timestamp: new Date()
      };
    }
  }
}

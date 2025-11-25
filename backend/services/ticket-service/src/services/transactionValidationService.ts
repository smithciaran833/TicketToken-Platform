import { Injectable, Logger } from '@nestjs/common';
import { SignatureVerificationService } from './signatureVerificationService';

export interface TransactionData extends Record<string, unknown> {
  eventId: string;
  ticketId: string;
  amount: number;
  recipient: string;
  timestamp: number;
  nonce: string;
}

@Injectable()
export class TransactionValidationService {
  private readonly logger = new Logger(TransactionValidationService.name);

  constructor(
    private readonly signatureService: SignatureVerificationService
  ) {}

  async validateTransaction(
    transactionData: TransactionData,
    signature: string,
    signerPublicKey: string
  ): Promise<{ valid: boolean; errors: string[] }> {
    const errors: string[] = [];

    try {
      // 1. Validate transaction structure
      this.validateTransactionStructure(transactionData, errors);

      // 2. Validate timestamp (not too old, not in future)
      this.validateTimestamp(transactionData.timestamp, errors);

      // 3. Validate signature
      const signatureResult = await this.signatureService.validateTransactionSignature(
        transactionData,
        signature,
        signerPublicKey
      );

      if (!signatureResult.valid) {
        errors.push(`Invalid signature: ${signatureResult.error || 'Signature verification failed'}`);
      }

      // 4. Validate business rules
      this.validateBusinessRules(transactionData, errors);

      const isValid = errors.length === 0;
      
      this.logger.log(`Transaction validation result: ${isValid ? 'VALID' : 'INVALID'}`);
      if (!isValid) {
        this.logger.warn(`Transaction validation errors: ${errors.join(', ')}`);
      }

      return { valid: isValid, errors };
    } catch (error) {
      const errorMessage = error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown validation error';
      this.logger.error(`Transaction validation failed: ${errorMessage}`);
      errors.push(errorMessage);
      return { valid: false, errors };
    }
  }

  private validateTransactionStructure(transaction: TransactionData, errors: string[]): void {
    if (!transaction.eventId || typeof transaction.eventId !== 'string') {
      errors.push('Invalid or missing eventId');
    }

    if (!transaction.ticketId || typeof transaction.ticketId !== 'string') {
      errors.push('Invalid or missing ticketId');
    }

    if (!transaction.recipient || typeof transaction.recipient !== 'string') {
      errors.push('Invalid or missing recipient');
    }

    if (typeof transaction.amount !== 'number' || transaction.amount <= 0) {
      errors.push('Invalid amount - must be positive number');
    }

    if (!transaction.nonce || typeof transaction.nonce !== 'string') {
      errors.push('Invalid or missing nonce');
    }
  }

  private validateTimestamp(timestamp: number, errors: string[]): void {
    const now = Date.now();
    const fiveMinutesAgo = now - (5 * 60 * 1000);
    const oneMinuteFromNow = now + (1 * 60 * 1000);

    if (timestamp < fiveMinutesAgo) {
      errors.push('Transaction timestamp too old (>5 minutes)');
    }

    if (timestamp > oneMinuteFromNow) {
      errors.push('Transaction timestamp in future');
    }
  }

  private validateBusinessRules(transaction: TransactionData, errors: string[]): void {
    // Validate amount limits
    if (transaction.amount > 10000) {
      errors.push('Amount exceeds maximum limit (10,000)');
    }

    // Validate event ID format
    if (!transaction.eventId.match(/^[a-zA-Z0-9_-]+$/)) {
      errors.push('Invalid eventId format');
    }

    // Validate ticket ID format
    if (!transaction.ticketId.match(/^[a-zA-Z0-9_-]+$/)) {
      errors.push('Invalid ticketId format');
    }
  }
}

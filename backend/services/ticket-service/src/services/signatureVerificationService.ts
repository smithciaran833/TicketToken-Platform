import { Injectable, Logger } from '@nestjs/common';
import { PublicKey } from '@solana/web3.js';
import bs58 from 'bs58';
import * as nacl from 'tweetnacl';

@Injectable()
export class SignatureVerificationService {
  private readonly logger = new Logger(SignatureVerificationService.name);

  async verifySignature(
    message: string,
    signature: string,
    publicKey: string
  ): Promise<{ valid: boolean; error?: string }> {
    try {
      // Decode the signature and public key
      const signatureBytes = bs58.decode(signature);
      const publicKeyBytes = new PublicKey(publicKey).toBytes();
      const messageBytes = new TextEncoder().encode(message);

      // Verify the signature using nacl
      const isValid = nacl.sign.detached.verify(
        messageBytes,
        signatureBytes,
        publicKeyBytes
      );

      this.logger.log(`Signature verification result: ${isValid ? 'VALID' : 'INVALID'}`);

      return { valid: isValid };
    } catch (error) {
      this.logger.error(`Signature verification failed: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      return { valid: false, error: error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Verification failed' };
    }
  }

  async validateTransactionSignature(
    transactionData: Record<string, unknown>,
    signature: string,
    signerPublicKey: string
  ): Promise<{ valid: boolean; error?: string }> {
    try {
      // Serialize transaction data for verification
      const message = JSON.stringify(transactionData);
      return await this.verifySignature(message, signature, signerPublicKey);
    } catch (error) {
      this.logger.error(`Transaction signature validation failed: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      return { valid: false, error: 'Transaction validation failed' };
    }
  }

  async verifyWalletOwnership(
    walletAddress: string,
    signature: string,
    challenge: string
  ): Promise<{ valid: boolean; error?: string }> {
    try {
      return await this.verifySignature(challenge, signature, walletAddress);
    } catch (error) {
      this.logger.error(`Wallet ownership verification failed: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      return { valid: false, error: 'Wallet verification failed' };
    }
  }
}

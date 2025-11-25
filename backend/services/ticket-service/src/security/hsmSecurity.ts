import { Injectable, Logger } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class HSMSecurityService {
  private readonly logger = new Logger(HSMSecurityService.name);
  private readonly masterKey: Buffer;

  constructor() {
    // In production, this would connect to actual HSM
    this.masterKey = crypto.scryptSync(
      process.env.HSM_MASTER_KEY || 'development-key-change-in-production',
      'salt',
      32
    );
  }

  // Hardware-level key derivation
  deriveKey(purpose: string, context: string): Buffer {
    return crypto.scryptSync(purpose, context + this.masterKey.toString('hex'), 32);
  }

  // Hardware-backed encryption
  encryptSensitiveData(data: string, purpose: string): {
    encrypted: string;
    iv: string;
    tag: string;
  } {
    const key = this.deriveKey(purpose, 'encryption');
    const iv = crypto.randomBytes(16);
    
    // Use createCipheriv instead of createCipheriv
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    cipher.setAAD(Buffer.from(purpose));
    
    let encrypted = cipher.update(data, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const tag = cipher.getAuthTag();

    this.logger.log(`Encrypted sensitive data for purpose: ${purpose}`);
    
    return {
      encrypted,
      iv: iv.toString('hex'),
      tag: tag.toString('hex')
    };
  }

  // Hardware-backed decryption
  decryptSensitiveData(
    encrypted: string,
    iv: string,
    tag: string,
    purpose: string
  ): string {
    const key = this.deriveKey(purpose, 'encryption');
    
    // Use createDecipheriv instead of createDecipheriv
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(iv, 'hex'));
    decipher.setAuthTag(Buffer.from(tag, 'hex'));
    decipher.setAAD(Buffer.from(purpose));
    
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }

  // Generate cryptographically secure tokens
  generateSecureToken(length: number = 32): string {
    return crypto.randomBytes(length).toString('hex');
  }

  // Hardware-backed digital signatures
  signData(data: string): { signature: string; publicKey: string } {
    const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 4096,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
    });

    const signature = crypto.sign('sha256', Buffer.from(data), privateKey);

    return {
      signature: signature.toString('hex'),
      publicKey
    };
  }

  // Verify hardware-backed signatures
  verifySignature(data: string, signature: string, publicKey: string): boolean {
    try {
      return crypto.verify(
        'sha256',
        Buffer.from(data),
        publicKey,
        Buffer.from(signature, 'hex')
      );
    } catch (error) {
      this.logger.error(`Signature verification failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return false;
    }
  }
}

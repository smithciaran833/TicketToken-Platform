import { Injectable, Logger } from '@nestjs/common';
import * as crypto from 'crypto';

interface AuditEntry {
  id: string;
  timestamp: Date;
  action: string;
  userId?: string;
  resourceId?: string;
  details: Record<string, unknown>;
  hash: string;
  previousHash: string;
  signature: string;
}

interface BlockchainBlock {
  index: number;
  timestamp: Date;
  auditEntries: AuditEntry[];
  merkleRoot: string;
  previousBlockHash: string;
  blockHash: string;
  nonce: number;
}

@Injectable()
export class CryptographicAuditTrailService {
  private readonly logger = new Logger(CryptographicAuditTrailService.name);
  private readonly auditChain: BlockchainBlock[] = [];
  private readonly privateKey: string;
  private readonly publicKey: string;

  constructor() {
    // Generate RSA key pair for signatures
    const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 4096,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
    });

    this.privateKey = privateKey;
    this.publicKey = publicKey;

    // Initialize genesis block
    this.createGenesisBlock();
  }

  private createGenesisBlock(): void {
    const genesisBlock: BlockchainBlock = {
      index: 0,
      timestamp: new Date(),
      auditEntries: [],
      merkleRoot: this.calculateMerkleRoot([]),
      previousBlockHash: '0',
      blockHash: '',
      nonce: 0
    };

    genesisBlock.blockHash = this.calculateBlockHash(genesisBlock);
    this.auditChain.push(genesisBlock);

    this.logger.log('Genesis block created for cryptographic audit trail');
  }

  logAuditEvent(
    action: string,
    details: Record<string, unknown>,
    userId?: string,
    resourceId?: string
  ): string {
    const previousHash = this.getLastAuditHash();
    const id = crypto.randomUUID();
    
    const auditEntry: AuditEntry = {
      id,
      timestamp: new Date(),
      action,
      ...(userId ? { userId } : {}),
      ...(resourceId ? { resourceId } : {}),
      details: this.sanitizeDetails(details),
      hash: '',
      previousHash,
      signature: ''
    };

    // Calculate hash of entry data
    auditEntry.hash = this.calculateEntryHash(auditEntry);
    
    // Sign the entry
    auditEntry.signature = this.signEntry(auditEntry);

    // Add to current block or create new block
    this.addToAuditChain(auditEntry);

    this.logger.log(`Audit event logged: ${action} (ID: ${id})`);
    return id;
  }

  private addToAuditChain(entry: AuditEntry): void {
    const currentBlock = this.auditChain[this.auditChain.length - 1];
    
    // If current block has too many entries, create a new block
    if (currentBlock && currentBlock.auditEntries.length >= 100) {
      this.createNewBlock([entry]);
    } else {
      currentBlock?.auditEntries.push(entry);
      // Recalculate block hash
      currentBlock!.merkleRoot = this.calculateMerkleRoot(currentBlock!.auditEntries);
      currentBlock!.blockHash = this.calculateBlockHash(currentBlock!);
    }
  }

  private createNewBlock(entries: AuditEntry[]): void {
    const previousBlock = this.auditChain[this.auditChain.length - 1];
    
    const newBlock: BlockchainBlock = {
      index: previousBlock!.index + 1,
      timestamp: new Date(),
      auditEntries: entries,
      merkleRoot: this.calculateMerkleRoot(entries),
      previousBlockHash: previousBlock!.blockHash,
      blockHash: '',
      nonce: 0
    };

    // Mine the block (simplified proof of work)
    newBlock.blockHash = this.mineBlock(newBlock);
    this.auditChain.push(newBlock);

    this.logger.log(`New audit block created: ${newBlock.index}`);
  }

  private mineBlock(block: BlockchainBlock): string {
    const target = '0000'; // Difficulty level
    let hash = '';
    
    while (!hash.startsWith(target)) {
      block.nonce++;
      hash = this.calculateBlockHash(block);
    }
    
    return hash;
  }

  private calculateBlockHash(block: BlockchainBlock): string {
    const blockData = JSON.stringify({
      index: block.index,
      timestamp: block.timestamp,
      merkleRoot: block.merkleRoot,
      previousBlockHash: block.previousBlockHash,
      nonce: block.nonce
    });
    
    return crypto.createHash('sha256').update(blockData).digest('hex');
  }

  private calculateMerkleRoot(entries: AuditEntry[]): string {
    if (entries.length === 0) {
      return crypto.createHash('sha256').update('').digest('hex');
    }

    let hashes = entries.map(entry => entry.hash);
    
    while (hashes.length > 1) {
      const newHashes: string[] = [];
      
      for (let i = 0; i < hashes.length; i += 2) {
        const left = hashes[i];
        const right = hashes[i + 1] || left; // Duplicate if odd number
        const combined = crypto.createHash('sha256').update((left || "") + (right || "")).digest('hex');
        newHashes.push(combined);
      }
      
      hashes = newHashes;
    }
    
    return hashes[0] || "";
  }

  private calculateEntryHash(entry: Omit<AuditEntry, 'hash' | 'signature'>): string {
    const entryData = JSON.stringify({
      id: entry.id,
      timestamp: entry.timestamp,
      action: entry.action,
      userId: entry.userId,
      resourceId: entry.resourceId,
      details: entry.details,
      previousHash: entry.previousHash
    });
    
    return crypto.createHash('sha256').update(entryData).digest('hex');
  }

  private signEntry(entry: AuditEntry): string {
    const dataToSign = entry.hash;
    const signature = crypto.sign('sha256', Buffer.from(dataToSign), this.privateKey);
    return signature.toString('base64');
  }

  private getLastAuditHash(): string {
    if (this.auditChain.length === 0) return '0';
    
    const lastBlock = this.auditChain[this.auditChain.length - 1];
    if (lastBlock && lastBlock.auditEntries.length === 0) return lastBlock.blockHash;
    
    return lastBlock?.auditEntries?.[lastBlock.auditEntries.length - 1]?.hash || "";
  }

  private sanitizeDetails(details: Record<string, unknown>): Record<string, unknown> {
    const sanitized = { ...details };
    
    // Remove sensitive information
    const sensitiveKeys = ['password', 'privateKey', 'secret', 'token'];
    sensitiveKeys.forEach(key => {
      if (sanitized[key]) {
        sanitized[key] = '[REDACTED]';
      }
    });
    
    return sanitized;
  }

  // Verify the integrity of the entire audit trail
  verifyAuditTrailIntegrity(): {
    valid: boolean;
    corruptedBlocks: number[];
    totalBlocks: number;
    totalEntries: number;
  } {
    const corruptedBlocks: number[] = [];
    let totalEntries = 0;

    for (let i = 0; i < this.auditChain.length; i++) {
      const block = this.auditChain[i];
      totalEntries += block?.auditEntries?.length || 0;

      // Verify block hash
      if (!block) return { valid: false, corruptedBlocks: [], totalBlocks: 0, totalEntries: 0 };
      const calculatedHash = this.calculateBlockHash({
        ...block,
        blockHash: "" // Exclude current hash from calculation
      } as BlockchainBlock);

      if (block && calculatedHash !== block.blockHash) {
        corruptedBlocks.push(i);
        continue;
      }

      // Verify previous block hash (skip genesis)
      if (i > 0) {
        const previousBlock = this.auditChain[i - 1];
        if (block && previousBlock && block.previousBlockHash !== previousBlock.blockHash) {
          corruptedBlocks.push(i);
          continue;
        }
      }

      // Verify merkle root
      const calculatedMerkleRoot = this.calculateMerkleRoot(block?.auditEntries || []);
      if (block && calculatedMerkleRoot !== block.merkleRoot) {
        corruptedBlocks.push(i);
      }
    }

    const valid = corruptedBlocks.length === 0;
    
    this.logger.log(`Audit trail verification: ${valid ? 'VALID' : 'CORRUPTED'} - ${corruptedBlocks.length} corrupted blocks`);

    return {
      valid,
      corruptedBlocks,
      totalBlocks: this.auditChain.length,
      totalEntries
    };
  }

  // Export audit trail for compliance
  exportAuditTrail(): {
    publicKey: string;
    auditChain: BlockchainBlock[];
    verification: unknown;
  } {
    return {
      publicKey: this.publicKey,
      auditChain: this.auditChain,
      verification: this.verifyAuditTrailIntegrity()
    };
  }
}

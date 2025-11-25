import { Injectable, Logger } from '@nestjs/common';
import { Connection, Keypair, LAMPORTS_PER_SOL, PublicKey } from '@solana/web3.js';
import bs58 from 'bs58';

@Injectable()
export class WalletService {
  private readonly logger = new Logger(WalletService.name);
  private connection: Connection;
  private treasuryKeypair: Keypair;

  constructor() {
    this.connection = new Connection(
      process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com'
    );
    
    // Initialize treasury keypair from environment or generate new one
    const treasurySecret = process.env.TREASURY_SECRET_KEY;
    if (treasurySecret) {
      this.treasuryKeypair = Keypair.fromSecretKey(bs58.decode(treasurySecret));
    } else {
      this.treasuryKeypair = Keypair.generate();
      this.logger.warn('No treasury secret key provided, generated new keypair');
    }
  }

  async createCustodialWallet(): Promise<{
    publicKey: string;
    secretKey: string;
  }> {
    try {
      const keypair = Keypair.generate();
      
      return {
        publicKey: keypair.publicKey.toBase58(),
        secretKey: bs58.encode(keypair.secretKey)
      };
    } catch (error) {
      this.logger.error(`Failed to create custodial wallet: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      throw new Error('Wallet creation failed');
    }
  }

  async getWalletBalance(walletAddress: string): Promise<number> {
    try {
      const publicKey = new PublicKey(walletAddress);
      const balance = await this.connection.getBalance(publicKey);
      return balance / LAMPORTS_PER_SOL;
    } catch (error) {
      this.logger.error(`Failed to get balance: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      return 0;
    }
  }

  getTreasuryAddress(): string {
    return this.treasuryKeypair.publicKey.toBase58();
  }

  async validateWalletAddress(address: string): Promise<boolean> {
    try {
      new PublicKey(address);
      return true;
    } catch {
      return false;
    }
  }

  async checkWalletExists(address: string): Promise<boolean> {
    try {
      const publicKey = new PublicKey(address);
      const accountInfo = await this.connection.getAccountInfo(publicKey);
      return accountInfo !== null;
    } catch (error) {
      this.logger.error(`Failed to check wallet: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      return false;
    }
  }
}

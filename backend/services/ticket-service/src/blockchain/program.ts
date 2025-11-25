import * as anchor from '@coral-xyz/anchor';
import { Connection, PublicKey, SystemProgram } from '@solana/web3.js';

const PROGRAM_ID = new PublicKey(process.env.SOLANA_PROGRAM_ID || 'TicketProgram111111111111111111111111111111');

export class BlockchainService {
  private connection: Connection;
  private provider: anchor.AnchorProvider;

  constructor() {
    this.connection = new Connection(
      process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com',
      'confirmed'
    );
    
    const wallet = new anchor.Wallet(anchor.web3.Keypair.generate());
    this.provider = new anchor.AnchorProvider(this.connection, wallet, {});
    anchor.setProvider(this.provider);
  }

  getConnection(): Connection {
    return this.connection;
  }

  getProvider(): anchor.AnchorProvider {
    return this.provider;
  }

  getProgramId(): PublicKey {
    return PROGRAM_ID;
  }
}

export const blockchainService = new BlockchainService();

// Export functions for backward compatibility
export function getProgram(): null {
  return null; // Simplified for now
}

export function getConnection(): Connection {
  return blockchainService.getConnection();
}

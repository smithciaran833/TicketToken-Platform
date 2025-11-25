import * as anchor from '@coral-xyz/anchor';
import { Connection, PublicKey, Keypair } from '@solana/web3.js';
import idl from './ticket_core.json';

// Your deployed program ID
const PROGRAM_ID = new PublicKey("EeU4nPMu9omn56qNFwWHLBTwPvXQgHNk4E7scsiK8Wwm");

export class BlockchainService {
  private connection: Connection;
  private program: anchor.Program;
  
  constructor() {
    // Connect to devnet
    this.connection = new Connection(
      process.env.SOLANA_RPC_URL || 'https://api.devnet.solana.com',
      'confirmed'
    );
    
    // Create a dummy wallet for now (in production, use proper wallet)
    const wallet = new anchor.Wallet(Keypair.generate());
    const provider = new anchor.AnchorProvider(this.connection, wallet, {});
    
    // Initialize the program
    this.program = new anchor.Program(idl as any, PROGRAM_ID, provider);
  }
  
  getProgram() {
    return this.program;
  }
  
  getConnection() {
    return this.connection;
  }
}

export const blockchainService = new BlockchainService();

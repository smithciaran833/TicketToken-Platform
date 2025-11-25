import { logger } from "../config/logger.config";
import { Connection, PublicKey } from '@solana/web3.js';
import { Program, AnchorProvider, Wallet } from '@coral-xyz/anchor';
import { TicketCore, TICKET_CORE_IDL } from './types/ticket_core';

// Program configuration
const PROGRAM_ID = new PublicKey('11111111111111111111111111111111'); // Placeholder
const RPC_URL = 'https://api.devnet.solana.com';

let connection: Connection;
let program: Program<TicketCore>;

// Initialize connection and program
export function initializeBlockchain() {
  try {
    connection = new Connection(RPC_URL, 'confirmed');
    logger.info('Blockchain connection initialized');
    
    // TODO: Initialize program when provider is available
    // const provider = new AnchorProvider(connection, wallet, {});
    // program = new Program(TICKET_CORE_IDL, PROGRAM_ID, provider);
    
  } catch (error) {
    logger.error('Failed to initialize blockchain:', error);
  }
}

export function getProgram(): Program<TicketCore> | null {
  if (!program) {
    logger.warn('Program not initialized');
    return null;
  }
  return program;
}

export function getConnection(): Connection {
  if (!connection) {
    initializeBlockchain();
  }
  return connection;
}

// Missing exports that index.ts expects
export class BlockchainService {
  constructor() {
    logger.info('BlockchainService initialized');
  }

  async initialize() {
    logger.info('Initializing blockchain service...');
    initializeBlockchain();
  }
  
  getProgram() {
    return getProgram();
  }
  
  getConnection() {
    return getConnection();
  }
}

export const blockchainService = new BlockchainService();

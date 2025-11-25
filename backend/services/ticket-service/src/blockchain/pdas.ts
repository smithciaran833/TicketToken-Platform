import { PublicKey } from '@solana/web3.js';

const PROGRAM_ID = new PublicKey(process.env.SOLANA_PROGRAM_ID || 'TicketProgram111111111111111111111111111111');

export function getEventPDA(eventId: string): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [Buffer.from('event'), Buffer.from(eventId)],
    PROGRAM_ID
  );
}

export function getTicketPDA(eventId: string, ticketId: string): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [Buffer.from('ticket'), Buffer.from(eventId), Buffer.from(ticketId)],
    PROGRAM_ID
  );
}

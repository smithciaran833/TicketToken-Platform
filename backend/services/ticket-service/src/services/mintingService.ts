import { Injectable, Logger } from '@nestjs/common';
import * as anchor from '@coral-xyz/anchor';
import { Queue } from 'bullmq';
import { InjectQueue } from '@nestjs/bullmq';
import bs58 from 'bs58';

@Injectable()
export class MintingService {
  private readonly logger = new Logger(MintingService.name);

  constructor(
    @InjectQueue('minting') private mintingQueue: Queue,
  ) {}

  async queueMinting(
    eventId: string,
    walletAddress: string,
    tierIndex: number,
    quantity: number
  ): Promise<{
    jobId: string;
    ticketId: string;
    status: string;
  }> {
    try {
      const ticketId = `ticket_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const jobId = `mint_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      await this.mintingQueue.add('mint-ticket', {
        jobId,
        ticketId,
        eventId,
        walletAddress,
        tierIndex,
        quantity,
        createdAt: new Date()
      });

      this.logger.log(`Queued minting job ${jobId} for ticket ${ticketId}`);

      return {
        jobId,
        ticketId,
        status: 'queued'
      };
    } catch (error) {
      this.logger.error(`Failed to queue minting: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      throw new Error('Minting queue failed');
    }
  }

  async getJobStatus(jobId: string): Promise<{
    state: string;
    data?: Record<string, unknown>;
    progress?: Record<string, unknown>;
  }> {
    try {
      const jobs = await this.mintingQueue.getJobs(['waiting', 'active', 'completed', 'failed']);
      const job = jobs.find(j => j.data.jobId === jobId);

      if (!job) {
        return { state: 'not_found' };
      }

      return {
        state: await job.getState(),
        data: job.data,
        progress: job.progress
      };
    } catch (error) {
      this.logger.error(`Failed to get job status: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      return { state: 'error' };
    }
  }

  private async executeMinting(ticketId: string, eventId: string, walletAddress: string): Promise<void> {
    try {
      // Actual minting logic would go here
      this.logger.log(`Minted ticket ${ticketId} for event ${eventId}`);
    } catch (error) {
      this.logger.error(`Minting failed: ${error instanceof Error ? error instanceof Error ? error.message : "Unknown error" : 'Unknown error'}`);
      throw error;
    }
  }
}

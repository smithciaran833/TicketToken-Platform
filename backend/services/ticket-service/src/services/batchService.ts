import { Injectable, Logger } from '@nestjs/common';
import { Queue, Job } from 'bullmq';
import { InjectQueue } from '@nestjs/bullmq';

interface JobData {
  batchId: string;
  eventId: string;
  purchases: Array<{
    walletAddress: string;
    tierIndex: number;
    quantity: number;
  }>;
  totalTickets: number;
  createdAt: Date;
}

@Injectable()
export class BatchService {
  private readonly logger = new Logger(BatchService.name);

  constructor(
    @InjectQueue('batch-operations') private batchQueue: Queue,
  ) {}

  async createBatch(
    eventId: string,
    purchases: Array<{
      walletAddress: string;
      tierIndex: number;
      quantity: number;
    }>
  ): Promise<{
    batchId: string;
    totalTickets: number;
    status: string;
  }> {
    try {
      const batchId = `batch_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const totalTickets = purchases.reduce((sum, purchase) => sum + purchase.quantity, 0);

      await this.batchQueue.add('process-batch', {
        batchId,
        eventId,
        purchases,
        totalTickets,
        createdAt: new Date()
      });

      this.logger.log(`Created batch ${batchId} with ${totalTickets} tickets`);

      return {
        batchId,
        totalTickets,
        status: 'queued'
      };
    } catch (error) {
      this.logger.error(`Failed to create batch: ${error instanceof Error ? error.message : 'Unknown error'}`);
      throw new Error('Batch creation failed');
    }
  }

  async getBatchStatus(batchId: string): Promise<{
    batchId: string;
    status: string;
    progress: number;
    totalTickets: number;
    completedTickets: number;
  }> {
    try {
      const jobs = await this.batchQueue.getJobs(['waiting', 'active', 'completed', 'failed']);
      const job = jobs.find((j: Job) => (j.data as JobData).batchId === batchId);

      if (!job) {
        throw new Error('Batch not found');
      }

      const jobData = job.data as JobData;
      const progress = job.progress as number || 0;
      const totalTickets = jobData.totalTickets || 0;
      const completedTickets = Math.floor((progress / 100) * totalTickets);

      return {
        batchId,
        status: await job.getState(),
        progress,
        totalTickets,
        completedTickets
      };
    } catch (error) {
      this.logger.error(`Failed to get batch status: ${error instanceof Error ? error.message : 'Unknown error'}`);
      throw new Error('Failed to retrieve batch status');
    }
  }

  async cancelBatch(batchId: string): Promise<{ success: boolean; message: string }> {
    try {
      const jobs = await this.batchQueue.getJobs(['waiting', 'active']);
      const job = jobs.find((j: Job) => (j.data as JobData).batchId === batchId);

      if (!job) {
        return { success: false, message: 'Batch not found or already completed' };
      }

      await job.remove();
      this.logger.log(`Cancelled batch ${batchId}`);

      return { success: true, message: 'Batch cancelled successfully' };
    } catch (error) {
      this.logger.error(`Failed to cancel batch: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return { success: false, message: 'Failed to cancel batch' };
    }
  }
}

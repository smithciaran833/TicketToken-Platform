import { EventData, SalesHistoryEntry } from "../types/analytics-types";
import { Pool } from 'pg';
import Redis from 'ioredis';

interface IRevenueProjection {
  eventId: string;
  currentRevenue: number;
  projectedFinalRevenue: number;
  dailyProjections: Array<{
    date: string;
    projectedRevenue: number;
    confidence: number;
  }>;
  scenarioAnalysis: {
    conservative: number;
    realistic: number;
    optimistic: number;
  };
  keyMetrics: {
    burnRate: number;
    velocityTrend: string;
    selloutProbability: number;
    optimalPricePoint: number;
  };
}

export class RevenueProjection {
  private db: Pool;
  private redis: Redis;

  constructor(db: Pool, redis: Redis) {
    this.db = db;
    this.redis = redis;
  }

  async projectRevenue(eventId: string): Promise<IRevenueProjection> {
    try {
      const eventData = await this.getEventMetrics(eventId);
      const salesHistory = await this.getSalesHistory(eventId);
      
      const currentRevenue = await this.calculateCurrentRevenue(eventId);
      const projectedFinalRevenue = this.projectFinalRevenue(eventData, salesHistory);
      const dailyProjections = this.generateDailyProjections(eventData, salesHistory);
      const scenarioAnalysis = this.generateScenarioAnalysis(projectedFinalRevenue);
      const keyMetrics = await this.calculateKeyMetrics(eventId, eventData, salesHistory);

      return {
        eventId,
        currentRevenue,
        projectedFinalRevenue,
        dailyProjections,
        scenarioAnalysis,
        keyMetrics
      };
    } catch (error) {
      console.error('Revenue projection error:', error);
      throw error;
    }
  }

  private async getEventMetrics(eventId: string) {
    const result = await this.db.query(`
      SELECT 
        total_tickets,
        tickets_sold,
        general_price,
        vip_price,
        start_time,
        created_at
      FROM events 
      WHERE id = $1
    `, [eventId]);

    return result.rows[0];
  }

  private async getSalesHistory(eventId: string) {
    const result = await this.db.query(`
      SELECT 
        DATE_TRUNC('day', created_at) as date,
        COUNT(*) as tickets_sold,
        SUM(purchase_price) as revenue
      FROM tickets 
      WHERE event_id = $1 AND mint_status = 'COMPLETED'
      GROUP BY DATE_TRUNC('day', created_at)
      ORDER BY date
    `, [eventId]);

    return result.rows;
  }

  private async calculateCurrentRevenue(eventId: string): Promise<number> {
    const result = await this.db.query(`
      SELECT COALESCE(SUM(purchase_price), 0) as revenue
      FROM tickets 
      WHERE event_id = $1 AND mint_status = 'COMPLETED'
    `, [eventId]);

    return parseInt(result.rows[0].revenue);
  }

  private projectFinalRevenue(eventData: EventData, salesHistory: SalesHistoryEntry[]): number {
    if (!eventData || salesHistory.length === 0) return 0;

    const { total_tickets, tickets_sold, general_price } = eventData;
    const remainingTickets = total_tickets - tickets_sold;
    
    // Calculate sales velocity (tickets per day)
    const totalDays = salesHistory.length;
    const avgTicketsPerDay = salesHistory.reduce((sum, day) => sum + parseInt(day.tickets_sold), 0) / totalDays;
    
    // Project remaining sales with declining velocity (realistic model)
    const declineRate = 0.95; // 5% daily decline in velocity
    let projectedTicketSales = tickets_sold;
    let currentVelocity = avgTicketsPerDay;
    
    // Project up to 30 days out or until sellout
    for (let day = 0; day < 30 && projectedTicketSales < total_tickets; day++) {
      const dailySales = Math.min(currentVelocity, total_tickets - projectedTicketSales);
      projectedTicketSales += dailySales;
      currentVelocity *= declineRate;
    }

    return projectedTicketSales * general_price;
  }

  private generateDailyProjections(eventData: EventData, salesHistory: SalesHistoryEntry[]) {
    const projections = [];
    const avgDailyRevenue = salesHistory.reduce((sum, day) => sum + day.revenue, 0) / salesHistory.length;
    
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      
      // Simulate declining daily revenue with some randomness
      const declineRate = Math.pow(0.95, i);
      const randomFactor = 0.8 + (Math.random() * 0.4); // ±20% randomness
      const projectedRevenue = avgDailyRevenue * declineRate * randomFactor;
      
      projections.push({
        date: date.toISOString().split('T')[0],
        projectedRevenue: Math.round(projectedRevenue),
        confidence: Math.max(90 - (i * 10), 50) // Decreasing confidence
      });
    }

    return projections;
  }

  private generateScenarioAnalysis(baseProjection: number) {
    return {
      conservative: Math.round(baseProjection * 0.8),
      realistic: Math.round(baseProjection),
      optimistic: Math.round(baseProjection * 1.3)
    };
  }

  private async calculateKeyMetrics(eventId: string, eventData: EventData, salesHistory: SalesHistoryEntry[]) {
    const { total_tickets, tickets_sold } = eventData;
    
    // Calculate burn rate (tickets sold per day)
    const totalDays = salesHistory.length || 1;
    const burnRate = tickets_sold / totalDays;
    
    // Velocity trend
    const recentSales = salesHistory.slice(-3).reduce((sum, day) => sum + parseInt(day.tickets_sold), 0);
    const olderSales = salesHistory.slice(0, 3).reduce((sum, day) => sum + parseInt(day.tickets_sold), 0);
    const velocityTrend = recentSales > olderSales ? 'Increasing' : recentSales < olderSales ? 'Decreasing' : 'Stable';
    
    // Sellout probability
    const selloutRate = tickets_sold / total_tickets;
    const selloutProbability = Math.min(selloutRate * 100 + (burnRate > 10 ? 20 : 0), 100);
    
    // Optimal price point (simplified)
    const avgPrice = await this.calculateAveragePrice(eventId);
    const optimalPricePoint = avgPrice * (selloutRate > 0.7 ? 1.1 : 0.95);

    return {
      burnRate: Math.round(burnRate),
      velocityTrend,
      selloutProbability: Math.round(selloutProbability),
      optimalPricePoint: Math.round(optimalPricePoint)
    };
  }

  private async calculateAveragePrice(eventId: string): Promise<number> {
    const result = await this.db.query(`
      SELECT AVG(purchase_price) as avg_price
      FROM tickets 
      WHERE event_id = $1 AND mint_status = 'COMPLETED'
    `, [eventId]);

    return parseFloat(result.rows[0].avg_price) || 0;
  }
}

import { Pool } from 'pg';
import Redis from 'ioredis';

interface IPurchasePattern {
  peakHours: Array<{ hour: number; purchases: number; revenue: number }>;
  priceSegments: Array<{ priceRange: string; percentage: number; count: number }>;
  buyerTypes: Array<{ type: string; percentage: number; avgSpending: number }>;
  purchaseVelocity: Array<{ timeframe: string; velocity: number }>;
  repeatCustomerRate: number;
  averageTimeToPurchase: number;
  conversionFunnel: Array<{ stage: string; percentage: number }>;
}

export class PurchasePatterns {
  private db: Pool;
  private redis: Redis;

  constructor(db: Pool, redis: Redis) {
    this.db = db;
    this.redis = redis;
  }

  async analyzePurchasePatterns(eventId: string): Promise<IPurchasePattern> {
    try {
      const [
        peakHours,
        priceSegments,
        buyerTypes,
        purchaseVelocity,
        repeatRate,
        avgTimeToPurchase
      ] = await Promise.all([
        this.calculatePeakHours(eventId),
        this.analyzePriceSegments(eventId),
        this.categorizeBuyerTypes(eventId),
        this.calculatePurchaseVelocity(eventId),
        this.calculateRepeatCustomerRate(eventId),
        this.calculateAverageTimeToPurchase(eventId)
      ]);

      const conversionFunnel = this.generateConversionFunnel(eventId);

      return {
        peakHours,
        priceSegments,
        buyerTypes,
        purchaseVelocity,
        repeatCustomerRate: repeatRate,
        averageTimeToPurchase: avgTimeToPurchase,
        conversionFunnel
      };
    } catch (error) {
      console.error('Purchase patterns analysis error:', error);
      throw error;
    }
  }

  private async calculatePeakHours(eventId: string) {
    const result = await this.db.query(`
      SELECT 
        EXTRACT(HOUR FROM created_at) as hour,
        COUNT(*) as purchases,
        SUM(purchase_price) as revenue
      FROM tickets 
      WHERE event_id = $1 AND mint_status = 'COMPLETED'
      GROUP BY EXTRACT(HOUR FROM created_at)
      ORDER BY purchases DESC
    `, [eventId]);

    return result.rows.map(row => ({
      hour: parseInt(row.hour),
      purchases: parseInt(row.purchases),
      revenue: parseInt(row.revenue)
    }));
  }

  private async analyzePriceSegments(eventId: string) {
    const result = await this.db.query(`
      SELECT 
        CASE 
          WHEN purchase_price < 50000000 THEN 'Budget ($0-$50)'
          WHEN purchase_price < 100000000 THEN 'Mid-tier ($50-$100)'
          WHEN purchase_price < 200000000 THEN 'Premium ($100-$200)'
          ELSE 'VIP ($200+)'
        END as price_range,
        COUNT(*) as count,
        COUNT(*) * 100.0 / SUM(COUNT(*)) OVER() as percentage
      FROM tickets 
      WHERE event_id = $1 AND mint_status = 'COMPLETED'
      GROUP BY price_range
      ORDER BY MIN(purchase_price)
    `, [eventId]);

    return result.rows.map(row => ({
      priceRange: row.price_range,
      percentage: parseFloat(row.percentage),
      count: parseInt(row.count)
    }));
  }

  private async categorizeBuyerTypes(eventId: string) {
    const result = await this.db.query(`
      SELECT 
        CASE 
          WHEN COUNT(*) = 1 THEN 'One-time Buyer'
          WHEN COUNT(*) BETWEEN 2 AND 3 THEN 'Regular Customer'
          ELSE 'VIP Customer'
        END as buyer_type,
        COUNT(DISTINCT owner_email) as customer_count,
        AVG(purchase_price) as avg_spending
      FROM tickets 
      WHERE event_id = $1 AND mint_status = 'COMPLETED'
      GROUP BY owner_email
    `, [eventId]);

    const totalCustomers = result.rows.reduce((sum, row) => sum + parseInt(row.customer_count), 0);

    // Aggregate by buyer type
    const buyerStats = result.rows.reduce((acc, row) => {
      const type = row.buyer_type;
      if (!acc[type]) {
        acc[type] = { count: 0, totalSpending: 0 };
      }
      acc[type].count += parseInt(row.customer_count);
      acc[type].totalSpending += parseFloat(row.avg_spending) * parseInt(row.customer_count);
      return acc;
    }, {} as Record<string, unknown>);

    return Object.entries(buyerStats).map(([type, stats]: [string, any]) => ({
      type,
      percentage: (stats.count / totalCustomers) * 100,
      avgSpending: stats.totalSpending / stats.count
    }));
  }

  private async calculatePurchaseVelocity(eventId: string) {
    const result = await this.db.query(`
      SELECT 
        DATE_TRUNC('hour', created_at) as hour,
        COUNT(*) as purchases
      FROM tickets 
      WHERE event_id = $1 AND mint_status = 'COMPLETED'
      GROUP BY DATE_TRUNC('hour', created_at)
      ORDER BY hour DESC
      LIMIT 24
    `, [eventId]);

    return result.rows.map(row => ({
      timeframe: row.hour,
      velocity: parseInt(row.purchases)
    }));
  }

  private async calculateRepeatCustomerRate(eventId: string): Promise<number> {
    const result = await this.db.query(`
      SELECT 
        COUNT(DISTINCT owner_email) as unique_customers,
        COUNT(*) as total_purchases
      FROM tickets 
      WHERE event_id = $1 AND mint_status = 'COMPLETED'
    `, [eventId]);

    if (result.rows.length === 0) return 0;

    const { unique_customers, total_purchases } = result.rows[0];
    return unique_customers > 0 ? ((total_purchases - unique_customers) / total_purchases) * 100 : 0;
  }

  private async calculateAverageTimeToPurchase(eventId: string): Promise<number> {
    const result = await this.db.query(`
      SELECT 
        AVG(EXTRACT(EPOCH FROM (t.created_at - e.created_at)) / 3600) as avg_hours
      FROM tickets t
      JOIN events e ON t.event_id = e.id
      WHERE t.event_id = $1 AND t.mint_status = 'COMPLETED'
    `, [eventId]);

    return result.rows[0]?.avg_hours ? parseFloat(result.rows[0].avg_hours) : 0;
  }

  private generateConversionFunnel(eventId: string) {
    // Simulated conversion funnel (would integrate with actual tracking)
    return [
      { stage: 'Event Page Views', percentage: 100 },
      { stage: 'Ticket Selection', percentage: 65 },
      { stage: 'Checkout Started', percentage: 45 },
      { stage: 'Payment Info', percentage: 35 },
      { stage: 'Purchase Complete', percentage: 28 }
    ];
  }
}

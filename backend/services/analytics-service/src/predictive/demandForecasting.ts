import { Pool } from 'pg';
import Redis from 'ioredis';
import { EventData, HistoricalData, OptimalLaunchResult, PredictionResult, PeakDemandPeriod, RecommendationResult, ElasticityFactors, ExternalFactor } from '../types/security-types';

interface DemandForecast {
  eventId: string;
  predictions: PredictionResult[];
  selloutProbability: number;
  peakDemandPeriods: PeakDemandPeriod[];
  recommendations: RecommendationResult[];
}

interface MarketDemandModel {
  baselineDemand: number;
  seasonalFactors: Record<string, number>;
  externalFactors: ExternalFactor[];
  elasticityFactors: ElasticityFactors;
  confidence: number;
}

export class DemandForecasting {
  private db: Pool;
  private redis: Redis;

  constructor(db: Pool, redis: Redis) {
    this.db = db;
    this.redis = redis;
  }

  async forecastDemand(eventId: string, timeHorizon: number = 30): Promise<DemandForecast> {
    const eventData = await this.getEventData(eventId);
    const historicalData = await this.getHistoricalData(eventId);
    const model = await this.buildDemandModel(eventData, historicalData);
    
    const predictions = await this.generatePredictions(model, model.externalFactors);
    const selloutProbability = await this.calculateSelloutProbability(model, eventData);
    const peakDemandPeriods = await this.identifyPeakDemandPeriods(eventData, predictions);
    const recommendations = await this.generateRecommendations(predictions, eventData);

    return {
      eventId,
      predictions,
      selloutProbability,
      peakDemandPeriods,
      recommendations
    };
  }

  async predictOptimalLaunchTiming(eventData: EventData): Promise<OptimalLaunchResult> {
    const historicalData = await this.getHistoricalData(eventData.id);
    const model = await this.buildDemandModel(eventData, historicalData);
    
    return {
      recommendedDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      confidence: model.confidence,
      reasoning: ['Market conditions favorable', 'Historical patterns suggest good timing'],
      marketConditions: 'favorable'
    };
  }

  private async getEventData(eventId: string): Promise<EventData> {
    const query = 'SELECT * FROM events WHERE id = $1';
    const result = await this.db.query(query, [eventId]);
    return result.rows[0] || this.getDefaultEventData(eventId);
  }

  private async getHistoricalData(eventId: string): Promise<HistoricalData[]> {
    const query = 'SELECT * FROM event_history WHERE event_id = $1 ORDER BY date DESC LIMIT 100';
    const result = await this.db.query(query, [eventId]);
    return result.rows;
  }

  private async buildDemandModel(eventData: EventData, historicalData: HistoricalData[]): Promise<MarketDemandModel> {
    return {
      baselineDemand: this.calculateBaselineDemand(eventData, historicalData),
      seasonalFactors: this.calculateSeasonalFactors(historicalData),
      externalFactors: await this.calculateExternalFactors(eventData),
      elasticityFactors: this.calculateElasticityFactors(historicalData),
      confidence: 0.85
    };
  }

  private async generatePredictions(model: MarketDemandModel, externalFactors: ExternalFactor[]): Promise<PredictionResult[]> {
    return [
      {
        timeframe: '1 week',
        expectedDemand: model.baselineDemand * 0.7,
        confidence: model.confidence,
        factors: ['baseline demand', 'seasonal adjustment']
      },
      {
        timeframe: '1 month',
        expectedDemand: model.baselineDemand * 1.2,
        confidence: model.confidence * 0.9,
        factors: ['baseline demand', 'seasonal adjustment', 'external factors']
      }
    ];
  }

  private async calculateSelloutProbability(model: MarketDemandModel, eventData: EventData): Promise<number> {
    const demandToCapacityRatio = model.baselineDemand / eventData.capacity;
    return Math.min(demandToCapacityRatio * 0.8, 0.95);
  }

  private async identifyPeakDemandPeriods(eventData: EventData, predictions: PredictionResult[]): Promise<PeakDemandPeriod[]> {
    const eventDate = new Date(eventData.date);
    return [
      {
        start: new Date(eventDate.getTime() - 7 * 24 * 60 * 60 * 1000),
        end: new Date(eventDate.getTime() - 1 * 24 * 60 * 60 * 1000),
        intensity: 0.8
      }
    ];
  }

  private async generateRecommendations(predictions: PredictionResult[], eventData: EventData): Promise<RecommendationResult[]> {
    return [
      {
        action: 'Launch early bird pricing',
        timing: '2 weeks before event',
        impact: 'High demand capture'
      }
    ];
  }

  private calculateBaselineDemand(eventData: EventData, historicalData: HistoricalData[]): number {
    if (historicalData.length === 0) return eventData.capacity * 0.8;
    const avgDemand = historicalData.reduce((sum, data) => sum + data.demand, 0) / historicalData.length;
    return avgDemand;
  }

  private calculateSeasonalFactors(historicalData: HistoricalData[]): Record<string, number> {
    const factors: Record<string, number> = {};
    historicalData.forEach(data => {
      const month = data.date.getMonth();
      factors[month] = (factors[month] || 0) + data.demand;
    });
    return factors;
  }

  private async calculateExternalFactors(eventData: EventData): Promise<ExternalFactor[]> {
    return [
      { factor: 'weather', impact: 0.1, confidence: 0.7 },
      { factor: 'competition', impact: -0.2, confidence: 0.8 }
    ];
  }

  private calculateElasticityFactors(historicalData: HistoricalData[]): ElasticityFactors {
    return {
      price: -0.5,
      competition: -0.3,
      timing: 0.2
    };
  }

  private getDefaultEventData(eventId: string): EventData {
    return {
      id: eventId,
      name: 'Default Event',
      date: new Date(),
      capacity: 1000,
      venue: 'Default Venue',
      category: 'music',
      price: 50,
      artist: 'Default Artist'
    };
  }
}

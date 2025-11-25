import { Injectable, Logger } from '@nestjs/common';

interface ThreatPattern {
  pattern: RegExp;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  description: string;
  action: 'LOG' | 'BLOCK' | 'ALERT' | 'MONITOR';
}

interface AIThreatAnalysis {
  threatLevel: number; // 0-100
  confidence: number; // 0-100
  patterns: string[];
  recommendation: 'ALLOW' | 'MONITOR' | 'BLOCK' | 'QUARANTINE';
  reason: string;
}

@Injectable()
export class AIThreatIntelligenceService {
  private readonly logger = new Logger(AIThreatIntelligenceService.name);
  private readonly threatPatterns: ThreatPattern[] = [];
  private readonly behaviorBaseline = new Map<string, number[]>();

  constructor() {
    this.initializeThreatPatterns();
  }

  private initializeThreatPatterns(): void {
    this.threatPatterns.push(
      // SQL Injection patterns
      {
        pattern: /(\b(union|select|insert|delete|drop|create|alter|exec|execute)\b.*\b(from|where|table|database)\b)/i,
        severity: 'CRITICAL',
        description: 'Advanced SQL injection attempt',
        action: 'BLOCK'
      },
      // XSS patterns
      {
        pattern: /<script[\s\S]*?>[\s\S]*?<\/script>/gi,
        severity: 'HIGH',
        description: 'Cross-site scripting attempt',
        action: 'BLOCK'
      },
      // Command injection
      {
        pattern: /[\|&;`$\(\)><!]/g,
        severity: 'HIGH',
        description: 'Command injection pattern',
        action: 'BLOCK'
      },
      // Blockchain-specific threats
      {
        pattern: /(private.?key|seed.?phrase|mnemonic)/i,
        severity: 'CRITICAL',
        description: 'Potential private key exposure',
        action: 'ALERT'
      },
      // Suspicious wallet patterns
      {
        pattern: /[13][a-km-zA-HJ-NP-Z1-9]{25,34}|0x[a-fA-F0-9]{40}/g,
        severity: 'MEDIUM',
        description: 'Wallet address in unexpected context',
        action: 'MONITOR'
      },
      // Rate limiting evasion
      {
        pattern: /(proxy|vpn|tor|bot|crawler|spider)/i,
        severity: 'MEDIUM',
        description: 'Potential rate limit evasion',
        action: 'MONITOR'
      }
    );
  }

  analyzeRequest(
    ip: string,
    userAgent: string,
    payload: unknown,
    headers: Record<string, string>
  ): AIThreatAnalysis {
    let threatLevel = 0;
    let confidence = 0;
    const detectedPatterns: string[] = [];

    // Analyze payload for threats
    const payloadStr = JSON.stringify(payload);
    for (const threat of this.threatPatterns) {
      if (threat.pattern.test(payloadStr)) {
        threatLevel += this.getSeverityScore(threat.severity);
        detectedPatterns.push(threat.description);
        confidence += 25;
      }
    }

    // Analyze user agent for bot patterns
    if (this.isBot(userAgent)) {
      threatLevel += 20;
      detectedPatterns.push('Bot-like user agent detected');
      confidence += 15;
    }

    // Behavioral analysis
    const behaviorScore = this.analyzeBehavior(ip);
    threatLevel += behaviorScore;
    confidence += 10;

    // AI-like decision making
    let recommendation: AIThreatAnalysis['recommendation'] = 'ALLOW';
    let reason = 'No significant threats detected';

    if (threatLevel >= 80) {
      recommendation = 'QUARANTINE';
      reason = 'Multiple critical threats detected';
    } else if (threatLevel >= 60) {
      recommendation = 'BLOCK';
      reason = 'High-risk patterns detected';
    } else if (threatLevel >= 30) {
      recommendation = 'MONITOR';
      reason = 'Suspicious activity patterns';
    }

    // Cap values
    threatLevel = Math.min(100, threatLevel);
    confidence = Math.min(100, confidence);

    const analysis: AIThreatAnalysis = {
      threatLevel,
      confidence,
      patterns: detectedPatterns,
      recommendation,
      reason
    };

    this.logger.log(`AI Threat Analysis: ${ip} - Threat: ${threatLevel}%, Confidence: ${confidence}%, Action: ${recommendation}`);

    return analysis;
  }

  private getSeverityScore(severity: ThreatPattern['severity']): number {
    switch (severity) {
      case 'CRITICAL': return 40;
      case 'HIGH': return 25;
      case 'MEDIUM': return 15;
      case 'LOW': return 5;
    }
  }

  private isBot(userAgent: string): boolean {
    const botPatterns = [
      /bot|crawler|spider|scraper/i,
      /curl|wget|python|java|go-http/i,
      /postman|insomnia|httpie/i
    ];
    return botPatterns.some(pattern => pattern.test(userAgent));
  }

  private analyzeBehavior(ip: string): number {
    const now = Date.now();
    const baseline = this.behaviorBaseline.get(ip) || [];
    
    // Add current timestamp
    baseline.push(now);
    
    // Keep only last 100 requests
    if (baseline.length > 100) {
      baseline.splice(0, baseline.length - 100);
    }
    
    this.behaviorBaseline.set(ip, baseline);

    // Analyze request frequency
    const recentRequests = baseline.filter(timestamp => now - timestamp < 60000); // Last minute
    
    if (recentRequests.length > 50) {
      return 30; // Very suspicious
    } else if (recentRequests.length > 20) {
      return 15; // Somewhat suspicious
    }
    
    return 0; // Normal behavior
  }

  // Machine learning-like pattern update
  updateThreatIntelligence(newPattern: ThreatPattern): void {
    this.threatPatterns.push(newPattern);
    this.logger.log(`Updated threat intelligence with new pattern: ${newPattern.description}`);
  }

  // Get threat intelligence summary
  getThreatIntelligenceSummary(): {
    totalPatterns: number;
    criticalPatterns: number;
    monitoredIPs: number;
    recentThreats: number;
  } {
    const criticalPatterns = this.threatPatterns.filter(p => p.severity === 'CRITICAL').length;
    const monitoredIPs = this.behaviorBaseline.size;
    
    // Count recent suspicious activity
    const now = Date.now();
    let recentThreats = 0;
    this.behaviorBaseline.forEach(timestamps => {
      const recent = timestamps.filter(t => now - t < 3600000); // Last hour
      if (recent.length > 10) recentThreats++;
    });

    return {
      totalPatterns: this.threatPatterns.length,
      criticalPatterns,
      monitoredIPs,
      recentThreats
    };
  }
}

'use client';

import { FanProfile } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Users, TrendingUp, MapPin, Heart } from 'lucide-react';

interface FanInsightsProps {
  fans: FanProfile[];
}

export default function FanInsights({ fans }: FanInsightsProps) {
  const totalFans = fans.length;
  const avgLifetimeValue = fans.reduce((sum, fan) => sum + fan.lifetimeValue, 0) / totalFans;
  const avgEngagement = fans.reduce((sum, fan) => sum + fan.engagementScore, 0) / totalFans;
  const loyalFans = fans.filter(fan => fan.churnRisk === 'low').length;
  
  const topCities = fans.reduce((acc, fan) => {
    const city = fan.demographics.location.city;
    acc[city] = (acc[city] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sortedCities = Object.entries(topCities)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Fan Insights</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-4 bg-purple-50 rounded-lg">
          <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{totalFans}</div>
          <div className="text-sm text-gray-600">Total Fans</div>
        </div>
        
        <div className="text-center p-4 bg-green-50 rounded-lg">
          <Heart className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{loyalFans}</div>
          <div className="text-sm text-gray-600">Loyal Fans</div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Avg Lifetime Value</span>
          <span className="font-semibold">{formatCurrency(avgLifetimeValue)}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Avg Engagement Score</span>
          <div className="flex items-center">
            <span className="font-semibold mr-2">{Math.round(avgEngagement)}/100</span>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Top Cities</h4>
        <div className="space-y-2">
          {sortedCities.map(([city, count], index) => (
            <div key={city} className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`w-2 h-2 rounded-full mr-2 ${
                  index === 0 ? 'bg-purple-500' : 
                  index === 1 ? 'bg-blue-500' : 'bg-gray-400'
                }`}></div>
                <span className="text-sm text-gray-600">{city}</span>
              </div>
              <span className="text-sm font-medium">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

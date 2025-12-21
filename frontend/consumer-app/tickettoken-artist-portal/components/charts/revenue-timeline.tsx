'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { formatCurrency } from '@/lib/utils';

interface RevenueTimelineProps {
  data: Array<{
    date: string;
    revenue: number;
    events: number;
  }>;
}

export default function RevenueTimeline({ data }: RevenueTimelineProps) {
  const formatXAxis = (value: string) => {
    const date = new Date(value + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium">{formatXAxis(label)}</p>
          <p className="text-purple-600">
            Revenue: {formatCurrency(payload[0].value)}
          </p>
          <p className="text-blue-600">
            Events: {payload[1].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Timeline</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatXAxis}
              className="text-sm"
            />
            <YAxis 
              yAxisId="revenue"
              orientation="left"
              tickFormatter={(value) => formatCurrency(value, 'USD').replace('$', '$')}
              className="text-sm"
            />
            <YAxis 
              yAxisId="events"
              orientation="right"
              className="text-sm"
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line
              yAxisId="revenue"
              type="monotone"
              dataKey="revenue"
              stroke="#8B5CF6"
              strokeWidth={3}
              dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
              name="Revenue"
            />
            <Line
              yAxisId="events"
              type="monotone"
              dataKey="events"
              stroke="#3B82F6"
              strokeWidth={2}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 3 }}
              name="Events"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

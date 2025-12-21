import { 
  mockRevenueStreams,
  mockEventRevenues,
  mockRevenueForecasting,
  mockPayoutSchedule,
  mockRevenueComparison,
  mockMarketingROI,
  mockRevenueTimeSeries,
  mockRevenueBySource
} from '@/lib/mock-data/revenue-analytics';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  CreditCard,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  BarChart3,
  PieChart,
  Download
} from 'lucide-react';
import { formatCurrency, formatNumber } from '@/lib/utils';
import Link from 'next/link';

export default function RevenuePage() {
  const totalRevenue = mockRevenueStreams.reduce((sum, stream) => sum + stream.amount, 0);
  const totalExpenses = mockEventRevenues.reduce((sum, event) => sum + event.expenses.total, 0);
  const netProfit = totalRevenue - totalExpenses;
  const profitMargin = (netProfit / totalRevenue) * 100;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Revenue Analytics</h1>
          <p className="text-gray-600">Comprehensive financial insights and forecasting</p>
        </div>
        
        <div className="flex space-x-3">
          <Link
            href="/revenue/forecasting"
            className="flex items-center px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50"
          >
            <Target className="h-5 w-5 mr-2" />
            Forecasting
          </Link>
          <Link
            href="/revenue/reports"
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <Download className="h-5 w-5 mr-2" />
            Reports
          </Link>
        </div>
      </div>

      {/* Revenue Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</div>
              <div className="text-sm text-gray-600">Total Revenue</div>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                +57.4% YoY
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(netProfit)}</div>
              <div className="text-sm text-gray-600">Net Profit</div>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                {profitMargin.toFixed(1)}% margin
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Calendar className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(totalRevenue / mockEventRevenues.length)}
              </div>
              <div className="text-sm text-gray-600">Avg Per Event</div>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                +4.9% vs last year
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <CreditCard className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(mockPayoutSchedule.reduce((sum, p) => sum + p.netAmount, 0))}
              </div>
              <div className="text-sm text-gray-600">Pending Payouts</div>
              <div className="text-xs text-gray-500 mt-1">
                Next: {new Date(mockPayoutSchedule[1]?.scheduledDate || '').toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Breakdown & Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Sources */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Sources</h3>
            <PieChart className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {mockRevenueBySource.map((source, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-3"
                    style={{ backgroundColor: source.color }}
                  />
                  <span className="text-sm text-gray-700">{source.source}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{formatCurrency(source.amount)}</div>
                  <div className="text-xs text-gray-500">{source.percentage}%</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-purple-50 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-2">💡 Revenue Insights</h4>
            <ul className="text-xs text-purple-700 space-y-1">
              <li>• Resale royalties growing 67% yearly - huge opportunity</li>
              <li>• Exclusive content showing 89% growth potential</li>
              <li>• Primary sales remain stable core revenue stream</li>
            </ul>
          </div>
        </div>

        {/* Growth Metrics */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Growth Metrics</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-900">+57%</div>
              <div className="text-sm text-green-600">Revenue Growth</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-900">+63%</div>
              <div className="text-sm text-blue-600">Profit Growth</div>
            </div>
          </div>

          <div className="space-y-3">
            {mockRevenueStreams.slice(0, 3).map((stream) => (
              <div key={stream.id} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                <div>
                  <div className="text-sm font-medium text-gray-900">{stream.name}</div>
                  <div className="text-xs text-gray-500">Monthly growth</div>
                </div>
                <div className="flex items-center">
                  {stream.trend === 'increasing' ? (
                    <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    stream.trend === 'increasing' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stream.monthlyGrowth > 0 ? '+' : ''}{stream.monthlyGrowth}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Event Performance */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Recent Event Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Gross Revenue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Your Share</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expenses</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Net Profit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ROI</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockEventRevenues.map((event) => (
                <tr key={event.eventId} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{event.eventName}</div>
                      <div className="text-sm text-gray-500">{event.venue.name}</div>
                      <div className="text-xs text-gray-500">{new Date(event.eventDate).toLocaleDateString()}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {formatCurrency(event.ticketSales.gross)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-green-600">
                      {formatCurrency(event.ticketSales.artistShare)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {100 - event.venue.split}% split
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {formatCurrency(event.expenses.total)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {formatCurrency(event.netProfit)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {event.profitMargin.toFixed(1)}% margin
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${
                      event.roi > 500 ? 'bg-green-100 text-green-800' :
                      event.roi > 200 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {event.roi.toFixed(0)}%
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      Paid
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Forecasting Preview */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Revenue Forecasting</h3>
            <p className="text-gray-600">AI-powered predictions for your next 12 months</p>
          </div>
          <Link
            href="/revenue/forecasting"
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            View Full Forecast
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 text-center">
            <div className="text-sm text-gray-600 mb-1">Conservative</div>
            <div className="text-xl font-bold text-gray-900">
              {formatCurrency(mockRevenueForecasting.scenarios.conservative.revenue)}
            </div>
            <div className="text-xs text-green-600">
              {mockRevenueForecasting.scenarios.conservative.confidence}% confidence
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 text-center border-2 border-purple-200">
            <div className="text-sm text-purple-600 mb-1 font-medium">Most Likely</div>
            <div className="text-xl font-bold text-purple-900">
              {formatCurrency(mockRevenueForecasting.scenarios.likely.revenue)}
            </div>
            <div className="text-xs text-purple-600">
              {mockRevenueForecasting.scenarios.likely.confidence}% confidence
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 text-center">
            <div className="text-sm text-gray-600 mb-1">Optimistic</div>
            <div className="text-xl font-bold text-gray-900">
              {formatCurrency(mockRevenueForecasting.scenarios.optimistic.revenue)}
            </div>
            <div className="text-xs text-blue-600">
              {mockRevenueForecasting.scenarios.optimistic.confidence}% confidence
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-white rounded-lg">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">🚀 Top Growth Opportunities</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            {mockRevenueForecasting.growthDrivers.slice(0, 3).map((driver, index) => (
              <li key={index}>• <strong>{driver.factor}:</strong> +{driver.impact}% impact ({driver.probability}% likely)</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Marketing ROI */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Marketing ROI Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockMarketingROI.map((campaign) => (
            <div key={campaign.campaignId} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-sm font-medium text-gray-900">{campaign.campaignName}</h4>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  campaign.performance === 'excellent' ? 'bg-green-100 text-green-800' :
                  campaign.performance === 'good' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {campaign.performance}
                </span>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Spent:</span>
                  <span className="font-medium">{formatCurrency(campaign.spend)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Revenue:</span>
                  <span className="font-medium text-green-600">{formatCurrency(campaign.attributedRevenue)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ROI:</span>
                  <span className="font-bold text-purple-600">{campaign.roi.toFixed(0)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cost/Ticket:</span>
                  <span className="font-medium">{formatCurrency(campaign.costPerTicket)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { 
  mockFanProfiles, 
  mockFanSegments, 
  mockGeographicInsights,
  mockFanEngagementMetrics,
  generateMockFans
} from '@/lib/mock-data/fan-analytics';
import { Users, TrendingUp, MapPin, Heart, Target, Mail, Share2, Eye } from 'lucide-react';
import { formatCurrency, formatNumber } from '@/lib/utils';
import Link from 'next/link';

export default function FansPage() {
  // Generate additional fans for demo
  const allFans = [...mockFanProfiles, ...generateMockFans(500)];
  const totalFans = allFans.length;
  const avgLifetimeValue = allFans.reduce((sum, fan) => sum + fan.lifetimeValue, 0) / totalFans;
  const avgEngagement = allFans.reduce((sum, fan) => sum + fan.engagementScore, 0) / totalFans;
  const loyalFans = allFans.filter(fan => fan.churnRisk === 'low').length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Fan Analytics</h1>
          <p className="text-gray-600">Deep insights into your fanbase and engagement</p>
        </div>
        
        <div className="flex space-x-3">
          <Link
            href="/fans/segments"
            className="flex items-center px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50"
          >
            <Target className="h-5 w-5 mr-2" />
            Manage Segments
          </Link>
          <Link
            href="/fans/geographic"
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <MapPin className="h-5 w-5 mr-2" />
            Geographic View
          </Link>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{formatNumber(totalFans)}</div>
              <div className="text-sm text-gray-600">Total Fans</div>
              <div className="text-xs text-green-600 mt-1">+12.5% this month</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{Math.round(avgEngagement)}</div>
              <div className="text-sm text-gray-600">Avg Engagement Score</div>
              <div className="text-xs text-green-600 mt-1">+5.2% vs industry</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-red-500" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{formatNumber(loyalFans)}</div>
              <div className="text-sm text-gray-600">Loyal Fans</div>
              <div className="text-xs text-gray-500 mt-1">{Math.round((loyalFans/totalFans)*100)}% of total</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
              <span className="text-yellow-600 font-bold text-sm">$</span>
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(avgLifetimeValue)}</div>
              <div className="text-sm text-gray-600">Avg Lifetime Value</div>
              <div className="text-xs text-green-600 mt-1">+8.7% growth</div>
            </div>
          </div>
        </div>
      </div>

      {/* Engagement Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Engagement Channels</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-600 mr-2" />
                <span className="text-sm text-gray-700">Email Marketing</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{mockFanEngagementMetrics.engagementChannels.email.openRate}%</div>
                <div className="text-xs text-gray-500">Open Rate</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Share2 className="h-5 w-5 text-green-600 mr-2" />
                <span className="text-sm text-gray-700">Social Sharing</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{formatNumber(mockFanEngagementMetrics.engagementChannels.social.mentions)}</div>
                <div className="text-xs text-gray-500">Monthly Mentions</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Eye className="h-5 w-5 text-purple-600 mr-2" />
                <span className="text-sm text-gray-700">Exclusive Content</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{formatNumber(mockFanEngagementMetrics.engagementChannels.content.exclusiveContentViews)}</div>
                <div className="text-xs text-gray-500">Monthly Views</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Users className="h-5 w-5 text-orange-600 mr-2" />
                <span className="text-sm text-gray-700">Event Attendance</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{mockFanEngagementMetrics.engagementChannels.events.attendanceRate}%</div>
                <div className="text-xs text-gray-500">Attendance Rate</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Fan Segments</h3>
          <div className="space-y-3">
            {mockFanSegments.slice(0, 5).map((segment) => (
              <div key={segment.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-3"
                    style={{ backgroundColor: segment.color }}
                  />
                  <div>
                    <div className="text-sm font-medium text-gray-900">{segment.name}</div>
                    <div className="text-xs text-gray-500">{formatNumber(segment.fanCount)} fans</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{formatCurrency(segment.averageSpend)}</div>
                  <div className="text-xs text-gray-500">Avg Spend</div>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/fans/segments"
            className="w-full mt-4 inline-flex justify-center px-4 py-2 text-sm text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50"
          >
            View All Segments
          </Link>
        </div>
      </div>

      {/* Geographic Distribution */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Geographic Distribution</h3>
          <Link
            href="/fans/geographic"
            className="text-purple-600 hover:text-purple-800 text-sm font-medium"
          >
            View Map →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {mockGeographicInsights.slice(0, 5).map((location, index) => (
            <div key={index} className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="text-lg font-bold text-gray-900">{formatNumber(location.fanCount)}</div>
              <div className="text-sm text-gray-600">{location.location.city}</div>
              <div className="text-xs text-gray-500 mt-1">{formatCurrency(location.averageSpend)} avg</div>
              <div className={`text-xs mt-2 px-2 py-1 rounded-full ${
                location.marketPotential === 'high' ? 'bg-green-100 text-green-800' :
                location.marketPotential === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-gray-100 text-gray-600'
              }`}>
                {location.marketPotential} potential
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Fan Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Fan Activity</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-sm font-medium text-gray-500">Fan</th>
                <th className="text-left py-2 text-sm font-medium text-gray-500">Location</th>
                <th className="text-left py-2 text-sm font-medium text-gray-500">Engagement</th>
                <th className="text-left py-2 text-sm font-medium text-gray-500">Total Spent</th>
                <th className="text-left py-2 text-sm font-medium text-gray-500">Last Event</th>
                <th className="text-left py-2 text-sm font-medium text-gray-500">Risk</th>
              </tr>
            </thead>
            <tbody>
              {allFans.slice(0, 10).map((fan) => (
                <tr key={fan.id} className="border-b border-gray-100">
                  <td className="py-3">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                        <span className="text-xs font-medium text-purple-600">
                          {fan.firstName?.[0] || fan.email[0].toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {fan.firstName && fan.lastName ? `${fan.firstName} ${fan.lastName}` : fan.email}
                        </div>
                        <div className="text-xs text-gray-500">{fan.demographics.age} years old</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-sm text-gray-600">
                    {fan.demographics.location.city}, {fan.demographics.location.state}
                  </td>
                  <td className="py-3">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="bg-purple-600 h-2 rounded-full" 
                          style={{ width: `${fan.engagementScore}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">{fan.engagementScore}</span>
                    </div>
                  </td>
                  <td className="py-3 text-sm font-medium text-gray-900">
                    {formatCurrency(fan.behaviorMetrics.totalSpent)}
                  </td>
                  <td className="py-3 text-sm text-gray-600">
                    {new Date(fan.behaviorMetrics.lastEventDate).toLocaleDateString()}
                  </td>
                  <td className="py-3">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      fan.churnRisk === 'low' ? 'bg-green-100 text-green-800' :
                      fan.churnRisk === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {fan.churnRisk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

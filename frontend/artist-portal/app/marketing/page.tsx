import { 
  mockMarketingCampaigns,
  mockSocialIntegrations,
  mockEmailCampaigns,
  mockInfluencerCampaigns,
  mockMarketingInsights
} from '@/lib/mock-data/marketing-analytics';
import { 
  Megaphone, 
  TrendingUp, 
  Target, 
  DollarSign,
  Users,
  Eye,
  MousePointer,
  Share2,
  Mail,
  Instagram,
  MessageSquare,
  BarChart3,
  Calendar,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Plus
} from 'lucide-react';
import { formatCurrency, formatNumber } from '@/lib/utils';
import Link from 'next/link';

export default function MarketingPage() {
  const insights = mockMarketingInsights;
  const activeCampaigns = mockMarketingCampaigns.filter(c => c.status === 'active');
  const completedCampaigns = mockMarketingCampaigns.filter(c => c.status === 'completed');

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Marketing Command Center</h1>
          <p className="text-gray-600">Manage campaigns, track performance, and grow your audience</p>
        </div>
        
        <div className="flex space-x-3">
          <Link
            href="/marketing/campaigns/create"
            className="flex items-center px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50"
          >
            <Plus className="h-5 w-5 mr-2" />
            New Campaign
          </Link>
          <Link
            href="/marketing/automation"
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <Zap className="h-5 w-5 mr-2" />
            Automation
          </Link>
        </div>
      </div>

      {/* Marketing Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Megaphone className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{insights.overview.activeCampaigns}</div>
              <div className="text-sm text-gray-600">Active Campaigns</div>
              <div className="text-xs text-gray-500 mt-1">
                {insights.overview.totalCampaigns} total campaigns
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {insights.overview.overallROI}%
              </div>
              <div className="text-sm text-gray-600">Overall ROI</div>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                +15.8% vs last month
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Target className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {insights.overview.avgConversionRate}%
              </div>
              <div className="text-sm text-gray-600">Avg Conversion Rate</div>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                +2.3% vs industry
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(insights.overview.totalRevenue)}
              </div>
              <div className="text-sm text-gray-600">Total Revenue</div>
              <div className="text-xs text-gray-500 mt-1">
                From {formatCurrency(insights.overview.totalSpend)} spent
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Channel Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Channel Performance</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {insights.channelPerformance.map((channel, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${
                    channel.channel === 'Email Marketing' ? 'bg-blue-500' :
                    channel.channel === 'Instagram Ads' ? 'bg-pink-500' :
                    channel.channel === 'Influencer Marketing' ? 'bg-purple-500' :
                    'bg-black'
                  }`} />
                  <div>
                    <div className="text-sm font-medium text-gray-900">{channel.channel}</div>
                    <div className="text-xs text-gray-500">{channel.campaigns} campaigns</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{channel.roi}% ROI</div>
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    channel.recommendation === 'increase' ? 'bg-green-100 text-green-800' :
                    channel.recommendation === 'maintain' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {channel.recommendation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Social Media Performance</h3>
            <Share2 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {mockSocialIntegrations.map((social) => (
              <div key={social.platform} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  {social.platform === 'instagram' ? (
                    <Instagram className="h-5 w-5 text-pink-500 mr-3" />
                  ) : (
                    <MessageSquare className="h-5 w-5 text-black mr-3" />
                  )}
                  <div>
                    <div className="text-sm font-medium text-gray-900 capitalize">{social.platform}</div>
                    <div className="text-xs text-gray-500">{formatNumber(social.followers)} followers</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{social.metrics.engagementRate}%</div>
                  <div className="text-xs text-gray-500">engagement</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 p-4 bg-purple-50 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-2">📈 Social Insights</h4>
            <ul className="text-xs text-purple-700 space-y-1">
              <li>• TikTok showing highest engagement growth (+35.4%)</li>
              <li>• Instagram best for ticket conversions (8.9% rate)</li>
              <li>• Optimal posting: Friday 7PM, Saturday 2PM</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Active Campaigns */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Active Campaigns</h3>
            <Link
              href="/marketing/campaigns"
              className="text-purple-600 hover:text-purple-800 text-sm font-medium"
            >
              View All →
            </Link>
          </div>
        </div>
        <div className="p-6">
          {activeCampaigns.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeCampaigns.map((campaign) => (
                <div key={campaign.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{campaign.name}</h4>
                      <p className="text-xs text-gray-500 capitalize">{campaign.type} • {campaign.objective}</p>
                    </div>
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      {campaign.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                    <div>
                      <span className="text-gray-600">Reach:</span>
                      <div className="font-medium">{formatNumber(campaign.performance.reach)}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Conversions:</span>
                      <div className="font-medium">{campaign.performance.conversions}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Spent:</span>
                      <div className="font-medium">{formatCurrency(campaign.budget.total)}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">ROI:</span>
                      <div className="font-medium text-green-600">{campaign.performance.roi}%</div>
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div 
                      className="bg-purple-600 h-2 rounded-full" 
                      style={{ width: `${Math.min((campaign.performance.revenue / (campaign.budget.total * 5)) * 100, 100)}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500">
                    Revenue: {formatCurrency(campaign.performance.revenue)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Megaphone className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Campaigns</h3>
              <p className="text-gray-600 mb-4">Create your first marketing campaign to start driving ticket sales</p>
              <Link
                href="/marketing/campaigns/create"
                className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                <Plus className="h-5 w-5 mr-2" />
                Create Campaign
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Recent Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Campaign Performance</h3>
          <div className="space-y-3">
            {completedCampaigns.slice(0, 3).map((campaign) => (
              <div key={campaign.id} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                <div>
                  <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                  <div className="text-xs text-gray-500">{campaign.type} • completed</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-green-600">
                    {formatCurrency(campaign.performance.revenue)}
                  </div>
                  <div className="text-xs text-gray-500">{campaign.performance.roi}% ROI</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Content</h3>
          <div className="space-y-3">
            {insights.contentAnalysis.topPerformingContent.map((content, index) => (
              <div key={index} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                <div>
                  <div className="text-sm font-medium text-gray-900">{content.type}</div>
                  <div className="text-xs text-gray-500">{content.platform}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-purple-600">{content.engagement}%</div>
                  <div className="text-xs text-gray-500">{content.conversions} conversions</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Optimization Opportunities */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">🚀 Optimization Opportunities</h3>
            <p className="text-gray-600">AI-powered recommendations to boost your marketing performance</p>
          </div>
          <Link
            href="/marketing/insights"
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            View All Insights
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insights.optimizationOpportunities.slice(0, 2).map((opportunity, index) => (
            <div key={index} className="bg-white rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-sm font-medium text-gray-900">{opportunity.opportunity}</h4>
                <div className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  opportunity.impact === 'high' ? 'bg-green-100 text-green-800' :
                  opportunity.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {opportunity.impact} impact
                </div>
              </div>
              <div className="text-sm text-gray-600 mb-2">
                Potential improvement: +{opportunity.potentialImprovement}%
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Effort: {opportunity.effort}</span>
                <span>Timeline: {opportunity.timeframe}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link
            href="/marketing/campaigns/create"
            className="flex items-center justify-center px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Megaphone className="h-5 w-5 mr-2" />
            New Campaign
          </Link>
          <Link
            href="/marketing/social"
            className="flex items-center justify-center px-4 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
          >
            <Instagram className="h-5 w-5 mr-2" />
            Schedule Post
          </Link>
          <Link
            href="/marketing/email"
            className="flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Mail className="h-5 w-5 mr-2" />
            Send Email
          </Link>
          <Link
            href="/marketing/calendar"
            className="flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Content Calendar
          </Link>
        </div>
      </div>
    </div>
  );
}

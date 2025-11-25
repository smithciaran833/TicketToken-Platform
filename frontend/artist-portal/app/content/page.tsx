import { 
  mockExclusiveContent,
  mockNFTExperiences,
  mockVirtualExperiences,
  mockContentAnalytics
} from '@/lib/mock-data/content-management';
import { 
  Video, 
  Music, 
  Image, 
  FileText,
  Calendar,
  Users,
  Eye,
  Heart,
  Share2,
  Download,
  Zap,
  Star,
  TrendingUp,
  Clock,
  Play,
  Plus,
  Upload,
  Radio,
  Sparkles
} from 'lucide-react';
import { formatNumber } from '@/lib/utils';
import Link from 'next/link';

export default function ContentPage() {
  const analytics = mockContentAnalytics;
  const publishedContent = mockExclusiveContent.filter(c => c.status === 'published');
  const scheduledContent = mockExclusiveContent.filter(c => c.status === 'scheduled');

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'audio': return Music;
      case 'image': return Image;
      case 'livestream': return Radio;
      default: return FileText;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Content Studio</h1>
          <p className="text-gray-600">Create, manage, and analyze your exclusive fan content</p>
        </div>
        
        <div className="flex space-x-3">
          <Link
            href="/content/upload"
            className="flex items-center px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50"
          >
            <Upload className="h-5 w-5 mr-2" />
            Upload Content
          </Link>
          <Link
            href="/content/create"
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create New
          </Link>
        </div>
      </div>

      {/* Content Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Video className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{analytics.overview.totalContent}</div>
              <div className="text-sm text-gray-600">Total Content</div>
              <div className="text-xs text-green-600 mt-1">+{analytics.overview.contentGrowthRate}% this month</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Eye className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{formatNumber(analytics.overview.totalViews)}</div>
              <div className="text-sm text-gray-600">Total Views</div>
              <div className="text-xs text-green-600 mt-1">+28.5% vs last month</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-red-500" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{formatNumber(analytics.overview.totalEngagement)}</div>
              <div className="text-sm text-gray-600">Total Engagement</div>
              <div className="text-xs text-green-600 mt-1">{analytics.overview.fanEngagementRate}% rate</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Star className="h-8 w-8 text-yellow-500" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{analytics.overview.averageRating}</div>
              <div className="text-sm text-gray-600">Average Rating</div>
              <div className="text-xs text-gray-500 mt-1">Out of 5.0 stars</div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performing Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Top Performing Content</h3>
            <TrendingUp className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {analytics.topPerforming.map((content, index) => {
              const Icon = getContentIcon(content.type);
              return (
                <div key={content.contentId} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center">
                    <Icon className="h-5 w-5 text-purple-600 mr-3" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{content.title}</div>
                      <div className="text-xs text-gray-500 capitalize">{content.type}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{formatNumber(content.views)} views</div>
                    <div className="text-xs text-green-600">{content.conversionRate}% conversion</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Content Categories</h3>
            <div className="text-sm text-gray-500">Performance</div>
          </div>
          <div className="space-y-4">
            {analytics.categoryPerformance.map((category, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div>
                  <div className="text-sm font-medium text-gray-900 capitalize">
                    {category.category.replace('_', ' ')}
                  </div>
                  <div className="text-xs text-gray-500">{category.contentCount} pieces</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{formatNumber(category.averageViews)} avg views</div>
                  <div className="flex items-center text-xs text-purple-600">
                    <Star className="h-3 w-3 mr-1 fill-current" />
                    {category.fanPreference}/10
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Content Grid */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Recent Content</h3>
            <Link
              href="/content/library"
              className="text-purple-600 hover:text-purple-800 text-sm font-medium"
            >
              View All →
            </Link>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {publishedContent.map((content) => {
              const Icon = getContentIcon(content.type);
              return (
                <div key={content.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-video bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Icon className="h-12 w-12 text-white" />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{content.title}</h4>
                      <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${
                        content.visibility === 'tier_exclusive' ? 'bg-yellow-100 text-yellow-800' :
                        content.visibility === 'fans_only' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {content.visibility.replace('_', ' ')}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 text-xs text-gray-600 mb-3">
                      <div className="flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        {formatNumber(content.engagement.views)}
                      </div>
                      <div className="flex items-center">
                        <Heart className="h-3 w-3 mr-1" />
                        {content.engagement.likes}
                      </div>
                      <div className="flex items-center">
                        <Share2 className="h-3 w-3 mr-1" />
                        {content.engagement.shares}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500 capitalize">{content.category.replace('_', ' ')}</span>
                      <Link
                        href={`/content/${content.id}`}
                        className="text-xs text-purple-600 hover:text-purple-800 font-medium"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* NFT Experiences & Virtual Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">NFT Experiences</h3>
            <Sparkles className="h-5 w-5 text-yellow-500" />
          </div>
          <div className="space-y-3">
            {mockNFTExperiences.map((nft) => (
              <div key={nft.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${
                    nft.nftDetails.rarity === 'rare' ? 'bg-blue-500' :
                    nft.nftDetails.rarity === 'epic' ? 'bg-purple-500' :
                    'bg-gray-400'
                  }`} />
                  <div>
                    <div className="text-sm font-medium text-gray-900">{nft.name}</div>
                    <div className="text-xs text-gray-500">{nft.engagement.holders} holders</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{nft.nftDetails.edition.current}/{nft.nftDetails.edition.total}</div>
                  <div className="text-xs text-purple-600 capitalize">{nft.nftDetails.rarity}</div>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/content/nft"
            className="w-full mt-4 inline-flex justify-center px-4 py-2 text-sm text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50"
          >
            Manage NFT Experiences
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Virtual Experiences</h3>
            <Calendar className="h-5 w-5 text-blue-500" />
          </div>
          <div className="space-y-3">
            {mockVirtualExperiences.map((experience) => (
              <div key={experience.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <Radio className="h-5 w-5 text-blue-600 mr-3" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">{experience.name}</div>
                    <div className="text-xs text-gray-500">{experience.participants.attended} attended</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{experience.engagement.satisfactionRating}/5</div>
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    experience.status === 'completed' ? 'bg-green-100 text-green-800' :
                    experience.status === 'live' ? 'bg-red-100 text-red-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {experience.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/content/virtual"
            className="w-full mt-4 inline-flex justify-center px-4 py-2 text-sm text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50"
          >
            Schedule Virtual Event
          </Link>
        </div>
      </div>

      {/* Content Insights */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">🎵 Content Insights</h3>
            <p className="text-gray-600">AI-powered recommendations to boost your content performance</p>
          </div>
          <Link
            href="/content/analytics"
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            View Full Analytics
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">📈 Top Performers</h4>
            <ul className="text-xs text-gray-700 space-y-1">
              <li>• Studio sessions: 78.5% completion rate</li>
              <li>• Unreleased tracks: 89% replay rate</li>
              <li>• Behind-scenes: 67.8% repeat viewers</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">🎯 Fan Requests</h4>
            <div className="space-y-1">
              {analytics.contentGaps.slice(0, 2).map((gap, index) => (
                <div key={index} className="flex justify-between text-xs">
                  <span className="text-gray-700">{gap.requestedContent}</span>
                  <span className="font-medium text-purple-600">{gap.fanDemand} requests</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">📊 Key Metrics</h4>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600">Content → Ticket Sales:</span>
                <span className="font-medium text-green-600">{analytics.conversionMetrics.contentToTicketSales}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Preferred Length:</span>
                <span className="font-medium">5-20 min ({analytics.audienceInsights.preferredContentLength.medium}%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link
            href="/content/upload"
            className="flex items-center justify-center px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Upload className="h-5 w-5 mr-2" />
            Upload Video
          </Link>
          <Link
            href="/content/livestream"
            className="flex items-center justify-center px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Radio className="h-5 w-5 mr-2" />
            Start Livestream
          </Link>
          <Link
            href="/content/nft/create"
            className="flex items-center justify-center px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
          >
            <Sparkles className="h-5 w-5 mr-2" />
            Create NFT
          </Link>
          <Link
            href="/content/analytics"
            className="flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <TrendingUp className="h-5 w-5 mr-2" />
            View Analytics
          </Link>
        </div>
      </div>
    </div>
  );
}

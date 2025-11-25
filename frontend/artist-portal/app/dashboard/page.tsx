import MetricCard from '@/components/ui/metric-card';
import RevenueTimeline from '@/components/charts/revenue-timeline';
import EventsTable from '@/components/tables/events-table';
import FanInsights from '@/components/widgets/fan-insights';
import { 
  mockArtistRevenueMetrics, 
  mockArtistEvents, 
  mockEventInvitations 
} from '@/lib/mock-data/artist-events';
import { mockFans, mockRevenueTimeline } from '@/lib/mock-data';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Calendar,
  CreditCard,
  Clock,
  Mail,
  Zap
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const pendingInvitations = mockEventInvitations.filter(i => i.status === 'pending');
  const liveEvents = mockArtistEvents.filter(e => e.status === 'live');

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Artist Dashboard</h1>
          <p className="text-gray-600">Track your performances, revenue, and fan engagement</p>
        </div>
        
        {pendingInvitations.length > 0 && (
          <Link
            href="/events"
            className="flex items-center px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200 transition-colors"
          >
            <Mail className="h-5 w-5 mr-2" />
            {pendingInvitations.length} New Invitation{pendingInvitations.length !== 1 ? 's' : ''}
          </Link>
        )}
      </div>

      {/* Top Row - Revenue Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Your Total Earnings"
          value={mockArtistRevenueMetrics.totalEarnings.allTime}
          format="currency"
          icon={DollarSign}
          trend="up"
          subtitle="Across all venues"
        />
        <MetricCard
          title="This Month"
          value={mockArtistRevenueMetrics.totalEarnings.thisMonth}
          previousValue={26000}
          format="currency"
          icon={TrendingUp}
          trend="up"
          subtitle="Your revenue share"
        />
        <MetricCard
          title="Pending Payouts"
          value={mockArtistRevenueMetrics.pendingPayouts.amount}
          format="currency"
          icon={Clock}
          subtitle={`Next: ${new Date(mockArtistRevenueMetrics.pendingPayouts.nextPayoutDate).toLocaleDateString()}`}
        />
        <MetricCard
          title="Resale Royalties"
          value={mockArtistRevenueMetrics.resaleRoyalties.total}
          format="currency"
          icon={CreditCard}
          trend="up"
          subtitle={`${mockArtistRevenueMetrics.resaleRoyalties.transactionCount} transactions`}
        />
      </div>

      {/* Live Events Alert */}
      {liveEvents.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Zap className="h-6 w-6 text-green-600 mr-3" />
              <div>
                <h3 className="text-lg font-semibold text-green-900">
                  🔴 {liveEvents.length} Event{liveEvents.length !== 1 ? 's' : ''} Live Now!
                </h3>
                <p className="text-green-700">Tickets are selling - promote to your fans for maximum impact</p>
              </div>
            </div>
            <Link
              href="/events"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Promote Now
            </Link>
          </div>
        </div>
      )}

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Timeline - Takes 2 columns */}
        <div className="lg:col-span-2">
          <RevenueTimeline data={mockRevenueTimeline} />
        </div>
        
        {/* Fan Insights - Takes 1 column */}
        <div>
          <FanInsights fans={mockFans} />
        </div>
      </div>

      {/* Bottom Row - Events Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Your Recent Events</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockArtistEvents.slice(0, 3).map((event) => (
              <div key={event.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">{event.title}</h4>
                    <p className="text-sm text-gray-600">{event.venue.name}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    event.status === 'live' ? 'bg-green-100 text-green-800' :
                    event.status === 'promoting' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {event.status}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Your Revenue:</span>
                    <span className="font-semibold">${event.salesMetrics.artistRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Revenue Share:</span>
                    <span className="font-semibold">{event.artistShare}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Your Traffic:</span>
                    <span className="font-semibold">{event.fanEngagement.artistTrafficShare}%</span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <Link
                    href={`/events/${event.id}/promote`}
                    className="w-full inline-flex justify-center px-3 py-2 text-sm bg-purple-600 text-white rounded hover:bg-purple-700"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/events"
            className="flex items-center justify-center px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Calendar className="h-5 w-5 mr-2" />
            View My Events
          </Link>
          <Link
            href="/events/request"
            className="flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Mail className="h-5 w-5 mr-2" />
            Request Venue
          </Link>
          <Link
            href="/fans"
            className="flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Users className="h-5 w-5 mr-2" />
            Promote to Fans
          </Link>
        </div>
      </div>
    </div>
  );
}

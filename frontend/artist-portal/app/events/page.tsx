'use client';

import Link from 'next/link';
import { Plus, Calendar, BarChart3, Clock, Mail, MapPin, DollarSign, CheckCircle, XCircle } from 'lucide-react';
import { mockArtistEvents, mockEventInvitations, mockVenueRequests } from '@/lib/mock-data/artist-events';
import { formatCurrency, formatDate, getStatusColor, calculatePercentage } from '@/lib/utils';
import { useState } from 'react';

export default function EventsPage() {
  const [invitations, setInvitations] = useState(mockEventInvitations);
  
  const upcomingEvents = mockArtistEvents.filter(e =>
    e.status === 'live' || e.status === 'promoting' || e.status === 'confirmed'
  );
  const pendingInvitations = invitations.filter(i => i.status === 'pending');

  const handleAcceptInvitation = (invitationId: string) => {
    setInvitations(prev => 
      prev.map(inv => 
        inv.id === invitationId 
          ? { ...inv, status: 'accepted' as const }
          : inv
      )
    );
    
    const invitation = invitations.find(inv => inv.id === invitationId);
    alert(`✅ Invitation Accepted!\n\nYou've accepted the performance at ${invitation?.venueName}.\n\nThe venue will be notified and you'll receive a contract to sign within 24 hours.`);
  };

  const handleDeclineInvitation = (invitationId: string) => {
    setInvitations(prev => 
      prev.map(inv => 
        inv.id === invitationId 
          ? { ...inv, status: 'declined' as const }
          : inv
      )
    );
    
    const invitation = invitations.find(inv => inv.id === invitationId);
    alert(`❌ Invitation Declined\n\nYou've declined the performance at ${invitation?.venueName}.\n\nThe venue will be notified of your decision.`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Events</h1>
          <p className="text-gray-600">Track your performances, promote to fans, and monitor revenue</p>
        </div>

        <div className="flex space-x-3">
          <Link
            href="/events/request"
            className="flex items-center px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors"
          >
            <Mail className="h-5 w-5 mr-2" />
            Request Venue
          </Link>
        </div>
      </div>

      {/* Pending Invitations */}
      {pendingInvitations.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-yellow-900 mb-4">
            🎉 New Event Invitations ({pendingInvitations.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingInvitations.map((invitation) => (
              <div key={invitation.id} className="bg-white border border-yellow-300 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{invitation.venueName}</h3>
                    <p className="text-sm text-gray-600">{formatDate(invitation.proposedDate)}</p>
                  </div>
                  <span className="text-lg font-bold text-green-600">
                    {formatCurrency(invitation.proposedFee)}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mb-3">{invitation.message}</p>
                <div className="text-xs text-gray-500 mb-3">
                  Revenue Share: {invitation.revenueShare}% • Expires: {formatDate(invitation.expiresDate)}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleAcceptInvitation(invitation.id)}
                    className="flex-1 flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors"
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Accept
                  </button>
                  <button
                    onClick={() => handleDeclineInvitation(invitation.id)}
                    className="flex-1 flex items-center justify-center px-3 py-2 border border-gray-300 text-gray-700 rounded text-sm hover:bg-gray-50 transition-colors"
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Accepted/Declined Invitations Display */}
      {invitations.some(inv => inv.status !== 'pending') && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Recent Invitation Responses</h3>
          <div className="space-y-2">
            {invitations.filter(inv => inv.status !== 'pending').map((invitation) => (
              <div key={invitation.id} className="flex justify-between items-center text-sm">
                <span className="text-blue-800">{invitation.venueName}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  invitation.status === 'accepted' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {invitation.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Calendar className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{upcomingEvents.length}</div>
              <div className="text-sm text-gray-600">Upcoming Shows</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <BarChart3 className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {mockArtistEvents.reduce((sum, e) => sum + e.salesMetrics.totalSold, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Tickets Sold</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(mockArtistEvents.reduce((sum, e) => sum + e.salesMetrics.artistRevenue, 0))}
              </div>
              <div className="text-sm text-gray-600">Your Revenue</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{pendingInvitations.length}</div>
              <div className="text-sm text-gray-600">Pending Invitations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Upcoming Performances</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Venue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sales Progress</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Your Revenue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {upcomingEvents.map((event) => {
                const totalCapacity = event.venue.capacity;
                const soldPercentage = calculatePercentage(event.salesMetrics.totalSold, totalCapacity);

                return (
                  <tr key={event.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{event.title}</div>
                        <div className="text-sm text-gray-500">{formatDate(event.date)}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-900">{event.venue.name}</div>
                          <div className="text-sm text-gray-500">{event.venue.location}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm text-gray-900">
                          {event.salesMetrics.totalSold} / {totalCapacity}
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                          <div
                            className="bg-purple-600 h-2 rounded-full"
                            style={{ width: `${soldPercentage}%` }}
                          />
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{soldPercentage}% sold</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {formatCurrency(event.salesMetrics.artistRevenue)}
                        </div>
                        <div className="text-xs text-gray-500">
                          {event.artistShare}% share • {event.fanEngagement.artistTrafficShare}% your traffic
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => alert(`📱 Promotion tools for "${event.title}" coming soon!\n\nThis will include:\n• Social media templates\n• Fan messaging tools\n• Performance analytics\n• Revenue optimization`)}
                        className="text-purple-600 hover:text-purple-900 text-sm font-medium"
                      >
                        Promote
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

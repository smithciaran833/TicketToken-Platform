'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import {
  Building2,
  MapPin,
  Users,
  Calendar,
  Plus,
  Settings,
  BarChart3,
  Check,
  Star,
  Clock,
  Shield,
  TrendingUp,
  DollarSign,
  Mail,
  Phone
} from 'lucide-react'

export default function Venues() {
  const [currentVenue, setCurrentVenue] = useState('sunset-beach')
  
  const venues = [
    {
      id: 'sunset-beach',
      name: 'Sunset Beach Club',
      location: 'Miami Beach, FL',
      capacity: 2500,
      type: 'Electronic Music Venue',
      status: 'active',
      role: 'Manager',
      events: 28,
      revenue: 485750,
      image: null,
      description: 'Premier electronic music venue with state-of-the-art sound system and oceanfront views.',
      addedDate: 'March 15, 2023'
    },
    {
      id: 'neon-nights',
      name: 'Neon Nights',
      location: 'Downtown Miami, FL',
      capacity: 1800,
      type: 'Dance Club',
      status: 'active',
      role: 'Staff',
      events: 22,
      revenue: 320000,
      image: null,
      description: 'High-energy dance club in the heart of downtown Miami.',
      addedDate: 'June 8, 2023'
    },
    {
      id: 'rooftop-sessions',
      name: 'Rooftop Sessions',
      location: 'Wynwood, FL',
      capacity: 800,
      type: 'Rooftop Bar',
      status: 'invited',
      role: 'Pending',
      events: 0,
      revenue: 0,
      image: null,
      description: 'Trendy rooftop venue with panoramic city views and craft cocktails.',
      addedDate: 'June 20, 2025',
      inviteExpires: 'July 20, 2025'
    }
  ]

  const handleSwitchVenue = (venueId: string) => {
    setCurrentVenue(venueId)
    localStorage.setItem('currentVenue', venueId)
    
    const venue = venues.find(v => v.id === venueId)
    alert(`Switched to ${venue?.name}!`)
    window.location.href = '/dashboard'
  }

  const handleAcceptInvite = (venueId: string) => {
    // Simulate accepting invitation
    alert('Invitation accepted! You now have access to manage this venue.')
    // In real app, this would make API call to accept invitation
  }

  const currentVenueData = venues.find(v => v.id === currentVenue)
  const activeVenues = venues.filter(v => v.status === 'active' && v.id !== currentVenue)
  const pendingInvites = venues.filter(v => v.status === 'invited')

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 ml-64">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Venues</h1>
              <p className="text-gray-600">Manage venues you have access to on TicketToken</p>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                <strong>Need access to a new venue?</strong> Contact your TicketToken representative to get added.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Current Venue */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Active Venue</h2>
            {currentVenueData && (
              <div className="bg-white rounded-lg border-2 border-purple-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-purple-600 rounded-lg flex items-center justify-center">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-xl font-bold text-gray-900">{currentVenueData.name}</h3>
                        <Check className="w-5 h-5 text-purple-600" />
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                          Active
                        </span>
                      </div>
                      <p className="text-gray-600 flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{currentVenueData.location}</span>
                      </p>
                      <p className="text-sm text-purple-600 font-medium">{currentVenueData.role} Access</p>
                      <p className="text-xs text-gray-500">Added on {currentVenueData.addedDate}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="grid grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1 mb-1">
                          <Users className="w-4 h-4 text-gray-600" />
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{currentVenueData.capacity.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">Capacity</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1 mb-1">
                          <Calendar className="w-4 h-4 text-gray-600" />
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{currentVenueData.events}</p>
                        <p className="text-sm text-gray-600">Events</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1 mb-1">
                          <DollarSign className="w-4 h-4 text-gray-600" />
                        </div>
                        <p className="text-2xl font-bold text-gray-900">
                          ${(currentVenueData.revenue / 1000).toFixed(0)}K
                        </p>
                        <p className="text-sm text-gray-600">Revenue</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{currentVenueData.description}</p>
                
                <div className="flex items-center space-x-4">
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2">
                    <BarChart3 className="w-4 h-4" />
                    <span>View Analytics</span>
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center space-x-2">
                    <Settings className="w-4 h-4" />
                    <span>Venue Settings</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Pending Invitations */}
          {pendingInvites.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Invitations</h2>
              <div className="space-y-4">
                {pendingInvites.map(venue => (
                  <div key={venue.id} className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">{venue.name}</h3>
                          <p className="text-gray-600">{venue.type} • {venue.location}</p>
                          <p className="text-sm text-yellow-700">
                            <strong>Invitation expires:</strong> {venue.inviteExpires}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleAcceptInvite(venue.id)}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                        >
                          Accept Invitation
                        </button>
                        <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50">
                          Decline
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Other Venues */}
          {activeVenues.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Switch to Another Venue</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeVenues.map(venue => (
                  <div key={venue.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{venue.name}</h3>
                        <p className="text-sm text-gray-600">{venue.type}</p>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4">{venue.description}</p>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{venue.location}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{venue.capacity.toLocaleString()} capacity</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{venue.events} events this month</span>
                      </div>

                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>Added {venue.addedDate}</span>
                      </div>
                    </div>
                    
                    {/* Access Level */}
                    <div className="mb-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        venue.role === 'Manager' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {venue.role} Access
                      </span>
                    </div>
                    
                    <button
                      onClick={() => handleSwitchVenue(venue.id)}
                      className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 font-medium"
                    >
                      Switch to This Venue
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Need More Access */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Need Access to Another Venue?</h3>
            <p className="text-gray-600 mb-6">
              TicketToken representatives can add you to additional venues when they sign up for our platform.
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>Contact Support</span>
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>Schedule Call</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

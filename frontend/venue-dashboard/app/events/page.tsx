'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import { 
  Calendar, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Users,
  DollarSign,
  Clock,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  Music,
  TrendingUp
} from 'lucide-react'

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState('upcoming')
  const [showCreateEvent, setShowCreateEvent] = useState(false)

  const upcomingEvents = [
    {
      id: 1,
      name: "Miami Nights: Electronic Paradise",
      date: "2024-06-28",
      time: "21:00",
      capacity: 2500,
      ticketsSold: 1847,
      revenue: 138525,
      status: "selling",
      selectedArtist: "DJ Midnight"
    },
    {
      id: 2,
      name: "Latin Heat Weekend",
      date: "2024-06-30",
      time: "20:00", 
      capacity: 2200,
      ticketsSold: 2200,
      revenue: 165000,
      status: "sold_out",
      selectedArtist: "Carlos Rivera"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Event Management</h1>
            <p className="text-gray-600">Create events and choose your artists</p>
          </div>
          <button 
            onClick={() => setShowCreateEvent(true)}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Create New Event</span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Active Events', value: '8', icon: Calendar },
            { title: 'Artist Applications', value: '43', icon: Music },
            { title: 'Total Capacity', value: '19,200', icon: Users },
            { title: 'Avg. Ticket Price', value: '$85', icon: DollarSign }
          ].map((metric, index) => {
            const Icon = metric.icon
            return (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  </div>
                  <Icon className="w-8 h-8 text-purple-600" />
                </div>
              </div>
            )
          })}
        </div>

        {/* Events List */}
        <div className="space-y-4">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{event.name}</h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      event.status === 'selling' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {event.status === 'selling' ? <TrendingUp className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                      <span className="ml-1 capitalize">{event.status.replace('_', ' ')}</span>
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="w-4 h-4 mr-2" />
                      {event.ticketsSold} / {event.capacity}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <DollarSign className="w-4 h-4 mr-2" />
                      ${event.revenue.toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Music className="w-4 h-4 text-purple-600 mr-2" />
                        <span className="text-sm font-medium text-gray-900">{event.selectedArtist}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Sales Progress</span>
                      <span>{Math.round((event.ticketsSold / event.capacity) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(event.ticketsSold / event.capacity) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Create Event Modal */}
        {showCreateEvent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Create New Event</h2>
                <button 
                  onClick={() => setShowCreateEvent(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Event Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Amazing Night Out"
                  />
                </div>

                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateEvent(false)}
                    className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700"
                  >
                    Create Event
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

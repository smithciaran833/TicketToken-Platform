'use client';

import { EventFormData } from '@/lib/types/events';
import { mockVenues } from '@/lib/mock-data/venues';
import { Calendar, Clock, MapPin, Users, Star } from 'lucide-react';
import { useState } from 'react';

interface Step2Props {
  data: Partial<EventFormData>;
  updateData: (data: Partial<EventFormData>) => void;
  errors: Record<string, string>;
}

export default function Step2DateVenue({ data, updateData, errors }: Step2Props) {
  const [selectedVenue, setSelectedVenue] = useState(data.venue?.id || '');

  const handleVenueSelect = (venueId: string) => {
    const venue = mockVenues.find(v => v.id === venueId);
    if (venue) {
      setSelectedVenue(venueId);
      updateData({ venue });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Date & Venue</h2>
        <p className="text-gray-600 mt-1">When and where will your event take place?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Event Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Event Date *
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="date"
              value={data.eventDate || ''}
              onChange={(e) => updateData({ eventDate: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          {errors.eventDate && <p className="text-red-500 text-sm mt-1">{errors.eventDate}</p>}
        </div>

        {/* Event Time */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Event Time *
          </label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="time"
              value={data.eventTime || ''}
              onChange={(e) => updateData({ eventTime: e.target.value })}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          {errors.eventTime && <p className="text-red-500 text-sm mt-1">{errors.eventTime}</p>}
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Duration (minutes)
          </label>
          <input
            type="number"
            value={data.duration || ''}
            onChange={(e) => updateData({ duration: parseInt(e.target.value) })}
            placeholder="120"
            min="30"
            max="720"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Doors Time */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Doors Open
          </label>
          <input
            type="time"
            value={data.doorsTime || ''}
            onChange={(e) => updateData({ doorsTime: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Timezone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Timezone
          </label>
          <select
            value={data.timezone || 'America/New_York'}
            onChange={(e) => updateData({ timezone: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="America/New_York">Eastern Time (ET)</option>
            <option value="America/Chicago">Central Time (CT)</option>
            <option value="America/Denver">Mountain Time (MT)</option>
            <option value="America/Los_Angeles">Pacific Time (PT)</option>
          </select>
        </div>

        {/* Soundcheck Time */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Soundcheck Time (Optional)
          </label>
          <input
            type="time"
            value={data.soundcheckTime || ''}
            onChange={(e) => updateData({ soundcheckTime: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Venue Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-4">
          Select Venue *
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockVenues.map((venue) => (
            <div
              key={venue.id}
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                selectedVenue === venue.id
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleVenueSelect(venue.id)}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-900">{venue.name}</h3>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600 ml-1">4.8</span>
                </div>
              </div>
              
              <div className="space-y-1 text-sm text-gray-600">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {venue.city}, {venue.state}
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {venue.capacity.toLocaleString()} capacity
                </div>
                <div className="mt-2">
                  <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                    {venue.layout.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <div className="mt-3">
                <div className="flex flex-wrap gap-1">
                  {venue.amenities.slice(0, 3).map((amenity) => (
                    <span key={amenity} className="text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded">
                      {amenity}
                    </span>
                  ))}
                  {venue.amenities.length > 3 && (
                    <span className="text-xs text-gray-500">+{venue.amenities.length - 3} more</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        {errors.venue && <p className="text-red-500 text-sm mt-1">{errors.venue}</p>}
      </div>

      {/* Recurring Events */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center mb-3">
          <input
            type="checkbox"
            checked={data.isRecurring || false}
            onChange={(e) => updateData({ isRecurring: e.target.checked })}
            className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
          />
          <label className="ml-2 text-sm font-medium text-gray-700">
            This is a recurring event (multiple dates)
          </label>
        </div>
        
        {data.isRecurring && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Dates
            </label>
            <textarea
              placeholder="Enter additional dates (one per line)..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={3}
            />
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import { EventFormData } from '@/lib/types/events';
import { genreOptions, subGenreOptions } from '@/lib/mock-data/venues';
import { Upload, Info } from 'lucide-react';

interface Step1Props {
  data: Partial<EventFormData>;
  updateData: (data: Partial<EventFormData>) => void;
  errors: Record<string, string>;
}

export default function Step1BasicInfo({ data, updateData, errors }: Step1Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Basic Event Information</h2>
        <p className="text-gray-600 mt-1">Let's start with the essentials about your event</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Event Title */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Event Title *
          </label>
          <input
            type="text"
            value={data.title || ''}
            onChange={(e) => updateData({ title: e.target.value })}
            placeholder="e.g., Neon Nights Miami"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Event Description *
          </label>
          <textarea
            value={data.description || ''}
            onChange={(e) => updateData({ description: e.target.value })}
            placeholder="Describe your event, the vibe, what fans can expect..."
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
        </div>

        {/* Genre */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Genre *
          </label>
          <select
            value={data.genre || ''}
            onChange={(e) => updateData({ genre: e.target.value, subGenre: '' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">Select Genre</option>
            {genreOptions.map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
          {errors.genre && <p className="text-red-500 text-sm mt-1">{errors.genre}</p>}
        </div>

        {/* Sub-Genre */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sub-Genre
          </label>
          <select
            value={data.subGenre || ''}
            onChange={(e) => updateData({ subGenre: e.target.value })}
            disabled={!data.genre}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100"
          >
            <option value="">Select Sub-Genre</option>
            {data.genre && subGenreOptions[data.genre]?.map(subGenre => (
              <option key={subGenre} value={subGenre}>{subGenre}</option>
            ))}
          </select>
        </div>

        {/* Event Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Event Type *
          </label>
          <select
            value={data.eventType || ''}
            onChange={(e) => updateData({ eventType: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">Select Type</option>
            <option value="concert">Concert</option>
            <option value="festival">Festival</option>
            <option value="tour_stop">Tour Stop</option>
            <option value="exclusive_show">Exclusive Show</option>
          </select>
          {errors.eventType && <p className="text-red-500 text-sm mt-1">{errors.eventType}</p>}
        </div>

        {/* Age Restriction */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Age Restriction *
          </label>
          <select
            value={data.ageRestriction || ''}
            onChange={(e) => updateData({ ageRestriction: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">Select Age Restriction</option>
            <option value="all_ages">All Ages</option>
            <option value="18+">18+</option>
            <option value="21+">21+</option>
          </select>
          {errors.ageRestriction && <p className="text-red-500 text-sm mt-1">{errors.ageRestriction}</p>}
        </div>

        {/* Language */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Primary Language
          </label>
          <select
            value={data.language || 'English'}
            onChange={(e) => updateData({ language: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="French">French</option>
            <option value="Portuguese">Portuguese</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Event Image Upload */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Event Cover Image
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple-500 transition-colors">
            <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">Click to upload or drag and drop</p>
            <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) updateData({ eventImage: file });
              }}
            />
          </div>
        </div>
      </div>

      {/* Pro Tip */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start">
          <Info className="h-5 w-5 text-blue-600 mt-0.5 mr-2" />
          <div>
            <h4 className="text-sm font-medium text-blue-900">Pro Tip</h4>
            <p className="text-sm text-blue-700 mt-1">
              A compelling title and description can increase ticket sales by up to 40%. 
              Focus on the experience and emotion you're creating!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { User, Camera, Star, Calendar, MapPin, Music, Instagram, ExternalLink, Edit2, Save } from 'lucide-react';

export default function AccountPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'DJ Nexus',
    bio: 'Electronic music producer and DJ specializing in progressive house and techno. Passionate about creating immersive experiences through sound.',
    location: 'Miami, FL',
    genre: 'Progressive House, Techno',
    socialLinks: {
      spotify: 'https://open.spotify.com/artist/djnexus',
      instagram: 'https://instagram.com/djnexus',
      soundcloud: 'https://soundcloud.com/djnexus'
    }
  });

  const handleSave = () => {
    setIsEditing(false);
    alert('✅ Profile updated successfully!\n\nYour changes are now live and visible to fans and venues.');
  };

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-8 text-white mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-6">
              {/* Profile Image */}
              <div className="relative">
                <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  DN
                </div>
                <button className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow">
                  <Camera className="h-4 w-4 text-gray-600" />
                </button>
              </div>

              {/* Profile Info */}
              <div>
                <h1 className="text-3xl font-bold text-white">{profileData.name}</h1>
                <div className="flex items-center mt-2 text-white">
                  <MapPin className="h-4 w-4 mr-1" />
                  {profileData.location}
                </div>
                <div className="flex items-center mt-1 text-white">
                  <Music className="h-4 w-4 mr-1" />
                  {profileData.genre}
                </div>
                <div className="flex items-center mt-2">
                  <Star className="h-4 w-4 mr-1 text-yellow-300 fill-current" />
                  <span className="text-white">4.9 Artist Rating</span>
                </div>
              </div>
            </div>

            {/* FIXED BUTTON - Better contrast */}
            <button
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="bg-white text-purple-600 hover:bg-gray-100 px-4 py-2 rounded-lg transition-colors flex items-center font-medium shadow-md"
            >
              {isEditing ? <Save className="h-4 w-4 mr-2" /> : <Edit2 className="h-4 w-4 mr-2" />}
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bio Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">About</h2>
              {isEditing ? (
                <textarea
                  value={profileData.bio}
                  onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="text-gray-700 leading-relaxed">{profileData.bio}</p>
              )}
            </div>

            {/* Performance Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Performance Stats</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">24</div>
                  <div className="text-sm text-gray-600">Total Events</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">12.5K</div>
                  <div className="text-sm text-gray-600">Tickets Sold</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">$87,250</div>
                  <div className="text-sm text-gray-600">Total Revenue</div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {[
                  { action: 'Event created', details: 'Miami Beach House Sessions', time: '2 hours ago' },
                  { action: 'Venue invitation accepted', details: 'Club Space Miami', time: '1 day ago' },
                  { action: 'Revenue milestone reached', details: '$10K monthly earnings', time: '3 days ago' },
                  { action: 'New fan milestone', details: '1,000+ followers', time: '1 week ago' }
                ].map((activity, index) => (
                  <div key={index} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{activity.action}</div>
                      <div className="text-sm text-gray-600">{activity.details}</div>
                    </div>
                    <div className="text-xs text-gray-500">{activity.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* FIXED SOCIAL LINKS - No duplicate text */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Social Media</h2>
              <div className="space-y-4">
                {Object.entries(profileData.socialLinks).map(([platform, url]) => (
                  <div key={platform} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                        platform === 'spotify' ? 'bg-green-500' :
                        platform === 'instagram' ? 'bg-pink-500' : 'bg-orange-500'
                      }`}>
                        {platform === 'instagram' ? (
                          <Instagram className="h-4 w-4 text-white" />
                        ) : (
                          <Music className="h-4 w-4 text-white" />
                        )}
                      </div>
                      <span className="font-medium capitalize text-gray-900">{platform}</span>
                    </div>
                    
                    {isEditing ? (
                      <input
                        type="url"
                        value={url}
                        onChange={(e) => setProfileData(prev => ({
                          ...prev,
                          socialLinks: { ...prev.socialLinks, [platform]: e.target.value }
                        }))}
                        className="flex-1 ml-3 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
                      />
                    ) : (
                      <button 
                        onClick={() => alert(`Opening ${platform} profile...`)}
                        className="text-purple-600 hover:text-purple-800"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* FIXED QUICK STATS - Better contrast */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Fan Engagement</span>
                  <span className="font-bold text-gray-900">8.7/10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Ticket Price</span>
                  <span className="font-bold text-gray-900">$65</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sellout Rate</span>
                  <span className="font-bold text-gray-900">85%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Member Since</span>
                  <span className="font-bold text-gray-900">March 2024</span>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h2>
              <div className="space-y-2">
                {[
                  { title: '🎉 First Event Created', earned: true },
                  { title: '💰 $10K Revenue Milestone', earned: true },
                  { title: '🎵 10 Events Completed', earned: true },
                  { title: '⭐ 4.5+ Rating', earned: true },
                  { title: '🚀 25 Events Milestone', earned: false }
                ].map((achievement, index) => (
                  <div key={index} className={`flex items-center p-2 rounded ${
                    achievement.earned ? 'bg-green-50 text-green-800' : 'bg-gray-50 text-gray-500'
                  }`}>
                    <span className="text-sm font-medium">{achievement.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

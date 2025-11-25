'use client';

import { useState } from 'react';
import { User, Bell, Shield, CreditCard, Palette, Save, Check, Download, Trash2 } from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({
    sales: true,
    marketing: false,
    events: true,
    fans: true
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'privacy', name: 'Privacy', icon: Shield },
    { id: 'payments', name: 'Payments', icon: CreditCard },
    { id: 'appearance', name: 'Appearance', icon: Palette },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600">Manage your account preferences and privacy settings</p>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 mr-8">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activeTab === tab.id
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 max-w-2xl">
          <div className="bg-white rounded-lg shadow p-6">
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Profile Settings</h2>
                <div className="space-y-4">
                  <div className="flex items-center mb-6">
                    <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mr-4">
                      DN
                    </div>
                    <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                      Change Photo
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Artist Name</label>
                      <input
                        type="text"
                        defaultValue="DJ Nexus"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        defaultValue="djnexus@example.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        defaultValue="+1 (555) 123-4567"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                      <input
                        type="text"
                        defaultValue="Miami, FL"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                    <textarea
                      rows={3}
                      defaultValue="Electronic music producer and DJ specializing in progressive house and techno. Passionate about creating immersive experiences through sound."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Social Links</label>
                    <div className="space-y-2">
                      <input
                        type="url"
                        placeholder="Spotify Profile URL"
                        defaultValue="https://open.spotify.com/artist/djnexus"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                      />
                      <input
                        type="url"
                        placeholder="Instagram URL"
                        defaultValue="https://instagram.com/djnexus"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Notification Preferences</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-md font-medium text-gray-900 mb-3">Email Notifications</h3>
                    <div className="space-y-3">
                      {[
                        { key: 'sales', label: 'Ticket sales and revenue updates', enabled: true },
                        { key: 'marketing', label: 'Marketing emails and announcements', enabled: false },
                        { key: 'events', label: 'Event reminders and updates', enabled: true },
                        { key: 'fans', label: 'Fan engagement and comments', enabled: true }
                      ].map((item) => (
                        <label key={item.key} className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">{item.label}</span>
                          <input
                            type="checkbox"
                            checked={notifications[item.key as keyof typeof notifications]}
                            onChange={(e) => setNotifications(prev => ({ ...prev, [item.key]: e.target.checked }))}
                            className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-md font-medium text-gray-900 mb-3">Push Notifications</h3>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Live event updates</span>
                        <input type="checkbox" defaultChecked className="h-4 w-4 text-purple-600" />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Revenue milestones</span>
                        <input type="checkbox" defaultChecked className="h-4 w-4 text-purple-600" />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Privacy Settings</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                    <div>
                      <span className="text-sm font-medium text-gray-900">Public Profile</span>
                      <p className="text-xs text-gray-500">Make your profile visible to fans</p>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4 text-purple-600" />
                  </div>
                  
                  <div className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                    <div>
                      <span className="text-sm font-medium text-gray-900">Show Revenue Data</span>
                      <p className="text-xs text-gray-500">Display earnings in public profile</p>
                    </div>
                    <input type="checkbox" className="h-4 w-4 text-purple-600" />
                  </div>
                  
                  <div className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                    <div>
                      <span className="text-sm font-medium text-gray-900">Fan Messages</span>
                      <p className="text-xs text-gray-500">Allow fans to send direct messages</p>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4 text-purple-600" />
                  </div>

                  <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <h3 className="text-sm font-medium text-red-900 mb-2">Data & Privacy</h3>
                    <div className="space-y-2">
                      <button className="flex items-center text-sm text-blue-600 hover:text-blue-800">
                        <Download className="h-4 w-4 mr-2" />
                        Download my data
                      </button>
                      <button className="flex items-center text-sm text-red-600 hover:text-red-800">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payments' && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Payment & Payout Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Payout Method</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500">
                      <option>Bank Transfer (ACH)</option>
                      <option>Crypto Wallet (SOL)</option>
                      <option>PayPal</option>
                      <option>Wire Transfer</option>
                    </select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Payout</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500">
                        <option>$100</option>
                        <option>$250</option>
                        <option>$500</option>
                        <option>$1,000</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Payout Frequency</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500">
                        <option>Weekly</option>
                        <option>Bi-weekly</option>
                        <option>Monthly</option>
                        <option>Manual</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h3 className="text-sm font-medium text-green-900 mb-1">💳 Current Payout Method</h3>
                    <p className="text-sm text-green-700">Bank Transfer (ACH) - ****1234</p>
                    <p className="text-xs text-green-600">Next payout: $2,845 on Feb 15th</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Appearance</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Theme</label>
                    <div className="flex space-x-4">
                      {[
                        { name: 'Light', active: true },
                        { name: 'Dark', active: false },
                        { name: 'Auto', active: false }
                      ].map((theme) => (
                        <button
                          key={theme.name}
                          className={`px-4 py-2 border-2 rounded-md transition-all ${
                            theme.active 
                              ? 'border-purple-600 bg-purple-50 text-purple-700' 
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          {theme.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Dashboard Layout</label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input type="radio" name="layout" defaultChecked className="h-4 w-4 text-purple-600" />
                        <span className="ml-2 text-sm text-gray-700">Compact view</span>
                      </label>
                      <label className="flex items-center">
                        <input type="radio" name="layout" className="h-4 w-4 text-purple-600" />
                        <span className="ml-2 text-sm text-gray-700">Detailed view</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between">
              <div className="text-sm text-gray-500">
                Last updated: {new Date().toLocaleDateString()}
              </div>
              <button
                onClick={handleSave}
                className={`flex items-center px-6 py-2 rounded-md transition-all ${
                  saved 
                    ? 'bg-green-600 text-white' 
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
              >
                {saved ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

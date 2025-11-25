'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import {
  Building2,
  CreditCard,
  Users,
  Bell,
  Shield,
  Globe,
  Palette,
  Key,
  Mail,
  Phone,
  MapPin,
  Clock,
  DollarSign,
  Settings as SettingsIcon,
  Save,
  Upload,
  Eye,
  EyeOff,
  Check,
  X,
  AlertTriangle,
  Info,
  Camera,
  QrCode,
  Smartphone,
  Wifi,
  Database,
  Lock,
  Unlock,
  RefreshCw,
  Download,
  Share2,
  Zap,
  TrendingUp,
  BarChart3,
  Calendar,
  FileText,
  HelpCircle,
  ExternalLink,
  Plus,
  Trash2,
  Edit3,
  Monitor,
  Moon,
  Sun,
  Type,
  Image,
  Layout,
  Code
} from 'lucide-react'

export default function VenueSettings() {
  const [activeSection, setActiveSection] = useState('venue')
  const [showApiKey, setShowApiKey] = useState(false)
  const [saved, setSaved] = useState(false)
  
  const [venueSettings, setVenueSettings] = useState({
    name: 'Sunset Beach Club',
    description: 'Premier electronic music venue in Miami Beach',
    capacity: 2500,
    address: '123 Ocean Drive, Miami Beach, FL 33139',
    phone: '+1 (305) 555-0123',
    email: 'info@sunsetbeachclub.com',
    website: 'https://sunsetbeachclub.com',
    timezone: 'America/New_York',
    currency: 'USD'
  })

  const [paymentSettings, setPaymentSettings] = useState({
    stripeConnected: true,
    cryptoPayments: true,
    instantPayouts: false,
    payoutSchedule: 'weekly',
    minimumPayout: 100,
    platformFee: 3
  })

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsAlerts: true,
    salesAlerts: true,
    staffAlerts: true,
    systemAlerts: true,
    marketingEmails: false
  })

  const [integrationSettings, setIntegrationSettings] = useState({
    spotifyConnected: true,
    instagramConnected: false,
    facebookConnected: true,
    twitterConnected: false,
    googleAnalytics: true,
    mailchimpConnected: false,
    slackConnected: true,
    webhooksEnabled: true,
    apiAccess: true
  })

  const [appearanceSettings, setAppearanceSettings] = useState({
    primaryColor: '#9333ea',
    secondaryColor: '#06b6d4',
    accentColor: '#f59e0b',
    darkMode: false,
    customLogo: false,
    customFavicon: false,
    fontFamily: 'Inter',
    brandingEnabled: true,
    customDomain: '',
    customCSS: ''
  })

  const sections = [
    { id: 'venue', name: 'Venue Info', icon: Building2 },
    { id: 'payments', name: 'Payments', icon: CreditCard },
    { id: 'staff', name: 'Staff & Access', icon: Users },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'integrations', name: 'Integrations', icon: Globe },
    { id: 'appearance', name: 'Appearance', icon: Palette },
    { id: 'api', name: 'API & Developer', icon: Key }
  ]

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        {/* Header - Fixed */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
              <p className="text-gray-700 font-medium">Manage your venue configuration and preferences</p>
            </div>
            <button
              onClick={handleSave}
              className={`px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors ${
                saved 
                  ? 'bg-green-600 text-white' 
                  : 'bg-purple-600 hover:bg-purple-700 text-white'
              }`}
            >
              {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{saved ? 'Saved!' : 'Save Changes'}</span>
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Settings Navigation - Fixed width with scroll */}
          <div className="w-64 bg-white border-r border-gray-200 flex-shrink-0">
            <div className="p-4 h-full overflow-y-auto">
              <nav className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeSection === section.id
                        ? 'bg-purple-50 text-purple-700 border border-purple-200'
                        : 'text-gray-800 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <section.icon className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium">{section.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Settings Content - Scrollable */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6 pb-20"> {/* Added extra bottom padding */}
              {/* Venue Information */}
              {activeSection === 'venue' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Venue Information</h2>
                    
                    {/* Logo Upload */}
                    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Venue Logo</h3>
                      <div className="flex items-center space-x-4">
                        <div className="w-20 h-20 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Camera className="w-8 h-8 text-purple-600" />
                        </div>
                        <div>
                          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2 font-medium">
                            <Upload className="w-4 h-4" />
                            <span>Upload Logo</span>
                          </button>
                          <p className="text-sm text-gray-700 mt-1 font-medium">PNG, JPG up to 2MB</p>
                        </div>
                      </div>
                    </div>

                    {/* Basic Info */}
                    <div className="bg-white rounded-lg border border-gray-200 p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-800 mb-2">Venue Name</label>
                          <input
                            type="text"
                            value={venueSettings.name}
                            onChange={(e) => setVenueSettings({...venueSettings, name: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-800 mb-2">Capacity</label>
                          <input
                            type="number"
                            value={venueSettings.capacity}
                            onChange={(e) => setVenueSettings({...venueSettings, capacity: parseInt(e.target.value)})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-semibold text-gray-800 mb-2">Description</label>
                          <textarea
                            value={venueSettings.description}
                            onChange={(e) => setVenueSettings({...venueSettings, description: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-semibold text-gray-800 mb-2">Address</label>
                          <input
                            type="text"
                            value={venueSettings.address}
                            onChange={(e) => setVenueSettings({...venueSettings, address: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-800 mb-2">Phone</label>
                          <input
                            type="tel"
                            value={venueSettings.phone}
                            onChange={(e) => setVenueSettings({...venueSettings, phone: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-800 mb-2">Email</label>
                          <input
                            type="email"
                            value={venueSettings.email}
                            onChange={(e) => setVenueSettings({...venueSettings, email: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-800 mb-2">Website</label>
                          <input
                            type="url"
                            value={venueSettings.website}
                            onChange={(e) => setVenueSettings({...venueSettings, website: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-800 mb-2">Timezone</label>
                          <select
                            value={venueSettings.timezone}
                            onChange={(e) => setVenueSettings({...venueSettings, timezone: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                          >
                            <option value="America/New_York">Eastern Time</option>
                            <option value="America/Chicago">Central Time</option>
                            <option value="America/Denver">Mountain Time</option>
                            <option value="America/Los_Angeles">Pacific Time</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Settings */}
              {activeSection === 'payments' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Settings</h2>
                  
                  {/* Payment Methods */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <CreditCard className="w-6 h-6 text-blue-600" />
                          <div>
                            <p className="font-semibold text-gray-900">Stripe Connect</p>
                            <p className="text-sm text-gray-700 font-medium">Credit card processing</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-green-700 text-sm font-bold">Connected</span>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Zap className="w-6 h-6 text-purple-600" />
                          <div>
                            <p className="font-semibold text-gray-900">Crypto Payments</p>
                            <p className="text-sm text-gray-700 font-medium">SOL, USDC payments</p>
                          </div>
                        </div>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={paymentSettings.cryptoPayments}
                            onChange={(e) => setPaymentSettings({...paymentSettings, cryptoPayments: e.target.checked})}
                            className="sr-only"
                          />
                          <div className={`w-11 h-6 rounded-full ${paymentSettings.cryptoPayments ? 'bg-purple-600' : 'bg-gray-300'}`}>
                            <div className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform ${paymentSettings.cryptoPayments ? 'translate-x-6' : 'translate-x-1'}`}></div>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Payout Settings */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Payout Settings</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">Payout Schedule</label>
                        <select
                          value={paymentSettings.payoutSchedule}
                          onChange={(e) => setPaymentSettings({...paymentSettings, payoutSchedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                        >
                          <option value="daily">Daily</option>
                          <option value="weekly">Weekly</option>
                          <option value="monthly">Monthly</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">Minimum Payout ($)</label>
                        <input
                          type="number"
                          value={paymentSettings.minimumPayout}
                          onChange={(e) => setPaymentSettings({...paymentSettings, minimumPayout: parseInt(e.target.value)})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                        />
                      </div>
                    </div>
                    
                    <div className="mt-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-center space-x-2">
                        <Info className="w-5 h-5 text-purple-700" />
                        <span className="text-sm font-bold text-purple-900">Platform Fee: {paymentSettings.platformFee}%</span>
                      </div>
                      <p className="text-sm text-purple-800 mt-1 font-medium">
                        90% lower than industry average. Your venue keeps more revenue.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Staff & Access */}
              {activeSection === 'staff' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Staff & Access Control</h2>
                  
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Role Permissions</h3>
                    <div className="space-y-4">
                      {['Manager', 'Staff', 'Scanner', 'Viewer'].map((role) => (
                        <div key={role} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-bold text-gray-900">{role}</h4>
                            <span className="text-sm text-gray-700 font-semibold">
                              {role === 'Manager' ? '2 users' : role === 'Staff' ? '8 users' : role === 'Scanner' ? '5 users' : '3 users'}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                            <span className={`px-2 py-1 rounded font-medium ${role !== 'Viewer' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>
                              Events
                            </span>
                            <span className={`px-2 py-1 rounded font-medium ${role === 'Manager' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>
                              Revenue
                            </span>
                            <span className={`px-2 py-1 rounded font-medium ${role !== 'Viewer' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>
                              Scanning
                            </span>
                            <span className={`px-2 py-1 rounded font-medium ${role === 'Manager' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>
                              Settings
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications */}
              {activeSection === 'notifications' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Notification Preferences</h2>
                  
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <div className="space-y-4">
                      {[
                        { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive important updates via email' },
                        { key: 'smsAlerts', label: 'SMS Alerts', desc: 'Critical alerts sent to your phone' },
                        { key: 'salesAlerts', label: 'Sales Alerts', desc: 'Notify when tickets are sold' },
                        { key: 'staffAlerts', label: 'Staff Alerts', desc: 'Staff login and activity notifications' },
                        { key: 'systemAlerts', label: 'System Alerts', desc: 'Technical issues and maintenance' },
                        { key: 'marketingEmails', label: 'Marketing Emails', desc: 'TicketToken product updates and tips' }
                      ].map((setting) => (
                        <div key={setting.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div>
                            <p className="font-semibold text-gray-900">{setting.label}</p>
                            <p className="text-sm text-gray-700 font-medium">{setting.desc}</p>
                          </div>
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={notificationSettings[setting.key as keyof typeof notificationSettings]}
                              onChange={(e) => setNotificationSettings({...notificationSettings, [setting.key]: e.target.checked})}
                              className="sr-only"
                            />
                            <div className={`w-11 h-6 rounded-full ${notificationSettings[setting.key as keyof typeof notificationSettings] ? 'bg-purple-600' : 'bg-gray-300'}`}>
                              <div className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform ${notificationSettings[setting.key as keyof typeof notificationSettings] ? 'translate-x-6' : 'translate-x-1'}`}></div>
                            </div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Security */}
              {activeSection === 'security' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Security Settings</h2>
                  
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Two-Factor Authentication</h3>
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Smartphone className="w-6 h-6 text-green-600" />
                        <div>
                          <p className="font-semibold text-gray-900">SMS Authentication</p>
                          <p className="text-sm text-gray-700 font-medium">Enabled for your account</p>
                        </div>
                      </div>
                      <button className="text-purple-700 hover:text-purple-800 font-bold">Configure</button>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">API Security</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">API Key</label>
                        <div className="flex items-center space-x-2">
                          <input
                            type={showApiKey ? 'text' : 'password'}
                            value="tk_live_1234567890abcdef"
                            readOnly
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 font-mono"
                          />
                          <button
                            onClick={() => setShowApiKey(!showApiKey)}
                            className="p-2 text-gray-600 hover:text-gray-800"
                          >
                            {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                          <button className="p-2 text-gray-600 hover:text-gray-800">
                            <RefreshCw className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* INTEGRATIONS SECTION */}
              {activeSection === 'integrations' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Integrations</h2>
                  
                  {/* Social Media Integrations */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Media</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">S</span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Spotify</p>
                            <p className="text-sm text-gray-700 font-medium">Artist verification & fan insights</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-green-700 text-sm font-bold">Connected</span>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center">
                            <Camera className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Instagram</p>
                            <p className="text-sm text-gray-700 font-medium">Auto-post events & stories</p>
                          </div>
                        </div>
                        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 font-medium">
                          Connect
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">f</span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Facebook</p>
                            <p className="text-sm text-gray-700 font-medium">Event promotion & pixel tracking</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-green-700 text-sm font-bold">Connected</span>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-400 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">T</span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Twitter / X</p>
                            <p className="text-sm text-gray-700 font-medium">Event announcements & engagement</p>
                          </div>
                        </div>
                        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 font-medium">
                          Connect
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Marketing Tools */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Marketing Tools</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <BarChart3 className="w-8 h-8 text-orange-500" />
                          <div>
                            <p className="font-semibold text-gray-900">Google Analytics</p>
                            <p className="text-sm text-gray-700 font-medium">Track website traffic & conversions</p>
                          </div>
                        </div>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={integrationSettings.googleAnalytics}
                            onChange={(e) => setIntegrationSettings({...integrationSettings, googleAnalytics: e.target.checked})}
                            className="sr-only"
                          />
                          <div className={`w-11 h-6 rounded-full ${integrationSettings.googleAnalytics ? 'bg-purple-600' : 'bg-gray-300'}`}>
                            <div className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform ${integrationSettings.googleAnalytics ? 'translate-x-6' : 'translate-x-1'}`}></div>
                          </div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Mail className="w-8 h-8 text-yellow-500" />
                          <div>
                            <p className="font-semibold text-gray-900">Mailchimp</p>
                            <p className="text-sm text-gray-700 font-medium">Email marketing campaigns</p>
                          </div>
                        </div>
                        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 font-medium">
                          Connect
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Business Tools */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Tools</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xs">#</span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Slack</p>
                            <p className="text-sm text-gray-700 font-medium">Team notifications & alerts</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-green-700 text-sm font-bold">Connected</span>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Code className="w-8 h-8 text-blue-600" />
                          <div>
                            <p className="font-semibold text-gray-900">Webhooks</p>
                            <p className="text-sm text-gray-700 font-medium">Real-time event notifications</p>
                          </div>
                        </div>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={integrationSettings.webhooksEnabled}
                            onChange={(e) => setIntegrationSettings({...integrationSettings, webhooksEnabled: e.target.checked})}
                            className="sr-only"
                          />
                          <div className={`w-11 h-6 rounded-full ${integrationSettings.webhooksEnabled ? 'bg-purple-600' : 'bg-gray-300'}`}>
                            <div className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform ${integrationSettings.webhooksEnabled ? 'translate-x-6' : 'translate-x-1'}`}></div>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Add New Integration */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <div className="text-center">
                      <Plus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Need Another Integration?</h3>
                      <p className="text-gray-700 font-medium mb-4">We're always adding new integrations. Let us know what you need!</p>
                      <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 font-medium">
                        Request Integration
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* APPEARANCE SECTION */}
              {activeSection === 'appearance' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Appearance & Branding</h2>
                  
                  {/* Color Scheme */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Color Scheme</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">Primary Color</label>
                        <div className="flex items-center space-x-3">
                          <input
                            type="color"
                            value={appearanceSettings.primaryColor}
                            onChange={(e) => setAppearanceSettings({...appearanceSettings, primaryColor: e.target.value})}
                            className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                          />
                          <input
                            type="text"
                            value={appearanceSettings.primaryColor}
                            onChange={(e) => setAppearanceSettings({...appearanceSettings, primaryColor: e.target.value})}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-mono text-sm"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">Secondary Color</label>
                        <div className="flex items-center space-x-3">
                          <input
                            type="color"
                            value={appearanceSettings.secondaryColor}
                            onChange={(e) => setAppearanceSettings({...appearanceSettings, secondaryColor: e.target.value})}
                            className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                          />
                          <input
                            type="text"
                            value={appearanceSettings.secondaryColor}
                            onChange={(e) => setAppearanceSettings({...appearanceSettings, secondaryColor: e.target.value})}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-mono text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">Accent Color</label>
                        <div className="flex items-center space-x-3">
                          <input
                            type="color"
                            value={appearanceSettings.accentColor}
                            onChange={(e) => setAppearanceSettings({...appearanceSettings, accentColor: e.target.value})}
                            className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                          />
                          <input
                            type="text"
                            value={appearanceSettings.accentColor}
                            onChange={(e) => setAppearanceSettings({...appearanceSettings, accentColor: e.target.value})}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-mono text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">Color Preview</h4>
                      <div className="flex space-x-4">
                        <div 
                          className="w-16 h-16 rounded-lg flex items-center justify-center text-white font-semibold"
                          style={{ backgroundColor: appearanceSettings.primaryColor }}
                        >
                          Primary
                        </div>
                        <div 
                          className="w-16 h-16 rounded-lg flex items-center justify-center text-white font-semibold text-sm"
                          style={{ backgroundColor: appearanceSettings.secondaryColor }}
                        >
                          Secondary
                        </div>
                        <div 
                          className="w-16 h-16 rounded-lg flex items-center justify-center text-white font-semibold"
                          style={{ backgroundColor: appearanceSettings.accentColor }}
                        >
                          Accent
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Theme Settings */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Theme Settings</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          {appearanceSettings.darkMode ? <Moon className="w-6 h-6 text-purple-600" /> : <Sun className="w-6 h-6 text-yellow-500" />}
                          <div>
                            <p className="font-semibold text-gray-900">Dark Mode</p>
                            <p className="text-sm text-gray-700 font-medium">Use dark theme for portal interface</p>
                          </div>
                        </div>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={appearanceSettings.darkMode}
                            onChange={(e) => setAppearanceSettings({...appearanceSettings, darkMode: e.target.checked})}
                            className="sr-only"
                          />
                          <div className={`w-11 h-6 rounded-full ${appearanceSettings.darkMode ? 'bg-purple-600' : 'bg-gray-300'}`}>
                            <div className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform ${appearanceSettings.darkMode ? 'translate-x-6' : 'translate-x-1'}`}></div>
                          </div>
                        </label>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">Font Family</label>
                        <select
                          value={appearanceSettings.fontFamily}
                          onChange={(e) => setAppearanceSettings({...appearanceSettings, fontFamily: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                        >
                          <option value="Inter">Inter (Default)</option>
                          <option value="Roboto">Roboto</option>
                          <option value="Open Sans">Open Sans</option>
                          <option value="Lato">Lato</option>
                          <option value="Montserrat">Montserrat</option>
                          <option value="Poppins">Poppins</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Branding */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Branding</h3>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Image className="w-6 h-6 text-purple-600" />
                          <div>
                            <p className="font-semibold text-gray-900">Custom Logo</p>
                            <p className="text-sm text-gray-700 font-medium">Replace TicketToken logo with yours</p>
                          </div>
                        </div>
                        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 font-medium">
                          Upload Logo
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Globe className="w-6 h-6 text-purple-600" />
                          <div>
                            <p className="font-semibold text-gray-900">Custom Favicon</p>
                            <p className="text-sm text-gray-700 font-medium">Browser tab icon</p>
                          </div>
                        </div>
                        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 font-medium">
                          Upload Favicon
                        </button>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">Custom Domain</label>
                        <input
                          type="text"
                          value={appearanceSettings.customDomain}
                          onChange={(e) => setAppearanceSettings({...appearanceSettings, customDomain: e.target.value})}
                          placeholder="portal.yourvenue.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-medium"
                        />
                        <p className="text-sm text-gray-700 font-medium mt-1">Use your own domain for the venue portal</p>
                      </div>
                    </div>
                  </div>

                  {/* Advanced Customization */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Advanced Customization</h3>
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-2">Custom CSS</label>
                      <textarea
                        value={appearanceSettings.customCSS}
                        onChange={(e) => setAppearanceSettings({...appearanceSettings, customCSS: e.target.value})}
                        rows={8}
                        placeholder="/* Add your custom CSS here */
.custom-button {
  background: linear-gradient(45deg, #purple, #blue);
  border-radius: 8px;
}"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 font-mono text-sm"
                      />
                      <p className="text-sm text-gray-700 font-medium mt-1">Add custom CSS to further customize your portal appearance</p>
                    </div>
                  </div>

                  {/* Preview */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Preview</h3>
                      <button className="text-purple-700 hover:text-purple-800 font-bold flex items-center space-x-2">
                        <Eye className="w-4 h-4" />
                        <span>Full Preview</span>
                      </button>
                    </div>
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <p className="text-gray-700 font-medium text-center">
                        Portal preview will appear here with your custom branding
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* API & Developer */}
              {activeSection === 'api' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">API & Developer Tools</h2>
                  
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">API Documentation</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="w-6 h-6 text-blue-600" />
                          <div>
                            <p className="font-semibold text-gray-900">REST API Docs</p>
                            <p className="text-sm text-gray-700 font-medium">Complete API reference</p>
                          </div>
                        </div>
                        <button className="text-purple-700 hover:text-purple-800 font-bold">View Docs</button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Download className="w-6 h-6 text-green-600" />
                          <div>
                            <p className="font-semibold text-gray-900">Webhook Logs</p>
                            <p className="text-sm text-gray-700 font-medium">Real-time event data</p>
                          </div>
                        </div>
                        <button className="text-purple-700 hover:text-purple-800 font-bold">Download</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

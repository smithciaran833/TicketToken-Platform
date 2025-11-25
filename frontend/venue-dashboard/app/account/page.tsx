'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Key,
  Camera,
  Edit3,
  Save,
  Check,
  Bell,
  Smartphone,
  Lock,
  Globe,
  Building2,
  CreditCard,
  Activity,
  Clock,
  Download,
  FileText
} from 'lucide-react'

export default function AccountProfile() {
  const [isEditing, setIsEditing] = useState(false)
  const [saved, setSaved] = useState(false)
  
  const [userProfile, setUserProfile] = useState({
    firstName: 'Sarah',
    lastName: 'Mitchell',
    email: 'sarah@sunsetbeachclub.com',
    phone: '+1 (305) 555-0123',
    title: 'Venue Manager',
    department: 'Operations',
    location: 'Miami Beach, FL',
    timezone: 'America/New_York',
    joinDate: 'March 15, 2023',
    lastLogin: '2 hours ago',
    avatar: null
  })

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: true,
    emailAlerts: true,
    loginAlerts: true,
    deviceAlerts: false
  })

  const handleSave = () => {
    setSaved(true)
    setIsEditing(false)
    setTimeout(() => setSaved(false), 3000)
  }

  const activityLog = [
    {
      action: 'Logged in',
      device: 'MacBook Pro - Chrome',
      location: 'Miami Beach, FL',
      time: '2 hours ago',
      status: 'success'
    },
    {
      action: 'Updated event settings',
      device: 'iPhone - Safari',
      location: 'Miami Beach, FL', 
      time: '1 day ago',
      status: 'success'
    },
    {
      action: 'Password changed',
      device: 'MacBook Pro - Chrome',
      location: 'Miami Beach, FL',
      time: '3 days ago',
      status: 'success'
    },
    {
      action: 'Failed login attempt',
      device: 'Unknown - Unknown',
      location: 'Los Angeles, CA',
      time: '1 week ago',
      status: 'blocked'
    }
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 ml-64">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Account Profile</h1>
              <p className="text-gray-600">Manage your personal information and account settings</p>
            </div>
            
            <div className="flex items-center space-x-3">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className={`px-4 py-2 rounded-lg flex items-center space-x-2 ${
                      saved 
                        ? 'bg-green-600 text-white' 
                        : 'bg-purple-600 hover:bg-purple-700 text-white'
                    }`}
                  >
                    {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                    <span>{saved ? 'Saved!' : 'Save Changes'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Info Card */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Personal Information</h3>
                
                {/* Avatar Section */}
                <div className="flex items-center space-x-6 mb-6">
                  <div className="relative">
                    <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-2xl">
                        {userProfile.firstName[0]}{userProfile.lastName[0]}
                      </span>
                    </div>
                    {isEditing && (
                      <button className="absolute bottom-0 right-0 bg-purple-600 text-white p-2 rounded-full hover:bg-purple-700">
                        <Camera className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900">
                      {userProfile.firstName} {userProfile.lastName}
                    </h4>
                    <p className="text-gray-600">{userProfile.title}</p>
                    <p className="text-sm text-gray-500">{userProfile.department}</p>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">First Name</label>
                    <input
                      type="text"
                      value={userProfile.firstName}
                      onChange={(e) => setUserProfile({...userProfile, firstName: e.target.value})}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 disabled:bg-gray-50"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">Last Name</label>
                    <input
                      type="text"
                      value={userProfile.lastName}
                      onChange={(e) => setUserProfile({...userProfile, lastName: e.target.value})}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 disabled:bg-gray-50"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">Email Address</label>
                    <input
                      type="email"
                      value={userProfile.email}
                      onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 disabled:bg-gray-50"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={userProfile.phone}
                      onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 disabled:bg-gray-50"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">Job Title</label>
                    <input
                      type="text"
                      value={userProfile.title}
                      onChange={(e) => setUserProfile({...userProfile, title: e.target.value})}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 disabled:bg-gray-50"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">Department</label>
                    <select
                      value={userProfile.department}
                      onChange={(e) => setUserProfile({...userProfile, department: e.target.value})}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 disabled:bg-gray-50"
                    >
                      <option value="Operations">Operations</option>
                      <option value="Management">Management</option>
                      <option value="Security">Security</option>
                      <option value="Technical">Technical</option>
                      <option value="Marketing">Marketing</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">Location</label>
                    <input
                      type="text"
                      value={userProfile.location}
                      onChange={(e) => setUserProfile({...userProfile, location: e.target.value})}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 disabled:bg-gray-50"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">Timezone</label>
                    <select
                      value={userProfile.timezone}
                      onChange={(e) => setUserProfile({...userProfile, timezone: e.target.value})}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 disabled:bg-gray-50"
                    >
                      <option value="America/New_York">Eastern Time</option>
                      <option value="America/Chicago">Central Time</option>
                      <option value="America/Denver">Mountain Time</option>
                      <option value="America/Los_Angeles">Pacific Time</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Security Settings */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Security Preferences</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Two-Factor Authentication</p>
                        <p className="text-sm text-gray-600">Add an extra layer of security</p>
                      </div>
                    </div>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={securitySettings.twoFactorEnabled}
                        onChange={(e) => setSecuritySettings({...securitySettings, twoFactorEnabled: e.target.checked})}
                        className="sr-only"
                      />
                      <div className={`w-11 h-6 rounded-full ${securitySettings.twoFactorEnabled ? 'bg-purple-600' : 'bg-gray-300'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform ${securitySettings.twoFactorEnabled ? 'translate-x-6' : 'translate-x-1'}`}></div>
                      </div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Email Security Alerts</p>
                        <p className="text-sm text-gray-600">Get notified of suspicious activity</p>
                      </div>
                    </div>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={securitySettings.emailAlerts}
                        onChange={(e) => setSecuritySettings({...securitySettings, emailAlerts: e.target.checked})}
                        className="sr-only"
                      />
                      <div className={`w-11 h-6 rounded-full ${securitySettings.emailAlerts ? 'bg-purple-600' : 'bg-gray-300'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform ${securitySettings.emailAlerts ? 'translate-x-6' : 'translate-x-1'}`}></div>
                      </div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Lock className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Login Notifications</p>
                        <p className="text-sm text-gray-600">Alert me when I sign in</p>
                      </div>
                    </div>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={securitySettings.loginAlerts}
                        onChange={(e) => setSecuritySettings({...securitySettings, loginAlerts: e.target.checked})}
                        className="sr-only"
                      />
                      <div className={`w-11 h-6 rounded-full ${securitySettings.loginAlerts ? 'bg-purple-600' : 'bg-gray-300'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform ${securitySettings.loginAlerts ? 'translate-x-6' : 'translate-x-1'}`}></div>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="mt-6">
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
                    Change Password
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Account Status */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Status</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Member Since</p>
                      <p className="text-sm text-gray-600">{userProfile.joinDate}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Last Login</p>
                      <p className="text-sm text-gray-600">{userProfile.lastLogin}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Account Status</p>
                      <p className="text-sm text-green-600 font-medium">Active & Verified</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                
                <div className="space-y-3">
                  <button className="w-full flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
                    <Key className="w-5 h-5 text-purple-600" />
                    <span className="font-medium text-gray-900">Reset Password</span>
                  </button>
                  
                  <button className="w-full flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
                    <Download className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Export Data</span>
                  </button>
                  
                  <button className="w-full flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
                    <FileText className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-gray-900">Privacy Settings</span>
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                
                <div className="space-y-3">
                  {activityLog.slice(0, 3).map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        activity.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                        <p className="text-xs text-gray-600">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                  
                  <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                    View All Activity
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

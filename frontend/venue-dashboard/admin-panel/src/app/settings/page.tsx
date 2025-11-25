'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Sidebar from '@/components/layout/Sidebar'
import { 
  Settings, 
  Shield, 
  Bell, 
  Zap, 
  CreditCard,
  Globe,
  Database,
  Users,
  Activity,
  Save,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Info,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Key,
  Server,
  Cloud,
  HardDrive,
  Wifi,
  Monitor,
  Smartphone,
  Clock,
  MapPin,
  DollarSign,
  Percent,
  BarChart3,
  Code,
  Webhook,
  Link,
  Palette,
  Upload,
  Download,
  UserCheck,
  AlertCircle,
  Trash2,
  Edit,
  Plus,
  ArrowRight
} from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general')
  const [showAlert, setShowAlert] = useState(false)
  const [alertType, setAlertType] = useState<'success' | 'error' | 'warning'>('success')
  const [alertMessage, setAlertMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Mock Settings Data
  const platformSettings = {
    name: 'TicketToken',
    description: 'Blockchain-powered ticketing platform',
    timezone: 'America/New_York',
    currency: 'USD',
    language: 'en',
    maintenanceMode: false,
    debugMode: false,
    apiRateLimit: 1000,
    sessionTimeout: 3600,
    version: '1.2.4',
    environment: 'Production'
  }

  const securitySettings = {
    twoFactorRequired: true,
    passwordComplexity: 'strong',
    sessionEncryption: true,
    auditLogging: true,
    ipWhitelist: ['192.168.1.0/24', '10.0.0.0/8'],
    maxLoginAttempts: 5,
    lockoutDuration: 300,
    passwordExpiry: 90,
    sslEnforced: true,
    corsEnabled: true
  }

  const notificationChannels = [
    { name: 'Email Alerts', enabled: true, endpoint: 'admin@tickettoken.io', type: 'email' },
    { name: 'Slack Integration', enabled: true, endpoint: '#admin-alerts', type: 'slack' },
    { name: 'SMS Alerts', enabled: false, endpoint: '+1-555-0123', type: 'sms' },
    { name: 'Webhook Alerts', enabled: true, endpoint: 'https://api.company.com/alerts', type: 'webhook' }
  ]

  const integrationServices = [
    { name: 'Stripe Payment Gateway', status: 'Connected', lastSync: '2 minutes ago', health: 'healthy' },
    { name: 'Solana RPC', status: 'Connected', lastSync: '1 minute ago', health: 'healthy' },
    { name: 'Redis Cache', status: 'Connected', lastSync: 'Real-time', health: 'healthy' },
    { name: 'PostgreSQL Database', status: 'Connected', lastSync: 'Real-time', health: 'healthy' },
    { name: 'Elasticsearch', status: 'Connected', lastSync: '5 minutes ago', health: 'warning' },
    { name: 'AWS S3 Storage', status: 'Connected', lastSync: '1 hour ago', health: 'healthy' }
  ]

  const billingMetrics = {
    platformFee: 3.0,
    paymentProcessingFee: 2.9,
    monthlyRevenue: 2847392,
    transactionVolume: 94726183,
    refundRate: 2.1,
    chargebackRate: 0.3,
    averageTicketPrice: 67.50,
    topRevenueVenues: [
      { name: 'Electric Paradise', revenue: 145230 },
      { name: 'Miami Beach Club', revenue: 98547 },
      { name: 'Sound Factory', revenue: 76834 }
    ]
  }

  const systemHealth = [
    { service: 'Web Application', status: 'operational', uptime: 99.98, responseTime: 142 },
    { service: 'Payment Gateway', status: 'operational', uptime: 99.95, responseTime: 89 },
    { service: 'Blockchain RPC', status: 'operational', uptime: 99.99, responseTime: 234 },
    { service: 'Database Cluster', status: 'operational', uptime: 99.97, responseTime: 12 },
    { service: 'File Storage', status: 'maintenance', uptime: 99.91, responseTime: 456 },
    { service: 'Analytics Engine', status: 'operational', uptime: 99.94, responseTime: 178 }
  ]

  const tabs = [
    { 
      id: 'general', 
      label: 'General', 
      icon: Settings,
      description: 'Platform configuration'
    },
    { 
      id: 'security', 
      label: 'Security', 
      icon: Shield,
      description: 'Authentication & security'
    },
    { 
      id: 'notifications', 
      label: 'Notifications', 
      icon: Bell,
      description: 'Alert preferences'
    },
    { 
      id: 'integrations', 
      label: 'Integrations', 
      icon: Zap,
      description: 'Third-party services'
    },
    { 
      id: 'billing', 
      label: 'Billing', 
      icon: CreditCard,
      description: 'Financial configuration'
    },
    { 
      id: 'system', 
      label: 'System', 
      icon: Server,
      description: 'Infrastructure status'
    }
  ]

  const handleSave = async (section: string) => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setAlertType('success')
      setAlertMessage(`${section} settings saved successfully!`)
      setShowAlert(true)
      setTimeout(() => setShowAlert(false), 5000)
    } catch (error) {
      setAlertType('error')
      setAlertMessage('Failed to save settings. Please try again.')
      setShowAlert(true)
      setTimeout(() => setShowAlert(false), 5000)
    } finally {
      setIsLoading(false)
    }
  }

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'healthy': return 'text-green-600 bg-green-100'
      case 'warning': return 'text-yellow-600 bg-yellow-100'
      case 'error': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'bg-green-100 text-green-800'
      case 'Connected': return 'bg-green-100 text-green-800'
      case 'maintenance': return 'bg-yellow-100 text-yellow-800'
      case 'degraded': return 'bg-orange-100 text-orange-800'
      case 'outage': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />

      <div className="lg:pl-64">
        {/* Header - Same style as Dashboard */}
        <div className="px-8 py-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg shadow-lg">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Platform Settings</h1>
                <p className="text-gray-600 mt-1">Configure your TicketToken admin portal</p>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Server className="w-4 h-4" />
                    <span>Version: {platformSettings.version}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Globe className="w-4 h-4" />
                    <span>Environment: {platformSettings.environment}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export Config</span>
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Upload className="w-4 h-4" />
                <span>Import Config</span>
              </button>
            </div>
          </div>
        </div>

        {/* Alert */}
        {showAlert && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="mx-8 mt-6"
          >
            <div className={`p-4 rounded-lg border ${
              alertType === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
              alertType === 'error' ? 'bg-red-50 border-red-200 text-red-800' :
              'bg-yellow-50 border-yellow-200 text-yellow-800'
            }`}>
              <div className="flex items-center">
                {alertType === 'success' && <CheckCircle className="w-5 h-5 mr-2" />}
                {alertType === 'error' && <AlertTriangle className="w-5 h-5 mr-2" />}
                {alertType === 'warning' && <Info className="w-5 h-5 mr-2" />}
                <span className="font-medium">{alertMessage}</span>
              </div>
            </div>
          </motion.div>
        )}

        <main className="p-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-blue-100">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Active Sessions</p>
                <p className="text-2xl font-bold text-gray-900">247</p>
                <p className="text-xs text-gray-500 mt-1">12 admin users online</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-green-100">
                  <Activity className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">System Uptime</p>
                <p className="text-2xl font-bold text-gray-900">99.98%</p>
                <p className="text-xs text-gray-500 mt-1">47 days, 12 hours</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-purple-100">
                  <Database className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Database Size</p>
                <p className="text-2xl font-bold text-gray-900">2.7TB</p>
                <p className="text-xs text-gray-500 mt-1">+47GB this week</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-orange-100">
                  <BarChart3 className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">API Requests</p>
                <p className="text-2xl font-bold text-gray-900">1.2M</p>
                <p className="text-xs text-gray-500 mt-1">Today</p>
              </div>
            </motion.div>
          </div>

          {/* Settings Tabs */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Tab Navigation */}
            <div className="space-y-3">
              {tabs.map((tab, index) => (
                <motion.button
                  key={tab.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left p-4 rounded-lg transition-all duration-200 ${
                    activeTab === tab.id 
                      ? 'bg-white shadow-lg border-l-4 border-blue-500 text-blue-700' 
                      : 'bg-white hover:bg-gray-50 text-gray-600 hover:text-gray-900 shadow-sm'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-blue-600' : 'text-gray-400'}`} />
                    <div>
                      <div className="font-semibold">{tab.label}</div>
                      <div className="text-xs opacity-75 mt-1">{tab.description}</div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="lg:col-span-3">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* General Settings */}
                {activeTab === 'general' && (
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Globe className="w-5 h-5 mr-2 text-blue-600" />
                        Platform Configuration
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Platform Name</label>
                          <input
                            type="text"
                            defaultValue={platformSettings.name}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Default Currency</label>
                          <select
                            defaultValue={platformSettings.currency}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="USD">US Dollar (USD)</option>
                            <option value="EUR">Euro (EUR)</option>
                            <option value="GBP">British Pound (GBP)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                          <select
                            defaultValue={platformSettings.timezone}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="America/New_York">Eastern Time (UTC-5)</option>
                            <option value="America/Chicago">Central Time (UTC-6)</option>
                            <option value="America/Los_Angeles">Pacific Time (UTC-8)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">API Rate Limit</label>
                          <input
                            type="number"
                            defaultValue={platformSettings.apiRateLimit}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                      <div className="mt-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Platform Description</label>
                        <textarea
                          defaultValue={platformSettings.description}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <button
                          onClick={() => handleSave('General')}
                          disabled={isLoading}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
                        >
                          {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                          <span>{isLoading ? 'Saving...' : 'Save Changes'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Security Settings */}
                {activeTab === 'security' && (
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Shield className="w-5 h-5 mr-2 text-red-600" />
                        Authentication & Access Control
                      </h3>
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password Complexity</label>
                            <select
                              defaultValue={securitySettings.passwordComplexity}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              <option value="weak">Weak (8+ characters)</option>
                              <option value="medium">Medium (8+ chars, numbers)</option>
                              <option value="strong">Strong (8+ chars, numbers, symbols)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Max Login Attempts</label>
                            <input
                              type="number"
                              defaultValue={securitySettings.maxLoginAttempts}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">IP Whitelist</label>
                          <div className="space-y-2">
                            {securitySettings.ipWhitelist.map((ip, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <input
                                  type="text"
                                  defaultValue={ip}
                                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                            <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
                              <Plus className="w-4 h-4" />
                              <span>Add IP Range</span>
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {[
                            { label: 'Two-Factor Authentication Required', value: securitySettings.twoFactorRequired },
                            { label: 'Session Encryption', value: securitySettings.sessionEncryption },
                            { label: 'Audit Logging', value: securitySettings.auditLogging },
                            { label: 'SSL Enforced', value: securitySettings.sslEnforced }
                          ].map((setting, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <div>
                                <h4 className="text-sm font-medium text-gray-900">{setting.label}</h4>
                              </div>
                              <button
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                  setting.value ? 'bg-blue-600' : 'bg-gray-200'
                                }`}
                              >
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                  setting.value ? 'translate-x-6' : 'translate-x-1'
                                }`} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <button
                          onClick={() => handleSave('Security')}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                        >
                          <Shield className="w-4 h-4" />
                          <span>Update Security Settings</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Notifications */}
                {activeTab === 'notifications' && (
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Bell className="w-5 h-5 mr-2 text-yellow-600" />
                        Notification Channels
                      </h3>
                      <div className="space-y-4">
                        {notificationChannels.map((channel, index) => (
                          <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center space-x-4">
                              <div className={`p-2 rounded-lg ${
                                channel.type === 'email' ? 'bg-blue-100' :
                                channel.type === 'slack' ? 'bg-purple-100' :
                                channel.type === 'sms' ? 'bg-green-100' : 'bg-orange-100'
                              }`}>
                                {channel.type === 'email' && <Mail className="w-5 h-5 text-blue-600" />}
                                {channel.type === 'slack' && <Bell className="w-5 h-5 text-purple-600" />}
                                {channel.type === 'sms' && <Phone className="w-5 h-5 text-green-600" />}
                                {channel.type === 'webhook' && <Webhook className="w-5 h-5 text-orange-600" />}
                              </div>
                              <div>
                                <h4 className="text-sm font-medium text-gray-900">{channel.name}</h4>
                                <p className="text-sm text-gray-500">{channel.endpoint}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                channel.enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                              }`}>
                                {channel.enabled ? 'Enabled' : 'Disabled'}
                              </span>
                              <button className="text-gray-400 hover:text-gray-600">
                                <Edit className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <button
                          onClick={() => handleSave('Notifications')}
                          className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors flex items-center space-x-2"
                        >
                          <Bell className="w-4 h-4" />
                          <span>Update Notifications</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Integrations */}
                {activeTab === 'integrations' && (
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Zap className="w-5 h-5 mr-2 text-purple-600" />
                        Service Integrations
                      </h3>
                      <div className="space-y-4">
                        {integrationServices.map((service, index) => (
                          <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center space-x-4">
                              <div className={`w-3 h-3 rounded-full ${
                                service.health === 'healthy' ? 'bg-green-500' :
                                service.health === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                              }`} />
                              <div>
                                <h4 className="text-sm font-medium text-gray-900">{service.name}</h4>
                                <p className="text-sm text-gray-500">Last sync: {service.lastSync}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(service.status)}`}>
                                {service.status}
                              </span>
                              <button className="text-blue-600 hover:text-blue-700">
                                <ArrowRight className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <button
                          onClick={() => handleSave('Integrations')}
                          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                        >
                          <Zap className="w-4 h-4" />
                          <span>Test All Integrations</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Billing */}
                {activeTab === 'billing' && (
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <CreditCard className="w-5 h-5 mr-2 text-green-600" />
                        Financial Configuration
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                        <div className="p-4 bg-green-50 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <DollarSign className="w-5 h-5 text-green-600" />
                            <span className="text-sm font-medium text-gray-700">Monthly Revenue</span>
                          </div>
                          <p className="text-2xl font-bold text-gray-900">${(billingMetrics.monthlyRevenue / 1000000).toFixed(1)}M</p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <BarChart3 className="w-5 h-5 text-blue-600" />
                            <span className="text-sm font-medium text-gray-700">Transaction Volume</span>
                          </div>
                          <p className="text-2xl font-bold text-gray-900">${(billingMetrics.transactionVolume / 1000000).toFixed(1)}M</p>
                        </div>
                        <div className="p-4 bg-purple-50 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Percent className="w-5 h-5 text-purple-600" />
                            <span className="text-sm font-medium text-gray-700">Platform Fee</span>
                          </div>
                          <p className="text-2xl font-bold text-gray-900">{billingMetrics.platformFee}%</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Platform Fee (%)</label>
                          <input
                            type="number"
                            step="0.1"
                            defaultValue={billingMetrics.platformFee}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Payment Processing Fee (%)</label>
                          <input
                            type="number"
                            step="0.1"
                            defaultValue={billingMetrics.paymentProcessingFee}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                      <div className="mt-6">
                        <h4 className="text-sm font-medium text-gray-700 mb-3">Top Revenue Venues</h4>
                        <div className="space-y-2">
                          {billingMetrics.topRevenueVenues.map((venue, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <span className="text-sm font-medium text-gray-900">{venue.name}</span>
                              <span className="text-sm font-bold text-green-600">${venue.revenue.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <button
                          onClick={() => handleSave('Billing')}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                        >
                          <CreditCard className="w-4 h-4" />
                          <span>Update Billing Settings</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* System Status */}
                {activeTab === 'system' && (
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Server className="w-5 h-5 mr-2 text-indigo-600" />
                        Infrastructure Health
                      </h3>
                      <div className="space-y-4">
                        {systemHealth.map((service, index) => (
                          <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center space-x-4">
                              <div className={`w-3 h-3 rounded-full ${
                                service.status === 'operational' ? 'bg-green-500' :
                                service.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
                              }`} />
                              <div>
                                <h4 className="text-sm font-medium text-gray-900">{service.service}</h4>
                                <p className="text-sm text-gray-500">Response: {service.responseTime}ms</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(service.status)}`}>
                                {service.status}
                              </span>
                              <p className="text-xs text-gray-500 mt-1">{service.uptime}% uptime</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <button
                          onClick={() => handleSave('System')}
                          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
                        >
                          <Server className="w-4 h-4" />
                          <span>Run System Diagnostics</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

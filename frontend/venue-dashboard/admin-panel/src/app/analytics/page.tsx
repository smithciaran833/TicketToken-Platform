'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Sidebar from '@/components/layout/Sidebar'
import {
  BarChart3,
  PieChart,
  TrendingUp,
  TrendingDown,
  Activity,
  Users,
  DollarSign,
  Calendar,
  MapPin,
  Clock,
  Target,
  Zap,
  Globe,
  Smartphone,
  Monitor,
  CreditCard,
  Music,
  Star,
  Eye,
  Download,
  Filter,
  RefreshCw,
  Settings,
  ArrowUpRight,
  ArrowDownLeft,
  Percent,
  Timer,
  Award,
  Building2
} from 'lucide-react'

interface AnalyticsMetric {
  title: string
  value: string | number
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: any
  color: string
  subtitle?: string
}

interface ChartData {
  name: string
  value: number
  change?: number
  color?: string
}

interface ConversionData {
  stage: string
  users: number
  rate: number
  dropOff: number
}

export default function AnalyticsPage() {
  const [selectedTab, setSelectedTab] = useState('overview')
  const [timeRange, setTimeRange] = useState('30d')
  const [selectedMetric, setSelectedMetric] = useState('revenue')

  const analyticsMetrics: AnalyticsMetric[] = [
    {
      title: 'Platform Revenue',
      value: '$12.5M',
      change: '+23.1%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      subtitle: 'Total lifetime'
    },
    {
      title: 'Conversion Rate',
      value: '8.7%',
      change: '+1.2%',
      trend: 'up',
      icon: Target,
      color: 'text-blue-600',
      subtitle: 'Browse to purchase'
    },
    {
      title: 'Avg Order Value',
      value: '$127',
      change: '+$18',
      trend: 'up',
      icon: CreditCard,
      color: 'text-purple-600',
      subtitle: 'Per transaction'
    },
    {
      title: 'Customer LTV',
      value: '$423',
      change: '+$67',
      trend: 'up',
      icon: Users,
      color: 'text-orange-600',
      subtitle: '12-month value'
    }
  ]

  const revenueData: ChartData[] = [
    { name: 'Jan', value: 847000 },
    { name: 'Feb', value: 923000 },
    { name: 'Mar', value: 1140000 },
    { name: 'Apr', value: 1290000 },
    { name: 'May', value: 1380000 },
    { name: 'Jun', value: 1520000 },
    { name: 'Jul', value: 1680000 },
    { name: 'Aug', value: 1850000 },
    { name: 'Sep', value: 1920000 },
    { name: 'Oct', value: 2100000 },
    { name: 'Nov', value: 2250000 },
    { name: 'Dec', value: 2400000 }
  ]

  const eventCategoryData: ChartData[] = [
    { name: 'Electronic/EDM', value: 42, color: '#8b5cf6' },
    { name: 'Hip-Hop/Rap', value: 28, color: '#06b6d4' },
    { name: 'Pop/Mainstream', value: 15, color: '#10b981' },
    { name: 'Rock/Alternative', value: 8, color: '#f59e0b' },
    { name: 'Latin/Reggaeton', value: 7, color: '#ef4444' }
  ]

  const geographicData: ChartData[] = [
    { name: 'Miami, FL', value: 24.7, change: 12.3 },
    { name: 'Los Angeles, CA', value: 18.9, change: 8.7 },
    { name: 'New York, NY', value: 15.6, change: -2.1 },
    { name: 'Las Vegas, NV', value: 12.3, change: 15.8 },
    { name: 'Atlanta, GA', value: 9.8, change: 23.4 },
    { name: 'Chicago, IL', value: 7.4, change: 5.2 },
    { name: 'Austin, TX', value: 6.1, change: 31.7 },
    { name: 'Other', value: 5.2, change: 4.8 }
  ]

  const deviceData: ChartData[] = [
    { name: 'Mobile', value: 67.3, color: '#8b5cf6' },
    { name: 'Desktop', value: 24.8, color: '#06b6d4' },
    { name: 'Tablet', value: 7.9, color: '#10b981' }
  ]

  const conversionFunnelData: ConversionData[] = [
    { stage: 'Event Discovery', users: 2450000, rate: 100, dropOff: 0 },
    { stage: 'Event Details View', users: 1470000, rate: 60, dropOff: 40 },
    { stage: 'Ticket Selection', users: 588000, rate: 24, dropOff: 36 },
    { stage: 'Checkout Started', users: 294000, rate: 12, dropOff: 12 },
    { stage: 'Payment Completed', users: 212280, rate: 8.7, dropOff: 3.3 }
  ]

  const topEventsData = [
    {
      name: 'Ultra Music Festival 2024',
      venue: 'Bayfront Park',
      tickets: 89247,
      revenue: 12840000,
      satisfaction: 4.9
    },
    {
      name: 'Skrillex: The Takeover',
      venue: 'Electric Paradise',
      tickets: 34567,
      revenue: 4230000,
      satisfaction: 4.8
    },
    {
      name: 'Miami Music Week',
      venue: 'Multiple Venues',
      tickets: 156789,
      revenue: 18950000,
      satisfaction: 4.7
    },
    {
      name: 'David Guetta Live',
      venue: 'LIV Nightclub',
      tickets: 28934,
      revenue: 3670000,
      satisfaction: 4.6
    }
  ]

  const userBehaviorData = [
    {
      metric: 'Avg Session Duration',
      value: '8m 34s',
      change: '+1m 12s',
      trend: 'up' as const
    },
    {
      metric: 'Pages per Session',
      value: '4.7',
      change: '+0.8',
      trend: 'up' as const
    },
    {
      metric: 'Bounce Rate',
      value: '23.4%',
      change: '-3.2%',
      trend: 'down' as const
    },
    {
      metric: 'Return Visitor Rate',
      value: '67.8%',
      change: '+5.1%',
      trend: 'up' as const
    }
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num)
  }

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      
      <div className="lg:pl-64">
        {/* Clean Header */}
        <div className="px-8 py-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Analytics Center</h1>
              <p className="text-gray-600 mt-1">Business intelligence and performance insights</p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
                <option value="all">All time</option>
              </select>
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export Report</span>
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <RefreshCw className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <main className="p-8">
          {/* Analytics Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {analyticsMetrics.map((metric, index) => (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                    {metric.subtitle && (
                      <p className="text-xs text-gray-500 mt-1">{metric.subtitle}</p>
                    )}
                  </div>
                  <div className={`p-3 rounded-lg ${
                    metric.color.includes('green') ? 'bg-green-100' :
                    metric.color.includes('blue') ? 'bg-blue-100' :
                    metric.color.includes('purple') ? 'bg-purple-100' :
                    metric.color.includes('orange') ? 'bg-orange-100' : 'bg-gray-100'
                  }`}>
                    <metric.icon className={`w-6 h-6 ${metric.color}`} />
                  </div>
                </div>
                <div className="flex items-center mt-3">
                  {metric.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                  ) : metric.trend === 'down' ? (
                    <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                  ) : (
                    <TrendingUp className="w-4 h-4 text-gray-500 mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    metric.trend === 'up' ? 'text-green-600' : 
                    metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {metric.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-2">vs last period</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {[
                  { id: 'overview', name: 'Overview', count: null },
                  { id: 'revenue', name: 'Revenue Analytics', count: null },
                  { id: 'users', name: 'User Behavior', count: null },
                  { id: 'events', name: 'Event Performance', count: null }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      selectedTab === tab.id
                        ? 'border-red-500 text-red-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content */}
            <div className="p-6">
              {selectedTab === 'overview' && (
                <div className="space-y-8">
                  {/* Revenue Chart */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Revenue Growth (12 Months)</h3>
                    <div className="h-64 flex items-end justify-between space-x-2">
                      {revenueData.map((item, index) => (
                        <div key={item.name} className="flex flex-col items-center flex-1">
                          <div
                            className="w-full bg-gradient-to-t from-red-600 to-red-400 rounded-t"
                            style={{
                              height: `${(item.value / Math.max(...revenueData.map(d => d.value))) * 200}px`
                            }}
                          />
                          <span className="text-xs text-gray-600 mt-2">{item.name}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-600">
                        Monthly recurring revenue grew from ${(revenueData[0].value / 1000).toFixed(0)}K to ${(revenueData[revenueData.length - 1].value / 1000).toFixed(0)}K
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Event Categories */}
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Events by Category</h3>
                      <div className="space-y-3">
                        {eventCategoryData.map((category, index) => (
                          <div key={category.name} className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: category.color }}
                              />
                              <span className="text-sm text-gray-600">{category.name}</span>
                            </div>
                            <span className="text-sm font-medium text-gray-900">{category.value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Device Distribution */}
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Device Usage</h3>
                      <div className="space-y-3">
                        {deviceData.map((device, index) => (
                          <div key={device.name} className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: device.color }}
                              />
                              <span className="text-sm text-gray-600">{device.name}</span>
                            </div>
                            <span className="text-sm font-medium text-gray-900">{device.value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Geographic Distribution */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Revenue by Location</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {geographicData.map((location, index) => (
                        <div key={location.name} className="bg-white rounded-lg p-4">
                          <h4 className="text-sm font-medium text-gray-900">{location.name}</h4>
                          <p className="text-2xl font-bold text-gray-900 mt-1">{location.value}%</p>
                          <div className="flex items-center mt-2">
                            {location.change && location.change > 0 ? (
                              <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                            ) : (
                              <TrendingDown className="w-3 h-3 text-red-500 mr-1" />
                            )}
                            <span className={`text-xs ${
                              location.change && location.change > 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {location.change > 0 ? '+' : ''}{location.change}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedTab === 'revenue' && (
                <div className="space-y-6">
                  {/* Revenue Breakdown */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Revenue Sources</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Ticket Sales (Primary)</span>
                          <span className="text-sm font-medium text-gray-900">$8.4M (67%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Platform Fees</span>
                          <span className="text-sm font-medium text-gray-900">$2.5M (20%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Secondary Market</span>
                          <span className="text-sm font-medium text-gray-900">$1.3M (10%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Artist Royalties</span>
                          <span className="text-sm font-medium text-gray-900">$0.3M (3%)</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Monthly Trends</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Average Transaction Value</span>
                          <span className="text-sm font-medium text-gray-900">$127 (+14%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Transactions per Day</span>
                          <span className="text-sm font-medium text-gray-900">4,247 (+23%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Refund Rate</span>
                          <span className="text-sm font-medium text-gray-900">2.3% (-0.8%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Chargeback Rate</span>
                          <span className="text-sm font-medium text-gray-900">0.4% (-0.1%)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Top Events Table */}
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200">
                      <h3 className="text-lg font-medium text-gray-900">Top Performing Events</h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Event
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Venue
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Tickets Sold
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Revenue
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Satisfaction
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {topEventsData.map((event, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {event.name}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {event.venue}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {formatNumber(event.tickets)}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                                {formatCurrency(event.revenue)}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                <div className="flex items-center">
                                  <Star className="w-4 h-4 text-yellow-400 mr-1" />
                                  {event.satisfaction}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {selectedTab === 'users' && (
                <div className="space-y-6">
                  {/* User Behavior Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {userBehaviorData.map((metric, index) => (
                      <div key={metric.metric} className="bg-gray-50 rounded-lg p-6">
                        <h4 className="text-sm font-medium text-gray-600">{metric.metric}</h4>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                        <div className="flex items-center mt-2">
                          {metric.trend === 'up' ? (
                            <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                          ) : (
                            <TrendingDown className="w-3 h-3 text-green-500 mr-1" />
                          )}
                          <span className="text-xs text-green-600">{metric.change}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Conversion Funnel */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-6">Conversion Funnel</h3>
                    <div className="space-y-4">
                      {conversionFunnelData.map((stage, index) => (
                        <div key={stage.stage} className="relative">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-900">{stage.stage}</span>
                            <div className="flex items-center space-x-4">
                              <span className="text-sm text-gray-600">
                                {formatNumber(stage.users)} users
                              </span>
                              <span className="text-sm font-medium text-gray-900">
                                {stage.rate}%
                              </span>
                              {stage.dropOff > 0 && (
                                <span className="text-xs text-red-600">
                                  -{stage.dropOff}% drop-off
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div
                              className="bg-gradient-to-r from-red-600 to-red-400 h-3 rounded-full transition-all duration-500"
                              style={{ width: `${stage.rate}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedTab === 'events' && (
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Event Performance Analytics</h3>
                  <p className="text-gray-600">Detailed event metrics and performance insights...</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

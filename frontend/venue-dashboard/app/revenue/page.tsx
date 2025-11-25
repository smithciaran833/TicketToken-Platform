'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import { 
  DollarSign, 
  TrendingUp, 
  Download,
  Calendar,
  Zap,
  Target,
  ArrowUpRight,
  Bell,
  Search
} from 'lucide-react'
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const revenueBreakdown = [
  { name: 'Your Venue Share (75%)', value: 213750, color: '#f97316' },
  { name: 'Artist Share (25%)', value: 71250, color: '#8b5cf6' },
  { name: 'Platform Fee (3%)', value: 8550, color: '#6b7280' }
]

const monthlyRevenue = [
  { month: 'Jan', total: 180000, venue: 135000, artist: 45000, secondary: 12000 },
  { month: 'Feb', total: 220000, venue: 165000, artist: 55000, secondary: 18000 },
  { month: 'Mar', total: 285000, venue: 213750, artist: 71250, secondary: 24000 },
  { month: 'Apr', total: 320000, venue: 240000, artist: 80000, secondary: 28000 },
  { month: 'May', total: 395000, venue: 296250, artist: 98750, secondary: 35000 },
  { month: 'Jun', total: 445000, venue: 333750, artist: 111250, secondary: 42000 }
]

export default function RevenuePage() {
  const [timeRange, setTimeRange] = useState('30d')

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Revenue Analytics</h1>
            <p className="text-gray-600">Your 75% share means you keep more of what you earn</p>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export Report</span>
            </button>
          </div>
        </div>

        {/* Revenue Highlight */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-8 rounded-xl text-white mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Zap className="w-6 h-6 mr-2" />
                <span className="text-lg font-semibold">Your Share (75%)</span>
              </div>
              <div className="text-4xl font-bold">$333,750</div>
              <div className="text-sm opacity-90">This month</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-6 h-6 mr-2" />
                <span className="text-lg font-semibold">Growth Rate</span>
              </div>
              <div className="text-4xl font-bold">+23.8%</div>
              <div className="text-sm opacity-90">vs last month</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Target className="w-6 h-6 mr-2" />
                <span className="text-lg font-semibold">Profit Margin</span>
              </div>
              <div className="text-4xl font-bold">68%</div>
              <div className="text-sm opacity-90">After all expenses</div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Primary Sales', value: '$401,250', change: '+18.2%', icon: DollarSign },
            { title: 'Secondary Sales', value: '$42,000', change: '+45.3%', icon: TrendingUp },
            { title: 'Avg. Event Revenue', value: '$15,875', change: '+12.1%', icon: Calendar },
            { title: 'Payment Speed', value: 'Instant', change: 'vs 30-60 days', icon: Zap }
          ].map((metric, index) => {
            const Icon = metric.icon
            return (
              <div key={index} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                    <p className="text-sm mt-1 text-green-600 flex items-center">
                      <ArrowUpRight className="w-4 h-4 mr-1" />
                      {metric.change}
                    </p>
                  </div>
                  <Icon className="w-8 h-8 text-purple-600" />
                </div>
              </div>
            )
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Breakdown */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Split Breakdown</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={revenueBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {revenueBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Trend */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Area type="monotone" dataKey="venue" stackId="1" stroke="#f97316" fill="#fed7aa" name="Your Share (75%)" />
                <Area type="monotone" dataKey="artist" stackId="1" stroke="#8b5cf6" fill="#c4b5fd" name="Artist Share (25%)" />
                <Area type="monotone" dataKey="secondary" stackId="1" stroke="#10b981" fill="#bbf7d0" name="Secondary Sales" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">TicketToken vs Traditional</h3>
            <div className="space-y-4">
              {[
                { label: 'Platform Fees', ttValue: '3%', tradValue: '28%' },
                { label: 'Your Revenue Share', ttValue: '75%', tradValue: '25%' },
                { label: 'Settlement Time', ttValue: 'Instant', tradValue: '30-60 days' },
                { label: 'Secondary Market Share', ttValue: '5% royalty', tradValue: '$0' }
              ].map((item, index) => (
                <div key={index} className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">{item.label}</span>
                  <div className="text-right">
                    <div className="text-green-600 font-semibold">{item.ttValue} (TicketToken)</div>
                    <div className="text-red-500 text-sm line-through">{item.tradValue} (Traditional)</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Savings</h3>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">$89,250</div>
              <p className="text-gray-600 mb-4">Saved this month vs traditional platforms</p>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-green-800 font-medium">
                  🎉 You've saved <span className="font-bold">$534,000</span> in fees this year!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

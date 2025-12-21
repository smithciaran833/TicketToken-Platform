'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import { 
  Users, 
  TrendingUp,
  MapPin,
  Calendar,
  DollarSign,
  Clock,
  Star,
  Filter,
  Search,
  Download,
  Eye,
  UserCheck,
  Heart,
  Share2
} from 'lucide-react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const customerDemographics = [
  { age: '18-25', count: 850, percentage: 34 },
  { age: '26-35', count: 750, percentage: 30 },
  { age: '36-45', count: 500, percentage: 20 },
  { age: '46-55', count: 300, percentage: 12 },
  { age: '55+', count: 100, percentage: 4 }
]

const geographicData = [
  { city: 'Miami', count: 1200, color: '#8b5cf6' },
  { city: 'Fort Lauderdale', count: 680, color: '#f59e0b' },
  { city: 'Boca Raton', count: 420, color: '#10b981' },
  { city: 'West Palm Beach', count: 350, color: '#ef4444' },
  { city: 'Other Florida', count: 850, color: '#6b7280' }
]

const attendanceData = [
  { month: 'Jan', newCustomers: 245, returning: 1850, total: 2095 },
  { month: 'Feb', newCustomers: 320, returning: 2100, total: 2420 },
  { month: 'Mar', newCustomers: 410, returning: 2350, total: 2760 },
  { month: 'Apr', newCustomers: 380, returning: 2680, total: 3060 },
  { month: 'May', newCustomers: 520, returning: 2950, total: 3470 },
  { month: 'Jun', newCustomers: 650, returning: 3200, total: 3850 }
]

const topCustomers = [
  {
    id: 1,
    name: "Sarah Martinez",
    email: "sarah.m@email.com",
    eventsAttended: 12,
    totalSpent: 1850,
    avgRating: 4.9,
    lastVisit: "2024-06-20",
    favoriteGenre: "Electronic",
    loyaltyTier: "VIP"
  },
  {
    id: 2,
    name: "Mike Rodriguez",
    email: "mike.r@email.com",
    eventsAttended: 8,
    totalSpent: 1240,
    avgRating: 4.7,
    lastVisit: "2024-06-18",
    favoriteGenre: "Latin",
    loyaltyTier: "Gold"
  },
  {
    id: 3,
    name: "Emma Chen",
    email: "emma.c@email.com",
    eventsAttended: 15,
    totalSpent: 2100,
    avgRating: 4.8,
    lastVisit: "2024-06-22",
    favoriteGenre: "House",
    loyaltyTier: "VIP"
  },
  {
    id: 4,
    name: "James Wilson",
    email: "james.w@email.com",
    eventsAttended: 6,
    totalSpent: 890,
    avgRating: 4.6,
    lastVisit: "2024-06-15",
    favoriteGenre: "Hip-Hop",
    loyaltyTier: "Silver"
  }
]

export default function CustomerAnalyticsPage() {
  const [timeRange, setTimeRange] = useState('6m')
  const [selectedSegment, setSelectedSegment] = useState('all')

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'VIP': return 'bg-purple-100 text-purple-800'
      case 'Gold': return 'bg-yellow-100 text-yellow-800'
      case 'Silver': return 'bg-gray-100 text-gray-800'
      default: return 'bg-blue-100 text-blue-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Customer Analytics</h1>
            <p className="text-gray-600">Understand your audience and improve customer experience</p>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="1m">Last Month</option>
              <option value="3m">Last 3 Months</option>
              <option value="6m">Last 6 Months</option>
              <option value="1y">Last Year</option>
            </select>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export Data</span>
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Total Customers', value: '12,847', change: '+18.5%', icon: Users, color: 'text-purple-600' },
            { title: 'Avg. Customer Value', value: '$285', change: '+12.3%', icon: DollarSign, color: 'text-green-600' },
            { title: 'Customer Retention', value: '78%', change: '+5.2%', icon: Heart, color: 'text-red-600' },
            { title: 'Avg. Events/Customer', value: '3.4', change: '+8.7%', icon: Calendar, color: 'text-blue-600' }
          ].map((metric, index) => {
            const Icon = metric.icon
            return (
              <div key={index} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                    <p className="text-sm text-green-600 mt-1">{metric.change}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${metric.color}`} />
                </div>
              </div>
            )
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Age Demographics */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Age Demographics</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={customerDemographics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="age" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Customers']} />
                <Bar dataKey="count" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Geographic Distribution */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Geographic Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={geographicData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {geographicData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Growth */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Growth & Retention</h3>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="newCustomers" stroke="#10b981" strokeWidth={3} name="New Customers" />
              <Line type="monotone" dataKey="returning" stroke="#8b5cf6" strokeWidth={3} name="Returning Customers" />
              <Line type="monotone" dataKey="total" stroke="#f59e0b" strokeWidth={3} name="Total Attendance" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Customers */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Top Customers</h3>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search customers..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Customer</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Events</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Total Spent</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Rating</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Tier</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Last Visit</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {topCustomers.map((customer) => (
                  <tr key={customer.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div>
                        <div className="font-medium text-gray-900">{customer.name}</div>
                        <div className="text-sm text-gray-600">{customer.email}</div>
                        <div className="text-xs text-gray-500">Prefers {customer.favoriteGenre}</div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">{customer.eventsAttended}</div>
                        <div className="text-xs text-gray-500">events</div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-semibold text-gray-900">${customer.totalSpent.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">Avg: ${Math.round(customer.totalSpent / customer.eventsAttended)}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 mr-1 fill-current" />
                        <span className="font-medium">{customer.avgRating}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTierColor(customer.loyaltyTier)}`}>
                        {customer.loyaltyTier}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">
                      {customer.lastVisit}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h4 className="font-semibold text-gray-900 mb-3">Most Popular Genre</h4>
            <div className="text-2xl font-bold text-purple-600 mb-1">Electronic</div>
            <div className="text-sm text-gray-600">42% of customers prefer</div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h4 className="font-semibold text-gray-900 mb-3">Peak Visit Time</h4>
            <div className="text-2xl font-bold text-purple-600 mb-1">Friday 9 PM</div>
            <div className="text-sm text-gray-600">Highest attendance</div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h4 className="font-semibold text-gray-900 mb-3">Customer Satisfaction</h4>
            <div className="text-2xl font-bold text-purple-600 mb-1">4.7/5</div>
            <div className="text-sm text-gray-600">Average rating</div>
          </div>
        </div>
      </div>
    </div>
  )
}

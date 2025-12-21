#!/bin/bash

# Setup script for all venue portal pages
echo "🏟️ Creating venue portal pages..."

# Dashboard Page
cat > "src/pages/dashboard/Dashboard.tsx" << 'DASHBOARD_EOF'
import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Users,
  Activity,
  Clock,
  Star,
  Zap
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard: React.FC = () => {
  // Mock data for charts
  const revenueData = [
    { month: 'Jan', revenue: 45000, events: 12 },
    { month: 'Feb', revenue: 62000, events: 16 },
    { month: 'Mar', revenue: 78000, events: 18 },
    { month: 'Apr', revenue: 95000, events: 22 },
    { month: 'May', revenue: 120000, events: 25 },
    { month: 'Jun', revenue: 145000, events: 28 }
  ];

  const todayData = [
    { time: '6 AM', sales: 0 },
    { time: '9 AM', sales: 245 },
    { time: '12 PM', sales: 1200 },
    { time: '3 PM', sales: 2100 },
    { time: '6 PM', sales: 3400 },
    { time: '9 PM', sales: 4200 },
    { time: 'Now', sales: 4850 }
  ];

  const metrics = [
    {
      title: "Today's Revenue",
      value: "$4,850",
      change: "+15.3%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600"
    },
    {
      title: "This Month",
      value: "$145,000",
      change: "+8.2%",
      trend: "up", 
      icon: TrendingUp,
      color: "text-venue-600"
    },
    {
      title: "Active Events",
      value: "8",
      change: "+2",
      trend: "up",
      icon: Calendar,
      color: "text-blue-600"
    },
    {
      title: "Live Attendees",
      value: "1,247",
      change: "Real-time",
      trend: "neutral",
      icon: Users,
      color: "text-purple-600"
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      name: "Sunset Sessions",
      artist: "DJ Midnight",
      date: "Tonight",
      time: "8:00 PM",
      sold: 890,
      capacity: 1200,
      revenue: 66750
    },
    {
      id: 2,
      name: "Latin Fire",
      artist: "Carlos Rivera",
      date: "Tomorrow", 
      time: "9:00 PM",
      sold: 1450,
      capacity: 1800,
      revenue: 108750
    },
    {
      id: 3,
      name: "House Vibes",
      artist: "Sarah Chen",
      date: "Saturday",
      time: "10:00 PM", 
      sold: 2100,
      capacity: 2500,
      revenue: 157500
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Revenue Command Center</h1>
          <p className="text-gray-600">Your venue's financial performance at a glance</p>
        </div>
        <div className="venue-gradient px-6 py-3 rounded-lg text-white">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5" />
            <span className="font-semibold">75% Revenue Share Active</span>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="revenue-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                  <p className={`text-sm mt-1 ${metric.color}`}>
                    {metric.change}
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${metric.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                  <Icon className={`w-6 h-6 ${metric.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="revenue-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend (6 Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#d97706" 
                fill="#fde68a" 
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Today's Sales */}
        <div className="revenue-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Live Sales</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={todayData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']} />
              <Line 
                type="monotone" 
                dataKey="sales" 
                stroke="#0ea5e9" 
                strokeWidth={3}
                dot={{ fill: '#0ea5e9', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="revenue-card">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Upcoming Events</h3>
          <button className="action-button">
            View All Events
          </button>
        </div>
        
        <div className="space-y-4">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="border border-gray-200 rounded-lg p-4 hover:border-venue-300 transition-all duration-200">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-semibold text-gray-900">{event.name}</h4>
                    <span className="text-sm text-venue-600 font-medium">{event.artist}</span>
                  </div>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {event.date}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {event.time}
                    </span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900">
                    ${event.revenue.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">
                    {event.sold} / {event.capacity} sold
                  </div>
                  <div className="w-32 bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className="bg-venue-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(event.sold / event.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="metric-card cursor-pointer hover:scale-105 transition-transform duration-200">
          <div className="text-center">
            <Calendar className="w-8 h-8 text-venue-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-900">Create Event</h4>
            <p className="text-sm text-gray-600">Set up your next show</p>
          </div>
        </div>
        
        <div className="metric-card cursor-pointer hover:scale-105 transition-transform duration-200">
          <div className="text-center">
            <Users className="w-8 h-8 text-venue-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-900">Invite Artist</h4>
            <p className="text-sm text-gray-600">Find your next performer</p>
          </div>
        </div>
        
        <div className="metric-card cursor-pointer hover:scale-105 transition-transform duration-200">
          <div className="text-center">
            <Activity className="w-8 h-8 text-venue-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-900">Live Analytics</h4>
            <p className="text-sm text-gray-600">Monitor performance</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
DASHBOARD_EOF

echo "✅ Created Dashboard page"

'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import {
  Search,
  Book,
  MessageCircle,
  Phone,
  Mail,
  Video,
  FileText,
  Users,
  Settings,
  CreditCard,
  Shield,
  BarChart3,
  Calendar,
  HelpCircle,
  ExternalLink,
  Clock,
  Check,
  ChevronRight,
  PlayCircle
} from 'lucide-react'

export default function Help() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('getting-started')

  const categories = [
    {
      id: 'getting-started',
      name: 'Getting Started',
      icon: Book,
      articles: 12
    },
    {
      id: 'events',
      name: 'Event Management',
      icon: Calendar,
      articles: 18
    },
    {
      id: 'payments',
      name: 'Payments & Revenue',
      icon: CreditCard,
      articles: 15
    },
    {
      id: 'analytics',
      name: 'Analytics & Reports',
      icon: BarChart3,
      articles: 10
    },
    {
      id: 'staff',
      name: 'Staff Management',
      icon: Users,
      articles: 8
    },
    {
      id: 'security',
      name: 'Security & Access',
      icon: Shield,
      articles: 6
    },
    {
      id: 'settings',
      name: 'Settings & Config',
      icon: Settings,
      articles: 14
    }
  ]

  const popularArticles = [
    {
      title: 'Creating Your First Event',
      description: 'Step-by-step guide to setting up events with multiple ticket tiers',
      readTime: '5 min read',
      category: 'Getting Started'
    },
    {
      title: 'Understanding Revenue Analytics',
      description: 'How to read your revenue dashboards and optimize pricing',
      readTime: '8 min read',
      category: 'Analytics'
    },
    {
      title: 'Setting Up Staff Permissions',
      description: 'Configure role-based access for your team members',
      readTime: '4 min read',
      category: 'Staff Management'
    },
    {
      title: 'Payment Processing Setup',
      description: 'Connect Stripe and configure crypto payments',
      readTime: '6 min read',
      category: 'Payments'
    },
    {
      title: 'QR Code Scanning Guide',
      description: 'Using the mobile scanner app for event entry',
      readTime: '3 min read',
      category: 'Event Management'
    }
  ]

  const quickActions = [
    {
      title: 'Contact Support',
      description: 'Get help from our expert team',
      icon: MessageCircle,
      action: 'Chat now',
      available: true
    },
    {
      title: 'Schedule Demo',
      description: 'Personal walkthrough of the platform',
      icon: Video,
      action: 'Book demo',
      available: true
    },
    {
      title: 'Phone Support',
      description: 'Speak with support agent',
      icon: Phone,
      action: 'Call now',
      available: false,
      note: 'Available 9 AM - 6 PM EST'
    }
  ]

  const videoTutorials = [
    {
      title: 'Platform Overview',
      duration: '12:34',
      thumbnail: null,
      description: 'Complete tour of the TicketToken venue portal'
    },
    {
      title: 'Creating Events',
      duration: '8:45',
      thumbnail: null,
      description: 'How to create and configure events'
    },
    {
      title: 'Revenue Analytics',
      duration: '15:22',
      thumbnail: null,
      description: 'Understanding your financial dashboards'
    },
    {
      title: 'Staff Management',
      duration: '6:18',
      thumbnail: null,
      description: 'Adding and managing team members'
    }
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 ml-64">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Help & Support Center</h1>
            <p className="text-gray-600 mb-6">Find answers, get support, and learn how to make the most of TicketToken</p>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for help articles, guides, or tutorials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
              />
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="max-w-6xl mx-auto">
            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Need Immediate Help?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {quickActions.map((action, index) => (
                  <div key={index} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-3 mb-3">
                      <action.icon className="w-6 h-6 text-purple-600" />
                      <h3 className="font-semibold text-gray-900">{action.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{action.description}</p>
                    {action.available ? (
                      <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 w-full">
                        {action.action}
                      </button>
                    ) : (
                      <div>
                        <button className="bg-gray-300 text-gray-500 px-4 py-2 rounded-lg cursor-not-allowed w-full mb-2">
                          {action.action}
                        </button>
                        <p className="text-xs text-gray-500">{action.note}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Categories Sidebar */}
              <div className="lg:col-span-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Browse by Category</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-purple-50 text-purple-700 border border-purple-200'
                          : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <category.icon className="w-5 h-5" />
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <span className="text-sm text-gray-500">{category.articles}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                {/* Popular Articles */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Articles</h3>
                  <div className="space-y-4">
                    {popularArticles.map((article, index) => (
                      <div key={index} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-2">{article.title}</h4>
                            <p className="text-gray-600 mb-3">{article.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>{article.readTime}</span>
                              </span>
                              <span>{article.category}</span>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Video Tutorials */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Video Tutorials</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {videoTutorials.map((video, index) => (
                      <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                        <div className="aspect-video bg-gray-900 flex items-center justify-center relative">
                          <PlayCircle className="w-16 h-16 text-white opacity-80" />
                          <div className="absolute bottom-3 right-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                            {video.duration}
                          </div>
                        </div>
                        <div className="p-4">
                          <h4 className="font-semibold text-gray-900 mb-2">{video.title}</h4>
                          <p className="text-gray-600 text-sm">{video.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* System Status */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">System Status</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="font-medium text-gray-900">API Services</span>
                      </div>
                      <span className="text-green-600 text-sm font-medium">Operational</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="font-medium text-gray-900">Payment Processing</span>
                      </div>
                      <span className="text-green-600 text-sm font-medium">Operational</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="font-medium text-gray-900">Blockchain Network</span>
                      </div>
                      <span className="text-green-600 text-sm font-medium">Operational</span>
                    </div>
                  </div>
                  <button className="mt-4 text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center space-x-1">
                    <span>View detailed status</span>
                    <ExternalLink className="w-4 h-4" />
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

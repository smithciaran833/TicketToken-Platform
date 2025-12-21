'use client';

import { useState } from 'react';
import { Search, Book, MessageCircle, Mail, ExternalLink, ChevronRight } from 'lucide-react';

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('getting-started');

  const categories = [
    { id: 'getting-started', name: 'Getting Started', icon: Book },
    { id: 'events', name: 'Event Management', icon: Book },
    { id: 'marketing', name: 'Marketing', icon: Book },
    { id: 'payments', name: 'Payments & Payouts', icon: Book },
    { id: 'analytics', name: 'Analytics', icon: Book },
  ];

  const helpArticles = {
    'getting-started': [
      { title: 'Setting up your artist profile', views: '2.3k views' },
      { title: 'Connecting your wallet', views: '1.8k views' },
      { title: 'Understanding the artist dashboard', views: '1.5k views' },
      { title: 'First steps checklist', views: '987 views' },
    ],
    'events': [
      { title: 'Creating your first event', views: '3.1k views' },
      { title: 'Setting up ticket tiers', views: '2.7k views' },
      { title: 'Managing venue relationships', views: '1.9k views' },
      { title: 'Event promotion best practices', views: '1.4k views' },
    ],
    'marketing': [
      { title: 'Social media integration', views: '2.2k views' },
      { title: 'Email marketing campaigns', views: '1.7k views' },
      { title: 'Fan engagement strategies', views: '1.3k views' },
      { title: 'ROI tracking and optimization', views: '956 views' },
    ],
    'payments': [
      { title: 'Understanding revenue splits', views: '2.8k views' },
      { title: 'Setting up payouts', views: '2.1k views' },
      { title: 'Resale royalties explained', views: '1.6k views' },
      { title: 'Tax reporting and 1099s', views: '1.2k views' },
    ],
    'analytics': [
      { title: 'Reading your fan insights', views: '1.9k views' },
      { title: 'Revenue tracking and forecasting', views: '1.5k views' },
      { title: 'Marketing performance metrics', views: '1.1k views' },
      { title: 'Exporting data and reports', views: '843 views' },
    ]
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Help Center</h1>
        <p className="text-gray-600">Find answers, guides, and support for your TicketToken journey</p>
        
        {/* Search Bar */}
        <div className="mt-6 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search help articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 mr-8">
          <nav className="space-y-1">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activeCategory === category.id
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {category.name}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Need more help?</h3>
            <div className="space-y-2">
              <button className="flex items-center text-sm text-blue-700 hover:text-blue-900">
                <MessageCircle className="h-4 w-4 mr-2" />
                Live Chat Support
              </button>
              <button className="flex items-center text-sm text-blue-700 hover:text-blue-900">
                <Mail className="h-4 w-4 mr-2" />
                Email Support
              </button>
              <button className="flex items-center text-sm text-blue-700 hover:text-blue-900">
                <ExternalLink className="h-4 w-4 mr-2" />
                Community Forum
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                {categories.find(c => c.id === activeCategory)?.name}
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {helpArticles[activeCategory as keyof typeof helpArticles]?.map((article, index) => (
                  <button
                    key={index}
                    onClick={() => alert(`📖 "${article.title}" help article opening...\n\nThis would contain detailed step-by-step instructions with screenshots and examples.`)}
                    className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left"
                  >
                    <div>
                      <div className="font-medium text-gray-900">{article.title}</div>
                      <div className="text-sm text-gray-500">{article.views}</div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  </button>
                ))}
              </div>

              <div className="mt-8 p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">🚀 Quick Start Guide</h3>
                <p className="text-sm text-green-800 mb-3">
                  New to TicketToken? Follow these steps to get your first event live:
                </p>
                <ol className="text-sm text-green-700 space-y-1">
                  <li>1. Complete your artist profile</li>
                  <li>2. Connect your payout method</li>
                  <li>3. Create your first event</li>
                  <li>4. Set up ticket tiers</li>
                  <li>5. Launch and promote!</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

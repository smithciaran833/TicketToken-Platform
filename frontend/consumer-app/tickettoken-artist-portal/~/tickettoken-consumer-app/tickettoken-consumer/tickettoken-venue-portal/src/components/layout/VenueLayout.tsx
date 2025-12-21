import React, { ReactNode } from 'react';
import { 
  BarChart3, 
  Calendar, 
  DollarSign, 
  Music, 
  Settings, 
  Users,
  Shield,
  Bell,
  Search,
  User
} from 'lucide-react';

interface VenueLayoutProps {
  children: ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const VenueLayout: React.FC<VenueLayoutProps> = ({ children, activeTab, onTabChange }) => {
  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'revenue', label: 'Revenue', icon: DollarSign },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'artists', label: 'Artists', icon: Music },
    { id: 'staff', label: 'Staff', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="venue-gradient w-8 h-8 rounded-lg mr-3"></div>
              <h1 className="text-xl font-bold text-gray-900">TicketToken Venue</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-venue-500"
                />
              </div>
              <Bell className="w-6 h-6 text-gray-600 cursor-pointer hover:text-venue-600" />
              <div className="w-8 h-8 bg-venue-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-white shadow-sm min-h-screen pt-6">
          <div className="px-4">
            <div className="venue-gradient p-4 rounded-lg text-white mb-6">
              <h3 className="font-semibold">Electric Paradise</h3>
              <p className="text-sm opacity-90">Miami Beach, FL</p>
              <p className="text-xs opacity-75">Capacity: 2,500</p>
            </div>
            
            <div className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    onClick={() => onTabChange(item.id)}
                    className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.label}
                  </div>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default VenueLayout;

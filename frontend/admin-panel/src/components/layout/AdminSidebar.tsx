'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Building2,
  Users,
  BarChart3,
  Shield,
  Headphones,
  Settings,
  DollarSign,
  AlertTriangle,
  Activity,
  LogOut,
  Bell,
  Search,
  ChevronDown
} from 'lucide-react'
import { useState } from 'react'

export default function AdminSidebar() {
  const pathname = usePathname()
  const [showUserMenu, setShowUserMenu] = useState(false)

  const navigation = [
    {
      name: 'Dashboard',
      icon: LayoutDashboard,
      href: '/dashboard',
      description: 'Overview and alerts'
    },
    {
      name: 'Venues',
      icon: Building2,
      href: '/venues',
      description: 'Manage all venues'
    },
    {
      name: 'Users',
      icon: Users,
      href: '/users',
      description: 'User management'
    },
    {
      name: 'Financial',
      icon: DollarSign,
      href: '/financial',
      description: 'Revenue and payouts'
    },
    {
      name: 'Analytics',
      icon: BarChart3,
      href: '/analytics',
      description: 'Business intelligence'
    },
    {
      name: 'Security',
      icon: Shield,
      href: '/security',
      description: 'Fraud and security'
    },
    {
      name: 'Support',
      icon: Headphones,
      href: '/support',
      description: 'Customer support'
    },
    {
      name: 'System',
      icon: Settings,
      href: '/system',
      description: 'Platform settings'
    }
  ]

  const adminUser = {
    name: 'Marcus Chen',
    email: 'marcus@tickettoken.io',
    role: 'Platform Administrator',
    avatar: null
  }

  const alertCount = 7

  return (
    <div className="fixed inset-y-0 left-0 w-72 bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="h-16 bg-gray-800 flex items-center px-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">TT</span>
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">TicketToken</h2>
            <p className="text-red-400 text-xs font-medium">ADMIN PANEL</p>
          </div>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="px-6 py-4 bg-red-900 border-b border-red-800">
        <div className="flex items-center space-x-3">
          <AlertTriangle className="w-5 h-5 text-red-400" />
          <div>
            <p className="text-red-100 text-sm font-medium">{alertCount} Active Alerts</p>
            <p className="text-red-400 text-xs">3 critical, 4 medium</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors group ${
              pathname === item.href
                ? 'bg-red-600 text-white'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            <div className="flex-1">
              <div className="font-medium">{item.name}</div>
              <div className={`text-xs ${
                pathname === item.href ? 'text-red-200' : 'text-gray-500 group-hover:text-gray-400'
              }`}>
                {item.description}
              </div>
            </div>
          </Link>
        ))}
      </nav>

      {/* System Status */}
      <div className="px-6 py-4 border-t border-gray-800">
        <div className="flex items-center space-x-3 mb-3">
          <Activity className="w-4 h-4 text-green-500" />
          <span className="text-green-500 text-sm font-medium">System Operational</span>
        </div>
        <div className="text-xs text-gray-500">
          <div>Uptime: 99.97%</div>
          <div>API: 456ms avg</div>
        </div>
      </div>

      {/* Admin User */}
      <div className="border-t border-gray-800 p-4">
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-medium text-sm">
                {adminUser.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div className="flex-1 text-left">
              <p className="text-white text-sm font-medium">{adminUser.name}</p>
              <p className="text-gray-400 text-xs">{adminUser.role}</p>
            </div>
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
          </button>

          {showUserMenu && (
            <div className="absolute bottom-full left-0 right-0 mb-2 bg-gray-800 rounded-lg border border-gray-700 py-2">
              <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white text-sm">
                <Settings className="w-4 h-4" />
                <span>Account Settings</span>
              </button>
              <button className="w-full flex items-center space-x-3 px-4 py-2 text-red-400 hover:bg-gray-700 text-sm">
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Building2,
  Users,
  DollarSign,
  BarChart3,
  Shield,
  HeadphonesIcon,
  Settings,
  Zap,
  Activity,
  LogOut
} from 'lucide-react'

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    current: false
  },
  {
    name: 'Venues',
    href: '/venues',
    icon: Building2,
    current: false,
    badge: '2,847'
  },
  {
    name: 'Users',
    href: '/users',
    icon: Users,
    current: false,
    badge: '1.2M'
  },
  {
    name: 'Financial',
    href: '/financial',
    icon: DollarSign,
    current: false
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
    current: false
  },
  {
    name: 'Security',
    href: '/security',
    icon: Shield,
    current: false,
    alert: true
  },
  {
    name: 'Support',
    href: '/support',
    icon: HeadphonesIcon,
    current: false,
    badge: '23'
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
    current: false
  }
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile backdrop */}
      <div className="lg:hidden fixed inset-0 bg-gray-900 bg-opacity-50 z-40" />
      
      {/* Sidebar - Fixed width */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-gray-900">
        {/* Header */}
        <div className="flex items-center h-16 px-4 border-b border-gray-800">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-semibold text-lg">TicketToken</h1>
              <p className="text-gray-400 text-xs">Admin Portal</p>
            </div>
          </motion.div>
        </div>

        {/* System Status */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mt-4 p-3 bg-green-500 bg-opacity-20 border border-green-400 border-opacity-30 rounded-lg"
        >
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-green-400" />
            <span className="text-green-200 text-sm font-semibold">System Healthy</span>
          </div>
          <p className="text-green-100 text-xs mt-1 font-medium">99.97% uptime</p>
        </motion.div>

        {/* Navigation */}
        <nav className="mt-6 px-4">
          <div className="space-y-1">
            {navigation.map((item, index) => {
              const isCurrent = pathname === item.href
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className={`group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isCurrent
                        ? 'bg-red-600 text-white'
                        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    <item.icon className={`flex-shrink-0 w-5 h-5 ${
                      isCurrent ? 'text-white' : 'text-gray-400 group-hover:text-white'
                    }`} />
                    
                    <div className="ml-3 flex-1 flex items-center justify-between">
                      <span>{item.name}</span>
                      <div className="flex items-center space-x-2">
                        {item.badge && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-700 text-gray-300">
                            {item.badge}
                          </span>
                        )}
                        {item.alert && (
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </nav>

        {/* Bottom User Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center space-x-3"
          >
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">A</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium">Admin User</p>
              <p className="text-gray-400 text-xs truncate">admin@tickettoken.io</p>
            </div>
            <button className="p-1 text-gray-400 hover:text-white transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </>
  )
}

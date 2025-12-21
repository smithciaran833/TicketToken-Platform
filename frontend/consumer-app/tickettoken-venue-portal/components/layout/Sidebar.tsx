'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Building2,
  DollarSign,
  Calendar,
  Users,
  BarChart3,
  Settings,
  Bell,
  User,
  HelpCircle,
  LogOut,
  Shield,
  ChevronDown,
  Check,
  X
} from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [showSignOutModal, setShowSignOutModal] = useState(false)
  const [notificationCount] = useState(3)

  const navigation = [
    { name: 'Dashboard', icon: BarChart3, href: '/dashboard' },
    { name: 'Venue Events', icon: Calendar, href: '/events' },
    { name: 'Venue Revenue', icon: DollarSign, href: '/revenue' },
    { name: 'Customer Analytics', icon: Users, href: '/artists' },
    { name: 'Staff', icon: Users, href: '/staff' },
    { name: 'Settings', icon: Settings, href: '/settings' }
  ]

  const userInfo = {
    name: 'Sarah Mitchell',
    email: 'sarah@sunsetbeachclub.com',
    role: 'Venue Manager',
    venue: 'Sunset Beach Club'
  }

  const accountLinks = [
    { name: 'Profile', icon: User, href: '/account' },
    { name: 'Switch Venue', icon: Building2, href: '/venues' },
    { name: 'Help & Support', icon: HelpCircle, href: '/help' }
  ]

  const handleSignOut = () => {
    console.log('Signing out...')
    setTimeout(() => {
      setShowSignOutModal(false)
      router.push('/')
    }, 1000)
  }

  return (
    <>
      <div className="fixed inset-y-0 left-0 w-64 bg-gray-900 flex flex-col">
        {/* Logo */}
        <div className="h-16 bg-gray-800 flex items-center px-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">TicketToken</h2>
              <p className="text-gray-300 text-xs">Venue Portal</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === item.href
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* Account Section */}
        <div className="border-t border-gray-800 p-4 space-y-4">
          {/* Notifications */}
          <Link
            href="/notifications"
            className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="text-sm font-medium">Notifications</span>
            {notificationCount > 0 && (
              <span className="absolute right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                {notificationCount}
              </span>
            )}
          </Link>

          {/* Account Links */}
          {accountLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === item.href
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          ))}

          {/* User Info & Sign Out */}
          <div className="pt-4 border-t border-gray-800">
            {/* User Profile Summary */}
            <div className="px-3 py-2 mb-2">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-sm">
                    {userInfo.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{userInfo.name}</p>
                  <div className="flex items-center space-x-1">
                    <Shield className="w-3 h-3 text-purple-400" />
                    <p className="text-purple-400 text-xs truncate">{userInfo.role}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sign Out */}
            <button
              onClick={() => setShowSignOutModal(true)}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-red-400 transition-colors text-sm font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sign Out Confirmation Modal */}
      {showSignOutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Sign Out</h3>
              <button
                onClick={() => setShowSignOutModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-gray-600 mb-6">
              Are you sure you want to sign out of your account? You'll need to sign in again to access the venue portal.
            </p>
            
            <div className="flex space-x-3">
              <button
                onClick={() => setShowSignOutModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSignOut}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

'use client'

import React, { useState } from 'react'
import { ChevronDown, User, Settings, LogOut, Building2, Shield, HelpCircle, X } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function AccountDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const [showSignOutModal, setShowSignOutModal] = useState(false)
  const router = useRouter()

  const userInfo = {
    name: 'Sarah Mitchell',
    email: 'sarah@sunsetbeachclub.com',
    role: 'Venue Manager',
    venue: 'Sunset Beach Club',
    avatar: null
  }

  const menuItems = [
    {
      icon: User,
      label: 'Profile',
      href: '/account',
      description: 'Manage your account settings'
    },
    {
      icon: Settings,
      label: 'Settings',
      href: '/settings',
      description: 'Venue configuration'
    },
    {
      icon: Building2,
      label: 'Switch Venue',
      href: '/venues',
      description: 'Manage other venues'
    },
    {
      icon: HelpCircle,
      label: 'Help & Support',
      href: '/help',
      description: 'Get assistance'
    }
  ]

  const handleMenuClick = () => {
    setIsOpen(false)
  }

  const handleSignOutClick = () => {
    setIsOpen(false)
    setShowSignOutModal(true)
  }

  const handleSignOut = () => {
    // Add actual sign out logic here
    console.log('Signing out...')
    
    // Simulate sign out process
    setTimeout(() => {
      setShowSignOutModal(false)
      // Redirect to login page or home
      router.push('/')
    }, 1000)
  }

  return (
    <>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {/* Avatar */}
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-medium text-sm">
              {userInfo.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          
          {/* User Info */}
          <div className="hidden md:block text-left">
            <p className="text-sm font-medium text-gray-900">{userInfo.name}</p>
            <p className="text-xs text-gray-600">{userInfo.role}</p>
          </div>
          
          <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
              {/* User Info Header */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {userInfo.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{userInfo.name}</p>
                    <p className="text-sm text-gray-600">{userInfo.email}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <Shield className="w-3 h-3 text-purple-600" />
                      <span className="text-xs text-purple-600 font-medium">{userInfo.role}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="py-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    onClick={handleMenuClick}
                  >
                    <item.icon className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.label}</p>
                      <p className="text-xs text-gray-600">{item.description}</p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Sign Out */}
              <div className="border-t border-gray-200 py-2">
                <button
                  onClick={handleSignOutClick}
                  className="flex items-center space-x-3 px-4 py-3 w-full hover:bg-gray-50 transition-colors text-left"
                >
                  <LogOut className="w-5 h-5 text-red-600" />
                  <div>
                    <p className="text-sm font-medium text-red-600">Sign Out</p>
                    <p className="text-xs text-gray-600">End your session</p>
                  </div>
                </button>
              </div>
            </div>
          </>
        )}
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

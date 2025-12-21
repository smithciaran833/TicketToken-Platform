'use client'

import React, { useState } from 'react'
import { Bell, Check, AlertCircle, DollarSign, Users, Calendar, Shield } from 'lucide-react'

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'sale',
      title: 'New Ticket Sale',
      message: '5 VIP tickets sold for Saturday Night Fever',
      time: '2 min ago',
      read: false,
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'staff',
      title: 'Staff Login',
      message: 'Mike Johnson logged into scanner app',
      time: '15 min ago', 
      read: false,
      icon: Users,
      color: 'text-blue-600'
    },
    {
      id: 3,
      type: 'event',
      title: 'Event Reminder',
      message: 'Sound check for tonight\'s show in 2 hours',
      time: '1 hour ago',
      read: true,
      icon: Calendar,
      color: 'text-purple-600'
    },
    {
      id: 4,
      type: 'security',
      title: 'Security Alert',
      message: 'Unusual login attempt detected and blocked',
      time: '3 hours ago',
      read: false,
      icon: Shield,
      color: 'text-red-600'
    },
    {
      id: 5,
      type: 'system',
      title: 'System Update',
      message: 'Platform maintenance completed successfully',
      time: '6 hours ago',
      read: true,
      icon: Check,
      color: 'text-gray-600'
    }
  ])

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                  >
                    Mark all read
                  </button>
                )}
              </div>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                    !notification.read ? 'bg-purple-50' : ''
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${!notification.read ? 'bg-white' : 'bg-gray-100'}`}>
                      <notification.icon className={`w-4 h-4 ${notification.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                        {notification.title}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {notification.time}
                      </p>
                    </div>
                    {!notification.read && (
                      <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 border-t border-gray-200">
              <button className="w-full text-center text-purple-600 hover:text-purple-700 font-medium text-sm">
                View all notifications
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

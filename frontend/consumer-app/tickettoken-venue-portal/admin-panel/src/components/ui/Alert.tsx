'use client'

import React from 'react'
import { LucideIcon } from 'lucide-react'

interface AlertProps {
  type?: 'success' | 'warning' | 'error' | 'info'
  icon?: LucideIcon
  title?: string
  children: React.ReactNode
  action?: React.ReactNode
}

export default function Alert({ 
  type = 'info', 
  icon: Icon, 
  title, 
  children, 
  action 
}: AlertProps) {
  const typeClasses = {
    success: 'bg-green-50 border-green-200 text-green-900',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-900', 
    error: 'bg-red-50 border-red-200 text-red-900',
    info: 'bg-blue-50 border-blue-200 text-blue-900'
  }

  const iconClasses = {
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600', 
    info: 'text-blue-600'
  }

  return (
    <div className={`border rounded-lg p-6 ${typeClasses[type]}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {Icon && (
            <Icon className={`h-6 w-6 mr-3 ${iconClasses[type]}`} />
          )}
          <div>
            {title && (
              <h3 className="text-lg font-semibold mb-1">{title}</h3>
            )}
            <div>{children}</div>
          </div>
        </div>
        {action && action}
      </div>
    </div>
  )
}

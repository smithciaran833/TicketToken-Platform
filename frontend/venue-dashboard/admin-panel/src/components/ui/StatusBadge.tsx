'use client'

import React from 'react'

interface StatusBadgeProps {
  status: string
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info'
  children?: React.ReactNode
}

export default function StatusBadge({ 
  status, 
  variant,
  children 
}: StatusBadgeProps) {
  const getVariantClasses = () => {
    if (variant) {
      return {
        success: 'bg-green-100 text-green-800',
        warning: 'bg-yellow-100 text-yellow-800', 
        danger: 'bg-red-100 text-red-800',
        info: 'bg-blue-100 text-blue-800',
        default: 'bg-gray-100 text-gray-800'
      }[variant]
    }

    // Auto-detect based on status
    const statusLower = status.toLowerCase()
    if (statusLower.includes('active') || statusLower.includes('live') || statusLower.includes('success')) {
      return 'bg-green-100 text-green-800'
    }
    if (statusLower.includes('pending') || statusLower.includes('warning')) {
      return 'bg-yellow-100 text-yellow-800'
    }
    if (statusLower.includes('failed') || statusLower.includes('error') || statusLower.includes('critical')) {
      return 'bg-red-100 text-red-800'
    }
    if (statusLower.includes('info') || statusLower.includes('promoting')) {
      return 'bg-blue-100 text-blue-800'
    }
    return 'bg-gray-100 text-gray-800'
  }

  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getVariantClasses()}`}>
      {children || status}
    </span>
  )
}

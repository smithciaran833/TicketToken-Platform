'use client'

import React from 'react'
import { LucideIcon } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  previousValue?: number
  format?: 'currency' | 'number' | 'percentage'
  icon: LucideIcon
  trend?: 'up' | 'down'
  subtitle?: string
  className?: string
}

export default function MetricCard({
  title,
  value,
  previousValue,
  format = 'number',
  icon: Icon,
  trend,
  subtitle,
  className = ''
}: MetricCardProps) {
  const formatValue = (val: string | number) => {
    const numVal = typeof val === 'string' ? parseFloat(val) : val
    
    if (format === 'currency') {
      return `$${numVal.toLocaleString()}`
    }
    if (format === 'percentage') {
      return `${numVal}%`
    }
    return numVal.toLocaleString()
  }

  const getTrendInfo = () => {
    if (!previousValue || typeof value !== 'number') return null
    
    const change = ((value - previousValue) / previousValue) * 100
    const isPositive = change > 0
    
    return {
      percentage: Math.abs(change).toFixed(1),
      isPositive
    }
  }

  const trendInfo = getTrendInfo()

  return (
    <div className={`bg-white rounded-lg shadow p-6 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {formatValue(value)}
          </p>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
          )}
          {trendInfo && (
            <p className={`text-sm mt-2 ${
              trendInfo.isPositive ? 'text-green-600' : 'text-red-600'
            }`}>
              {trendInfo.isPositive ? '↗' : '↘'} {trendInfo.percentage}% from last period
            </p>
          )}
        </div>
        <div className="ml-4">
          <div className="p-3 bg-gray-100 rounded-lg">
            <Icon className="h-6 w-6 text-gray-700" />
          </div>
        </div>
      </div>
    </div>
  )
}

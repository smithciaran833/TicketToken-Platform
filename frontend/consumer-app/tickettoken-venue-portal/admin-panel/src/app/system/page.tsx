'use client'

import React from 'react'
import AdminSidebar from '@/components/layout/AdminSidebar'

export default function System() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">System Management</h1>
          <p className="text-gray-600">Comprehensive system administration and oversight</p>
        </div>
        
        <div className="p-6">
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              System Module Coming Soon
            </h2>
            <p className="text-gray-600">
              This section will contain comprehensive system management tools.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

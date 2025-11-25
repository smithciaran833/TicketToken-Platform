'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function VenuePortal() {
  const router = useRouter()
  
  useEffect(() => {
    router.push('/dashboard')
  }, [router])
  
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-purple-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
          <span className="text-white text-2xl">🏟️</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">TicketToken Venue Portal</h1>
        <p className="text-gray-600">Redirecting to dashboard...</p>
      </div>
    </div>
  )
}

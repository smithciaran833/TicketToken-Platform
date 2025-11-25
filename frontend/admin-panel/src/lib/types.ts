export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'venue_manager' | 'artist' | 'fan'
  status: 'active' | 'suspended' | 'pending'
  createdAt: string
  lastLogin: string
}

export interface Venue {
  id: string
  name: string
  address: string
  city: string
  state: string
  capacity: number
  type: 'club' | 'theater' | 'arena' | 'stadium'
  status: 'active' | 'inactive' | 'pending'
  totalEvents: number
  totalRevenue: number
}

export interface SecurityAlert {
  id: string
  type: 'fraud' | 'security' | 'system' | 'compliance'
  severity: 'critical' | 'high' | 'medium' | 'low'
  title: string
  description: string
  status: 'active' | 'investigating' | 'resolved'
  timestamp: string
}

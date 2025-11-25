// Authentication & User Types
export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'manager' | 'support' | 'user'
  permissions: string[]
  avatar?: string
  createdAt: string
  updatedAt: string
  lastLogin?: string
  status: 'active' | 'inactive' | 'suspended' | 'pending'
  emailVerified: boolean
  twoFactorEnabled: boolean
  department?: string
  phoneNumber?: string
}

// Venue & Event Types
export interface Venue {
  id: string
  name: string
  description?: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
  capacity: number
  email: string
  phone: string
  website?: string
  socialMedia?: {
    instagram?: string
    twitter?: string
    facebook?: string
  }
  amenities: string[]
  images: string[]
  status: 'active' | 'pending' | 'suspended' | 'inactive'
  verificationStatus: 'verified' | 'pending' | 'rejected'
  rating: number
  reviewCount: number
  createdAt: string
  updatedAt: string
  ownerId: string
  coordinates?: {
    latitude: number
    longitude: number
  }
}

export interface Event {
  id: string
  name: string
  description: string
  venueId: string
  venue?: Venue
  artistId?: string
  startDate: string
  endDate: string
  doorTime?: string
  timezone: string
  status: 'draft' | 'published' | 'cancelled' | 'completed' | 'postponed'
  visibility: 'public' | 'private' | 'unlisted'
  category: string
  tags: string[]
  images: string[]
  ticketTiers: TicketTier[]
  totalCapacity: number
  ticketsSold: number
  totalRevenue: number
  fees: {
    platform: number
    payment: number
    venue: number
  }
  settings: {
    transferable: boolean
    refundable: boolean
    resalable: boolean
    maxTicketsPerUser: number
  }
  createdAt: string
  updatedAt: string
  createdBy: string
}

export interface TicketTier {
  id: string
  name: string
  description?: string
  price: number
  quantity: number
  sold: number
  maxPerUser: number
  startSale: string
  endSale: string
  benefits: string[]
  transferable: boolean
  refundable: boolean
}

// Transaction & Financial Types
export interface Transaction {
  id: string
  type: 'purchase' | 'refund' | 'transfer' | 'payout'
  eventId: string
  event?: Event
  userId: string
  user?: User
  amount: number
  fees: {
    platform: number
    payment: number
    total: number
  }
  currency: string
  status: 'pending' | 'completed' | 'failed' | 'cancelled' | 'refunded'
  paymentMethod: 'card' | 'crypto' | 'bank_transfer'
  paymentDetails?: {
    last4?: string
    brand?: string
    walletAddress?: string
  }
  blockchain?: {
    network: string
    transactionHash: string
    blockNumber: number
  }
  createdAt: string
  updatedAt: string
  processedAt?: string
  metadata?: Record<string, any>
}

export interface Revenue {
  period: string
  totalRevenue: number
  platformFees: number
  paymentFees: number
  netRevenue: number
  transactionCount: number
  averageTransactionValue: number
  topEvents: Array<{
    eventId: string
    eventName: string
    revenue: number
  }>
  revenueByCategory: Array<{
    category: string
    revenue: number
    percentage: number
  }>
}

// Analytics Types
export interface DashboardMetrics {
  totalUsers: number
  totalVenues: number
  totalEvents: number
  totalRevenue: number
  monthlyGrowth: {
    users: number
    venues: number
    events: number
    revenue: number
  }
  activeUsers: {
    daily: number
    weekly: number
    monthly: number
  }
  platformHealth: {
    uptime: number
    responseTime: number
    errorRate: number
  }
  supportMetrics: {
    pendingTickets: number
    averageResponseTime: number
    satisfactionScore: number
  }
}

export interface UserGrowthData {
  period: string
  newUsers: number
  totalUsers: number
  activeUsers: number
  retentionRate: number
}

export interface EventAnalytics {
  eventId: string
  views: number
  conversions: number
  conversionRate: number
  bounceRate: number
  averageTimeOnPage: number
  trafficSources: Array<{
    source: string
    visitors: number
    conversions: number
  }>
  demographicBreakdown: {
    ageGroups: Array<{ range: string; count: number }>
    gender: Array<{ type: string; count: number }>
    locations: Array<{ city: string; count: number }>
  }
}

// Support & Help Types
export interface SupportTicket {
  id: string
  subject: string
  description: string
  category: 'technical' | 'billing' | 'account' | 'venue' | 'security' | 'general'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'open' | 'in-progress' | 'resolved' | 'closed'
  submittedBy: string
  submitterDetails: {
    name: string
    email: string
    role: string
  }
  assignedTo?: string
  assigneeDetails?: {
    name: string
    email: string
    department: string
  }
  messages: SupportMessage[]
  attachments: string[]
  tags: string[]
  createdAt: string
  updatedAt: string
  resolvedAt?: string
  responseTime?: number
  resolutionTime?: number
  satisfactionRating?: number
  internalNotes?: string
}

export interface SupportMessage {
  id: string
  ticketId: string
  senderId: string
  senderName: string
  message: string
  isInternal: boolean
  attachments: string[]
  createdAt: string
}

// Security & Audit Types
export interface SecurityEvent {
  id: string
  type: 'login' | 'failed_login' | 'password_change' | 'permission_change' | 'suspicious_activity' | 'data_access' | 'system_change'
  severity: 'low' | 'medium' | 'high' | 'critical'
  userId?: string
  userDetails?: {
    name: string
    email: string
    role: string
  }
  description: string
  details: Record<string, any>
  ipAddress: string
  userAgent: string
  location?: {
    country: string
    city: string
    coordinates: [number, number]
  }
  createdAt: string
  resolved: boolean
  resolvedAt?: string
  resolvedBy?: string
}

export interface AuditLog {
  id: string
  action: string
  resource: string
  resourceId: string
  userId: string
  userDetails: {
    name: string
    email: string
  }
  changes?: {
    before: Record<string, any>
    after: Record<string, any>
  }
  metadata: Record<string, any>
  ipAddress: string
  userAgent: string
  timestamp: string
}

// System & Configuration Types
export interface SystemStatus {
  service: string
  status: 'operational' | 'degraded' | 'outage' | 'maintenance'
  uptime: number
  responseTime: number
  lastCheck: string
  region: string
  details?: {
    cpu: number
    memory: number
    disk: number
    connections: number
  }
}

export interface SystemSettings {
  platform: {
    name: string
    description: string
    timezone: string
    currency: string
    maintenanceMode: boolean
    debugMode: boolean
  }
  security: {
    twoFactorRequired: boolean
    passwordComplexity: 'weak' | 'medium' | 'strong'
    sessionTimeout: number
    maxLoginAttempts: number
    lockoutDuration: number
  }
  notifications: {
    emailEnabled: boolean
    smsEnabled: boolean
    slackEnabled: boolean
    webhooksEnabled: boolean
  }
  payments: {
    stripeEnabled: boolean
    cryptoEnabled: boolean
    minimumAmount: number
    maximumAmount: number
    platformFeePercentage: number
  }
  blockchain: {
    network: 'mainnet' | 'testnet' | 'devnet'
    rpcUrl: string
    contractAddresses: Record<string, string>
  }
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
  timestamp: string
  requestId?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// UI Component Types
export interface TableColumn<T = any> {
  key: keyof T
  title: string
  sortable?: boolean
  width?: string
  render?: (value: any, record: T, index: number) => React.ReactNode
}

export interface ActionButton {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning'
  size?: 'sm' | 'md' | 'lg'
  icon?: React.ReactNode
  disabled?: boolean
  loading?: boolean
}

export interface FilterOption {
  label: string
  value: string
  count?: number
}

export interface ChartDataPoint {
  label: string
  value: number
  color?: string
  metadata?: Record<string, any>
}

// Notification Types
export interface Notification {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  message: string
  data?: Record<string, any>
  read: boolean
  createdAt: string
  expiresAt?: string
}

// Export all types
export type {
  // Add any additional exports as needed
}

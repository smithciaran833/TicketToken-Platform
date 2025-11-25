'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import MetricCard from '@/components/ui/MetricCard'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'
import Alert from '@/components/ui/Alert'
import {
  Users,
  UserPlus,
  Download,
  RefreshCw,
  Settings,
  Search,
  Filter,
  Shield,
  DollarSign,
  Calendar,
  Mail,
  Phone,
  Eye,
  Ban,
  CheckCircle,
  AlertTriangle,
  CreditCard,
  MapPin,
  Clock,
  Star,
  TrendingUp,
  TrendingDown,
  Globe,
  Smartphone,
  Monitor,
  Wifi,
  Activity,
  Target,
  Zap,
  Award,
  Gift,
  Heart,
  Music,
  Camera,
  Flag,
  Lock,
  Unlock,
  UserCheck,
  UserX,
  MessageSquare,
  Share2,
  BarChart3,
  PieChart,
  Hash,
  ExternalLink,
  Copy,
  Edit
} from 'lucide-react'

interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: 'admin' | 'venue_manager' | 'artist' | 'fan'
  status: 'active' | 'suspended' | 'pending' | 'banned'
  joinDate: string
  lastActive: string
  lastLogin: string
  totalSpent: number
  ticketsPurchased: number
  location: string
  city: string
  state: string
  country: string
  kycStatus: 'verified' | 'pending' | 'rejected' | 'not_started'
  walletAddress?: string
  walletType: 'email' | 'phantom' | 'metamask' | 'none'
  accountTier: 'basic' | 'premium' | 'vip' | 'diamond'
  loyaltyPoints: number
  referralCode: string
  referredBy?: string
  referralCount: number
  favoriteGenres: string[]
  eventsAttended: number
  avgSpendPerEvent: number
  lastPurchaseDate: string
  deviceType: 'mobile' | 'desktop' | 'tablet'
  browserType: string
  ipAddress: string
  riskScore: number
  fraudFlags: string[]
  socialConnections: {
    spotify?: string
    instagram?: string
    twitter?: string
  }
  preferences: {
    emailNotifications: boolean
    smsNotifications: boolean
    pushNotifications: boolean
  }
  verificationLevel: number
  profileCompletion: number
  supportTickets: number
  chatbotInteractions: number
  marketingOptIn: boolean
  dataProcessingConsent: boolean
  cookieConsent: boolean
  ageVerified: boolean
  parentalConsent?: boolean
}

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedTier, setSelectedTier] = useState('all')
  const [selectedRisk, setSelectedRisk] = useState('all')
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table')

  // Comprehensive mock user data
  const mockUsers: User[] = [
    {
      id: 'usr_001',
      name: 'Sarah Chen',
      email: 'sarah.chen@email.com',
      phone: '+1-305-555-0123',
      role: 'fan',
      status: 'active',
      joinDate: '2024-01-15',
      lastActive: '2024-06-25T10:30:00Z',
      lastLogin: '2024-06-25T08:15:00Z',
      totalSpent: 2847,
      ticketsPurchased: 23,
      location: 'Miami, FL, USA',
      city: 'Miami',
      state: 'FL',
      country: 'USA',
      kycStatus: 'verified',
      walletAddress: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
      walletType: 'phantom',
      accountTier: 'vip',
      loyaltyPoints: 15420,
      referralCode: 'SARAH2024',
      referredBy: 'usr_010',
      referralCount: 8,
      favoriteGenres: ['Electronic', 'House', 'Techno'],
      eventsAttended: 23,
      avgSpendPerEvent: 124,
      lastPurchaseDate: '2024-06-20',
      deviceType: 'mobile',
      browserType: 'Safari iOS',
      ipAddress: '192.168.1.100',
      riskScore: 1.2,
      fraudFlags: [],
      socialConnections: {
        spotify: 'sarah_chen_music',
        instagram: '@sarahc_miami'
      },
      preferences: {
        emailNotifications: true,
        smsNotifications: true,
        pushNotifications: true
      },
      verificationLevel: 5,
      profileCompletion: 95,
      supportTickets: 2,
      chatbotInteractions: 15,
      marketingOptIn: true,
      dataProcessingConsent: true,
      cookieConsent: true,
      ageVerified: true
    },
    {
      id: 'usr_002', 
      name: 'DJ Marcus Rivera',
      email: 'marcus@musicpro.com',
      phone: '+1-213-555-0198',
      role: 'artist',
      status: 'active',
      joinDate: '2023-08-22',
      lastActive: '2024-06-24T22:45:00Z',
      lastLogin: '2024-06-24T22:40:00Z',
      totalSpent: 0,
      ticketsPurchased: 0,
      location: 'Los Angeles, CA, USA',
      city: 'Los Angeles',
      state: 'CA',
      country: 'USA',
      kycStatus: 'verified',
      walletAddress: '7xKXtg2CW8B5jFCr4QXGdMAL9T9VqrHyxCSH5o8CsmkY',
      walletType: 'phantom',
      accountTier: 'diamond',
      loyaltyPoints: 8950,
      referralCode: 'DJMARCUS',
      referralCount: 24,
      favoriteGenres: ['Electronic', 'Progressive House', 'Trance'],
      eventsAttended: 15,
      avgSpendPerEvent: 0,
      lastPurchaseDate: 'Never',
      deviceType: 'desktop',
      browserType: 'Chrome',
      ipAddress: '10.0.0.150',
      riskScore: 0.8,
      fraudFlags: [],
      socialConnections: {
        spotify: 'djmarcusrivera',
        instagram: '@djmarcusofficial',
        twitter: '@djmarcus'
      },
      preferences: {
        emailNotifications: true,
        smsNotifications: false,
        pushNotifications: true
      },
      verificationLevel: 5,
      profileCompletion: 100,
      supportTickets: 0,
      chatbotInteractions: 3,
      marketingOptIn: true,
      dataProcessingConsent: true,
      cookieConsent: true,
      ageVerified: true
    },
    {
      id: 'usr_003',
      name: 'Electric Paradise Mgmt',
      email: 'admin@electricparadise.com',
      phone: '+1-305-555-0299', 
      role: 'venue_manager',
      status: 'active',
      joinDate: '2023-03-10',
      lastActive: '2024-06-25T11:20:00Z',
      lastLogin: '2024-06-25T09:00:00Z',
      totalSpent: 0,
      ticketsPurchased: 0,
      location: 'Miami Beach, FL, USA',
      city: 'Miami Beach',
      state: 'FL', 
      country: 'USA',
      kycStatus: 'verified',
      walletType: 'email',
      accountTier: 'premium',
      loyaltyPoints: 2340,
      referralCode: 'ELECTRICP',
      referralCount: 156,
      favoriteGenres: ['Electronic', 'House', 'Techno', 'Progressive'],
      eventsAttended: 0,
      avgSpendPerEvent: 0,
      lastPurchaseDate: 'N/A',
      deviceType: 'desktop',
      browserType: 'Chrome',
      ipAddress: '172.16.0.50',
      riskScore: 0.3,
      fraudFlags: [],
      socialConnections: {
        instagram: '@electricparadisemiami'
      },
      preferences: {
        emailNotifications: true,
        smsNotifications: true,
        pushNotifications: false
      },
      verificationLevel: 5,
      profileCompletion: 90,
      supportTickets: 5,
      chatbotInteractions: 8,
      marketingOptIn: false,
      dataProcessingConsent: true,
      cookieConsent: true,
      ageVerified: true
    },
    {
      id: 'usr_004',
      name: 'Alex Rodriguez',
      email: 'alex.r@gmail.com',
      phone: '+1-917-555-0176',
      role: 'fan',
      status: 'pending',
      joinDate: '2024-06-20',
      lastActive: '2024-06-23T16:22:00Z',
      lastLogin: '2024-06-23T16:20:00Z',
      totalSpent: 156,
      ticketsPurchased: 2,
      location: 'New York, NY, USA',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      kycStatus: 'pending',
      walletType: 'email',
      accountTier: 'basic',
      loyaltyPoints: 245,
      referralCode: 'ALEX2024',
      referralCount: 0,
      favoriteGenres: ['Hip-Hop', 'R&B'],
      eventsAttended: 2,
      avgSpendPerEvent: 78,
      lastPurchaseDate: '2024-06-21',
      deviceType: 'mobile',
      browserType: 'Chrome Android',
      ipAddress: '203.0.113.45',
      riskScore: 3.2,
      fraudFlags: ['new_user', 'high_velocity'],
      socialConnections: {},
      preferences: {
        emailNotifications: true,
        smsNotifications: false,
        pushNotifications: true
      },
      verificationLevel: 2,
      profileCompletion: 45,
      supportTickets: 1,
      chatbotInteractions: 12,
      marketingOptIn: true,
      dataProcessingConsent: true,
      cookieConsent: true,
      ageVerified: false
    },
    {
      id: 'usr_005',
      name: 'Suspicious Account',
      email: 'sus@tempmail.com',
      role: 'fan', 
      status: 'banned',
      joinDate: '2024-06-18',
      lastActive: '2024-06-19T03:45:00Z',
      lastLogin: '2024-06-19T03:40:00Z',
      totalSpent: 0,
      ticketsPurchased: 0,
      location: 'Unknown',
      city: 'Unknown',
      state: 'Unknown',
      country: 'Unknown',
      kycStatus: 'rejected',
      walletType: 'none',
      accountTier: 'basic',
      loyaltyPoints: 0,
      referralCode: 'SUS001',
      referralCount: 0,
      favoriteGenres: [],
      eventsAttended: 0,
      avgSpendPerEvent: 0,
      lastPurchaseDate: 'Never',
      deviceType: 'desktop',
      browserType: 'Unknown',
      ipAddress: '198.51.100.999',
      riskScore: 9.8,
      fraudFlags: ['bot_behavior', 'invalid_email', 'suspicious_ip', 'failed_verification'],
      socialConnections: {},
      preferences: {
        emailNotifications: false,
        smsNotifications: false,
        pushNotifications: false
      },
      verificationLevel: 0,
      profileCompletion: 15,
      supportTickets: 0,
      chatbotInteractions: 0,
      marketingOptIn: false,
      dataProcessingConsent: false,
      cookieConsent: false,
      ageVerified: false
    },
    {
      id: 'usr_006',
      name: 'Emma Wilson',
      email: 'emma.wilson@yahoo.com',
      phone: '+1-512-555-0134',
      role: 'fan',
      status: 'active',
      joinDate: '2023-11-05',
      lastActive: '2024-06-24T19:30:00Z',
      lastLogin: '2024-06-24T19:25:00Z',
      totalSpent: 1247,
      ticketsPurchased: 18,
      location: 'Austin, TX, USA',
      city: 'Austin',
      state: 'TX',
      country: 'USA',
      kycStatus: 'verified',
      walletAddress: '4vJ9JU1bJJE96FWSJKvHsmmFADCg4gpZQff4P3bkLKi',
      walletType: 'phantom',
      accountTier: 'premium',
      loyaltyPoints: 7820,
      referralCode: 'EMMA2023',
      referredBy: 'usr_012',
      referralCount: 3,
      favoriteGenres: ['Pop', 'Electronic', 'Indie'],
      eventsAttended: 18,
      avgSpendPerEvent: 69,
      lastPurchaseDate: '2024-06-15',
      deviceType: 'tablet',
      browserType: 'Safari iPad',
      ipAddress: '172.20.0.88',
      riskScore: 1.5,
      fraudFlags: [],
      socialConnections: {
        spotify: 'emma_wilson_music',
        instagram: '@emmawilson_atx'
      },
      preferences: {
        emailNotifications: true,
        smsNotifications: true,
        pushNotifications: true
      },
      verificationLevel: 4,
      profileCompletion: 85,
      supportTickets: 1,
      chatbotInteractions: 7,
      marketingOptIn: true,
      dataProcessingConsent: true,
      cookieConsent: true,
      ageVerified: true
    }
  ]

  // Comprehensive metrics
  const userMetrics = [
    {
      title: "Total Users",
      value: "1.24M",
      format: "number" as const,
      icon: Users,
      trend: "up" as const,
      subtitle: "All time registrations",
      previousValue: 1180000
    },
    {
      title: "Monthly Active", 
      value: "847K",
      format: "number" as const,
      icon: Activity,
      trend: "up" as const,
      subtitle: "Active in last 30 days",
      previousValue: 782000
    },
    {
      title: "Daily Active",
      value: "156K", 
      format: "number" as const,
      icon: Zap,
      trend: "up" as const,
      subtitle: "Active today",
      previousValue: 143000
    },
    {
      title: "New Signups",
      value: "2.3K",
      format: "number" as const,
      icon: UserPlus,
      trend: "up" as const,
      subtitle: "Last 24 hours",
      previousValue: 2100
    },
    {
      title: "Average LTV",
      value: "423",
      format: "currency" as const,
      icon: DollarSign,
      trend: "up" as const,
      subtitle: "Customer lifetime value",
      previousValue: 398
    },
    {
      title: "Revenue per User",
      value: "89",
      format: "currency" as const,
      icon: TrendingUp,
      trend: "up" as const,
      subtitle: "Monthly average",
      previousValue: 82
    },
    {
      title: "Verified Users",
      value: "89.2%",
      format: "percentage" as const,
      icon: Shield,
      trend: "up" as const,
      subtitle: "KYC completion rate"
    },
    {
      title: "Support Tickets",
      value: "134",
      format: "number" as const,
      icon: MessageSquare,
      subtitle: "Open tickets"
    }
  ]

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.referralCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.city.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = selectedRole === 'all' || user.role === selectedRole
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus
    const matchesTier = selectedTier === 'all' || user.accountTier === selectedTier
    const matchesRisk = selectedRisk === 'all' || 
                       (selectedRisk === 'low' && user.riskScore < 3) ||
                       (selectedRisk === 'medium' && user.riskScore >= 3 && user.riskScore < 7) ||
                       (selectedRisk === 'high' && user.riskScore >= 7)
    return matchesSearch && matchesRole && matchesStatus && matchesTier && matchesRisk
  })

  const getRiskColor = (score: number) => {
    if (score < 3) return 'text-green-600 bg-green-100'
    if (score < 7) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const formatLastActive = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.floor(diffHours / 24)
    
    if (diffHours < 1) return 'Just now'
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  const handleUserAction = (action: string, userId: string) => {
    console.log(`${action} user:`, userId)
    // TODO: Implement actual user actions
  }

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />

      <div className="lg:pl-64">
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-200">
          <PageHeader
            title="User Intelligence Center"
            description="Comprehensive user management and analytics for 1.24M+ users"
          >
            <Button variant="success" icon={UserPlus}>
              Add User
            </Button>
            <Button variant="secondary" icon={Download}>
              Export Data
            </Button>
            <Button variant="secondary" icon={BarChart3}>
              Analytics
            </Button>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
              <RefreshCw className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
              <Settings className="w-5 h-5" />
            </button>
          </PageHeader>
        </div>

        <main className="p-8 space-y-6">
          {/* Real-time Alerts */}
          <Alert type="warning" icon={AlertTriangle} title="High Risk Activity Detected">
            <p>12 new accounts flagged for suspicious behavior in the last hour. Review pending.</p>
          </Alert>

          {/* Comprehensive Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {userMetrics.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>

          {/* Advanced Analytics Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* User Segmentation */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">User Segmentation</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Fans</span>
                  <span className="text-sm font-medium">1.18M (95.2%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Artists</span>
                  <span className="text-sm font-medium">24K (1.9%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Venue Managers</span>
                  <span className="text-sm font-medium">2.8K (0.2%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Admins</span>
                  <span className="text-sm font-medium">47 (0.004%)</span>
                </div>
              </div>
            </Card>

            {/* Geographic Distribution */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Locations</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🇺🇸 Miami, FL</span>
                  <span className="text-sm font-medium">156K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🇺🇸 Los Angeles, CA</span>
                  <span className="text-sm font-medium">134K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🇺🇸 New York, NY</span>
                  <span className="text-sm font-medium">98K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🇺🇸 Austin, TX</span>
                  <span className="text-sm font-medium">67K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🇺🇸 Chicago, IL</span>
                  <span className="text-sm font-medium">54K</span>
                </div>
              </div>
            </Card>

            {/* Risk & Security */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Overview</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Low Risk</span>
                  <span className="text-sm font-medium text-green-600">1.21M (97.6%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Medium Risk</span>
                  <span className="text-sm font-medium text-yellow-600">23K (1.9%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">High Risk</span>
                  <span className="text-sm font-medium text-red-600">6.2K (0.5%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Banned</span>
                  <span className="text-sm font-medium text-red-600">892 (0.07%)</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Advanced Filters */}
          <Card>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Advanced Search & Filters</h3>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant={viewMode === 'table' ? 'primary' : 'secondary'}
                    onClick={() => setViewMode('table')}
                  >
                    Table
                  </Button>
                  <Button 
                    variant={viewMode === 'cards' ? 'primary' : 'secondary'}
                    onClick={() => setViewMode('cards')}
                  >
                    Cards
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  />
                </div>
                
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="all">All Roles</option>
                  <option value="admin">Admin</option>
                  <option value="venue_manager">Venue Manager</option>
                  <option value="artist">Artist</option>
                  <option value="fan">Fan</option>
                </select>
                
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="suspended">Suspended</option>
                  <option value="banned">Banned</option>
                </select>
                
                <select
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="all">All Tiers</option>
                  <option value="basic">Basic</option>
                  <option value="premium">Premium</option>
                  <option value="vip">VIP</option>
                  <option value="diamond">Diamond</option>
                </select>
                
                <select
                  value={selectedRisk}
                  onChange={(e) => setSelectedRisk(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="all">All Risk Levels</option>
                  <option value="low">Low Risk</option>
                  <option value="medium">Medium Risk</option>
                  <option value="high">High Risk</option>
                </select>
                
                <Button variant="secondary" icon={Filter}>
                  More Filters
                </Button>
              </div>
            </div>
          </Card>

          {/* Users Data */}
          <Card padding={false}>
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  Users ({filteredUsers.length.toLocaleString()} of {mockUsers.length})
                </h3>
                <div className="text-sm text-gray-500">
                  Showing detailed user intelligence
                </div>
              </div>
            </div>
            
            {viewMode === 'table' ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role & Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Spending</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Activity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Verification</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Score</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loyalty</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                              <span className="text-purple-600 font-medium text-sm">
                                {user.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{user.name}</p>
                              <div className="flex items-center space-x-2">
                                <p className="text-sm text-gray-500">{user.email}</p>
                                {user.walletAddress && (
                                  <button className="text-xs text-purple-600 hover:text-purple-800">
                                    <Hash className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                              <div className="flex items-center space-x-1 mt-1">
                                {user.socialConnections.spotify && <Music className="w-3 h-3 text-green-500" />}
                                {user.socialConnections.instagram && <Camera className="w-3 h-3 text-pink-500" />}
                                {user.socialConnections.twitter && <Share2 className="w-3 h-3 text-blue-500" />}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="space-y-1">
                            <StatusBadge 
                              status={user.role}
                              variant={
                                user.role === 'admin' ? 'danger' :
                                user.role === 'venue_manager' ? 'info' :
                                user.role === 'artist' ? 'success' : 'default'
                              }
                            />
                            <StatusBadge status={user.status} />
                            <StatusBadge status={user.accountTier} variant="info" />
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">
                            <p className="font-medium">${user.totalSpent.toLocaleString()}</p>
                            <p className="text-gray-500">{user.ticketsPurchased} tickets</p>
                            <p className="text-gray-500">${user.avgSpendPerEvent}/event</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">
                            <p className="text-gray-900">{formatLastActive(user.lastActive)}</p>
                            <p className="text-gray-500">{user.eventsAttended} events</p>
                            <div className="flex items-center space-x-1">
                              {user.deviceType === 'mobile' ? <Smartphone className="w-3 h-3" /> :
                               user.deviceType === 'tablet' ? <Monitor className="w-3 h-3" /> :
                               <Monitor className="w-3 h-3" />}
                              <span className="text-xs text-gray-500">{user.deviceType}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">
                            <div className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1 text-gray-400" />
                              <span className="text-gray-900">{user.city}</span>
                            </div>
                            <p className="text-gray-500">{user.state}, {user.country}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="space-y-1">
                            <StatusBadge status={user.kycStatus} />
                            <div className="flex items-center space-x-1">
                              <span className="text-xs text-gray-500">Level {user.verificationLevel}</span>
                              <div className="w-8 bg-gray-200 rounded-full h-1">
                                <div 
                                  className="bg-purple-500 h-1 rounded-full" 
                                  style={{ width: `${user.verificationLevel * 20}%` }}
                                />
                              </div>
                            </div>
                            <p className="text-xs text-gray-500">{user.profileCompletion}% complete</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(user.riskScore)}`}>
                              {user.riskScore.toFixed(1)}
                            </span>
                            {user.fraudFlags.length > 0 && (
                              <div className="mt-1">
                                <Flag className="w-3 h-3 text-red-500" />
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">
                            <div className="flex items-center">
                              <Star className="w-3 h-3 text-yellow-500 mr-1" />
                              <span className="font-medium">{user.loyaltyPoints.toLocaleString()}</span>
                            </div>
                            <p className="text-gray-500">{user.referralCount} referrals</p>
                            <p className="text-xs text-gray-500">{user.referralCode}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end space-x-1">
                            <button
                              onClick={() => handleUserAction('view', user.id)}
                              className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleUserAction('contact', user.id)}
                              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Contact User"
                            >
                              <Mail className="w-4 h-4" />
                            </button>
                            {user.status === 'active' ? (
                              <button
                                onClick={() => handleUserAction('suspend', user.id)}
                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Suspend User"
                              >
                                <Ban className="w-4 h-4" />
                              </button>
                            ) : (
                              <button
                                onClick={() => handleUserAction('activate', user.id)}
                                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                title="Activate User"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() => handleUserAction('edit', user.id)}
                              className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                              title="Edit User"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredUsers.map((user) => (
                  <Card key={user.id} className="hover:shadow-md transition-shadow">
                    <div className="space-y-4">
                      {/* User Header */}
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                          <span className="text-purple-600 font-medium">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{user.name}</h4>
                          <p className="text-sm text-gray-500">{user.email}</p>
                          <div className="flex items-center space-x-1 mt-1">
                            <StatusBadge status={user.role} variant="info" />
                            <StatusBadge status={user.status} />
                          </div>
                        </div>
                      </div>

                      {/* Quick Stats */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Total Spent</p>
                          <p className="font-semibold">${user.totalSpent.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Events</p>
                          <p className="font-semibold">{user.eventsAttended}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Loyalty Points</p>
                          <p className="font-semibold">{user.loyaltyPoints.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Risk Score</p>
                          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(user.riskScore)}`}>
                            {user.riskScore.toFixed(1)}
                          </span>
                        </div>
                      </div>

                      {/* Location & Activity */}
                      <div className="text-sm text-gray-600">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {user.city}, {user.state}
                        </div>
                        <div className="flex items-center mt-1">
                          <Clock className="w-4 h-4 mr-1" />
                          Active {formatLastActive(user.lastActive)}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                        <div className="flex items-center space-x-1">
                          {user.socialConnections.spotify && <Music className="w-4 h-4 text-green-500" />}
                          {user.socialConnections.instagram && <Camera className="w-4 h-4 text-pink-500" />}
                          {user.socialConnections.twitter && <Share2 className="w-4 h-4 text-blue-500" />}
                        </div>
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => handleUserAction('view', user.id)}
                            className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleUserAction('contact', user.id)}
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                          >
                            <Mail className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
            
            {filteredUsers.length === 0 && (
              <div className="p-8 text-center">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No users found matching your criteria</p>
              </div>
            )}
          </Card>
        </main>
      </div>
    </div>
  )
}

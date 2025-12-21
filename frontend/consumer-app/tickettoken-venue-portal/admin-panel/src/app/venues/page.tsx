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
  Building2,
  Plus,
  Download,
  RefreshCw,
  Settings,
  Search,
  Filter,
  MapPin,
  DollarSign,
  Calendar,
  Users,
  Eye,
  Edit,
  Ban,
  CheckCircle,
  AlertTriangle,
  Star,
  TrendingUp,
  TrendingDown,
  Activity,
  Clock,
  Zap,
  Target,
  Award,
  Globe,
  Phone,
  Mail,
  ExternalLink,
  BarChart3,
  PieChart,
  Wifi,
  Shield,
  Camera,
  Music,
  Headphones,
  Mic,
  Radio,
  Volume2,
  Navigation,
  Car,
  Utensils,
  Wine,
  Coffee,
  Smoking,
  Accessibility,
  CreditCard,
  Hash,
  Share2,
  Flag,
  Heart,
  ThumbsUp,
  MessageSquare,
  FileText,
  Camera as CameraIcon,
  Image,
  Video
} from 'lucide-react'

interface Venue {
  id: string
  name: string
  businessName: string
  email: string
  phone: string
  website?: string
  address: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
    coordinates: {
      lat: number
      lng: number
    }
  }
  type: 'club' | 'theater' | 'arena' | 'stadium' | 'outdoor' | 'festival_ground' | 'rooftop' | 'warehouse'
  capacity: {
    standing: number
    seated: number
    total: number
    vipAreas: number
  }
  status: 'active' | 'inactive' | 'pending' | 'suspended' | 'maintenance'
  partnershipLevel: 'basic' | 'premium' | 'elite' | 'exclusive'
  onboardingDate: string
  lastEventDate: string
  manager: {
    name: string
    email: string
    phone: string
    title: string
  }
  financials: {
    totalRevenue: number
    totalEvents: number
    avgRevenuePerEvent: number
    commissionRate: number
    pendingPayouts: number
    lifetimeCommissions: number
  }
  performance: {
    rating: number
    totalReviews: number
    repeatCustomerRate: number
    avgEventDuration: number
    selloutRate: number
    cancellationRate: number
    lastMinuteChanges: number
  }
  facilities: {
    soundSystem: boolean
    lighting: boolean
    backstage: boolean
    vipAreas: boolean
    parking: boolean
    accessibility: boolean
    foodService: boolean
    alcoholLicense: boolean
    smokingArea: boolean
    wifi: boolean
    security: boolean
    merchandise: boolean
  }
  certifications: {
    businessLicense: boolean
    liquorLicense: boolean
    firePermit: boolean
    soundPermit: boolean
    capacityPermit: boolean
    insuranceCurrent: boolean
  }
  socialMedia: {
    instagram?: string
    facebook?: string
    twitter?: string
    website?: string
    followers: number
  }
  upcomingEvents: number
  totalFans: number
  repeatBookings: number
  preferredGenres: string[]
  operatingHours: {
    monday: string
    tuesday: string
    wednesday: string
    thursday: string
    friday: string
    saturday: string
    sunday: string
  }
  priceRange: {
    min: number
    max: number
    avg: number
  }
  technology: {
    hasApp: boolean
    acceptsCrypto: boolean
    nfcPayments: boolean
    digitalTicketing: boolean
    livestreaming: boolean
  }
  riskFactors: string[]
  complianceScore: number
  lastInspection: string
  nextInspection: string
}

export default function VenuesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPartnership, setSelectedPartnership] = useState('all')
  const [selectedCapacity, setSelectedCapacity] = useState('all')
  const [viewMode, setViewMode] = useState<'table' | 'cards' | 'map'>('table')

  // Comprehensive mock venue data
  const mockVenues: Venue[] = [
    {
      id: 'ven_001',
      name: 'Electric Paradise',
      businessName: 'Electric Paradise Entertainment LLC',
      email: 'admin@electricparadise.com',
      phone: '+1-305-555-0299',
      website: 'https://electricparadisemiami.com',
      address: {
        street: '1 Ocean Drive',
        city: 'Miami Beach',
        state: 'FL',
        zipCode: '33139',
        country: 'USA',
        coordinates: { lat: 25.7617, lng: -80.1918 }
      },
      type: 'club',
      capacity: {
        standing: 2500,
        seated: 200,
        total: 2700,
        vipAreas: 8
      },
      status: 'active',
      partnershipLevel: 'elite',
      onboardingDate: '2023-03-10',
      lastEventDate: '2024-06-24',
      manager: {
        name: 'Carlos Rodriguez',
        email: 'carlos@electricparadise.com',
        phone: '+1-305-555-0300',
        title: 'General Manager'
      },
      financials: {
        totalRevenue: 4875000,
        totalEvents: 156,
        avgRevenuePerEvent: 31250,
        commissionRate: 15,
        pendingPayouts: 125000,
        lifetimeCommissions: 731250
      },
      performance: {
        rating: 4.8,
        totalReviews: 2847,
        repeatCustomerRate: 67,
        avgEventDuration: 6.5,
        selloutRate: 89,
        cancellationRate: 2.1,
        lastMinuteChanges: 5
      },
      facilities: {
        soundSystem: true,
        lighting: true,
        backstage: true,
        vipAreas: true,
        parking: true,
        accessibility: true,
        foodService: true,
        alcoholLicense: true,
        smokingArea: true,
        wifi: true,
        security: true,
        merchandise: true
      },
      certifications: {
        businessLicense: true,
        liquorLicense: true,
        firePermit: true,
        soundPermit: true,
        capacityPermit: true,
        insuranceCurrent: true
      },
      socialMedia: {
        instagram: '@electricparadisemiami',
        facebook: 'ElectricParadiseMiami',
        twitter: '@epmiamibeach',
        website: 'electricparadisemiami.com',
        followers: 89500
      },
      upcomingEvents: 23,
      totalFans: 45600,
      repeatBookings: 78,
      preferredGenres: ['Electronic', 'House', 'Techno', 'Progressive'],
      operatingHours: {
        monday: 'Closed',
        tuesday: 'Closed', 
        wednesday: '10:00 PM - 4:00 AM',
        thursday: '10:00 PM - 4:00 AM',
        friday: '10:00 PM - 5:00 AM',
        saturday: '10:00 PM - 5:00 AM',
        sunday: '9:00 PM - 3:00 AM'
      },
      priceRange: {
        min: 25,
        max: 200,
        avg: 75
      },
      technology: {
        hasApp: true,
        acceptsCrypto: true,
        nfcPayments: true,
        digitalTicketing: true,
        livestreaming: true
      },
      riskFactors: [],
      complianceScore: 98,
      lastInspection: '2024-05-15',
      nextInspection: '2024-11-15'
    },
    {
      id: 'ven_002',
      name: 'Sunset Amphitheater',
      businessName: 'Sunset Entertainment Venues Inc',
      email: 'info@sunsetamphitheater.com',
      phone: '+1-213-555-0245',
      website: 'https://sunsetamphitheater.com',
      address: {
        street: '9200 Sunset Blvd',
        city: 'West Hollywood',
        state: 'CA',
        zipCode: '90069',
        country: 'USA',
        coordinates: { lat: 34.0900, lng: -118.3617 }
      },
      type: 'outdoor',
      capacity: {
        standing: 8000,
        seated: 5000,
        total: 13000,
        vipAreas: 12
      },
      status: 'active',
      partnershipLevel: 'exclusive',
      onboardingDate: '2022-08-15',
      lastEventDate: '2024-06-22',
      manager: {
        name: 'Sarah Martinez',
        email: 'sarah@sunsetamphitheater.com',
        phone: '+1-213-555-0246',
        title: 'Venue Director'
      },
      financials: {
        totalRevenue: 12400000,
        totalEvents: 89,
        avgRevenuePerEvent: 139325,
        commissionRate: 12,
        pendingPayouts: 340000,
        lifetimeCommissions: 1488000
      },
      performance: {
        rating: 4.9,
        totalReviews: 5623,
        repeatCustomerRate: 72,
        avgEventDuration: 4.5,
        selloutRate: 94,
        cancellationRate: 1.2,
        lastMinuteChanges: 2
      },
      facilities: {
        soundSystem: true,
        lighting: true,
        backstage: true,
        vipAreas: true,
        parking: true,
        accessibility: true,
        foodService: true,
        alcoholLicense: true,
        smokingArea: false,
        wifi: true,
        security: true,
        merchandise: true
      },
      certifications: {
        businessLicense: true,
        liquorLicense: true,
        firePermit: true,
        soundPermit: true,
        capacityPermit: true,
        insuranceCurrent: true
      },
      socialMedia: {
        instagram: '@sunsetamphitheater',
        facebook: 'SunsetAmphitheaterLA',
        followers: 156700
      },
      upcomingEvents: 18,
      totalFans: 128900,
      repeatBookings: 45,
      preferredGenres: ['Rock', 'Pop', 'Alternative', 'Hip-Hop'],
      operatingHours: {
        monday: 'Event Only',
        tuesday: 'Event Only',
        wednesday: 'Event Only',
        thursday: 'Event Only',
        friday: 'Event Only',
        saturday: 'Event Only',
        sunday: 'Event Only'
      },
      priceRange: {
        min: 45,
        max: 350,
        avg: 125
      },
      technology: {
        hasApp: true,
        acceptsCrypto: true,
        nfcPayments: true,
        digitalTicketing: true,
        livestreaming: true
      },
      riskFactors: [],
      complianceScore: 99,
      lastInspection: '2024-04-20',
      nextInspection: '2024-10-20'
    },
    {
      id: 'ven_003',
      name: 'Underground Vault',
      businessName: 'Vault Entertainment Group LLC',
      email: 'bookings@undergroundvault.nyc',
      phone: '+1-212-555-0187',
      address: {
        street: '425 W 15th St',
        city: 'New York',
        state: 'NY',
        zipCode: '10011',
        country: 'USA',
        coordinates: { lat: 40.7398, lng: -74.0063 }
      },
      type: 'warehouse',
      capacity: {
        standing: 1200,
        seated: 0,
        total: 1200,
        vipAreas: 3
      },
      status: 'active',
      partnershipLevel: 'premium',
      onboardingDate: '2023-11-20',
      lastEventDate: '2024-06-25',
      manager: {
        name: 'Alex Chen',
        email: 'alex@undergroundvault.nyc',
        phone: '+1-212-555-0188',
        title: 'Creative Director'
      },
      financials: {
        totalRevenue: 890000,
        totalEvents: 67,
        avgRevenuePerEvent: 13284,
        commissionRate: 18,
        pendingPayouts: 45000,
        lifetimeCommissions: 160200
      },
      performance: {
        rating: 4.6,
        totalReviews: 892,
        repeatCustomerRate: 58,
        avgEventDuration: 8.0,
        selloutRate: 76,
        cancellationRate: 4.5,
        lastMinuteChanges: 12
      },
      facilities: {
        soundSystem: true,
        lighting: true,
        backstage: true,
        vipAreas: true,
        parking: false,
        accessibility: true,
        foodService: false,
        alcoholLicense: true,
        smokingArea: true,
        wifi: true,
        security: true,
        merchandise: false
      },
      certifications: {
        businessLicense: true,
        liquorLicense: true,
        firePermit: true,
        soundPermit: false,
        capacityPermit: true,
        insuranceCurrent: true
      },
      socialMedia: {
        instagram: '@undergroundvaultnyc',
        followers: 23400
      },
      upcomingEvents: 15,
      totalFans: 18700,
      repeatBookings: 34,
      preferredGenres: ['Underground', 'Techno', 'Deep House', 'Experimental'],
      operatingHours: {
        monday: 'Closed',
        tuesday: 'Closed',
        wednesday: 'Closed',
        thursday: '11:00 PM - 6:00 AM',
        friday: '11:00 PM - 6:00 AM',
        saturday: '11:00 PM - 8:00 AM',
        sunday: '10:00 PM - 4:00 AM'
      },
      priceRange: {
        min: 20,
        max: 80,
        avg: 35
      },
      technology: {
        hasApp: false,
        acceptsCrypto: true,
        nfcPayments: false,
        digitalTicketing: true,
        livestreaming: false
      },
      riskFactors: ['sound_permit_pending', 'noise_complaints'],
      complianceScore: 87,
      lastInspection: '2024-03-10',
      nextInspection: '2024-09-10'
    },
    {
      id: 'ven_004',
      name: 'Red Rocks Amphitheater',
      businessName: 'Denver Parks & Recreation',
      email: 'events@redrocksonline.com',
      phone: '+1-720-555-0156',
      website: 'https://redrocksonline.com',
      address: {
        street: '18300 W Alameda Pkwy',
        city: 'Morrison',
        state: 'CO',
        zipCode: '80465',
        country: 'USA',
        coordinates: { lat: 39.6654, lng: -105.2057 }
      },
      type: 'outdoor',
      capacity: {
        standing: 0,
        seated: 9525,
        total: 9525,
        vipAreas: 6
      },
      status: 'active',
      partnershipLevel: 'exclusive',
      onboardingDate: '2022-05-01',
      lastEventDate: '2024-06-23',
      manager: {
        name: 'Jennifer Walsh',
        email: 'jennifer@redrocksonline.com',
        phone: '+1-720-555-0157',
        title: 'Venue Manager'
      },
      financials: {
        totalRevenue: 18750000,
        totalEvents: 125,
        avgRevenuePerEvent: 150000,
        commissionRate: 10,
        pendingPayouts: 500000,
        lifetimeCommissions: 1875000
      },
      performance: {
        rating: 4.95,
        totalReviews: 12847,
        repeatCustomerRate: 85,
        avgEventDuration: 3.5,
        selloutRate: 98,
        cancellationRate: 0.5,
        lastMinuteChanges: 1
      },
      facilities: {
        soundSystem: true,
        lighting: true,
        backstage: true,
        vipAreas: true,
        parking: true,
        accessibility: true,
        foodService: true,
        alcoholLicense: true,
        smokingArea: false,
        wifi: true,
        security: true,
        merchandise: true
      },
      certifications: {
        businessLicense: true,
        liquorLicense: true,
        firePermit: true,
        soundPermit: true,
        capacityPermit: true,
        insuranceCurrent: true
      },
      socialMedia: {
        instagram: '@redrocksamphitheatre',
        facebook: 'RedRocksAmphitheatre',
        twitter: '@redrocksonline',
        website: 'redrocksonline.com',
        followers: 234500
      },
      upcomingEvents: 42,
      totalFans: 187600,
      repeatBookings: 89,
      preferredGenres: ['Rock', 'Pop', 'Electronic', 'Folk', 'Jazz'],
      operatingHours: {
        monday: 'Event Only',
        tuesday: 'Event Only', 
        wednesday: 'Event Only',
        thursday: 'Event Only',
        friday: 'Event Only',
        saturday: 'Event Only',
        sunday: 'Event Only'
      },
      priceRange: {
        min: 35,
        max: 500,
        avg: 85
      },
      technology: {
        hasApp: true,
        acceptsCrypto: false,
        nfcPayments: true,
        digitalTicketing: true,
        livestreaming: true
      },
      riskFactors: [],
      complianceScore: 100,
      lastInspection: '2024-06-01',
      nextInspection: '2024-12-01'
    }
  ]

  // Comprehensive metrics
  const venueMetrics = [
    {
      title: "Total Venues",
      value: "2,847",
      format: "number" as const,
      icon: Building2,
      trend: "up" as const,
      subtitle: "Active partnerships",
      previousValue: 2691
    },
    {
      title: "Monthly Revenue",
      value: "24.7M",
      format: "currency" as const,
      icon: DollarSign,
      trend: "up" as const,
      subtitle: "From all venues",
      previousValue: 22100000
    },
    {
      title: "Total Capacity",
      value: "8.9M",
      format: "number" as const,
      icon: Users,
      trend: "up" as const,
      subtitle: "Combined venue capacity"
    },
    {
      title: "Avg Rating",
      value: "4.7",
      format: "number" as const,
      icon: Star,
      trend: "up" as const,
      subtitle: "Venue satisfaction score"
    },
    {
      title: "Active Events", 
      value: "1,247",
      format: "number" as const,
      icon: Calendar,
      trend: "up" as const,
      subtitle: "Currently selling tickets"
    },
    {
      title: "Sellout Rate",
      value: "87.3%",
      format: "percentage" as const,
      icon: Target,
      trend: "up" as const,
      subtitle: "Events selling out"
    },
    {
      title: "New Partnerships",
      value: "23",
      format: "number" as const,
      icon: Plus,
      subtitle: "This month"
    },
    {
      title: "Compliance Score",
      value: "94.2%",
      format: "percentage" as const,
      icon: Shield,
      trend: "up" as const,
      subtitle: "Avg compliance rating"
    }
  ]

  const filteredVenues = mockVenues.filter(venue => {
    const matchesSearch = venue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         venue.address.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         venue.manager.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === 'all' || venue.type === selectedType
    const matchesStatus = selectedStatus === 'all' || venue.status === selectedStatus
    const matchesPartnership = selectedPartnership === 'all' || venue.partnershipLevel === selectedPartnership
    const matchesCapacity = selectedCapacity === 'all' || 
                           (selectedCapacity === 'small' && venue.capacity.total < 1000) ||
                           (selectedCapacity === 'medium' && venue.capacity.total >= 1000 && venue.capacity.total < 5000) ||
                           (selectedCapacity === 'large' && venue.capacity.total >= 5000 && venue.capacity.total < 15000) ||
                           (selectedCapacity === 'mega' && venue.capacity.total >= 15000)
    return matchesSearch && matchesType && matchesStatus && matchesPartnership && matchesCapacity
  })

  const getComplianceColor = (score: number) => {
    if (score >= 95) return 'text-green-600 bg-green-100'
    if (score >= 85) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const formatCapacity = (capacity: any) => {
    const total = capacity.total
    if (total >= 1000) return `${(total / 1000).toFixed(1)}K`
    return total.toString()
  }

  const handleVenueAction = (action: string, venueId: string) => {
    console.log(`${action} venue:`, venueId)
    // TODO: Implement actual venue actions
  }

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />

      <div className="lg:pl-64">
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-200">
          <PageHeader
            title="Venues Management Center"
            description="Comprehensive venue partnership and performance management for 2,847+ venues"
          >
            <Button variant="success" icon={Plus}>
              Add Venue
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
          <Alert type="info" icon={CheckCircle} title="Partnership Milestone Reached">
            <p>Electric Paradise just completed their 150th event with 98% sellout rate! Consider upgrading to exclusive partnership.</p>
          </Alert>

          {/* Comprehensive Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {venueMetrics.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>

          {/* Advanced Analytics Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Venue Types */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Venue Types</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🏛️ Clubs</span>
                  <span className="text-sm font-medium">1,456 (51%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🎭 Theaters</span>
                  <span className="text-sm font-medium">687 (24%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🏟️ Arenas</span>
                  <span className="text-sm font-medium">234 (8%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🌳 Outdoor</span>
                  <span className="text-sm font-medium">198 (7%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🏭 Other</span>
                  <span className="text-sm font-medium">272 (10%)</span>
                </div>
              </div>
            </Card>

            {/* Partnership Levels */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Partnership Levels</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">💎 Exclusive</span>
                  <span className="text-sm font-medium">47 (1.7%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">⭐ Elite</span>
                  <span className="text-sm font-medium">156 (5.5%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🥉 Premium</span>
                  <span className="text-sm font-medium">834 (29.3%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">📋 Basic</span>
                  <span className="text-sm font-medium">1,810 (63.5%)</span>
                </div>
              </div>
            </Card>

            {/* Geographic Distribution */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Markets</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🏖️ Miami, FL</span>
                  <span className="text-sm font-medium">234</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🌴 Los Angeles, CA</span>
                  <span className="text-sm font-medium">198</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🗽 New York, NY</span>
                  <span className="text-sm font-medium">167</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🎸 Austin, TX</span>
                  <span className="text-sm font-medium">89</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🏙️ Chicago, IL</span>
                  <span className="text-sm font-medium">78</span>
                </div>
              </div>
            </Card>

            {/* Performance Overview */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">⭐ 4.5+ Rating</span>
                  <span className="text-sm font-medium text-green-600">2,387 (84%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🎯 80%+ Sellout</span>
                  <span className="text-sm font-medium text-green-600">1,923 (68%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">⚠️ At Risk</span>
                  <span className="text-sm font-medium text-yellow-600">89 (3%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">🔴 Underperforming</span>
                  <span className="text-sm font-medium text-red-600">34 (1%)</span>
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
                  <Button 
                    variant={viewMode === 'map' ? 'primary' : 'secondary'}
                    onClick={() => setViewMode('map')}
                  >
                    Map
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search venues..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  />
                </div>
                
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="all">All Types</option>
                  <option value="club">Club</option>
                  <option value="theater">Theater</option>
                  <option value="arena">Arena</option>
                  <option value="stadium">Stadium</option>
                  <option value="outdoor">Outdoor</option>
                  <option value="warehouse">Warehouse</option>
                </select>
                
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                  <option value="suspended">Suspended</option>
                </select>
                
                <select
                  value={selectedPartnership}
                  onChange={(e) => setSelectedPartnership(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="all">All Partnerships</option>
                  <option value="exclusive">Exclusive</option>
                  <option value="elite">Elite</option>
                  <option value="premium">Premium</option>
                  <option value="basic">Basic</option>
                </select>
                
                <select
                  value={selectedCapacity}
                  onChange={(e) => setSelectedCapacity(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="all">All Capacities</option>
                  <option value="small">Small (&lt;1K)</option>
                  <option value="medium">Medium (1K-5K)</option>
                  <option value="large">Large (5K-15K)</option>
                  <option value="mega">Mega (15K+)</option>
                </select>
                
                <Button variant="secondary" icon={Filter}>
                  More Filters
                </Button>
              </div>
            </div>
          </Card>

          {/* Venues Data */}
          <Card padding={false}>
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  Venues ({filteredVenues.length.toLocaleString()} of {mockVenues.length})
                </h3>
                <div className="text-sm text-gray-500">
                  Comprehensive venue intelligence
                </div>
              </div>
            </div>
            
            {viewMode === 'table' ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Venue</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type & Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Performance</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Financials</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Capacity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Compliance</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredVenues.map((venue) => (
                      <tr key={venue.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                              <Building2 className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{venue.name}</p>
                              <p className="text-sm text-gray-500">{venue.manager.name}</p>
                              <div className="flex items-center space-x-1 mt-1">
                                {venue.socialMedia.instagram && <Camera className="w-3 h-3 text-pink-500" />}
                                {venue.website && <Globe className="w-3 h-3 text-blue-500" />}
                                {venue.facilities.wifi && <Wifi className="w-3 h-3 text-green-500" />}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="space-y-1">
                            <StatusBadge status={venue.type} variant="info" />
                            <StatusBadge status={venue.status} />
                            <StatusBadge status={venue.partnershipLevel} variant="success" />
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-500 mr-1" />
                              <span className="font-medium">{venue.performance.rating}</span>
                              <span className="text-gray-500 ml-1">({venue.performance.totalReviews})</span>
                            </div>
                            <p className="text-gray-600">{venue.performance.selloutRate}% sellout</p>
                            <p className="text-gray-600">{venue.performance.repeatCustomerRate}% repeat</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">
                            <p className="font-medium">${(venue.financials.totalRevenue / 1000000).toFixed(1)}M</p>
                            <p className="text-gray-500">{venue.financials.totalEvents} events</p>
                            <p className="text-gray-500">${(venue.financials.avgRevenuePerEvent / 1000).toFixed(0)}K avg</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">
                            <p className="font-medium">{formatCapacity(venue.capacity)} total</p>
                            <p className="text-gray-500">{venue.capacity.standing.toLocaleString()} standing</p>
                            <p className="text-gray-500">{venue.capacity.vipAreas} VIP areas</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">
                            <div className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1 text-gray-400" />
                              <span className="text-gray-900">{venue.address.city}</span>
                            </div>
                            <p className="text-gray-500">{venue.address.state}</p>
                            <p className="text-xs text-gray-500">{venue.totalFans.toLocaleString()} fans</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getComplianceColor(venue.complianceScore)}`}>
                              {venue.complianceScore}%
                            </span>
                            {venue.riskFactors.length > 0 && (
                              <div className="mt-1">
                                <Flag className="w-3 h-3 text-yellow-500" />
                              </div>
                            )}
                            <p className="text-xs text-gray-500 mt-1">
                              Next: {new Date(venue.nextInspection).toLocaleDateString()}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end space-x-1">
                            <button
                              onClick={() => handleVenueAction('view', venue.id)}
                              className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleVenueAction('contact', venue.id)}
                              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Contact Venue"
                            >
                              <Mail className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleVenueAction('edit', venue.id)}
                              className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                              title="Edit Venue"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            {venue.website && (
                              <button
                                onClick={() => window.open(venue.website, '_blank')}
                                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                title="Visit Website"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : viewMode === 'cards' ? (
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVenues.map((venue) => (
                  <Card key={venue.id} className="hover:shadow-md transition-shadow">
                    <div className="space-y-4">
                      {/* Venue Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{venue.name}</h4>
                            <p className="text-sm text-gray-500">{venue.address.city}, {venue.address.state}</p>
                            <div className="flex items-center space-x-1 mt-1">
                              <StatusBadge status={venue.type} variant="info" />
                              <StatusBadge status={venue.partnershipLevel} variant="success" />
                            </div>
                          </div>
                        </div>
                        <StatusBadge status={venue.status} />
                      </div>

                      {/* Performance Metrics */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Rating</p>
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-500 mr-1" />
                            <span className="font-semibold">{venue.performance.rating}</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-gray-500">Capacity</p>
                          <p className="font-semibold">{formatCapacity(venue.capacity)}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Revenue</p>
                          <p className="font-semibold">${(venue.financials.totalRevenue / 1000000).toFixed(1)}M</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Events</p>
                          <p className="font-semibold">{venue.financials.totalEvents}</p>
                        </div>
                      </div>

                      {/* Facilities Icons */}
                      <div className="flex items-center space-x-2 text-gray-400">
                        {venue.facilities.soundSystem && <Volume2 className="w-4 h-4" />}
                        {venue.facilities.lighting && <Zap className="w-4 h-4" />}
                        {venue.facilities.parking && <Car className="w-4 h-4" />}
                        {venue.facilities.foodService && <Utensils className="w-4 h-4" />}
                        {venue.facilities.alcoholLicense && <Wine className="w-4 h-4" />}
                        {venue.facilities.wifi && <Wifi className="w-4 h-4" />}
                        {venue.facilities.accessibility && <Accessibility className="w-4 h-4" />}
                      </div>

                      {/* Contact & Social */}
                      <div className="text-sm text-gray-600">
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          {venue.manager.name} - {venue.manager.title}
                        </div>
                        <div className="flex items-center mt-1">
                          <Phone className="w-4 h-4 mr-1" />
                          {venue.phone}
                        </div>
                        {venue.socialMedia.followers && (
                          <div className="flex items-center mt-1">
                            <Heart className="w-4 h-4 mr-1" />
                            {venue.socialMedia.followers.toLocaleString()} followers
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                        <div className="flex items-center space-x-1">
                          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getComplianceColor(venue.complianceScore)}`}>
                            {venue.complianceScore}% compliant
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => handleVenueAction('view', venue.id)}
                            className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleVenueAction('contact', venue.id)}
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                          >
                            <Mail className="w-4 h-4" />
                          </button>
                          {venue.website && (
                            <button
                              onClick={() => window.open(venue.website, '_blank')}
                              className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Interactive Map View</h3>
                <p className="text-gray-600">Geographic visualization of all venues coming soon...</p>
              </div>
            )}
            
            {filteredVenues.length === 0 && (
              <div className="p-8 text-center">
                <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No venues found matching your criteria</p>
              </div>
            )}
          </Card>
        </main>
      </div>
    </div>
  )
}

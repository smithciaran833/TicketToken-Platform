'use client'

import React, { useState, useEffect } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import MetricCard from '@/components/ui/MetricCard'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'
import Alert from '@/components/ui/Alert'
import {
  DollarSign,
  Download,
  RefreshCw,
  Settings,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Building2,
  Users,
  Calendar,
  Zap,
  Eye,
  CheckCircle,
  Target,
  BarChart3,
  Activity,
  Globe,
  Percent,
  ArrowUpRight,
  ArrowDownLeft,
  Hash,
  Bitcoin,
  Wallet,
  Receipt,
  FileText,
  Copy,
  ExternalLink,
  Music,
  Star,
  Clock,
  Shield,
  AlertTriangle,
  XCircle,
  PieChart,
  LineChart,
  MapPin,
  Smartphone,
  Monitor,
  Headphones,
  Mail,
  Phone,
  Flag,
  Award,
  Heart,
  ThumbsUp,
  Radio,
  Wifi,
  Camera,
  Video,
  Mic,
  Volume2,
  Play,
  Pause,
  SkipForward,
  Repeat,
  Shuffle,
  Maximize2,
  Minimize2,
  RotateCcw,
  RefreshCcw,
  Loader2,
  Bell,
  BellRing,
  Archive,
  Bookmark,
  Share2,
  Link,
  Send,
  MessageCircle,
  MessageSquare,
  Plus,
  Minus,
  Equal,
  Calculator,
  PiggyBank,
  Banknote,
  Coins,
  CreditCard as CardIcon,
  Landmark,
  TrendingDown as Down,
  TrendingUp as Up,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MousePointer,
  MousePointer2,
  Hand,
  Fingerprint,
  Scan,
  QrCode,
  Barcode,
  Timer,
  Stopwatch,
  AlarmClock,
  Hourglass,
  Sunrise,
  Sunset,
  Sun,
  Moon,
  CloudRain,
  CloudSnow,
  Cloudy,
  Cloud,
  Rainbow,
  Umbrella,
  Snowflake,
  Thermometer,
  Wind,
  Tornado,
  Waves,
  Mountain,
  Trees,
  Flower,
  Leaf,
  Sprout
} from 'lucide-react'

interface LiveMetrics {
  revenuePerSecond: number
  transactionsPerMinute: number
  activeUsers: number
  peakConcurrency: number
  avgTicketPrice: number
  conversionRate: number
  cartAbandonment: number
  mobileTraffic: number
}

interface GeographicData {
  city: string
  state: string
  country: string
  revenue: number
  transactions: number
  avgTicketPrice: number
  growth: number
  topArtist: string
  coordinates: [number, number]
}

interface ArtistPerformance {
  id: string
  name: string
  genre: string
  totalRevenue: number
  totalTickets: number
  avgTicketPrice: number
  eventsThisMonth: number
  fanGrowth: number
  socialFollowers: number
  nextEvent: string
  profilePic?: string
}

interface VenuePerformance {
  id: string
  name: string
  city: string
  type: string
  totalRevenue: number
  eventsHosted: number
  avgCapacity: number
  selloutRate: number
  rating: number
  utilization: number
  nextEvent: string
}

interface RealtimeTransaction {
  id: string
  timestamp: string
  eventName: string
  artistName: string
  venueName: string
  buyerLocation: string
  ticketPrice: number
  currency: 'USD' | 'SOL' | 'USDC'
  paymentMethod: string
  instantSplits: {
    artist: number
    venue: number
    platform: number
  }
  buyerAge?: number
  deviceType: 'mobile' | 'desktop' | 'tablet'
  referralSource?: string
  isFirstTime: boolean
  loyaltyPoints: number
}

interface MarketIntelligence {
  hotGenres: Array<{name: string, growth: number, revenue: number}>
  trendingArtists: Array<{name: string, momentum: number, nextEvent: string}>
  fastestGrowingVenues: Array<{name: string, growth: number, city: string}>
  emergingMarkets: Array<{city: string, growth: number, potential: number}>
  priceOptimization: Array<{eventType: string, suggestedPrice: number, demandScore: number}>
}

export default function FinancialPage() {
  const [selectedTab, setSelectedTab] = useState('command-center')
  const [timeRange, setTimeRange] = useState('realtime')
  const [liveMetrics, setLiveMetrics] = useState<LiveMetrics>({
    revenuePerSecond: 47.23,
    transactionsPerMinute: 23,
    activeUsers: 1847,
    peakConcurrency: 2934,
    avgTicketPrice: 127.45,
    conversionRate: 8.7,
    cartAbandonment: 12.3,
    mobileTraffic: 73.2
  })
  const [isLive, setIsLive] = useState(true)

  // Simulate real-time updates
  useEffect(() => {
    if (!isLive) return

    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        ...prev,
        revenuePerSecond: Math.max(0, prev.revenuePerSecond + (Math.random() - 0.5) * 10),
        transactionsPerMinute: Math.max(0, prev.transactionsPerMinute + Math.floor((Math.random() - 0.5) * 6)),
        activeUsers: Math.max(0, prev.activeUsers + Math.floor((Math.random() - 0.5) * 50)),
        avgTicketPrice: Math.max(0, prev.avgTicketPrice + (Math.random() - 0.5) * 5),
        conversionRate: Math.max(0, prev.conversionRate + (Math.random() - 0.5) * 0.5),
        cartAbandonment: Math.max(0, prev.cartAbandonment + (Math.random() - 0.5) * 1),
        mobileTraffic: Math.max(0, prev.mobileTraffic + (Math.random() - 0.5) * 2)
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [isLive])

  // Enhanced financial metrics
  const financialMetrics = [
    {
      title: "Live Revenue Rate",
      value: `$${liveMetrics.revenuePerSecond.toFixed(2)}/sec`,
      format: "number" as const,
      icon: Zap,
      trend: "up" as const,
      subtitle: "Real-time earning velocity",
      className: "animate-pulse"
    },
    {
      title: "Transaction Volume",
      value: `${liveMetrics.transactionsPerMinute}/min`,
      format: "number" as const,
      icon: Activity,
      trend: "up" as const,
      subtitle: "Transactions per minute"
    },
    {
      title: "Active Users",
      value: liveMetrics.activeUsers.toLocaleString(),
      format: "number" as const,
      icon: Users,
      trend: "up" as const,
      subtitle: "Currently browsing/buying"
    },
    {
      title: "Today's Revenue",
      value: "847.2K",
      format: "currency" as const,
      icon: DollarSign,
      trend: "up" as const,
      subtitle: "24h total"
    },
    {
      title: "Avg Ticket Price",
      value: liveMetrics.avgTicketPrice.toFixed(0),
      format: "currency" as const,
      icon: Receipt,
      trend: "up" as const,
      subtitle: "Live average"
    },
    {
      title: "Conversion Rate",
      value: `${liveMetrics.conversionRate.toFixed(1)}%`,
      format: "percentage" as const,
      icon: Target,
      trend: "up" as const,
      subtitle: "Browse to purchase"
    },
    {
      title: "Mobile Traffic",
      value: `${liveMetrics.mobileTraffic.toFixed(1)}%`,
      format: "percentage" as const,
      icon: Smartphone,
      trend: "up" as const,
      subtitle: "Mobile purchases"
    },
    {
      title: "Cart Abandonment",
      value: `${liveMetrics.cartAbandonment.toFixed(1)}%`,
      format: "percentage" as const,
      icon: XCircle,
      trend: "down" as const,
      subtitle: "Checkout drop-off"
    }
  ]

  // Geographic revenue data
  const geographicData: GeographicData[] = [
    {
      city: 'Miami',
      state: 'FL',
      country: 'USA',
      revenue: 12400000,
      transactions: 89234,
      avgTicketPrice: 139,
      growth: 23.4,
      topArtist: 'DJ Snake',
      coordinates: [25.7617, -80.1918]
    },
    {
      city: 'Los Angeles',
      state: 'CA', 
      country: 'USA',
      revenue: 10800000,
      transactions: 76543,
      avgTicketPrice: 141,
      growth: 18.7,
      topArtist: 'Skrillex',
      coordinates: [34.0522, -118.2437]
    },
    {
      city: 'New York',
      state: 'NY',
      country: 'USA', 
      revenue: 9200000,
      transactions: 65432,
      avgTicketPrice: 147,
      growth: 15.2,
      topArtist: 'Deadmau5',
      coordinates: [40.7128, -74.0060]
    },
    {
      city: 'Austin',
      state: 'TX',
      country: 'USA',
      revenue: 5600000,
      transactions: 43210,
      avgTicketPrice: 132,
      growth: 31.8,
      topArtist: 'Porter Robinson',
      coordinates: [30.2672, -97.7431]
    },
    {
      city: 'Chicago',
      state: 'IL',
      country: 'USA',
      revenue: 4900000,
      transactions: 38765,
      avgTicketPrice: 128,
      growth: 12.6,
      topArtist: 'Above & Beyond',
      coordinates: [41.8781, -87.6298]
    }
  ]

  // Top performing artists
  const topArtists: ArtistPerformance[] = [
    {
      id: 'art_001',
      name: 'Calvin Harris',
      genre: 'Electronic',
      totalRevenue: 2340000,
      totalTickets: 18450,
      avgTicketPrice: 127,
      eventsThisMonth: 8,
      fanGrowth: 24.7,
      socialFollowers: 2400000,
      nextEvent: 'Jul 15 - Miami'
    },
    {
      id: 'art_002', 
      name: 'The Chainsmokers',
      genre: 'Electronic Pop',
      totalRevenue: 2100000,
      totalTickets: 16230,
      avgTicketPrice: 129,
      eventsThisMonth: 6,
      fanGrowth: 19.3,
      socialFollowers: 3200000,
      nextEvent: 'Jul 18 - Las Vegas'
    },
    {
      id: 'art_003',
      name: 'Marshmello',
      genre: 'Future Bass',
      totalRevenue: 1890000,
      totalTickets: 15670,
      avgTicketPrice: 121,
      eventsThisMonth: 7,
      fanGrowth: 28.1,
      socialFollowers: 4100000,
      nextEvent: 'Jul 22 - Los Angeles'
    },
    {
      id: 'art_004',
      name: 'Diplo',
      genre: 'Electronic',
      totalRevenue: 1560000,
      totalTickets: 12890,
      avgTicketPrice: 121,
      eventsThisMonth: 5,
      fanGrowth: 15.8,
      socialFollowers: 1800000,
      nextEvent: 'Jul 25 - Austin'
    }
  ]

  // Top performing venues
  const topVenues: VenuePerformance[] = [
    {
      id: 'ven_001',
      name: 'Electric Paradise',
      city: 'Miami Beach, FL',
      type: 'Club',
      totalRevenue: 3450000,
      eventsHosted: 156,
      avgCapacity: 2500,
      selloutRate: 89.2,
      rating: 4.8,
      utilization: 92.1,
      nextEvent: 'Tonight - Calvin Harris'
    },
    {
      id: 'ven_002',
      name: 'Echostage',
      city: 'Washington, DC',
      type: 'Club',
      totalRevenue: 2890000,
      eventsHosted: 134,
      avgCapacity: 3000,
      selloutRate: 85.7,
      rating: 4.7,
      utilization: 88.4,
      nextEvent: 'Jul 16 - Tiësto'
    },
    {
      id: 'ven_003',
      name: 'Red Rocks',
      city: 'Morrison, CO',
      type: 'Outdoor',
      totalRevenue: 5670000,
      eventsHosted: 89,
      avgCapacity: 9500,
      selloutRate: 94.3,
      rating: 4.9,
      utilization: 96.2,
      nextEvent: 'Jul 20 - Deadmau5'
    }
  ]

  // Recent live transactions
  const recentTransactions: RealtimeTransaction[] = [
    {
      id: 'live_001',
      timestamp: new Date(Date.now() - 3000).toISOString(),
      eventName: 'Ultra Music Festival',
      artistName: 'Calvin Harris',
      venueName: 'Bayfront Park',
      buyerLocation: 'Miami, FL',
      ticketPrice: 175,
      currency: 'USD',
      paymentMethod: 'Apple Pay',
      instantSplits: {artist: 87.5, venue: 82.25, platform: 5.25},
      buyerAge: 24,
      deviceType: 'mobile',
      referralSource: 'Instagram',
      isFirstTime: false,
      loyaltyPoints: 1250
    },
    {
      id: 'live_002',
      timestamp: new Date(Date.now() - 8000).toISOString(),
      eventName: 'Electric Paradise Night',
      artistName: 'The Chainsmokers',
      venueName: 'Electric Paradise',
      buyerLocation: 'Los Angeles, CA',
      ticketPrice: 2.1,
      currency: 'SOL',
      paymentMethod: 'Phantom Wallet',
      instantSplits: {artist: 1.05, venue: 0.987, platform: 0.063},
      deviceType: 'desktop',
      isFirstTime: true,
      loyaltyPoints: 150
    },
    {
      id: 'live_003',
      timestamp: new Date(Date.now() - 12000).toISOString(),
      eventName: 'Summer Vibes Festival',
      artistName: 'Marshmello',
      venueName: 'Red Rocks',
      buyerLocation: 'Austin, TX',
      ticketPrice: 89,
      currency: 'USD',
      paymentMethod: 'Credit Card',
      instantSplits: {artist: 44.5, venue: 41.83, platform: 2.67},
      buyerAge: 28,
      deviceType: 'tablet',
      referralSource: 'Direct',
      isFirstTime: false,
      loyaltyPoints: 890
    }
  ]

  // Market intelligence data
  const marketIntelligence: MarketIntelligence = {
    hotGenres: [
      {name: 'Melodic Techno', growth: 156.8, revenue: 2340000},
      {name: 'Future Bass', growth: 134.2, revenue: 1890000},
      {name: 'Progressive House', growth: 98.7, revenue: 3450000},
      {name: 'Hardstyle', growth: 87.3, revenue: 1120000}
    ],
    trendingArtists: [
      {name: 'ODESZA', momentum: 245.7, nextEvent: 'Jul 30 - Red Rocks'},
      {name: 'Disclosure', momentum: 198.3, nextEvent: 'Aug 5 - Miami'},
      {name: 'RÜFÜS DU SOL', momentum: 187.9, nextEvent: 'Aug 12 - LA'},
      {name: 'Lane 8', momentum: 156.4, nextEvent: 'Aug 18 - Austin'}
    ],
    fastestGrowingVenues: [
      {name: 'Brooklyn Mirage', growth: 89.2, city: 'New York'},
      {name: 'Audio SF', growth: 76.8, city: 'San Francisco'},
      {name: 'Avant Gardner', growth: 65.4, city: 'Brooklyn'},
      {name: 'The Gorge', growth: 54.3, city: 'Washington'}
    ],
    emergingMarkets: [
      {city: 'Nashville, TN', growth: 234.7, potential: 8.9},
      {city: 'Phoenix, AZ', growth: 198.2, potential: 7.6},
      {city: 'Tampa, FL', growth: 176.5, potential: 8.2},
      {city: 'Salt Lake City, UT', growth: 145.8, potential: 6.8}
    ],
    priceOptimization: [
      {eventType: 'Club Night', suggestedPrice: 45, demandScore: 8.7},
      {eventType: 'Festival Day', suggestedPrice: 125, demandScore: 9.2},
      {eventType: 'Arena Show', suggestedPrice: 89, demandScore: 7.9},
      {eventType: 'Warehouse Event', suggestedPrice: 35, demandScore: 8.4}
    ]
  }

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    if (currency === 'SOL') return `${amount.toFixed(3)} SOL`
    if (currency === 'USDC') return `${amount.toFixed(2)} USDC`
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatTime = (timestamp: string) => {
    const diffMs = Date.now() - new Date(timestamp).getTime()
    const diffSeconds = Math.floor(diffMs / 1000)
    
    if (diffSeconds < 60) return `${diffSeconds}s ago`
    if (diffSeconds < 3600) return `${Math.floor(diffSeconds / 60)}m ago`
    return `${Math.floor(diffSeconds / 3600)}h ago`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />

      <div className="lg:pl-64">
        {/* Enhanced Header */}
        <div className="px-8 py-6 border-b border-gray-200 bg-gradient-to-r from-green-50 via-blue-50 to-purple-50">
          <PageHeader
            title="Financial Command Center"
            description="Real-time revenue intelligence with instant blockchain settlements"
          >
            <Button 
              variant={isLive ? "danger" : "success"} 
              icon={isLive ? Pause : Play}
              onClick={() => setIsLive(!isLive)}
            >
              {isLive ? 'Pause Live' : 'Resume Live'}
            </Button>
            <Button variant="success" icon={Download}>
              Export Report
            </Button>
            <Button variant="secondary" icon={BarChart3}>
              Analytics
            </Button>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
              <RefreshCw className={`w-5 h-5 ${isLive ? 'animate-spin' : ''}`} />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
              <Settings className="w-5 h-5" />
            </button>
          </PageHeader>
        </div>

        <main className="p-8 space-y-6">
          {/* Live Status Alert */}
          <Alert 
            type={isLive ? "success" : "warning"} 
            icon={isLive ? Activity : Pause} 
            title={isLive ? "Live Revenue Monitoring Active" : "Live Monitoring Paused"}
          >
            <p>
              {isLive 
                ? `Tracking ${liveMetrics.transactionsPerMinute} transactions/min with $${liveMetrics.revenuePerSecond.toFixed(2)}/sec revenue rate`
                : 'Live data updates paused. Click Resume Live to continue real-time monitoring.'
              }
            </p>
          </Alert>

          {/* Enhanced Live Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {financialMetrics.map((metric, index) => (
              <MetricCard 
                key={index} 
                {...metric} 
                className={metric.className}
              />
            ))}
          </div>

          {/* Enhanced Tabs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {[
                  { id: 'command-center', name: 'Command Center', icon: Activity },
                  { id: 'live-transactions', name: 'Live Transactions', icon: Zap },
                  { id: 'geographic', name: 'Geographic Revenue', icon: Globe },
                  { id: 'performance', name: 'Artist & Venue Performance', icon: Star },
                  { id: 'market-intelligence', name: 'Market Intelligence', icon: Target },
                  { id: 'analytics', name: 'Advanced Analytics', icon: BarChart3 }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      selectedTab === tab.id
                        ? 'border-purple-500 text-purple-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.name}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Enhanced Content */}
            <div className="p-6">
              {selectedTab === 'command-center' && (
                <div className="space-y-6">
                  {/* Real-time Revenue Flow */}
                  <Card>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold text-gray-900">Live Revenue Flow</h3>
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
                        <span className="text-sm text-gray-600">{isLive ? 'Live' : 'Paused'}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-3">
                          <Music className="w-12 h-12 text-green-600" />
                        </div>
                        <h4 className="font-semibold text-gray-900">Artists</h4>
                        <p className="text-2xl font-bold text-green-600">$18.7K</p>
                        <p className="text-sm text-gray-500">Per hour (50%)</p>
                      </div>
                      
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-3">
                          <Building2 className="w-12 h-12 text-blue-600" />
                        </div>
                        <h4 className="font-semibold text-gray-900">Venues</h4>
                        <p className="text-2xl font-bold text-blue-600">$17.6K</p>
                        <p className="text-sm text-gray-500">Per hour (47%)</p>
                      </div>
                      
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-3">
                          <DollarSign className="w-12 h-12 text-purple-600" />
                        </div>
                        <h4 className="font-semibold text-gray-900">Platform</h4>
                        <p className="text-2xl font-bold text-purple-600">$1.1K</p>
                        <p className="text-sm text-gray-500">Per hour (3%)</p>
                      </div>
                    </div>
                  </Card>

                  {/* Quick Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card>
                      <div className="text-center">
                        <Timer className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                        <h4 className="font-semibold text-gray-900">Peak Concurrency</h4>
                        <p className="text-xl font-bold text-gray-900">{liveMetrics.peakConcurrency.toLocaleString()}</p>
                        <p className="text-sm text-gray-500">Users online</p>
                      </div>
                    </Card>
                    
                    <Card>
                      <div className="text-center">
                        <Target className="w-8 h-8 text-green-500 mx-auto mb-2" />
                        <h4 className="font-semibold text-gray-900">Conversion</h4>
                        <p className="text-xl font-bold text-gray-900">{liveMetrics.conversionRate.toFixed(1)}%</p>
                        <p className="text-sm text-gray-500">Browse to buy</p>
                      </div>
                    </Card>
                    
                    <Card>
                      <div className="text-center">
                        <Smartphone className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                        <h4 className="font-semibold text-gray-900">Mobile</h4>
                        <p className="text-xl font-bold text-gray-900">{liveMetrics.mobileTraffic.toFixed(1)}%</p>
                        <p className="text-sm text-gray-500">Mobile purchases</p>
                      </div>
                    </Card>
                    
                    <Card>
                      <div className="text-center">
                        <XCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
                        <h4 className="font-semibold text-gray-900">Abandonment</h4>
                        <p className="text-xl font-bold text-gray-900">{liveMetrics.cartAbandonment.toFixed(1)}%</p>
                        <p className="text-sm text-gray-500">Cart drop-off</p>
                      </div>
                    </Card>
                  </div>
                </div>
              )}

              {selectedTab === 'live-transactions' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Live Transaction Stream</h3>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
                      <span className="text-sm text-gray-600">Real-time</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {recentTransactions.map((txn) => (
                      <Card key={txn.id} className="hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                              <CheckCircle className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{txn.eventName}</h4>
                              <p className="text-sm text-gray-600">{txn.artistName} at {txn.venueName}</p>
                              <div className="flex items-center space-x-3 mt-1">
                                <StatusBadge status={txn.deviceType} variant="info" />
                                <span className="text-xs text-gray-500">From {txn.buyerLocation}</span>
                                {txn.isFirstTime && (
                                  <StatusBadge status="first-time" variant="success">First Purchase</StatusBadge>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-gray-900">
                              {formatCurrency(txn.ticketPrice, txn.currency)}
                            </p>
                            <p className="text-sm text-gray-500">{txn.paymentMethod}</p>
                            <div className="text-xs text-gray-500 space-y-1 mt-2">
                              <div>Artist: {formatCurrency(txn.instantSplits.artist, txn.currency)}</div>
                              <div>Venue: {formatCurrency(txn.instantSplits.venue, txn.currency)}</div>
                              <div>Platform: {formatCurrency(txn.instantSplits.platform, txn.currency)}</div>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">{formatTime(txn.timestamp)}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {selectedTab === 'geographic' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">Geographic Revenue Distribution</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {geographicData.map((location, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <MapPin className="w-5 h-5 text-blue-600" />
                            <div>
                              <h4 className="font-semibold text-gray-900">{location.city}, {location.state}</h4>
                              <p className="text-sm text-gray-600">Top Artist: {location.topArtist}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-green-600">
                              {formatCurrency(location.revenue)}
                            </p>
                            <div className="flex items-center">
                              <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                              <span className="text-sm text-green-600">+{location.growth}%</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Transactions</p>
                            <p className="font-semibold">{location.transactions.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Avg Price</p>
                            <p className="font-semibold">${location.avgTicketPrice}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {selectedTab === 'performance' && (
                <div className="space-y-8">
                  {/* Top Artists */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Performing Artists</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {topArtists.map((artist, index) => (
                        <Card key={artist.id} className="hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                <Music className="w-6 h-6 text-purple-600" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-gray-900">{artist.name}</h4>
                                <p className="text-sm text-gray-600">{artist.genre}</p>
                                <StatusBadge status={`#${index + 1} Artist`} variant="success" />
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-lg font-bold text-purple-600">
                                {formatCurrency(artist.totalRevenue)}
                              </p>
                              <div className="flex items-center">
                                <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                                <span className="text-sm text-green-600">+{artist.fanGrowth}%</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-gray-600">Tickets Sold</p>
                              <p className="font-semibold">{artist.totalTickets.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Avg Price</p>
                              <p className="font-semibold">${artist.avgTicketPrice}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Events This Month</p>
                              <p className="font-semibold">{artist.eventsThisMonth}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Social Followers</p>
                              <p className="font-semibold">{(artist.socialFollowers / 1000000).toFixed(1)}M</p>
                            </div>
                          </div>
                          
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <p className="text-xs text-gray-600">Next Event: {artist.nextEvent}</p>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Top Venues */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Performing Venues</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {topVenues.map((venue, index) => (
                        <Card key={venue.id} className="hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                <Building2 className="w-6 h-6 text-blue-600" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-gray-900">{venue.name}</h4>
                                <p className="text-sm text-gray-600">{venue.city}</p>
                                <StatusBadge status={venue.type} variant="info" />
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center">
                                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                                <span className="font-semibold">{venue.rating}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Revenue</span>
                              <span className="font-semibold text-blue-600">
                                {formatCurrency(venue.totalRevenue)}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Events Hosted</span>
                              <span className="font-semibold">{venue.eventsHosted}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Sellout Rate</span>
                              <span className="font-semibold text-green-600">{venue.selloutRate}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Utilization</span>
                              <span className="font-semibold">{venue.utilization}%</span>
                            </div>
                          </div>
                          
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <p className="text-xs text-gray-600">Next: {venue.nextEvent}</p>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedTab === 'market-intelligence' && (
                <div className="space-y-8">
                  {/* Hot Genres */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Trending Genres & Market Intelligence</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <h4 className="font-semibold text-gray-900 mb-4">🔥 Hot Genres</h4>
                        <div className="space-y-3">
                          {marketIntelligence.hotGenres.map((genre, index) => (
                            <div key={index} className="flex justify-between items-center">
                              <div>
                                <p className="font-medium text-gray-900">{genre.name}</p>
                                <div className="flex items-center">
                                  <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                                  <span className="text-sm text-green-600">+{genre.growth}%</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold">{formatCurrency(genre.revenue)}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </Card>
                      
                      <Card>
                        <h4 className="font-semibold text-gray-900 mb-4">📈 Trending Artists</h4>
                        <div className="space-y-3">
                          {marketIntelligence.trendingArtists.map((artist, index) => (
                            <div key={index} className="flex justify-between items-center">
                              <div>
                                <p className="font-medium text-gray-900">{artist.name}</p>
                                <p className="text-xs text-gray-500">{artist.nextEvent}</p>
                              </div>
                              <div className="text-right">
                                <div className="flex items-center">
                                  <Zap className="w-3 h-3 text-orange-500 mr-1" />
                                  <span className="text-sm font-medium text-orange-600">{artist.momentum}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </Card>
                    </div>
                  </div>

                  {/* Growing Markets */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <h4 className="font-semibold text-gray-900 mb-4">🚀 Fastest Growing Venues</h4>
                      <div className="space-y-3">
                        {marketIntelligence.fastestGrowingVenues.map((venue, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <div>
                              <p className="font-medium text-gray-900">{venue.name}</p>
                              <p className="text-xs text-gray-500">{venue.city}</p>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center">
                                <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                                <span className="text-sm text-green-600">+{venue.growth}%</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                    
                    <Card>
                      <h4 className="font-semibold text-gray-900 mb-4">🌟 Emerging Markets</h4>
                      <div className="space-y-3">
                        {marketIntelligence.emergingMarkets.map((market, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <div>
                              <p className="font-medium text-gray-900">{market.city}</p>
                              <div className="flex items-center">
                                <Target className="w-3 h-3 text-purple-500 mr-1" />
                                <span className="text-xs text-purple-600">Potential: {market.potential}/10</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center">
                                <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                                <span className="text-sm text-green-600">+{market.growth}%</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </div>

                  {/* Price Optimization */}
                  <Card>
                    <h4 className="font-semibold text-gray-900 mb-4">💡 AI Price Optimization Suggestions</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {marketIntelligence.priceOptimization.map((item, index) => (
                        <div key={index} className="text-center p-4 border border-gray-200 rounded-lg">
                          <h5 className="font-medium text-gray-900">{item.eventType}</h5>
                          <p className="text-2xl font-bold text-green-600 my-2">${item.suggestedPrice}</p>
                          <div className="flex items-center justify-center">
                            <Target className="w-3 h-3 text-blue-500 mr-1" />
                            <span className="text-sm text-blue-600">Demand: {item.demandScore}/10</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              )}

              {selectedTab === 'analytics' && (
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Advanced Financial Analytics</h3>
                  <p className="text-gray-600 max-w-md mx-auto mb-8">
                    Deep financial insights, predictive modeling, and comprehensive business intelligence tools.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    <div className="p-6 bg-blue-50 rounded-lg">
                      <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                      <h4 className="font-medium text-gray-900">Revenue Forecasting</h4>
                      <p className="text-sm text-gray-600 mt-2">ML-powered revenue predictions</p>
                    </div>
                    <div className="p-6 bg-green-50 rounded-lg">
                      <Target className="w-8 h-8 text-green-600 mx-auto mb-3" />
                      <h4 className="font-medium text-gray-900">Performance Optimization</h4>
                      <p className="text-sm text-gray-600 mt-2">AI-driven recommendations</p>
                    </div>
                    <div className="p-6 bg-purple-50 rounded-lg">
                      <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                      <h4 className="font-medium text-gray-900">Custom Reports</h4>
                      <p className="text-sm text-gray-600 mt-2">Automated business intelligence</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

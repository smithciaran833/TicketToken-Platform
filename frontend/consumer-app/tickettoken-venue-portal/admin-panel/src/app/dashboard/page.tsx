'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Sidebar from '@/components/layout/Sidebar'
import {
  Activity,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Building2,
  Shield,
  Bell,
  RefreshCw,
  Settings,
  Eye,
  ArrowUp,
  ArrowDown,
  Clock,
  MapPin,
  Zap,
  Target,
  Server,
  Database,
  Wifi,
  CheckCircle,
  XCircle,
  AlertCircle,
  Info,
  Calendar,
  CreditCard,
  Globe,
  BarChart3,
  PieChart,
  LineChart,
  Gauge,
  Radio,
  Crosshair,
  Flag,
  Hash,
  Phone,
  Mail,
  FileText,
  Download,
  ExternalLink,
  Play,
  Pause,
  Square,
  MoreVertical
} from 'lucide-react'

interface PlatformMetric {
  title: string
  value: string | number
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: any
  color: string
  subtitle?: string
  status?: 'healthy' | 'warning' | 'critical'
}

interface CriticalAlert {
  id: string
  type: 'security' | 'financial' | 'system' | 'operational'
  severity: 'critical' | 'high' | 'medium'
  title: string
  description: string
  timestamp: string
  status: 'active' | 'investigating' | 'resolved'
  impact: string
  assignedTo?: string
  estimatedResolution?: string
}

interface SystemStatus {
  service: string
  status: 'operational' | 'degraded' | 'outage' | 'maintenance'
  uptime: string
  responseTime: string
  lastCheck: string
  region: string
}

interface RecentActivity {
  id: string
  type: 'user' | 'financial' | 'security' | 'venue' | 'system'
  action: string
  detail: string
  timestamp: string
  severity?: 'info' | 'warning' | 'error'
  userId?: string
  value?: number
}

interface PerformanceMetric {
  name: string
  current: number
  target: number
  trend: 'up' | 'down' | 'stable'
  unit: string
}

export default function DashboardPage() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')
  const [refreshInterval, setRefreshInterval] = useState(30)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const platformMetrics: PlatformMetric[] = [
    {
      title: 'Platform Revenue',
      value: '$12.5M',
      change: '+23.1%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      subtitle: 'YTD total',
      status: 'healthy'
    },
    {
      title: 'Active Users',
      value: '1.2M',
      change: '+8.2%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      subtitle: 'Monthly active',
      status: 'healthy'
    },
    {
      title: 'Transaction Volume',
      value: '24.7K',
      change: '+15.6%',
      trend: 'up',
      icon: CreditCard,
      color: 'text-purple-600',
      subtitle: 'Today',
      status: 'healthy'
    },
    {
      title: 'Active Venues',
      value: '2,847',
      change: '+156',
      trend: 'up',
      icon: Building2,
      color: 'text-indigo-600',
      subtitle: 'Partnerships',
      status: 'healthy'
    },
    {
      title: 'System Uptime',
      value: '99.97%',
      change: '+0.02%',
      trend: 'up',
      icon: Activity,
      color: 'text-green-600',
      subtitle: '30-day average',
      status: 'healthy'
    },
    {
      title: 'Security Score',
      value: '9.4/10',
      change: '+0.3',
      trend: 'up',
      icon: Shield,
      color: 'text-emerald-600',
      subtitle: 'Risk assessment',
      status: 'healthy'
    }
  ]

  const criticalAlerts: CriticalAlert[] = [
    {
      id: 'ALERT-2024-001',
      type: 'security',
      severity: 'critical',
      title: 'Coordinated Bot Attack in Progress',
      description: 'Large-scale bot network detected targeting high-demand ticket releases',
      timestamp: '2 minutes ago',
      status: 'active',
      impact: 'High - Potential revenue loss $50K+',
      assignedTo: 'SOC Team Alpha',
      estimatedResolution: '15 minutes'
    },
    {
      id: 'ALERT-2024-002',
      type: 'financial',
      severity: 'high',
      title: 'Payment Gateway Latency Spike',
      description: 'Payment processing times increased 300% above normal thresholds',
      timestamp: '8 minutes ago',
      status: 'investigating',
      impact: 'Medium - User experience degradation',
      assignedTo: 'Infrastructure Team',
      estimatedResolution: '30 minutes'
    },
    {
      id: 'ALERT-2024-003',
      type: 'operational',
      severity: 'high',
      title: 'Major Venue Partnership Issue',
      description: 'Electric Paradise reporting technical integration problems',
      timestamp: '15 minutes ago',
      status: 'investigating',
      impact: 'High - 2,500 capacity venue affected',
      assignedTo: 'Partnership Team',
      estimatedResolution: '2 hours'
    },
    {
      id: 'ALERT-2024-004',
      type: 'system',
      severity: 'medium',
      title: 'Database Performance Degradation',
      description: 'Primary database cluster showing elevated query response times',
      timestamp: '32 minutes ago',
      status: 'investigating',
      impact: 'Low - Preventive monitoring',
      assignedTo: 'Database Team',
      estimatedResolution: '1 hour'
    }
  ]

  const systemStatus: SystemStatus[] = [
    {
      service: 'Web Application',
      status: 'operational',
      uptime: '99.98%',
      responseTime: '142ms',
      lastCheck: '30s ago',
      region: 'Global'
    },
    {
      service: 'Payment Gateway',
      status: 'degraded',
      uptime: '99.85%',
      responseTime: '1.2s',
      lastCheck: '30s ago',
      region: 'US-East'
    },
    {
      service: 'Ticket Engine',
      status: 'operational',
      uptime: '99.99%',
      responseTime: '89ms',
      lastCheck: '30s ago',
      region: 'Global'
    },
    {
      service: 'Mobile API',
      status: 'operational',
      uptime: '99.96%',
      responseTime: '156ms',
      lastCheck: '30s ago',
      region: 'Global'
    },
    {
      service: 'Analytics Engine',
      status: 'operational',
      uptime: '99.94%',
      responseTime: '234ms',
      lastCheck: '30s ago',
      region: 'US-West'
    },
    {
      service: 'Notification Service',
      status: 'maintenance',
      uptime: '99.91%',
      responseTime: 'N/A',
      lastCheck: '5m ago',
      region: 'Global'
    }
  ]

  const recentActivity: RecentActivity[] = [
    {
      id: 'ACT-001',
      type: 'security',
      action: 'Threat blocked',
      detail: 'Bot network attack mitigated - 1,247 requests blocked',
      timestamp: '2 minutes ago',
      severity: 'warning'
    },
    {
      id: 'ACT-002',
      type: 'financial',
      action: 'Large transaction processed',
      detail: 'Ultra Music Festival batch payment: $847,500',
      timestamp: '5 minutes ago',
      severity: 'info',
      value: 847500
    },
    {
      id: 'ACT-003',
      type: 'venue',
      action: 'New venue partnership',
      detail: 'Miami Beach Convention Center joined platform',
      timestamp: '12 minutes ago',
      severity: 'info'
    },
    {
      id: 'ACT-004',
      type: 'user',
      action: 'Premium user milestone',
      detail: 'Reached 127,000 premium subscribers (+5.2%)',
      timestamp: '18 minutes ago',
      severity: 'info'
    },
    {
      id: 'ACT-005',
      type: 'system',
      action: 'Auto-scaling triggered',
      detail: 'Additional servers deployed due to traffic spike',
      timestamp: '25 minutes ago',
      severity: 'info'
    },
    {
      id: 'ACT-006',
      type: 'security',
      action: 'Compliance audit completed',
      detail: 'PCI DSS quarterly review passed (98.7% score)',
      timestamp: '1 hour ago',
      severity: 'info'
    }
  ]

  const performanceMetrics: PerformanceMetric[] = [
    { name: 'Conversion Rate', current: 8.7, target: 8.5, trend: 'up', unit: '%' },
    { name: 'Avg Response Time', current: 142, target: 200, trend: 'down', unit: 'ms' },
    { name: 'Customer Satisfaction', current: 4.8, target: 4.5, trend: 'up', unit: '/5' },
    { name: 'Platform Availability', current: 99.97, target: 99.95, trend: 'up', unit: '%' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'bg-green-100 text-green-700'
      case 'degraded': return 'bg-yellow-100 text-yellow-700'
      case 'outage': return 'bg-red-100 text-red-700'
      case 'maintenance': return 'bg-blue-100 text-blue-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'info': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'error': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'security': return <Shield className="w-4 h-4" />
      case 'financial': return <DollarSign className="w-4 h-4" />
      case 'venue': return <Building2 className="w-4 h-4" />
      case 'user': return <Users className="w-4 h-4" />
      case 'system': return <Server className="w-4 h-4" />
      default: return <Activity className="w-4 h-4" />
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      
      <div className="lg:pl-64">
        {/* Enhanced Header - Mission Control Style */}
        <div className="px-8 py-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-lg">
                  <Activity className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Mission Control</h1>
                  <p className="text-gray-600 mt-1">Platform operations command center</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{currentTime.toLocaleTimeString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Globe className="w-4 h-4" />
                      <span>UTC-5 (EST)</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Zap className="w-4 h-4" />
                      <span>Auto-refresh: {refreshInterval}s</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={selectedTimeRange}
                onChange={(e) => setSelectedTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="1h">Last Hour</option>
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
              </select>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export Report</span>
              </button>
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4" />
                <span>Alert Center</span>
              </button>
              <button 
                className="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                onClick={() => window.location.reload()}
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button className="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <main className="p-8">
          {/* Platform Metrics Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
            {platformMetrics.map((metric, index) => (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow relative overflow-hidden"
              >
                {/* Status indicator */}
                <div className={`absolute top-0 left-0 w-full h-1 ${
                  metric.status === 'healthy' ? 'bg-green-500' :
                  metric.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
                
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${
                    metric.color.includes('green') ? 'bg-green-100' :
                    metric.color.includes('blue') ? 'bg-blue-100' :
                    metric.color.includes('purple') ? 'bg-purple-100' :
                    metric.color.includes('indigo') ? 'bg-indigo-100' :
                    metric.color.includes('emerald') ? 'bg-emerald-100' : 'bg-gray-100'
                  }`}>
                    <metric.icon className={`w-6 h-6 ${metric.color}`} />
                  </div>
                  <div className="text-right">
                    <div className="flex items-center">
                      {metric.trend === 'up' ? (
                        <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                      ) : metric.trend === 'down' ? (
                        <ArrowDown className="w-4 h-4 text-red-500 mr-1" />
                      ) : (
                        <Activity className="w-4 h-4 text-gray-500 mr-1" />
                      )}
                      <span className={`text-sm font-medium ${
                        metric.trend === 'up' ? 'text-green-600' : 
                        metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {metric.change}
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  {metric.subtitle && (
                    <p className="text-xs text-gray-500 mt-1">{metric.subtitle}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
            {/* Critical Alerts */}
            <div className="xl:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-red-50 to-orange-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="w-6 h-6 text-red-600" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">Critical Alerts</h3>
                        <p className="text-sm text-gray-600">Requiring immediate attention</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                        {criticalAlerts.filter(a => a.status === 'active').length} Active
                      </span>
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
                  {criticalAlerts.map((alert) => (
                    <div key={alert.id} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className={`p-2 rounded-lg ${getSeverityColor(alert.severity).replace('text-', 'bg-').replace('800', '100')}`}>
                            {alert.type === 'security' && <Shield className="w-5 h-5" />}
                            {alert.type === 'financial' && <DollarSign className="w-5 h-5" />}
                            {alert.type === 'system' && <Server className="w-5 h-5" />}
                            {alert.type === 'operational' && <Building2 className="w-5 h-5" />}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h4 className="text-sm font-semibold text-gray-900">{alert.title}</h4>
                              <span className="text-xs text-gray-500 font-mono">{alert.id}</span>
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getSeverityColor(alert.severity)}`}>
                                {alert.severity.toUpperCase()}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{alert.description}</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  <Clock className="w-3 h-3 text-gray-400" />
                                  <span className="text-gray-600">{alert.timestamp}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <AlertCircle className="w-3 h-3 text-gray-400" />
                                  <span className="text-gray-600">{alert.impact}</span>
                                </div>
                              </div>
                              <div className="space-y-1">
                                {alert.assignedTo && (
                                  <div className="flex items-center space-x-2">
                                    <Users className="w-3 h-3 text-gray-400" />
                                    <span className="text-gray-600">{alert.assignedTo}</span>
                                  </div>
                                )}
                                {alert.estimatedResolution && (
                                  <div className="flex items-center space-x-2">
                                    <Target className="w-3 h-3 text-gray-400" />
                                    <span className="text-gray-600">ETA: {alert.estimatedResolution}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 ml-4">
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="space-y-6">
              {/* Performance Metrics */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50">
                  <div className="flex items-center space-x-3">
                    <Gauge className="w-6 h-6 text-green-600" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Performance KPIs</h3>
                      <p className="text-sm text-gray-600">Real-time metrics</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  {performanceMetrics.map((metric) => (
                    <div key={metric.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">{metric.name}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-bold text-gray-900">
                            {metric.current}{metric.unit}
                          </span>
                          <div className="flex items-center">
                            {metric.trend === 'up' ? (
                              <ArrowUp className="w-3 h-3 text-green-500" />
                            ) : metric.trend === 'down' ? (
                              <ArrowDown className="w-3 h-3 text-green-500" />
                            ) : (
                              <Activity className="w-3 h-3 text-gray-500" />
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            metric.current >= metric.target ? 'bg-green-500' : 'bg-yellow-500'
                          }`}
                          style={{ 
                            width: `${Math.min((metric.current / metric.target) * 100, 100)}%` 
                          }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Target: {metric.target}{metric.unit}</span>
                        <span className={metric.current >= metric.target ? 'text-green-600' : 'text-yellow-600'}>
                          {metric.current >= metric.target ? 'Above target' : 'Below target'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Services Status */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-cyan-50">
                  <div className="flex items-center space-x-3">
                    <Server className="w-6 h-6 text-blue-600" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">System Status</h3>
                      <p className="text-sm text-gray-600">Service health monitoring</p>
                    </div>
                  </div>
                </div>
                <div className="divide-y divide-gray-200">
                  {systemStatus.map((service) => (
                    <div key={service.service} className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${
                            service.status === 'operational' ? 'bg-green-500' :
                            service.status === 'degraded' ? 'bg-yellow-500' :
                            service.status === 'maintenance' ? 'bg-blue-500' : 'bg-red-500'
                          }`} />
                          <span className="text-sm font-medium text-gray-900">{service.service}</span>
                        </div>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(service.status)}`}>
                          {service.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 ml-6">
                        <div>Uptime: {service.uptime}</div>
                        <div>Region: {service.region}</div>
                        <div>Response: {service.responseTime}</div>
                        <div>Checked: {service.lastCheck}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity Stream */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-pink-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Activity className="w-6 h-6 text-purple-600" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Live Activity Stream</h3>
                    <p className="text-sm text-gray-600">Real-time platform events and notifications</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-gray-600">Live</span>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            <div className="divide-y divide-gray-200 max-h-80 overflow-y-auto">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start space-x-4">
                    <div className={`p-2 rounded-lg ${
                      activity.type === 'security' ? 'bg-red-100' :
                      activity.type === 'financial' ? 'bg-green-100' :
                      activity.type === 'venue' ? 'bg-blue-100' :
                      activity.type === 'user' ? 'bg-purple-100' : 'bg-gray-100'
                    }`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                        <div className="flex items-center space-x-2">
                          {activity.value && (
                            <span className="text-sm font-semibold text-green-600">
                              {formatCurrency(activity.value)}
                            </span>
                          )}
                          <span className="text-xs text-gray-500">{activity.timestamp}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{activity.detail}</p>
                      {activity.severity && (
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium mt-2 ${getSeverityColor(activity.severity)}`}>
                          {activity.severity.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

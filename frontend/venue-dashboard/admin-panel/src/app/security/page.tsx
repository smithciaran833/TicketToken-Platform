'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Sidebar from '@/components/layout/Sidebar'
import {
  Shield,
  AlertTriangle,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  Activity,
  TrendingUp,
  TrendingDown,
  Search,
  Filter,
  MoreVertical,
  Clock,
  MapPin,
  User,
  CreditCard,
  Zap,
  Lock,
  Unlock,
  RefreshCw,
  Download,
  Settings,
  Globe,
  Smartphone,
  Monitor,
  Wifi,
  Database,
  Server,
  AlertCircle,
  Info,
  Bell,
  Phone,
  Mail,
  Calendar,
  Hash,
  Target,
  Crosshair,
  Radio,
  Radar,
  Fingerprint,
  Key,
  UserX,
  Flag,
  Archive,
  FileText,
  BarChart3,
  PieChart,
  LineChart
} from 'lucide-react'

interface SecurityAlert {
  id: string
  type: 'fraud' | 'security' | 'system' | 'compliance' | 'network' | 'data'
  severity: 'critical' | 'high' | 'medium' | 'low'
  title: string
  description: string
  timestamp: string
  status: 'active' | 'investigating' | 'resolved' | 'dismissed' | 'escalated'
  location?: string
  userId?: string
  ipAddress?: string
  riskScore?: number
  affectedSystems?: string[]
  estimatedImpact?: string
  mitigationSteps?: string[]
  assignedTo?: string
  category?: string
  source?: string
}

interface ThreatIntelligence {
  id: string
  threatType: string
  confidence: number
  source: string
  firstSeen: string
  lastSeen: string
  indicators: string[]
  riskLevel: 'critical' | 'high' | 'medium' | 'low'
}

interface SecurityMetric {
  title: string
  value: string | number
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: any
  color: string
  subtitle?: string
}

interface ComplianceItem {
  framework: string
  status: 'compliant' | 'partial' | 'non-compliant'
  score: number
  lastAudit: string
  nextAudit: string
}

export default function SecurityPage() {
  const [selectedTab, setSelectedTab] = useState('overview')
  const [filterSeverity, setFilterSeverity] = useState('all')
  const [filterType, setFilterType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [timeRange, setTimeRange] = useState('24h')

  const securityMetrics: SecurityMetric[] = [
    {
      title: 'Threats Blocked',
      value: '12,847',
      change: '+23%',
      trend: 'up',
      icon: Shield,
      color: 'text-green-600',
      subtitle: 'Last 24 hours'
    },
    {
      title: 'Active Incidents',
      value: '8',
      change: '+3',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-red-600',
      subtitle: 'Requiring attention'
    },
    {
      title: 'Risk Score',
      value: '2.3/10',
      change: '-0.8',
      trend: 'down',
      icon: Target,
      color: 'text-green-600',
      subtitle: 'Platform average'
    },
    {
      title: 'SOC Response Time',
      value: '4.2m',
      change: '-1.1m',
      trend: 'down',
      icon: Clock,
      color: 'text-blue-600',
      subtitle: 'Mean time to response'
    },
    {
      title: 'Failed Logins',
      value: '1,247',
      change: '+156%',
      trend: 'up',
      icon: Lock,
      color: 'text-orange-600',
      subtitle: 'Potential brute force'
    },
    {
      title: 'Compliance Score',
      value: '98.7%',
      change: '+0.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      subtitle: 'Regulatory compliance'
    }
  ]

  const securityAlerts: SecurityAlert[] = [
    {
      id: 'INC-2024-001247',
      type: 'fraud',
      severity: 'critical',
      title: 'Coordinated Bot Network Attack',
      description: 'Sophisticated bot network attempting to bypass CAPTCHA and purchase high-demand tickets across multiple events simultaneously',
      timestamp: '2 minutes ago',
      status: 'active',
      location: 'Miami, FL → New York, NY',
      riskScore: 9.4,
      ipAddress: '192.168.1.*** (+47 IPs)',
      affectedSystems: ['Payment Gateway', 'Ticket Engine', 'User Authentication'],
      estimatedImpact: 'High - Potential revenue loss $50K+',
      mitigationSteps: ['IP blocking activated', 'Enhanced CAPTCHA deployed', 'Rate limiting increased'],
      assignedTo: 'SOC Team Alpha',
      category: 'Automated Attack',
      source: 'ML Fraud Detection'
    },
    {
      id: 'INC-2024-001246',
      type: 'security',
      severity: 'high',
      title: 'Privileged Account Compromise Attempt',
      description: 'Multiple failed authentication attempts detected on admin accounts from geographically distributed IPs with credential stuffing patterns',
      timestamp: '8 minutes ago',
      status: 'investigating',
      location: 'Global (15 countries)',
      userId: 'admin@tickettoken.io',
      riskScore: 8.7,
      ipAddress: '203.0.113.*** (+23 IPs)',
      affectedSystems: ['Admin Portal', 'User Management', 'Financial Controls'],
      estimatedImpact: 'Critical - Full platform compromise possible',
      mitigationSteps: ['Account temporarily locked', 'MFA enforcement enabled', 'IP geofencing activated'],
      assignedTo: 'Security Team Lead',
      category: 'Credential Attack',
      source: 'SIEM Alert'
    },
    {
      id: 'INC-2024-001245',
      type: 'fraud',
      severity: 'high',
      title: 'Card Testing Operation Detected',
      description: 'Large-scale card testing operation identified using stolen payment card data to validate cards through small transactions',
      timestamp: '15 minutes ago',
      status: 'active',
      location: 'Chicago, IL',
      riskScore: 8.1,
      ipAddress: '198.51.100.***',
      affectedSystems: ['Payment Processor', 'Transaction Engine'],
      estimatedImpact: 'Medium - Chargeback risk $25K',
      mitigationSteps: ['Velocity controls enhanced', 'BIN analysis deployed', 'Merchant notified'],
      assignedTo: 'Fraud Team Beta',
      category: 'Payment Fraud',
      source: 'Payment Analytics'
    },
    {
      id: 'INC-2024-001244',
      type: 'system',
      severity: 'medium',
      title: 'API Rate Limit Violation',
      description: 'Third-party integration partner exceeding API rate limits with suspicious usage patterns suggesting potential data harvesting',
      timestamp: '32 minutes ago',
      status: 'investigating',
      riskScore: 6.5,
      affectedSystems: ['API Gateway', 'User Data'],
      estimatedImpact: 'Low - Performance degradation',
      mitigationSteps: ['Rate limits enforced', 'Partner contacted', 'Usage monitoring increased'],
      assignedTo: 'Infrastructure Team',
      category: 'API Abuse',
      source: 'API Monitoring'
    },
    {
      id: 'INC-2024-001243',
      type: 'compliance',
      severity: 'medium',
      title: 'GDPR Data Request Anomaly',
      description: 'Unusually high volume of data portability requests from EU region with similar request patterns suggesting coordinated effort',
      timestamp: '1 hour ago',
      status: 'escalated',
      location: 'European Union',
      riskScore: 7.2,
      affectedSystems: ['User Data', 'Privacy Controls'],
      estimatedImpact: 'Medium - Regulatory scrutiny risk',
      mitigationSteps: ['Requests under review', 'Legal team notified', 'Pattern analysis ongoing'],
      assignedTo: 'Compliance Officer',
      category: 'Privacy Violation',
      source: 'Privacy Portal'
    },
    {
      id: 'INC-2024-001242',
      type: 'network',
      severity: 'low',
      title: 'DDoS Mitigation Activated',
      description: 'Distributed denial of service attack detected and automatically mitigated by CDN infrastructure',
      timestamp: '2 hours ago',
      status: 'resolved',
      location: 'Global',
      riskScore: 4.1,
      affectedSystems: ['CDN', 'Load Balancers'],
      estimatedImpact: 'Minimal - No service disruption',
      mitigationSteps: ['CDN filtering active', 'Traffic rerouted', 'Attack signatures updated'],
      assignedTo: 'Network Operations',
      category: 'Network Attack',
      source: 'CDN Monitoring'
    }
  ]

  const threatIntelligence: ThreatIntelligence[] = [
    {
      id: 'TI-001',
      threatType: 'Ticketing Bot Networks',
      confidence: 95,
      source: 'Internal ML + External Feeds',
      firstSeen: '2024-06-15',
      lastSeen: '2 minutes ago',
      indicators: ['192.168.1.0/24', 'User-Agent: TicketBot-Pro', 'Selenium WebDriver patterns'],
      riskLevel: 'critical'
    },
    {
      id: 'TI-002',
      threatType: 'Credential Stuffing Campaign',
      confidence: 87,
      source: 'Dark Web Monitoring',
      firstSeen: '2024-06-20',
      lastSeen: '8 minutes ago',
      indicators: ['Leaked database: events_platform_2024.txt', 'Common passwords list'],
      riskLevel: 'high'
    },
    {
      id: 'TI-003',
      threatType: 'Payment Card Testing',
      confidence: 92,
      source: 'Financial Intelligence',
      firstSeen: '2024-06-22',
      lastSeen: '15 minutes ago',
      indicators: ['BIN ranges: 4532**, 5555**', 'CVV testing patterns'],
      riskLevel: 'high'
    }
  ]

  const complianceStatus: ComplianceItem[] = [
    {
      framework: 'PCI DSS',
      status: 'compliant',
      score: 98.7,
      lastAudit: '2024-05-15',
      nextAudit: '2024-11-15'
    },
    {
      framework: 'SOC 2 Type II',
      status: 'compliant',
      score: 96.2,
      lastAudit: '2024-04-10',
      nextAudit: '2024-10-10'
    },
    {
      framework: 'GDPR',
      status: 'compliant',
      score: 94.8,
      lastAudit: '2024-03-20',
      nextAudit: '2024-09-20'
    },
    {
      framework: 'ISO 27001',
      status: 'partial',
      score: 87.3,
      lastAudit: '2024-02-28',
      nextAudit: '2024-08-28'
    }
  ]

  const filteredAlerts = securityAlerts.filter(alert => {
    const matchesSearch = alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity
    const matchesType = filterType === 'all' || alert.type === filterType
    return matchesSearch && matchesSeverity && matchesType
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-700'
      case 'investigating': return 'bg-yellow-100 text-yellow-700'
      case 'resolved': return 'bg-green-100 text-green-700'
      case 'dismissed': return 'bg-gray-100 text-gray-700'
      case 'escalated': return 'bg-purple-100 text-purple-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'fraud': return <CreditCard className="w-4 h-4" />
      case 'security': return <Lock className="w-4 h-4" />
      case 'system': return <Server className="w-4 h-4" />
      case 'compliance': return <CheckCircle className="w-4 h-4" />
      case 'network': return <Wifi className="w-4 h-4" />
      case 'data': return <Database className="w-4 h-4" />
      default: return <Shield className="w-4 h-4" />
    }
  }

  const getThreatLevelColor = (level: string) => {
    switch (level) {
      case 'critical': return 'text-red-600'
      case 'high': return 'text-orange-600'
      case 'medium': return 'text-yellow-600'
      case 'low': return 'text-blue-600'
      default: return 'text-gray-600'
    }
  }

  const getComplianceColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'text-green-600 bg-green-100'
      case 'partial': return 'text-yellow-600 bg-yellow-100'
      case 'non-compliant': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      
      <div className="lg:pl-64">
        {/* Enhanced Header */}
        <div className="px-8 py-6 border-b border-gray-200 bg-gradient-to-r from-red-50 to-orange-50">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Shield className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Security Operations Center</h1>
                  <p className="text-gray-600 mt-1">Real-time threat detection, incident response, and compliance monitoring</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="1h">Last Hour</option>
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
              </select>
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export SOC Report</span>
              </button>
              <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors flex items-center space-x-2">
                <Bell className="w-4 h-4" />
                <span>Alert Center</span>
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <RefreshCw className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <main className="p-8">
          {/* Enhanced Security Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
            {securityMetrics.map((metric, index) => (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${
                    metric.color.includes('green') ? 'bg-green-100' :
                    metric.color.includes('red') ? 'bg-red-100' : 
                    metric.color.includes('blue') ? 'bg-blue-100' :
                    metric.color.includes('orange') ? 'bg-orange-100' : 'bg-gray-100'
                  }`}>
                    <metric.icon className={`w-6 h-6 ${metric.color}`} />
                  </div>
                  <div className="text-right">
                    <div className="flex items-center">
                      {metric.trend === 'up' ? (
                        <TrendingUp className={`w-4 h-4 mr-1 ${
                          metric.title.includes('Threats') || metric.title.includes('Compliance') ? 'text-green-500' : 'text-red-500'
                        }`} />
                      ) : metric.trend === 'down' ? (
                        <TrendingDown className={`w-4 h-4 mr-1 ${
                          metric.title.includes('Response') || metric.title.includes('Risk') ? 'text-green-500' : 'text-red-500'
                        }`} />
                      ) : (
                        <Activity className="w-4 h-4 text-gray-500 mr-1" />
                      )}
                      <span className={`text-sm font-medium ${
                        (metric.trend === 'up' && (metric.title.includes('Threats') || metric.title.includes('Compliance'))) ||
                        (metric.trend === 'down' && (metric.title.includes('Response') || metric.title.includes('Risk'))) 
                          ? 'text-green-600' : 'text-red-600'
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

          {/* Enhanced Tabs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {[
                  { id: 'overview', name: 'SOC Overview', count: null, icon: BarChart3 },
                  { id: 'incidents', name: 'Active Incidents', count: filteredAlerts.filter(a => a.status === 'active').length, icon: AlertTriangle },
                  { id: 'threats', name: 'Threat Intelligence', count: threatIntelligence.length, icon: Radar },
                  { id: 'compliance', name: 'Compliance', count: complianceStatus.length, icon: CheckCircle },
                  { id: 'forensics', name: 'Digital Forensics', count: 12, icon: Fingerprint },
                  { id: 'reports', name: 'Reports & Analytics', count: null, icon: FileText }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      selectedTab === tab.id
                        ? 'border-red-500 text-red-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.name}</span>
                    {tab.count && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {tab.count}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>

            {/* Enhanced Search and Filters */}
            {(selectedTab === 'incidents' || selectedTab === 'threats') && (
              <div className="p-6 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder={selectedTab === 'incidents' ? "Search incidents, IDs, descriptions..." : "Search threat indicators..."}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                  {selectedTab === 'incidents' && (
                    <>
                      <select
                        value={filterSeverity}
                        onChange={(e) => setFilterSeverity(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      >
                        <option value="all">All Severities</option>
                        <option value="critical">Critical</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                      <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      >
                        <option value="all">All Types</option>
                        <option value="fraud">Fraud</option>
                        <option value="security">Security</option>
                        <option value="system">System</option>
                        <option value="compliance">Compliance</option>
                        <option value="network">Network</option>
                      </select>
                    </>
                  )}
                  <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 bg-white">
                    <Filter className="w-4 h-4" />
                    <span>Advanced Filters</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                    <Bell className="w-4 h-4" />
                    <span>Create Alert</span>
                  </button>
                </div>
              </div>
            )}

            {/* Enhanced Content */}
            <div className="p-6">
              {selectedTab === 'overview' && (
                <div className="space-y-8">
                  {/* Real-time Security Dashboard */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Live Threat Map */}
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 border">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                          <Globe className="w-5 h-5 mr-2 text-red-600" />
                          Live Threat Detection
                        </h3>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-xs text-gray-600">Real-time</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
                          <div className="flex items-center space-x-3">
                            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">Bot Networks</p>
                              <p className="text-xs text-gray-600">Coordinated attacks detected</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-red-600">247</p>
                            <p className="text-xs text-gray-500">blocked today</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
                          <div className="flex items-center space-x-3">
                            <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">Fraud Attempts</p>
                              <p className="text-xs text-gray-600">Card testing & account takeover</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-yellow-600">89</p>
                            <p className="text-xs text-gray-500">flagged</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
                          <div className="flex items-center space-x-3">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">Clean Traffic</p>
                              <p className="text-xs text-gray-600">Legitimate user activity</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-green-600">23.8K</p>
                            <p className="text-xs text-gray-500">transactions</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Security Operations Status */}
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 border">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                          <Activity className="w-5 h-5 mr-2 text-blue-600" />
                          SOC Operations
                        </h3>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Operational
                        </span>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Analysts On Duty</span>
                          <span className="text-sm font-medium text-gray-900">8/8 (100%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Mean Response Time</span>
                          <span className="text-sm font-medium text-green-600">4.2 minutes</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Escalations Today</span>
                          <span className="text-sm font-medium text-orange-600">3 incidents</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">SLA Compliance</span>
                          <span className="text-sm font-medium text-green-600">98.7%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">False Positive Rate</span>
                          <span className="text-sm font-medium text-blue-600">2.1%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Threat Intelligence Summary */}
                  <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg p-6 border">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                        <Radar className="w-5 h-5 mr-2 text-purple-600" />
                        Active Threat Intelligence
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-600">Last updated:</span>
                        <span className="text-xs font-medium text-purple-600">2 minutes ago</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {threatIntelligence.slice(0, 3).map((threat) => (
                        <div key={threat.id} className="bg-white p-4 rounded-lg border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-900">{threat.threatType}</span>
                            <span className={`text-xs font-medium ${getThreatLevelColor(threat.riskLevel)}`}>
                              {threat.riskLevel.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">Confidence: {threat.confidence}%</p>
                          <p className="text-xs text-gray-500">Last seen: {threat.lastSeen}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedTab === 'incidents' && (
                <div className="space-y-4">
                  {filteredAlerts.map((alert, index) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border border-gray-200 rounded-lg hover:shadow-md transition-shadow bg-white"
                    >
                      <div className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4 flex-1">
                            <div className={`p-3 rounded-lg ${getSeverityColor(alert.severity).replace('text-', 'bg-').replace('800', '100')}`}>
                              {getTypeIcon(alert.type)}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-3">
                                <h4 className="text-lg font-semibold text-gray-900">{alert.title}</h4>
                                <span className="text-sm text-gray-500 font-mono">{alert.id}</span>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSeverityColor(alert.severity)}`}>
                                  {alert.severity.toUpperCase()}
                                </span>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(alert.status)}`}>
                                  {alert.status.replace('_', ' ').toUpperCase()}
                                </span>
                              </div>
                              <p className="text-gray-700 mb-4 leading-relaxed">{alert.description}</p>
                              
                              {/* Enhanced Alert Details */}
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                                <div className="space-y-2">
                                  <h5 className="text-sm font-medium text-gray-900">Incident Details</h5>
                                  <div className="space-y-1 text-xs">
                                    <div className="flex items-center space-x-2">
                                      <Clock className="w-3 h-3 text-gray-400" />
                                      <span className="text-gray-600">Detected: {alert.timestamp}</span>
                                    </div>
                                    {alert.location && (
                                      <div className="flex items-center space-x-2">
                                        <MapPin className="w-3 h-3 text-gray-400" />
                                        <span className="text-gray-600">{alert.location}</span>
                                      </div>
                                    )}
                                    {alert.riskScore && (
                                      <div className="flex items-center space-x-2">
                                        <Target className="w-3 h-3 text-gray-400" />
                                        <span className="text-gray-600">Risk Score: {alert.riskScore}/10</span>
                                      </div>
                                    )}
                                    {alert.assignedTo && (
                                      <div className="flex items-center space-x-2">
                                        <User className="w-3 h-3 text-gray-400" />
                                        <span className="text-gray-600">Assigned: {alert.assignedTo}</span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                                
                                {alert.affectedSystems && (
                                  <div className="space-y-2">
                                    <h5 className="text-sm font-medium text-gray-900">Affected Systems</h5>
                                    <div className="space-y-1">
                                      {alert.affectedSystems.map((system, idx) => (
                                        <div key={idx} className="flex items-center space-x-2">
                                          <Server className="w-3 h-3 text-gray-400" />
                                          <span className="text-xs text-gray-600">{system}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                                
                                {alert.mitigationSteps && (
                                  <div className="space-y-2">
                                    <h5 className="text-sm font-medium text-gray-900">Mitigation Steps</h5>
                                    <div className="space-y-1">
                                      {alert.mitigationSteps.map((step, idx) => (
                                        <div key={idx} className="flex items-center space-x-2">
                                          <CheckCircle className="w-3 h-3 text-green-500" />
                                          <span className="text-xs text-gray-600">{step}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                              
                              {alert.estimatedImpact && (
                                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg mb-4">
                                  <div className="flex items-center space-x-2">
                                    <AlertCircle className="w-4 h-4 text-orange-600" />
                                    <span className="text-sm font-medium text-orange-800">Estimated Impact</span>
                                  </div>
                                  <p className="text-sm text-orange-700 mt-1">{alert.estimatedImpact}</p>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                              <Eye className="w-5 h-5" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                              <CheckCircle className="w-5 h-5" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                              <Ban className="w-5 h-5" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                              <MoreVertical className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {selectedTab === 'threats' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {threatIntelligence.map((threat) => (
                      <div key={threat.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-lg font-semibold text-gray-900">{threat.threatType}</h4>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            threat.riskLevel === 'critical' ? 'bg-red-100 text-red-800' :
                            threat.riskLevel === 'high' ? 'bg-orange-100 text-orange-800' :
                            threat.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {threat.riskLevel.toUpperCase()}
                          </span>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Confidence Level</span>
                            <span className="text-sm font-medium text-gray-900">{threat.confidence}%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Intelligence Source</span>
                            <span className="text-sm font-medium text-gray-900">{threat.source}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">First Detected</span>
                            <span className="text-sm font-medium text-gray-900">{threat.firstSeen}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Last Activity</span>
                            <span className="text-sm font-medium text-red-600">{threat.lastSeen}</span>
                          </div>
                          <div className="mt-4">
                            <h5 className="text-sm font-medium text-gray-900 mb-2">Threat Indicators</h5>
                            <div className="space-y-1">
                              {threat.indicators.map((indicator, idx) => (
                                <div key={idx} className="text-xs font-mono text-gray-600 bg-gray-50 p-2 rounded">
                                  {indicator}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedTab === 'compliance' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {complianceStatus.map((item) => (
                      <div key={item.framework} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-lg font-semibold text-gray-900">{item.framework}</h4>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getComplianceColor(item.status)}`}>
                            {item.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Compliance Score</span>
                            <span className="text-lg font-bold text-gray-900">{item.score}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                item.score >= 95 ? 'bg-green-500' :
                                item.score >= 85 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${item.score}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>Last Audit: {item.lastAudit}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>Next Audit: {item.nextAudit}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedTab === 'forensics' && (
                <div className="text-center py-12">
                  <Fingerprint className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Digital Forensics Laboratory</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Advanced digital forensics capabilities for incident investigation, evidence collection, and threat attribution.
                  </p>
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    <div className="p-6 bg-gray-50 rounded-lg">
                      <Database className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                      <h4 className="font-medium text-gray-900">Evidence Collection</h4>
                      <p className="text-sm text-gray-600 mt-2">Automated forensic data preservation</p>
                    </div>
                    <div className="p-6 bg-gray-50 rounded-lg">
                      <Search className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                      <h4 className="font-medium text-gray-900">Malware Analysis</h4>
                      <p className="text-sm text-gray-600 mt-2">Sandbox environment for threat analysis</p>
                    </div>
                    <div className="p-6 bg-gray-50 rounded-lg">
                      <LineChart className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                      <h4 className="font-medium text-gray-900">Timeline Analysis</h4>
                      <p className="text-sm text-gray-600 mt-2">Event correlation and reconstruction</p>
                    </div>
                  </div>
                </div>
              )}

              {selectedTab === 'reports' && (
                <div className="text-center py-12">
                  <FileText className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Security Reports & Analytics</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Comprehensive security reporting, executive dashboards, and regulatory compliance documentation.
                  </p>
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    <div className="p-6 bg-gray-50 rounded-lg">
                      <BarChart3 className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                      <h4 className="font-medium text-gray-900">Executive Summary</h4>
                      <p className="text-sm text-gray-600 mt-2">High-level security posture</p>
                    </div>
                    <div className="p-6 bg-gray-50 rounded-lg">
                      <PieChart className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                      <h4 className="font-medium text-gray-900">Threat Landscape</h4>
                      <p className="text-sm text-gray-600 mt-2">Attack vector analysis</p>
                    </div>
                    <div className="p-6 bg-gray-50 rounded-lg">
                      <CheckCircle className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                      <h4 className="font-medium text-gray-900">Compliance Reports</h4>
                      <p className="text-sm text-gray-600 mt-2">Regulatory documentation</p>
                    </div>
                    <div className="p-6 bg-gray-50 rounded-lg">
                      <TrendingUp className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                      <h4 className="font-medium text-gray-900">Risk Metrics</h4>
                      <p className="text-sm text-gray-600 mt-2">Security KPI tracking</p>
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

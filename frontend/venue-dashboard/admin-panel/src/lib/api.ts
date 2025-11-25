interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
  timestamp?: string
}

interface ApiConfig {
  baseURL: string
  timeout: number
}

class ApiClient {
  private config: ApiConfig

  constructor(config: ApiConfig) {
    this.config = config
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'X-Platform': 'TicketToken-Admin',
    }

    const token = localStorage.getItem('tickettoken_admin_token')
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    return headers
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.config.baseURL}${endpoint}`
      const controller = new AbortController()
      
      // Set timeout
      const timeoutId = setTimeout(() => controller.abort(), this.config.timeout)
      
      const response = await fetch(url, {
        ...options,
        headers: {
          ...this.getHeaders(),
          ...options.headers,
        },
        signal: controller.signal,
      })

      clearTimeout(timeoutId)
      
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || `HTTP ${response.status}: ${response.statusText}`)
      }

      return {
        success: true,
        data,
        timestamp: new Date().toISOString()
      }
    } catch (error) {
      console.error('API Request failed:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        timestamp: new Date().toISOString()
      }
    }
  }

  // HTTP Methods
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' })
  }

  async post<T>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    })
  }

  async put<T>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    })
  }

  async patch<T>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    })
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' })
  }
}

// Create API client instance
export const api = new ApiClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  timeout: 15000, // 15 seconds
})

// API endpoints organized by feature
export const endpoints = {
  auth: {
    login: '/auth/admin/login',
    logout: '/auth/admin/logout',
    me: '/auth/admin/me',
    refresh: '/auth/admin/refresh',
  },
  dashboard: {
    metrics: '/admin/dashboard/metrics',
    alerts: '/admin/dashboard/alerts',
    activity: '/admin/dashboard/activity',
    status: '/admin/dashboard/system-status',
  },
  users: {
    list: '/admin/users',
    create: '/admin/users',
    get: (id: string) => `/admin/users/${id}`,
    update: (id: string) => `/admin/users/${id}`,
    delete: (id: string) => `/admin/users/${id}`,
    suspend: (id: string) => `/admin/users/${id}/suspend`,
    activate: (id: string) => `/admin/users/${id}/activate`,
  },
  venues: {
    list: '/admin/venues',
    create: '/admin/venues',
    get: (id: string) => `/admin/venues/${id}`,
    update: (id: string) => `/admin/venues/${id}`,
    delete: (id: string) => `/admin/venues/${id}`,
    approve: (id: string) => `/admin/venues/${id}/approve`,
    suspend: (id: string) => `/admin/venues/${id}/suspend`,
  },
  events: {
    list: '/admin/events',
    get: (id: string) => `/admin/events/${id}`,
    update: (id: string) => `/admin/events/${id}`,
    cancel: (id: string) => `/admin/events/${id}/cancel`,
    approve: (id: string) => `/admin/events/${id}/approve`,
  },
  analytics: {
    overview: '/admin/analytics/overview',
    revenue: '/admin/analytics/revenue',
    users: '/admin/analytics/users',
    venues: '/admin/analytics/venues',
    performance: '/admin/analytics/performance',
    export: '/admin/analytics/export',
  },
  financial: {
    transactions: '/admin/financial/transactions',
    revenue: '/admin/financial/revenue',
    payouts: '/admin/financial/payouts',
    refunds: '/admin/financial/refunds',
    reports: '/admin/financial/reports',
  },
  security: {
    events: '/admin/security/events',
    threats: '/admin/security/threats',
    compliance: '/admin/security/compliance',
    audit: '/admin/security/audit',
  },
  support: {
    tickets: '/admin/support/tickets',
    create: '/admin/support/tickets',
    get: (id: string) => `/admin/support/tickets/${id}`,
    update: (id: string) => `/admin/support/tickets/${id}`,
    assign: (id: string) => `/admin/support/tickets/${id}/assign`,
    close: (id: string) => `/admin/support/tickets/${id}/close`,
  },
  system: {
    health: '/admin/system/health',
    metrics: '/admin/system/metrics',
    logs: '/admin/system/logs',
    settings: '/admin/system/settings',
  }
}

export default api

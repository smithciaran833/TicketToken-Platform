import { api, endpoints } from './api'

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthUser {
  id: string
  email: string
  name: string
  role: string
  permissions: string[]
  lastLogin?: string
  status: string
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthUser> {
    const response = await api.post(endpoints.auth.login, credentials)
    
    if (!response.success) {
      throw new Error(response.error || 'Authentication failed')
    }

    // Store token if provided
    if (response.data?.token) {
      localStorage.setItem('tickettoken_admin_token', response.data.token)
    }

    return response.data.user
  },

  async logout(): Promise<void> {
    try {
      await api.post(endpoints.auth.logout)
    } catch (error) {
      console.warn('Logout API call failed:', error)
    } finally {
      localStorage.removeItem('tickettoken_admin_token')
    }
  },

  async getCurrentUser(): Promise<AuthUser | null> {
    const response = await api.get(endpoints.auth.me)
    
    if (!response.success) {
      return null
    }

    return response.data
  },

  async refreshToken(): Promise<boolean> {
    const response = await api.post(endpoints.auth.refresh)
    
    if (!response.success) {
      return false
    }

    if (response.data?.token) {
      localStorage.setItem('tickettoken_admin_token', response.data.token)
      return true
    }

    return false
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('tickettoken_admin_token')
  },

  getToken(): string | null {
    return localStorage.getItem('tickettoken_admin_token')
  },

  setToken(token: string): void {
    localStorage.setItem('tickettoken_admin_token', token)
  },

  removeToken(): void {
    localStorage.removeItem('tickettoken_admin_token')
  },

  hasPermission(permission: string, userPermissions: string[]): boolean {
    if (userPermissions.includes('*')) return true
    return userPermissions.includes(permission)
  }
}

export default authService

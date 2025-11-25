'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'manager' | 'support'
  permissions: string[]
  avatar?: string
  lastLogin?: string
  status: 'active' | 'inactive'
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  checkPermission: (permission: string) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('tickettoken_admin_token')
      if (token) {
        // Mock user for development - replace with actual API call
        setUser({
          id: 'admin-001',
          email: 'admin@tickettoken.io',
          name: 'Platform Administrator',
          role: 'admin',
          permissions: ['*'], // All permissions
          lastLogin: new Date().toISOString(),
          status: 'active'
        })
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      localStorage.removeItem('tickettoken_admin_token')
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Mock authentication - replace with actual API
      if (email === 'admin@tickettoken.io' && password === 'admin2024') {
        const mockUser: User = {
          id: 'admin-001',
          email,
          name: 'Platform Administrator',
          role: 'admin',
          permissions: ['*'],
          lastLogin: new Date().toISOString(),
          status: 'active'
        }
        
        setUser(mockUser)
        localStorage.setItem('tickettoken_admin_token', 'mock_jwt_token_here')
      } else {
        throw new Error('Invalid credentials')
      }
    } catch (error) {
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('tickettoken_admin_token')
  }

  const checkPermission = (permission: string): boolean => {
    if (!user) return false
    if (user.permissions.includes('*')) return true
    return user.permissions.includes(permission)
  }

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    checkPermission,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

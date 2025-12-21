import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  walletAddress?: string;
  role?: 'user' | 'admin';
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  connectWallet: (address: string) => void;
  refreshUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
            credentials: 'include', // Include cookies
          });

          if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Login failed');
          }

          const { user } = await response.json();
          set({ user, isLoading: false });

          // Redirect to dashboard or previous page
          if (typeof window !== 'undefined') {
            const returnUrl = new URLSearchParams(window.location.search).get('returnUrl');
            window.location.href = returnUrl || '/';
          }
        } catch (error) {
          console.error('Login error:', error);
          set({ isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        try {
          await fetch('/api/auth/logout', { 
            method: 'POST',
            credentials: 'include'
          });
        } catch (error) {
          console.error('Logout error:', error);
        }
        
        set({ user: null });
        
        // Clear all client storage
        if (typeof window !== 'undefined') {
          localStorage.clear();
          sessionStorage.clear();
          window.location.href = '/';
        }
      },

      connectWallet: (address: string) => {
        set((state) => ({
          user: state.user ? { ...state.user, walletAddress: address } : null,
        }));
      },

      refreshUser: async () => {
        try {
          const response = await fetch('/api/auth/me', {
            credentials: 'include'
          });
          
          if (response.ok) {
            const { user } = await response.json();
            set({ user });
          } else {
            set({ user: null });
          }
        } catch (error) {
          console.error('Failed to refresh user:', error);
          set({ user: null });
        }
      },
    }),
    {
      name: 'auth-storage-v2',
      partialize: (state) => ({ 
        user: state.user 
      }), // Only persist user data, not sensitive info
    }
  )
);

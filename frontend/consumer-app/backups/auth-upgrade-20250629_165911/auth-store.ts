import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  walletAddress?: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  connectWallet: (address: string) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  login: async (email: string, password: string) => {
    set({ isLoading: true });
    // TODO: Implement actual login
    console.log('Login:', email, password);
    set({ isLoading: false });
  },
  logout: () => {
    set({ user: null });
  },
  connectWallet: (address: string) => {
    set((state) => ({
      user: state.user ? { ...state.user, walletAddress: address } : null,
    }));
  },
}));

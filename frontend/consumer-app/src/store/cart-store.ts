import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';

export interface CartItem {
  tierId: string;
  tierName: string;
  price: number;
  quantity: number;
  color: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventVenue: string;
  eventLocation: string;
  eventImage: string;
  maxQuantity: number;
  addedAt: number;
  holdExpiry?: number;
}

interface CartState {
  items: CartItem[];
  lastActivity: number;
  sessionId: string;
  
  addToCart: (item: Omit<CartItem, 'quantity' | 'addedAt'>, quantity: number) => void;
  updateQuantity: (tierId: string, eventId: string, quantity: number) => void;
  removeFromCart: (tierId: string, eventId: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  getEventCart: (eventId: string) => CartItem[];
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      lastActivity: Date.now(),
      sessionId: globalThis.crypto?.randomUUID?.() || `session-${Date.now()}`,

      addToCart: (item, quantity) => {
        if (quantity <= 0) return;

        set((state) => {
          const existingIndex = state.items.findIndex(
            (i) => i.tierId === item.tierId && i.eventId === item.eventId
          );

          if (existingIndex >= 0) {
            const newItems = [...state.items];
            newItems[existingIndex] = {
              ...newItems[existingIndex],
              quantity: Math.min(quantity, item.maxQuantity),
              addedAt: Date.now()
            };
            return { 
              items: newItems,
              lastActivity: Date.now() 
            };
          } else {
            return {
              items: [...state.items, { 
                ...item, 
                quantity: Math.min(quantity, item.maxQuantity),
                holdExpiry: Date.now() + (15 * 60 * 1000),
                addedAt: Date.now()
              }],
              lastActivity: Date.now()
            };
          }
        });
      },

      updateQuantity: (tierId, eventId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(tierId, eventId);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.tierId === tierId && item.eventId === eventId
              ? { ...item, quantity: Math.min(quantity, item.maxQuantity) }
              : item
          ),
          lastActivity: Date.now()
        }));
      },

      removeFromCart: (tierId, eventId) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.tierId === tierId && item.eventId === eventId)
          ),
          lastActivity: Date.now()
        }));
      },

      clearCart: () => {
        set({ items: [], lastActivity: Date.now() });
      },

      getCartTotal: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },

      getCartItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getEventCart: (eventId) => {
        return get().items.filter(item => item.eventId === eventId);
      },
    }),
    {
      name: 'tickettoken-cart-v3',
    }
  )
);

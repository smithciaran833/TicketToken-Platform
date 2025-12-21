import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface TicketTier {
  id: string;
  name: string;
  price: number;
  description: string;
  perks: string[];
  available: number;
  total: number;
  color: string;
}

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
}

interface CartState {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity: number) => void;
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
      
      addToCart: (item, quantity) => {
        if (quantity <= 0) return;
        
        set((state) => {
          const existingIndex = state.items.findIndex(
            (i) => i.tierId === item.tierId && i.eventId === item.eventId
          );
          
          if (existingIndex >= 0) {
            const newItems = [...state.items];
            newItems[existingIndex].quantity = quantity;
            return { items: newItems };
          } else {
            return {
              items: [...state.items, { ...item, quantity }]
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
              ? { ...item, quantity }
              : item
          )
        }));
      },
      
      removeFromCart: (tierId, eventId) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.tierId === tierId && item.eventId === eventId)
          )
        }));
      },
      
      clearCart: () => set({ items: [] }),
      
      getCartTotal: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
      
      getCartItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getEventCart: (eventId) => {
        return get().items.filter(item => item.eventId === eventId);
      }
    }),
    {
      name: 'tickettoken-cart',
    }
  )
);

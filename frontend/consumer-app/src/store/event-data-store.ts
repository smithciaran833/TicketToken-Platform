import { create } from 'zustand';
import { TicketTier } from '@/types';

interface EventDataState {
  selectedEventId: string | null;
  ticketTiers: TicketTier[];
  setSelectedEvent: (eventId: string) => void;
  getTicketTiers: (eventId: string) => TicketTier[];
}

// Generate ticket tiers for any event
const generateTicketTiers = (eventId: string): TicketTier[] => {
  const basePrice = eventId === '1' ? 150 : eventId === '3' ? 200 : eventId === '5' ? 300 : 75;
  
  return [
    {
      id: `${eventId}-ga`,
      name: 'General Admission',
      price: basePrice,
      description: 'Standard entry to the event',
      perks: ['Event access', 'Dance floor access', 'Standard restrooms'],
      available: 500,
      total: 1000,
      color: '#10b981',
    },
    {
      id: `${eventId}-vip`,
      name: 'VIP Experience',
      price: Math.round(basePrice * 2.5),
      description: 'Premium experience with exclusive perks',
      perks: ['VIP entrance', 'Premium bar access', 'VIP restrooms', 'Meet & greet opportunity', 'Exclusive merchandise'],
      available: 50,
      total: 100,
      color: '#f59e0b',
    },
    {
      id: `${eventId}-ultra`,
      name: 'Ultra VIP',
      price: Math.round(basePrice * 4),
      description: 'Ultimate luxury experience',
      perks: ['Private entrance', 'Backstage access', 'Artist meet & greet', 'Premium open bar', 'Dedicated concierge', 'Exclusive viewing area', 'Signed merchandise'],
      available: 5,
      total: 20,
      color: '#8b5cf6',
    },
  ];
};

export const useEventDataStore = create<EventDataState>((set, get) => ({
  selectedEventId: null,
  ticketTiers: [],

  setSelectedEvent: (eventId: string) => {
    const tiers = generateTicketTiers(eventId);
    set({ selectedEventId: eventId, ticketTiers: tiers });
  },

  getTicketTiers: (eventId: string) => {
    const { selectedEventId, ticketTiers } = get();
    
    if (selectedEventId === eventId) {
      return ticketTiers;
    }
    
    return generateTicketTiers(eventId);
  },
}));

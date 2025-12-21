import { create } from 'zustand';

interface Event {
  id: string;
  title: string;
  artist: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  price: number;
  image: string;
  category: string;
  capacity: number;
  sold: number;
  tier: string;
}

interface EventsState {
  events: Event[];
  featured: Event[];
  filters: {
    location: string;
    category: string;
    dateRange: [Date | null, Date | null];
    priceRange: [number, number];
  };
  isLoading: boolean;
  fetchEvents: () => Promise<void>;
  setFilters: (filters: Partial<EventsState['filters']>) => void;
}

// Real event data that makes sense
const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Ultra Music Festival',
    artist: 'Tiësto, Calvin Harris, David Guetta',
    venue: 'Bayfront Park',
    location: 'Miami, FL',
    date: '2025-03-28',
    time: '7:00 PM',
    price: 150,
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop',
    category: 'Electronic',
    capacity: 50000,
    sold: 35000,
    tier: 'Festival Pass',
  },
  {
    id: '2',
    title: 'Drake World Tour',
    artist: 'Drake',
    venue: 'FTX Arena',
    location: 'Miami, FL',
    date: '2025-07-15',
    time: '8:00 PM',
    price: 75,
    image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=225&fit=crop',
    category: 'Hip-Hop',
    capacity: 20000,
    sold: 18500,
    tier: 'General Admission',
  },
  {
    id: '3',
    title: 'Miami Music Week',
    artist: 'Armin van Buuren, Above & Beyond',
    venue: 'Virginia Key Beach',
    location: 'Miami, FL',
    date: '2025-04-12',
    time: '6:00 PM',
    price: 200,
    image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400&h=225&fit=crop',
    category: 'Electronic',
    capacity: 75000,
    sold: 45000,
    tier: 'VIP Access',
  },
  {
    id: '4',
    title: 'Bad Bunny Concert',
    artist: 'Bad Bunny',
    venue: 'Hard Rock Stadium',
    location: 'Miami Gardens, FL',
    date: '2025-06-20',
    time: '8:30 PM',
    price: 120,
    image: 'https://images.unsplash.com/photo-1501612780327-45045538702b?w=400&h=225&fit=crop',
    category: 'Latin',
    capacity: 30000,
    sold: 28500,
    tier: 'General Admission',
  },
  {
    id: '5',
    title: 'Rolling Loud Miami',
    artist: 'Travis Scott, Future, 21 Savage',
    venue: 'Hard Rock Stadium',
    location: 'Miami Gardens, FL',
    date: '2025-05-10',
    time: '2:00 PM',
    price: 300,
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=225&fit=crop',
    category: 'Hip-Hop',
    capacity: 45000,
    sold: 42000,
    tier: '3-Day Pass',
  },
  {
    id: '6',
    title: 'Coachella Miami',
    artist: 'The Weeknd, Doja Cat, Harry Styles',
    venue: 'Homestead Miami Speedway',
    location: 'Homestead, FL',
    date: '2025-04-25',
    time: '3:00 PM',
    price: 450,
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=225&fit=crop',
    category: 'Pop',
    capacity: 80000,
    sold: 72000,
    tier: 'Weekend Pass',
  },
];

export const useEventsStore = create<EventsState>((set) => ({
  events: MOCK_EVENTS,
  featured: MOCK_EVENTS.slice(0, 3),
  filters: {
    location: '',
    category: '',
    dateRange: [null, null],
    priceRange: [0, 500],
  },
  isLoading: false,
  fetchEvents: async () => {
    set({ isLoading: true });
    // Simulate API call
    setTimeout(() => {
      set({ isLoading: false });
    }, 1000);
  },
  setFilters: (newFilters) => {
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    }));
  },
}));

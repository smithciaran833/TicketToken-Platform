export interface Event {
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

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  walletAddress?: string;
}

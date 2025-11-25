// Complete service interfaces matching actual code usage

export interface EventFilters {
  category?: string;
  dateFrom?: Date;
  dateTo?: Date;
  priceMin?: number;
  priceMax?: number;
  location?: string;
  status?: 'active' | 'cancelled' | 'completed';
  startDate?: string;
}

export interface EventUpdateData {
  title?: string;
  description?: string;
  price?: number;
  capacity?: number;
  date?: Date;
  location?: string;
  categoryId?: string;
  startTime?: string;
}

export interface EventModel {
  id: string;
  title: string;
  description?: string;
  price: number;
  capacity: number;
  date: Date;
  venueId: string;
  categoryId: string;
  tiers?: TierModel[];
  eventId?: string;
  generalPrice?: number;
  vipPrice?: number;
  name?: string;
  startTime?: Date;
  endTime?: Date;
  venue?: string;
  maxAttendees?: number;
  ticketPrice?: number;
  organizerId?: string;
  ticketsSold?: number;
  isActive?: boolean;
  createdAt?: Date;
}

export interface TierModel {
  id: string;
  name: string;
  price: number;
  capacity: number;
  description?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface TierUpdateData {
  name?: string;
  price?: number;
  capacity?: number;
  description?: string;
  totalSupply?: number;
}

// UPDATED: CreateEventData to match controller usage
export interface CreateEventData {
  // Required fields
  title: string;
  price: number;
  capacity: number;
  date: Date;
  venueId: string;
  categoryId: string;
  
  // Optional fields used in actual code
  description?: string;
  startTime?: Date;
  endTime?: Date;
  name?: string;
  eventId?: string;
  
  // Additional fields found in controller
  organizerWallet?: string;
  totalTickets?: number;
  generalPrice?: number;
  vipPrice?: number;
  tiers?: string[];
  
  // Additional fields found in service
  venue?: string;
  maxAttendees?: number;
  ticketPrice?: number;
  organizerId?: string;
}

export interface CapacityInfo {
  total: number;
  available: number;
  sold: number;
  reserved?: number;
}

export interface ServiceResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Venue interfaces matching actual database fields
export interface VenueCreateData {
  name: string;
  address: string;
  capacity: number;
  description?: string;
  amenities?: string[];
  contactInfo?: {
    email?: string;
    phone?: string;
  };
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
  venueType?: string;
  ownerWallet?: string;
}

export interface VenueUpdateData {
  name?: string;
  address?: string;
  capacity?: number;
  description?: string;
  amenities?: string[] | string;
  contactInfo?: {
    email?: string;
    phone?: string;
  };
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
  venueType?: string;
  ownerWallet?: string;
  updated_at?: Date;
}

export interface VenueModel {
  id: string;
  name: string;
  address: string;
  capacity: number;
  description?: string;
  amenities?: string[] | string;
  contactInfo?: {
    email?: string;
    phone?: string;
  };
  events?: EventModel[];
  createdAt?: Date;
  updatedAt?: Date;
  city?: string;
  state?: string;
  country?: string;
  postal_code?: string;
  latitude?: number;
  longitude?: number;
  venue_type?: string;
  owner_wallet?: string;
  verified?: boolean;
  metadata?: any;
  created_at?: Date;
  updated_at?: Date;
}

// Schedule service interfaces
export interface ScheduleWhereClause {
  venueId?: string;
  venue_id?: string;
  id?: any;
  startDate?: {
    gte?: Date;
    lte?: Date;
  };
  endDate?: {
    gte?: Date;
    lte?: Date;
  };
  [key: string]: any;
}

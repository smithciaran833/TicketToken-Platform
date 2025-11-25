// Flexible interfaces for compatibility

export interface FlexibleEventData {
  [key: string]: any;
  title?: string;
  description?: string;
  price?: number;
  capacity?: number;
  date?: Date | string;
  startTime?: Date | string;
  endTime?: Date | string;
  venueId?: string;
  categoryId?: string;
}

export interface FlexibleEventFilters {
  [key: string]: any;
  category?: string;
  dateFrom?: Date | string;
  dateTo?: Date | string;
  startDate?: Date | string;
  endDate?: Date | string;
}

export interface FlexibleEventModel {
  [key: string]: any;
  id?: string;
  eventId?: string;
  title?: string;
  name?: string;
  description?: string;
  price?: number;
  generalPrice?: number;
  vipPrice?: number;
  capacity?: number;
  maxAttendees?: number;
  date?: Date;
  startTime?: Date;
  endTime?: Date;
  venue?: string;
  venueId?: string;
  categoryId?: string;
  organizerId?: string;
  ticketsSold?: number;
  isActive?: boolean;
  createdAt?: Date;
  tiers?: any[];
}

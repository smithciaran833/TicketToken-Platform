export interface EventFormData {
  // Step 1: Basic Info
  title: string;
  description: string;
  genre: string;
  subGenre?: string;
  eventType: 'concert' | 'festival' | 'tour_stop' | 'exclusive_show';
  ageRestriction: 'all_ages' | '18+' | '21+';
  language: string;
  eventImage?: File;
  eventImages?: File[];
  
  // Step 2: Date & Venue
  eventDate: string;
  eventTime: string;
  timezone: string;
  duration: number;
  doorsTime: string;
  soundcheckTime?: string;
  venue: Venue;
  isRecurring: boolean;
  recurringDates?: string[];
  
  // Step 3: Ticket Tiers
  ticketTiers: TicketTierForm[];
  
  // Step 4: Pricing Strategy
  pricingStrategy: PricingStrategy;
  
  // Step 5: Marketing
  marketing: MarketingSettings;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  capacity: number;
  layout: 'general_admission' | 'seated' | 'mixed';
  amenities: string[];
  images?: string[];
}

export interface TicketTierForm {
  id?: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  maxPerPerson: number;
  perks: string[];
  color: string;
  presaleAccess: boolean;
  presaleDate?: string;
  salesStart: string;
  salesEnd: string;
  transferable: boolean;
  refundable: boolean;
  resaleRoyalty: number;
}

export interface PricingStrategy {
  strategy: 'fixed' | 'dynamic' | 'auction' | 'dutch_auction';
  basePricing: {
    earlyBird: number;
    regular: number;
    lastMinute: number;
  };
  dynamicRules?: {
    demandMultiplier: number;
    timeDecay: boolean;
    capacityTriggers: {
      at50Percent: number;
      at75Percent: number;
      at90Percent: number;
    };
  };
  priceFloor: number;
  priceCeiling: number;
}

export interface MarketingSettings {
  publicListing: boolean;
  searchable: boolean;
  featuredEvent: boolean;
  socialAutoPost: {
    enabled: boolean;
    platforms: ('twitter' | 'instagram' | 'facebook' | 'tiktok')[];
    customMessage?: string;
  };
  presaleSettings: {
    enabled: boolean;
    fanClubAccess: boolean;
    previousAttendeeAccess: boolean;
    spotifyTopListenerAccess: boolean;
    customCodes: PresaleCode[];
  };
  emailMarketing: {
    announceToFanList: boolean;
    reminderEmails: boolean;
    customEmailTemplate?: string;
  };
}

export interface PresaleCode {
  code: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  maxUses: number;
  validFrom: string;
  validTo: string;
  tierAccess: string[];
}

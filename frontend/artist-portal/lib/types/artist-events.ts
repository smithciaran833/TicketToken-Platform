export interface ArtistEvent {
  id: string;
  title: string;
  description: string;
  artist: string; // This artist
  date: string;
  venue: {
    id: string;
    name: string;
    location: string;
    capacity: number;
    contactEmail: string;
    contactPhone: string;
  };
  ticketTiers: ArtistEventTier[];
  status: 'invited' | 'confirmed' | 'promoting' | 'live' | 'completed';
  artistShare: number; // Percentage of revenue
  
  // Artist can control these
  artistPromotion: {
    customDescription?: string;
    socialMediaAssets: string[];
    exclusiveContent: ExclusiveContent[];
    fanPerks: string[];
  };
  
  // Venue controls these (read-only for artist)
  venueSettings: {
    pricing: TicketTier[];
    capacity: number;
    ageRestriction: string;
    doors: string;
    soundcheck?: string;
  };
  
  // Live data (read-only)
  salesMetrics: {
    totalSold: number;
    totalRevenue: number;
    artistRevenue: number;
    salesVelocity: number;
    selloutPrediction?: string;
  };
  
  // Fan engagement data
  fanEngagement: {
    socialShares: number;
    contentViews: number;
    presaleSignups: number;
    artistTrafficShare: number; // % of sales from artist promotion
  };
}

export interface ArtistEventTier {
  id: string;
  name: string;
  price: number;
  quantity: number;
  sold: number;
  color: string;
  perks: string[];
  // Artist can see but not edit
}

export interface ExclusiveContent {
  id: string;
  type: 'video' | 'audio' | 'image' | 'text';
  title: string;
  description: string;
  releaseDate: string;
  accessTiers: string[]; // Which ticket tiers get access
  engagementStats: {
    views: number;
    likes: number;
    shares: number;
  };
}

export interface EventInvitation {
  id: string;
  venueId: string;
  venueName: string;
  proposedDate: string;
  proposedFee: number;
  revenueShare: number;
  message: string;
  status: 'pending' | 'accepted' | 'declined';
  sentDate: string;
  expiresDate: string;
}

export interface VenueRequest {
  id: string;
  venueId: string;
  venueName: string;
  requestedDates: string[];
  message: string;
  artistFee?: number;
  status: 'pending' | 'approved' | 'declined';
  submittedDate: string;
}

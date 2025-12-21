import { Venue } from '../types/events';

export const mockVenues: Venue[] = [
  {
    id: '1',
    name: 'LIV Nightclub',
    address: '4441 Collins Ave',
    city: 'Miami Beach',
    state: 'FL',
    country: 'USA',
    capacity: 2000,
    layout: 'general_admission',
    amenities: ['VIP Areas', 'Premium Bar', 'DJ Booth', 'LED Walls', 'Professional Sound'],
    images: ['/venues/liv-1.jpg', '/venues/liv-2.jpg']
  },
  {
    id: '2',
    name: 'Bayfront Park Amphitheatre',
    address: '301 Biscayne Blvd',
    city: 'Miami',
    state: 'FL',
    country: 'USA',
    capacity: 5000,
    layout: 'mixed',
    amenities: ['Outdoor Stage', 'Lawn Seating', 'Food Vendors', 'Parking', 'Security'],
    images: ['/venues/bayfront-1.jpg']
  },
  {
    id: '3',
    name: 'E11EVEN Miami',
    address: '29 NE 11th St',
    city: 'Miami',
    state: 'FL',
    country: 'USA',
    capacity: 1500,
    layout: 'general_admission',
    amenities: ['Rooftop Terrace', 'Multiple Bars', 'Private Booths', '24/7 Operation'],
    images: ['/venues/e11even-1.jpg']
  },
  {
    id: '4',
    name: 'The Fillmore Miami Beach',
    address: '1700 Washington Ave',
    city: 'Miami Beach',
    state: 'FL',
    country: 'USA',
    capacity: 2700,
    layout: 'general_admission',
    amenities: ['Historic Venue', 'Premium Sound', 'Multiple Levels', 'Full Bar'],
    images: ['/venues/fillmore-1.jpg']
  }
];

export const genreOptions = [
  'Electronic/EDM',
  'Hip-Hop/Rap',
  'Pop',
  'Rock',
  'R&B/Soul',
  'Latin',
  'Jazz',
  'Classical',
  'Country',
  'Alternative',
  'Reggae',
  'Folk'
];

export const subGenreOptions: Record<string, string[]> = {
  'Electronic/EDM': ['House', 'Techno', 'Trance', 'Dubstep', 'Drum & Bass', 'Progressive'],
  'Hip-Hop/Rap': ['Trap', 'Boom Bap', 'Conscious Rap', 'Mumble Rap', 'Old School'],
  'Rock': ['Alternative Rock', 'Indie Rock', 'Hard Rock', 'Punk Rock', 'Classic Rock'],
  'Pop': ['Indie Pop', 'Electropop', 'Teen Pop', 'Art Pop', 'Dance Pop']
};

export type DestinationType =
  | 'adventure'
  | 'luxury'
  | 'cultural'
  | 'desert'
  | 'relaxation'
  | 'family';

export interface Review {
  id: string;
  user: string;
  comment: string;
  rating: number; // 1-5
  date: string;
}

export interface Destination {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  images: string[];
  type: DestinationType[];
  price: number;
  currency: string;
  rating: number; // Average rating
  reviews: Review[];
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  availability: string; // e.g., "Daily", "Weekends Only"
  features?: string[]; // e.g., "WiFi", "Pool"
  tags?: string[]; // e.g., "sightseeing", "beach"
}

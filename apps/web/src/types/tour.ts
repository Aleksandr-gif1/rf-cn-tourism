export type Direction = 'RU_TO_CN' | 'CN_TO_RU';

export interface TourDestination {
  id: string;
  slug: string;
  name: string;
  country: string;
}

export interface TourImage {
  id: string;
  url: string;
  alt: string;
  order: number;
}

export interface ItineraryItem {
  day: number;
  title: string;
  body: string;
}

export interface Tour {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  direction: Direction;
  durationDays: number;
  priceRub: number;
  heroImage: string;
  featured: boolean;
  highlights: string[];
  itinerary: ItineraryItem[];
  includes: string[];
  excludes: string[];
  destinations: TourDestination[];
  images: TourImage[];
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  summary: string;
  description: string;
  heroImage: string | null;
  _count?: { tours: number };
}

export interface DestinationWithTours extends Destination {
  tours: Array<
    Pick<
      Tour,
      'id' | 'slug' | 'title' | 'subtitle' | 'summary' | 'direction' | 'durationDays' | 'priceRub' | 'heroImage' | 'featured'
    >
  >;
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  email: string;
  people: number;
  comment: string | null;
  status: 'NEW' | 'CONTACTED' | 'CONFIRMED' | 'CANCELLED';
  createdAt: string;
  tour: { id: string; slug: string; title: string } | null;
}

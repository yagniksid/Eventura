export type DestinationRegion = "Europe" | "Asia" | "Africa" | "Americas" | "Oceania";

export interface Destination {
  slug: string;
  name: string;
  country: string;
  region: DestinationRegion;
  image: string;
  tagline: string;
  description: string;
  priceFrom: number;
  rating: number;
  reviews: number;
  highlights: string[];
  bestSeason: string;
  duration: string;
}

export type HotelCategory = "Resort" | "Boutique" | "Chalet" | "Riad" | "Villa";

export interface Hotel {
  slug: string;
  name: string;
  city: string;
  country: string;
  image: string;
  tagline: string;
  description: string;
  pricePerNight: number;
  rating: number;
  reviews: number;
  amenities: string[];
  category: HotelCategory;
}

export type EventCategory = "Festival" | "Adventure" | "Culinary" | "Cultural" | "Wellness";

export interface EventItem {
  slug: string;
  title: string;
  location: string;
  image: string;
  category: EventCategory;
  date: string;
  isoDate: string;
  description: string;
  price: number;
  spotsLeft: number;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  destination: string | null;
  message: string;
  status: string;
  createdAt: string;
}

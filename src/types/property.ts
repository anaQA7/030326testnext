export interface Property {
  id: string;
  title: string;
  type: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  host: {
    name: string;
    avatar: string;
    isSuperhost: boolean;
  };
  amenities: string[];
  beds: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  instantBook: boolean;
  description: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface FilterOptions {
  priceRange: [number, number];
  propertyTypes: string[];
  amenities: string[];
  instantBook: boolean;
}

export interface SearchCriteria {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
}

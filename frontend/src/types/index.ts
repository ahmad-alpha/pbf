export interface Player {
  id: string;
  name: string;
  image: string;
  age: number;
  gender: "Male" | "Female";
  region: string;
  nationalRanking: number;
  localRanking: number;
  club: string;
  achievements: string[];
  matchesWon: number;
  matchesLost: number;
  socialMedia?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
}

export interface Coach {
  id: string;
  name: string;
  image: string;
  certification: string;
  certificationLevel?: string;
  region: string;
  clubs: string[];
  contactInfo: {
    email: string;
    phone: string;
  };
  experience: number;
  bookingAvailable?: boolean;
  hourlyRate?: number;
  specialization?: string[];
}

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  type: "Tournament" | "Training" | "Exhibition";
  participants?: number;
  registrationLink?: string;
  results?: string;
  description: string;
  featured?: boolean;
  background?: string;
  status?: string;
  categories?: string[];
}

export interface Product {
  id: string;
  name: string;
  category: "Racquets" | "Shuttlecocks" | "Apparel" | "Accessories";
  price: number;
  image: string;
  description: string;
  inStock: boolean;
  rating?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Store {
  id: string;
  name: string;
  type: "Physical" | "Online";
  location: string;
  contact: string;
  verified: boolean;
}

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  isOnlineStore: boolean;
  websiteUrl?: string;
}

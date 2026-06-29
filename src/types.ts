export interface Property {
  id: string;
  title: string;
  price: string;
  priceNum: number;
  currency: string;
  location: string;
  city: string;
  country: string;
  category: 'Villas' | 'Penthouses' | 'Commercial' | 'Coastal' | 'All';
  beds: number;
  baths: number;
  size: string; // e.g. "8.2k sqft" or "850m²"
  status: 'Ready' | 'Under Construction' | 'Sold Out' | 'Verified Luxury';
  matchPercent?: number;
  description: string;
  image: string;
  images: string[];
  amenities: string[];
  connectivity: { name: string; distance: string; icon: string }[];
  unitsLeft?: number;
  soldPercent?: number;
}

export interface Lead {
  id: string;
  name: string;
  initials: string;
  matchPercent: number;
  preferredType: string;
  status: string;
}

export interface InteractionLog {
  id: string;
  sender: 'AI Assistant' | 'Agent Mark' | string;
  message: string;
  time: string;
  isAI: boolean;
}

export interface ScheduledVisit {
  id: string;
  propertyName: string;
  time: string;
  date: string;
  type: string;
  agentName?: string;
  agentImage?: string;
}

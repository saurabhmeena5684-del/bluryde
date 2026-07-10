// Shared TypeScript interfaces for BluRyde's centralized content model.

export interface Service {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly shortDescription: string;
  readonly icon: string;
  readonly badge?: string;
  readonly features: readonly string[];
  readonly popular?: boolean;
}

export interface Package {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly priceLabel: string;
  readonly priceValue: number;
  readonly currency: string;
  readonly includes: readonly string[];
  readonly bestFor: string;
  readonly popular?: boolean;
}

export interface Route {
  readonly id: string;
  readonly title: string;
  readonly origin: string;
  readonly destination: string;
  readonly estimatedTime: string;
  readonly priceHint: string;
  readonly highlights: readonly string[];
}

export interface FAQ {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface FleetVehicle {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly capacity: string;
  readonly image: string;
  readonly badge: string;
  readonly features: readonly string[];
}

export interface Testimonial {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly company: string;
  readonly quote: string;
  readonly rating: number;
}

export interface Company {
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly domain: string;
  readonly whatsappNumber: string;
  readonly whatsappLink: string;
  readonly city: string;
  readonly state: string;
  readonly country: string;
}

export interface NavigationItem {
  readonly label: string;
  readonly href: string;
  readonly isExternal?: boolean;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly icon: string;
}

export interface ContactInfo {
  readonly phone: string;
  readonly whatsapp: string;
  readonly email: string;
  readonly address: string;
  readonly operatingHours: readonly string[];
}

export interface StatItem {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly suffix?: string;
}

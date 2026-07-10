// Service packages designed for premium taxi lead generation.

import type { Package } from '@/types';

export const packages: readonly Package[] = [
  {
    id: 'one-way',
    title: 'One-Way Ride',
    description: 'A simple premium transfer for single-trip journeys.',
    priceLabel: 'From',
    priceValue: 1200,
    currency: '₹',
    includes: ['Dedicated driver', 'Airport tracking', 'Flexible pickup'],
    bestFor: 'One-off city or airport rides',
    popular: true,
  },
  {
    id: 'return-trip',
    title: 'Return Trip',
    description: 'A convenient option for round-trips and scheduled pickups.',
    priceLabel: 'From',
    priceValue: 2200,
    currency: '₹',
    includes: ['Round-trip planning', 'Priority pickup', '24/7 support'],
    bestFor: 'Business travel and weekend plans',
  },
  {
    id: 'hourly',
    title: 'Hourly Booking',
    description: 'Flexible usage for meetings, events, and multi-stop itineraries.',
    priceLabel: 'From',
    priceValue: 1800,
    currency: '₹',
    includes: ['Hourly usage', 'Multi-stop route', 'Live support'],
    bestFor: 'City errands and multi-stop schedules',
  },
];

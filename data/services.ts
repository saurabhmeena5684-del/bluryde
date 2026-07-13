// Centralized service offerings for BluRyde.

import type { Service } from '@/types';

export const services: readonly Service[] = [
  {
    id: 'airport-transfer',
    title: 'Airport Transfers',
    description:
      'Reliable pickup and drop-off service for domestic and international arrivals with real-time flight monitoring.',
    shortDescription: 'Reliable airport rides with flight-aware scheduling.',
    icon: 'plane',
    badge: 'Most booked',
    features: ['Flight tracking', 'Meet and greet', 'Luggage assistance'],
    popular: true,
  },
  {
    id: 'city-ride',
    title: 'City Rides',
    description:
      'Smooth point-to-point travel across the city with clean vehicles and courteous chauffeurs.',
    shortDescription: 'Effortless daily rides for work and errands.',
    icon: 'map',
    features: ['Flexible pickup', 'Transparent fares', 'On-time arrivals'],
  },
  {
    id: 'outstation',
    title: 'Outstation Travel',
    description:
      'Comfort-focused intercity trips designed for business visits, family travel, and weekend escapes.',
    shortDescription: 'Comfortable long-distance journeys with space and calm in mind.',
    icon: 'road',
    features: ['Round-trip planning', 'Comfort stops', 'Dedicated driver'],
  },
];

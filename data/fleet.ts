// Fleet inventory and vehicle highlights for BluRyde.

import type { FleetVehicle } from '@/types';

export const fleet: readonly FleetVehicle[] = [
  {
    id: 'sedan',
    name: 'Executive Sedan',
    description: 'A refined option for solo travelers and business meetings.',
    capacity: 'Up to 3 passengers',
    image: '/images/fleet-sedan.jpg',
    badge: 'Business Favorite',
    features: ['Premium interiors', 'Quiet cabin', 'Airport-ready'],
  },
  {
    id: 'suv',
    name: 'Premium SUV',
    description: 'Spacious comfort for families, groups, and extra baggage.',
    capacity: 'Up to 6 passengers',
    image: '/images/fleet-suv.jpg',
    badge: 'Family Choice',
    features: ['Extra luggage space', 'Comfort ride', 'All-weather comfort'],
  },
  {
    id: 'tempo',
    name: 'Luxury Tempo',
    description: 'Ideal for group transfers and reliable event travel.',
    capacity: 'Up to 8 passengers',
    image: '/images/fleet-tempo.jpg',
    badge: 'Group Travel',
    features: ['Group comfort', 'Large cabin', 'Flexible scheduling'],
  },
];

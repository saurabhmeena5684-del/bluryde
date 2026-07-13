// Frequent travel routes and destinations for BluRyde.

import type { Route } from '@/types';

export const routes: readonly Route[] = [
  {
    id: 'airport-city',
    title: 'Airport to City Center',
    origin: 'Airport',
    destination: 'City Center',
    estimatedTime: '45-60 mins',
    priceHint: 'Starting from ₹1,200',
    highlights: ['Meet and greet', 'Luggage support', 'Comfortable sedan'],
  },
  {
    id: 'hotel-business',
    title: 'Hotel to Business District',
    origin: 'Hotel',
    destination: 'Business District',
    estimatedTime: '25-35 mins',
    priceHint: 'Starting from ₹750',
    highlights: ['Executive travel', 'Punctual service', 'Wi-Fi ready'],
  },
  {
    id: 'city-outstation',
    title: 'City to Weekend Destination',
    origin: 'City',
    destination: 'Weekend Escape',
    estimatedTime: '2-4 hrs',
    priceHint: 'Custom pricing',
    highlights: ['Flexible departure', 'Comfort stops', 'All-day availability'],
  },
];

// Customer feedback and trust signals for BluRyde.

import type { Testimonial } from '@/types';

export const testimonials: readonly Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Aarav Patel',
    role: 'Business Traveler',
    company: 'Northstar Consulting',
    quote:
      'The booking experience felt polished and the ride arrived exactly as promised. It was stress-free from start to finish.',
    rating: 5,
  },
  {
    id: 'testimonial-2',
    name: 'Nisha Rao',
    role: 'Family Guest',
    company: 'Private Residence',
    quote:
      'The vehicle was spotless and the driver was courteous. It felt like a dependable service rather than just a taxi.',
    rating: 5,
  },
  {
    id: 'testimonial-3',
    name: 'Rohan Sethi',
    role: 'Event Organizer',
    company: 'Luxe Events',
    quote:
      'Everything from the communication to the timing was excellent. We were able to rely on BluRyde for our guests.',
    rating: 5,
  },
];

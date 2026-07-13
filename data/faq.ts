// Frequently asked questions for customer clarity and conversion.

import type { FAQ } from '@/types';

export const faq: readonly FAQ[] = [
  {
    id: 'faq-booking',
    question: 'How does the booking process work?',
    answer:
      'You select your ride details, submit your request, and we confirm the booking manually through WhatsApp.',
  },
  {
    id: 'faq-payment',
    question: 'Do you support advance bookings?',
    answer:
      'Yes. Advanced bookings are welcome for airport pickups, outstation travel, and special events.',
  },
  {
    id: 'faq-vehicles',
    question: 'What types of vehicles are available?',
    answer:
      'We offer executive sedans, spacious SUVs, and comfortable group vehicles depending on your journey.',
  },
];

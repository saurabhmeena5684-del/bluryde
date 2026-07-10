import { company } from "@/data/company";
import { contact } from "@/data/contact";
import { faq } from "@/data/faq";
import { packages } from "@/data/packages";
import { services } from "@/data/services";
import { stats } from "@/data/stats";
import type { FAQ } from "@/types";

export interface ServicePageContent {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly overview: string;
  readonly benefits: readonly string[];
  readonly pricingPlaceholder: string;
  readonly bookingProcess: readonly string[];
  readonly whyChoose: readonly string[];
  readonly faq: readonly FAQ[];
  readonly relatedLinks: readonly { label: string; href: string }[];
}

export const servicePageContent: readonly ServicePageContent[] = [
  {
    slug: "local-taxi",
    title: "Local Taxi",
    description: "Convenient point-to-point travel for city errands, meetings, and everyday journeys.",
    overview: "BluRyde makes local travel feel effortless with dependable pickups, courteous drivers, and a polished booking experience.",
    benefits: ["Flexible pickup windows", "Transparent fares", "Clean and comfortable rides"],
    pricingPlaceholder: "Local taxi pricing is tailored to the route, waiting time, and vehicle type. Share your trip details and we will confirm the best option for you.",
    bookingProcess: ["Share your pickup and drop location", "Choose your preferred vehicle", "Receive a confirmed WhatsApp quote and pickup time"],
    whyChoose: ["Trusted drivers", "Real-time support", "Reliable city coverage"],
    faq: faq.slice(0, 3),
    relatedLinks: [
      { label: "Airport transfer", href: "/services/airport-transfer" },
      { label: "Outstation", href: "/services/outstation" },
    ],
  },
  {
    slug: "airport-transfer",
    title: "Airport Transfer",
    description: "Flight-aware airport pickups and drop-offs that keep your arrival feeling calm and punctual.",
    overview: "Our airport service is built for travelers who need dependable timing, luggage support, and professional drivers.",
    benefits: ["Flight monitoring", "Meet-and-greet support", "Luggage assistance"],
    pricingPlaceholder: "Airport transfers are priced based on terminal, baggage, and travel time. Request a quote through WhatsApp for a fast estimate.",
    bookingProcess: ["Send your flight number and pickup destination", "We confirm the preferred vehicle and timing", "You receive a booking confirmation and driver details"],
    whyChoose: ["Punctual arrivals", "Stress-free airport logistics", "Premium fleet options"],
    faq: faq.slice(0, 3),
    relatedLinks: [
      { label: "One-way taxi", href: "/services/one-way-taxi" },
      { label: "Corporate travel", href: "/services/corporate" },
    ],
  },
  {
    slug: "one-way-taxi",
    title: "One-Way Taxi",
    description: "A simple premium ride for travelers who need a single, reliable transfer.",
    overview: "One-way taxi rides are ideal for intercity commutes, airport drops, and point-to-point transportation without the need for a return booking.",
    benefits: ["Single-trip convenience", "No return booking needed", "Flexible route options"],
    pricingPlaceholder: "One-way taxi pricing depends on distance, traffic, and vehicle category. Get a tailored quote quickly through WhatsApp.",
    bookingProcess: ["Choose your pickup and destination", "Confirm the preferred ride timing", "Receive a secure confirmation and driver update"],
    whyChoose: ["Straightforward booking", "Dependable service", "Flexible pickup"],
    faq: faq.slice(0, 3),
    relatedLinks: [
      { label: "Round trip", href: "/services/round-trip" },
      { label: "Hourly rental", href: "/services/hourly-rental" },
    ],
  },
  {
    slug: "round-trip",
    title: "Round Trip",
    description: "Comfortable return travel for airport journeys, corporate visits, and weekend plans.",
    overview: "Round-trip bookings give you a polished, planned experience for both the outbound and return legs of your journey.",
    benefits: ["Return leg included", "Priority scheduling", "Better planning for longer trips"],
    pricingPlaceholder: "Round-trip pricing includes both journeys and can be adjusted for waiting time and route complexity. Ask us for a custom quote.",
    bookingProcess: ["Send both pickup and return details", "Confirm your travel window", "Receive a complete itinerary and WhatsApp confirmation"],
    whyChoose: ["Convenient planning", "Reliable return timing", "Professional chauffeurs"],
    faq: faq.slice(0, 3),
    relatedLinks: [
      { label: "Airport transfer", href: "/services/airport-transfer" },
      { label: "Outstation", href: "/services/outstation" },
    ],
  },
  {
    slug: "hourly-rental",
    title: "Hourly Rental",
    description: "Flexible hourly bookings for meetings, events, multi-stop days, and executive travel.",
    overview: "Hourly rental is ideal when your schedule is dynamic and you need a premium vehicle available for multiple stops.",
    benefits: ["Multi-stop flexibility", "Professional experience", "Complete itinerary support"],
    pricingPlaceholder: "Hourly rental rates are calculated by duration, route complexity, and vehicle selection. We will share a customized estimate on WhatsApp.",
    bookingProcess: ["Outline your itinerary and hours needed", "Confirm the vehicle and starting point", "We share a quote and schedule the chauffeur"],
    whyChoose: ["Flexible usage", "Executive-ready comfort", "Dedicated support"],
    faq: faq.slice(0, 3),
    relatedLinks: [
      { label: "Corporate travel", href: "/services/corporate" },
      { label: "Local taxi", href: "/services/local-taxi" },
    ],
  },
  {
    slug: "outstation",
    title: "Outstation",
    description: "Premium intercity travel for business visits, weekend escapes, and family trips.",
    overview: "BluRyde offers comfort-focused outstation travel with a dedicated driver and polished planning for longer routes.",
    benefits: ["Dedicated driver", "Comfort stops", "Stress-free intercity travel"],
    pricingPlaceholder: "Outstation pricing is provided based on distance, trip duration, and vehicle preference. We can prepare a tailored quote quickly.",
    bookingProcess: ["Share your origin, destination, and travel date", "We outline the route and vehicle option", "Receive a quote and confirm your booking on WhatsApp"],
    whyChoose: ["Long-distance comfort", "Professional drivers", "Flexible trip planning"],
    faq: faq.slice(0, 3),
    relatedLinks: [
      { label: "Round trip", href: "/services/round-trip" },
      { label: "Airport transfer", href: "/services/airport-transfer" },
    ],
  },
  {
    slug: "corporate",
    title: "Corporate",
    description: "Executive transportation for client meetings, travel programs, and premium business mobility.",
    overview: "Corporate travel deserves a dependable, polished experience that prioritizes punctuality, professionalism, and discretion.",
    benefits: ["Executive-ready vehicles", "Reliable scheduling", "Professional driver support"],
    pricingPlaceholder: "Corporate travel pricing can be arranged for recurring bookings or single transfers. Contact us for a dedicated quotation.",
    bookingProcess: ["Share your meeting or travel itinerary", "Choose the appropriate vehicle and schedule", "Get your booking confirmed with an executive-ready plan"],
    whyChoose: ["Business-first support", "Trusted executive travel", "On-time arrivals"],
    faq: faq.slice(0, 3),
    relatedLinks: [
      { label: "Airport transfer", href: "/services/airport-transfer" },
      { label: "Hourly rental", href: "/services/hourly-rental" },
    ],
  },
];

export const aboutPageContent = {
  title: "About BluRyde",
  description: "We are building a premium taxi experience that feels calm, reliable, and intentional from the first message to the final drop-off.",
  story: "BluRyde was created to bring a more refined approach to transportation, combining polished service with the ease of WhatsApp-led booking. Every ride is designed to feel less stressful and more premium.",
  mission: "To make premium transportation feel simple, dependable, and welcoming for every traveler.",
  vision: "To become the preferred premium mobility partner for travelers who value comfort, trust, and elegant service.",
  values: ["Reliability", "Professionalism", "Calm support", "Transparency"],
  whyChoose: [
    { title: "Premium experience", description: "Every ride is thoughtfully planned for comfort and ease." },
    { title: "Responsive booking", description: "We confirm and support rides through a fast, personal WhatsApp flow." },
    { title: "Trusted local coverage", description: "Our service is built around dependable city and airport mobility." },
  ],
  stats,
  ctaTitle: "Ready for a better taxi experience?",
  ctaDescription: "Let’s plan your next ride with a calm, premium booking experience from start to finish.",
  internalLinks: [
    { label: "Contact us", href: "/contact" },
    { label: "Our services", href: "/services/local-taxi" },
  ],
};

export const contactPageContent = {
  title: "Contact BluRyde",
  description: "Reach out for bookings, route questions, or premium travel support through WhatsApp, email, or phone.",
  methods: [
    { label: "WhatsApp", value: company.whatsappNumber, href: company.whatsappLink },
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { label: "Phone", value: contact.phone, href: `tel:${contact.phone}` },
  ],
  hours: contact.operatingHours,
  faq: faq.slice(0, 3),
  internalLinks: [
    { label: "About us", href: "/about" },
    { label: "Frequently asked questions", href: "/faq" },
  ],
};

export const faqPageContent = {
  title: "FAQs",
  description: "Browse common questions about booking, pricing, transfers, and travel support.",
  categories: [
    {
      title: "Booking",
      items: [
        faq[0],
        { id: "faq-advance", question: "Can I book a ride in advance?", answer: "Yes. Advance booking is recommended for airport transfers, long-distance travel, and business visits." },
      ],
    },
    {
      title: "Travel",
      items: [
        { id: "faq-vehicle-types", question: "What vehicles are available?", answer: "We offer premium sedans, SUVs, and group-friendly vehicles depending on the itinerary." },
        { id: "faq-flight-support", question: "Do you support airport arrivals?", answer: "Yes. We monitor flight timings and support arrivals, departures, and any schedule changes." },
      ],
    },
    {
      title: "Policies",
      items: [
        { id: "faq-cancellation", question: "What is your cancellation policy?", answer: "Flexible cancellation terms vary by booking type. Please refer to the cancellation and refund page for details." },
        { id: "faq-payment", question: "How do I confirm my booking?", answer: "We confirm bookings over WhatsApp with a clear quote and pickup plan before finalizing the ride." },
      ],
    },
  ],
  internalLinks: [
    { label: "Contact us", href: "/contact" },
    { label: "Cancellation & refund", href: "/cancellation-refund" },
  ],
};

export const tourPackagesPageContent = {
  title: "Tour Packages",
  description: "Custom travel plans for local sightseeing, weekend getaways, and airport-led itineraries.",
  overview: "Whether you need an airport transfer plus sightseeing or a weekend travel plan, our packages are designed to feel organized, luxurious, and easy to book.",
  packages,
  internalLinks: [
    { label: "Airport transfer", href: "/services/airport-transfer" },
    { label: "Outstation", href: "/services/outstation" },
  ],
};

export const privacyPageContent = {
  title: "Privacy Policy",
  description: "How BluRyde handles personal information, booking details, and your communication preferences.",
  sections: [
    { title: "Information collected", content: "We collect basic booking details such as your name, phone number, travel preferences, and trip information to coordinate your ride and respond to your enquiries." },
    { title: "How we use your information", content: "We use the information you share to confirm bookings, provide support, and improve the service experience. We do not sell your personal information to third parties." },
    { title: "Data security", content: "We take reasonable precautions to protect your information and keep it limited to what is required for travel support and service coordination." },
  ],
  internalLinks: [
    { label: "Terms and conditions", href: "/terms-and-conditions" },
    { label: "Cancellation & refund", href: "/cancellation-refund" },
  ],
};

export const termsPageContent = {
  title: "Terms and Conditions",
  description: "The terms that govern the use of BluRyde’s booking and transportation services.",
  sections: [
    { title: "Booking acceptance", content: "Bookings are confirmed once the trip request is accepted and the customer has received a confirmation through WhatsApp or email." },
    { title: "Passenger responsibility", content: "Passengers are responsible for providing accurate travel details, time windows, and any requirements that may affect the ride." },
    { title: "Service availability", content: "BluRyde aims to provide timely service based on route conditions, traffic, weather, and availability. We will communicate any material delays as quickly as possible." },
  ],
  internalLinks: [
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Cancellation & refund", href: "/cancellation-refund" },
  ],
};

export const cancellationPageContent = {
  title: "Cancellation and Refund",
  description: "Our cancellation and refund policy for flexible, premium travel bookings.",
  sections: [
    { title: "Cancellation window", content: "Cancellations made within a reasonable notice period may be eligible for a full or partial refund depending on the timing and trip type." },
    { title: "Refund processing", content: "Any refundable amount will be processed through the original payment method and may take a few business days to reflect depending on the payment provider." },
    { title: "Changes to bookings", content: "If your travel plans change, reach out as soon as possible so we can review available options and support a smooth adjustment." },
  ],
  internalLinks: [
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms and conditions", href: "/terms-and-conditions" },
  ],
};

export const servicePageSlugs = servicePageContent.map((page) => page.slug);

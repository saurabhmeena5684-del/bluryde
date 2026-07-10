// Centralized homepage copy for BluRyde's marketing experience.

export const heroContent = {
  badge: "Premium taxi booking",
  title: "Luxury rides for every journey.",
  description:
    "Book polished airport transfers, business travel, and city rides through WhatsApp with a premium experience from start to finish.",
  primaryCta: "Book via WhatsApp",
  secondaryCta: "Explore services",
  stats: [
    { label: "Happy customers", value: "2.5k+" },
    { label: "Cities covered", value: "35+" },
    { label: "Trips completed", value: "18k+" },
  ],
} as const;

export const whyChooseItems = [
  {
    title: "Premium experience",
    description: "Elegant vehicles and polished service for every ride.",
  },
  {
    title: "Reliable timing",
    description: "Punctual pickups and real-time coordination for every trip.",
  },
  {
    title: "Flexible booking",
    description: "Choose airport, business, hourly, or outstation travel in one place.",
  },
  {
    title: "Professional support",
    description: "A dedicated team confirms your booking smoothly through WhatsApp.",
  },
] as const;

export const finalCtaContent = {
  title: "Ready to travel in comfort?",
  description:
    "Let our team arrange your next premium ride with a simple WhatsApp booking experience.",
  ctaLabel: "Book taxi now",
} as const;

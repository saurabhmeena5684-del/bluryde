// Centralized homepage copy for BluRyde's marketing experience.

export const heroContent = {
  badge: "Trusted taxi booking",
  title: "Reliable rides for every journey.",
  description:
    "Book safe, comfortable airport transfers, business travel, and city rides through WhatsApp with a calm, professional experience from start to finish.",
  primaryCta: "Book via WhatsApp",
  secondaryCta: "Explore services",
  stats: [
    { label: "Happy travelers", value: "2.5k+" },
    { label: "Cities covered", value: "35+" },
    { label: "Trips completed", value: "18k+" },
  ],
} as const;

export const whyChooseItems = [
  {
    title: "Reliable service",
    description: "Thoughtful vehicles and polished planning for every ride.",
  },
  {
    title: "Safe travel",
    description: "Punctual pickups and careful coordination for every trip.",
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
  title: "Ready to travel with confidence?",
  description:
    "Let our team arrange your next reliable ride with a simple WhatsApp booking experience.",
  ctaLabel: "Book taxi now",
} as const;

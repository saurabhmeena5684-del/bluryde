import { BookingForm } from "@/components/home/booking-form";
import { FaqSection } from "@/components/home/faq-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";
import { FleetSection } from "@/components/home/fleet-section";
import { HeroSection } from "@/components/home/hero-section";
import { PackagesSection } from "@/components/home/packages-section";
import { RoutesSection } from "@/components/home/routes-section";
import { ServicesSection } from "@/components/home/services-section";
import { StatsSection } from "@/components/home/stats-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <BookingForm />
      <ServicesSection />
      <RoutesSection />
      <FleetSection />
      <StatsSection />
      <WhyChooseSection />
      <PackagesSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}

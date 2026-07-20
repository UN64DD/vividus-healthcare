"use client";

import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import ApproachSection from "@/components/sections/ApproachSection";
import JourneySection from "@/components/sections/JourneySection";
import TrustStrip from "@/components/sections/TrustStrip";
import ServicesSection from "@/components/sections/ServicesSection";
import AboutSection from "@/components/sections/AboutSection";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import TeamSection from "@/components/sections/TeamSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";
import CtaBanner from "@/components/sections/CtaBanner";

interface Service {
  id: string;
  name: string;
  description: string | null;
  duration: number;
  price: number | null;
}

interface HomePageClientProps {
  services: Service[];
  settings: Record<string, string>;
}

export default function HomePageClient({
  services,
  settings,
}: HomePageClientProps) {
  const clinicPhone = settings.clinic_phone || "+60 11-1062 2828";

  return (
    <div>
      <HeroSection />
      <StatsSection />
      <ApproachSection />
      <JourneySection />
      <TrustStrip />
      <ServicesSection services={services} />
      <AboutSection />
      <WhyChooseSection />
      <TeamSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection settings={settings} />
      <CtaBanner clinicPhone={clinicPhone} />
    </div>
  );
}

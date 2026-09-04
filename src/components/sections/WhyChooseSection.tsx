"use client";

import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const whyChooseUs = [
  {
    title: "Expert Podiatrists",
    description:
      "Board-certified practitioners with years of specialized experience in biomechanics, gait analysis, and foot rehabilitation.",
  },
  {
    title: "Modern Assessment Technology",
    description:
      "State-of-the-art gait analysis, pressure mapping, and biomechanical scanning to understand exactly how your body moves.",
  },
  {
    title: "Personalized Treatment Plans",
    description:
      "No two feet are alike. Every treatment protocol is designed around your unique biomechanics, lifestyle, and recovery goals.",
  },
  {
    title: "Custom Orthotic Engineering",
    description:
      "We don't just prescribe orthotics -- we engineer them. Precision-made devices that rebuild how your body carries load.",
  },
  {
    title: "Compassionate Care",
    description:
      "We listen before we treat. Your comfort, dignity, and long-term wellbeing drive every decision we make.",
  },
  {
    title: "Convenient Booking",
    description:
      "Book online in seconds. Flexible scheduling, easy rescheduling, and transparent communication every step of the way.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="section-until bg-parchment">
      <div className="container-until">
        <SectionHeading
          badge="Why Vividus"
          title="Why Choose Us"
          subtitle="We go above and beyond to ensure every patient receives the highest standard of care in a warm and welcoming environment."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, index) => (
            <AnimatedSection key={item.title} delay={index * 0.1}>
              <div className="bg-paper border border-ink rounded-[32px] p-8 shadow-subtle h-full group">
                <p className="label-olive mb-5">| {index + 1} |</p>
                <h3 className="text-subheading font-display text-ink mb-3">
                  {item.title}
                </h3>
                <p className="text-body-sm text-ink/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
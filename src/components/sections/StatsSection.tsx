"use client";

import AnimatedSection from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";

const stats = [
  { value: 500, suffix: "+", label: "Patients Treated" },
  { value: 98, suffix: "%", label: "Patient Satisfaction" },
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 15, suffix: "+", label: "Services Offered" },
];

export default function StatsSection() {
  return (
    <section className="relative z-20 py-16 md:py-24 bg-parchment">
      <div className="container-until">
        <AnimatedSection>
          <div className="card-until px-8 py-10 md:px-12 md:py-12">
            <p className="mono-caption text-olive-branch mb-8">
              [ The numbers ]
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-left">
                  <div className="text-heading-lg md:text-heading font-display text-ink mb-2">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mono-caption text-ink/60">
                    {stat.label}
                  </p>
                  {index < stats.length - 1 && (
                    <span className="sr-only">.</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
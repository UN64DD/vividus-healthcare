"use client";

import AnimatedSection from "@/components/AnimatedSection";

const trustItems = [
  "Board-Certified Podiatrists",
  "Modern Assessment Technology",
  "Custom Orthotic Lab",
  "500+ Patients Treated",
  "98% Patient Satisfaction",
];

export default function TrustStrip() {
  return (
    <section className="bg-parchment">
      <hr className="sunset-rule" />
      <div className="container-until py-8">
        <AnimatedSection>
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-center">
            {trustItems.map((item, index) => (
              <span
                key={item}
                className="flex items-center gap-2 mono-caption text-ink/70"
              >
                <span>{item}</span>
                {index < trustItems.length - 1 && (
                  <span className="text-olive-branch mx-1">|</span>
                )}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
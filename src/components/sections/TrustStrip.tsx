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
    <section className="py-6 section-green-light border-y border-green-sage/20">
      <div className="container-custom">
        <AnimatedSection>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {trustItems.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <svg
                  className="w-4 h-4 text-green-forest flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="font-medium">{item}</span>
                {index < trustItems.length - 1 && (
                  <span className="hidden sm:inline text-gray-300 ml-4">
                    |
                  </span>
                )}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

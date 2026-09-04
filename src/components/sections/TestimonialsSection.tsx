"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

const testimonials = [
  {
    content:
      "He listens like it's an Olympic sport and he has a gold medal for it.",
    name: "Patient",
    role: "Vividus Wellness",
    condition: "Patient Care",
    rating: 5,
    initials: "VH",
  },
  {
    content:
      "He can turn a random Tuesday into a story worth retelling.",
    name: "Patient",
    role: "Vividus Wellness",
    condition: "Experience",
    rating: 5,
    initials: "VH",
  },
  {
    content:
      "His humor has range, from dad jokes to deadly sarcasm.",
    name: "Patient",
    role: "Vividus Wellness",
    condition: "Personality",
    rating: 5,
    initials: "VH",
  },
  {
    content:
      "He makes every space feel like it's exactly where you should be.",
    name: "Patient",
    role: "Vividus Wellness",
    condition: "Comfort",
    rating: 5,
    initials: "VH",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  return (
    <section className="section-until bg-parchment">
      <div className="container-until">
        <SectionHeading
          badge="In Vividus You Are Not Alone"
          title="How The Recovery System Works"
          subtitle="We listen before we treat. We understand before we recommend. We care beyond the treatment room."
        />

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="card-until p-8 md:p-14"
              >
                <div className="flex items-start justify-between mb-8">
                  <svg
                    className="w-10 h-10 text-olive-branch/30"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <span className="label-olive">
                    | {testimonials[current].condition} |
                  </span>
                </div>

                <p className="text-subheading md:text-heading-sm font-display text-ink leading-snug mb-10">
                  &ldquo;{testimonials[current].content}&rdquo;
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-ink bg-parchment flex items-center justify-center text-olive-branch mono-caption">
                    {testimonials[current].initials}
                  </div>
                  <div>
                    <p className="font-display font-medium text-ink">
                      {testimonials[current].name}
                    </p>
                    <p className="mono-caption text-ink/60">
                      {testimonials[current].role}
                    </p>
                  </div>
                  <div className="ml-auto hidden sm:block">
                    <span className="mono-caption text-olive-branch">
                      [ verified patient ]
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-ink flex items-center justify-center text-ink hover:bg-ink hover:text-paper transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 rounded-full transition-all duration-200 ${
                    i === current
                      ? "bg-ink w-8"
                      : "bg-ink/30 hover:bg-ink/50 w-2.5"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-ink flex items-center justify-center text-ink hover:bg-ink hover:text-paper transition-all duration-200"
              aria-label="Next testimonial"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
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
    <section className="section-padding section-green-light">
      <div className="container-custom">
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
                className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-green-sage/30"
              >
                {/* Quote icon */}
                <div className="mb-6">
                  <svg
                    className="w-10 h-10 text-green-forest/20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonials[current].rating }).map(
                    (_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    )
                  )}
                </div>

                {/* Condition badge */}
                <span className="inline-block px-3 py-1 bg-green-mint text-green-forest text-xs font-semibold rounded-full mb-4">
                  {testimonials[current].condition}
                </span>

                {/* Quote */}
                <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">
                  &ldquo;{testimonials[current].content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 gradient-green rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {testimonials[current].initials}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {testimonials[current].name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {testimonials[current].role}
                    </p>
                  </div>
                  <div className="ml-auto">
                    <span className="inline-flex items-center gap-1 text-xs text-green-forest font-medium">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Verified Patient
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-xl bg-white border border-green-sage/30 flex items-center justify-center text-gray-600 hover:text-green-forest hover:border-green-forest/30 transition-all duration-200"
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
                  strokeWidth={2}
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
                      ? "bg-green-forest w-8"
                      : "bg-green-sage/40 hover:bg-green-sage w-2.5"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-xl bg-white border border-green-sage/30 flex items-center justify-center text-gray-600 hover:text-green-forest hover:border-green-forest/30 transition-all duration-200"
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
                  strokeWidth={2}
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

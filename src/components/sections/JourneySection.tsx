"use client";

import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const journeySteps = [
  { title: "Book", description: "Schedule your assessment online in seconds" },
  { title: "Assess", description: "Comprehensive biomechanical evaluation" },
  { title: "Diagnose", description: "Identify root cause & treatment plan" },
  { title: "Treat", description: "Personalized care & rehabilitation" },
  { title: "Recover", description: "Ongoing support & orthotic fitting" },
];

export default function JourneySection() {
  return (
    <section id="journey" className="section-until bg-paper border-y border-ink">
      <div className="container-until">
        <SectionHeading
          badge="Patient Journey"
          title="Your Journey to Better Foot Health"
          subtitle="From your first call to full recovery, we guide you every step of the way."
        />

        <div className="relative max-w-5xl mx-auto">
          {/* Desktop horizontal timeline */}
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute top-5 left-[10%] right-[10%] h-px bg-ink" />
              <div className="grid grid-cols-5 gap-4">
                {journeySteps.map((step, index) => (
                  <AnimatedSection key={step.title} delay={index * 0.15}>
                    <div className="flex flex-col items-center text-center">
                      <div className="relative z-10 w-10 h-10 rounded-full bg-parchment border border-ink flex items-center justify-center mb-4">
                        <span className="mono-caption text-olive-branch">
                          {index + 1}
                        </span>
                      </div>
                      <h3 className="text-subheading font-display text-ink mb-2">
                        {step.title}
                      </h3>
                      <p className="text-caption text-ink/60 leading-relaxed max-w-[140px]">
                        {step.description}
                      </p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile vertical timeline */}
          <div className="md:hidden">
            <div className="relative pl-8">
              <div className="absolute top-0 bottom-0 left-3.5 w-px bg-ink" />
              <div className="space-y-8">
                {journeySteps.map((step, index) => (
                  <AnimatedSection key={step.title} delay={index * 0.1}>
                    <div className="relative">
                      <div className="absolute -left-8 w-7 h-7 rounded-full bg-parchment border border-ink flex items-center justify-center z-10">
                        <span className="mono-caption text-olive-branch">
                          {index + 1}
                        </span>
                      </div>
                      <div className="bg-parchment border border-ink rounded-3xl p-5">
                        <h3 className="text-subheading font-display text-ink mb-1">
                          {step.title}
                        </h3>
                        <p className="text-body-sm text-ink/60">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </div>

        <AnimatedSection className="text-center mt-16">
          <Link href="/book" className="btn-pill">
            Start Your Recovery Journey
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
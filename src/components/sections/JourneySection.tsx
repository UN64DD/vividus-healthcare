"use client";

import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const journeySteps = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Book",
    description: "Schedule your assessment online in seconds",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: "Assess",
    description: "Comprehensive biomechanical evaluation",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Diagnose",
    description: "Identify root cause & treatment plan",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Treat",
    description: "Personalized care & rehabilitation",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Recover",
    description: "Ongoing support & orthotic fitting",
  },
];

export default function JourneySection() {
  return (
    <section id="journey" className="section-padding section-green-light">
      <div className="container-custom">
        <SectionHeading
          badge="Patient Journey"
          title="Your Journey to Better Foot Health"
          subtitle="From your first call to full recovery, we guide you every step of the way."
        />

        <div className="relative max-w-5xl mx-auto">
          {/* Desktop horizontal timeline */}
          <div className="hidden md:block">
            <div className="relative">
              {/* Connector line */}
              <div className="absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-green-forest via-green-sage to-green-forest" />

              <div className="grid grid-cols-5 gap-4">
                {journeySteps.map((step, index) => (
                  <AnimatedSection key={step.title} delay={index * 0.15}>
                    <div className="flex flex-col items-center text-center">
                      <div className="relative z-10 w-20 h-20 bg-white rounded-2xl shadow-lg border border-gray-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <div className="w-14 h-14 bg-green-mint rounded-xl flex items-center justify-center text-green-forest">
                          {step.icon}
                        </div>
                      </div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        {step.title}
                      </h3>
                      <p className="text-xs text-gray-500 leading-relaxed max-w-[140px]">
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
              {/* Vertical connector */}
              <div className="absolute top-0 bottom-0 left-4 w-0.5 bg-gradient-to-b from-green-forest via-green-sage to-green-forest" />

              <div className="space-y-8">
                {journeySteps.map((step, index) => (
                  <AnimatedSection key={step.title} delay={index * 0.1}>
                    <div className="relative flex items-start gap-4">
                      <div className="absolute -left-8 w-8 h-8 bg-white rounded-xl shadow-md border border-gray-100 flex items-center justify-center z-10">
                        <div className="w-6 h-6 bg-green-mint rounded-lg flex items-center justify-center text-green-forest">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">
                          {step.title}
                        </h3>
                        <p className="text-sm text-gray-500">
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

        <AnimatedSection className="text-center mt-12">
          <Link
            href="/book"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/25 transition-all duration-200"
          >
            Start Your Recovery Journey
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

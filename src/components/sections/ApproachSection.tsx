"use client";

import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

const steps = [
  {
    number: "01",
    title: "Acupuncture",
    description: "Relieve tension and support circulation through targeted therapeutic techniques.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Physiotherapy",
    description: "Rebuild strength and movement with personalized rehabilitation protocols.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Biomechanical Orthotics",
    description: "Custom orthotic products to support your body beyond the treatment room.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
  },
];

export default function ApproachSection() {
  return (
    <section id="approach" className="section-padding section-green-cream">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <span className="inline-block px-4 py-1.5 badge-lime text-xs font-semibold tracking-wide uppercase rounded-full mb-4">
              Three Solutions. One Recovery Plan.
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Not a Product.
              <br />
              A Recovery System.
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Most brands stop at comfort. Vividus starts at structure. The
              Vividus Structural Rebuild System (VSRS) rebuilds how your body
              moves and carries load &mdash; not just in the clinic, but long
              after you leave it.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              All under one roof: acupuncture to relieve tension, physiotherapy
              to rebuild strength, and biomechanical orthotic products to support
              your body beyond the treatment room.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/25 transition-all duration-200"
              >
                Start Your Assessment
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/#journey"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
              >
                See the Journey
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="space-y-4">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative flex gap-5 p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-md border border-transparent hover:border-gray-100 transition-all duration-300 group"
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 gradient-green rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-forest/20 group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-0.5 h-4 bg-gradient-to-b from-green-forest/30 to-green-sage/30 mx-auto mt-2" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-green-forest/60 uppercase tracking-wider">
                        Step {step.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

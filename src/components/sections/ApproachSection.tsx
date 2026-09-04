"use client";

import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

const steps = [
  {
    number: "01",
    title: "Acupuncture",
    description:
      "Relieve tension and support circulation through targeted therapeutic techniques.",
  },
  {
    number: "02",
    title: "Physiotherapy",
    description:
      "Rebuild strength and movement with personalized rehabilitation protocols.",
  },
  {
    number: "03",
    title: "Biomechanical Orthotics",
    description:
      "Custom orthotic products to support your body beyond the treatment room.",
  },
];

export default function ApproachSection() {
  return (
    <section id="approach" className="section-until bg-parchment">
      <div className="container-until">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <AnimatedSection direction="left">
            <p className="mono-caption text-olive-branch mb-5">
              [ Three solutions. One recovery plan. ]
            </p>
            <h2 className="text-heading font-display text-ink mb-8">
              Not a Product.
              <br />
              A Recovery System.
            </h2>
            <p className="text-body text-ink/70 mb-6">
              Most brands stop at comfort. Vividus starts at structure. The
              Vividus Structural Rebuild System (VSRS) rebuilds how your body
              moves and carries load &mdash; not just in the clinic, but long
              after you leave it.
            </p>
            <p className="text-body text-ink/70 mb-10">
              All under one roof: acupuncture to relieve tension, physiotherapy
              to rebuild strength, and biomechanical orthotic products to
              support your body beyond the treatment room.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/book" className="btn-pill">
                Start Your Assessment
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
              <Link href="/#journey" className="btn-pill-ghost">
                See the Journey
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="divide-y divide-ink border-y border-ink">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="py-8 grid grid-cols-[auto_1fr] gap-6 items-start"
                >
                  <span className="mono-caption text-olive-branch pt-1">
                    | {step.number} |
                  </span>
                  <div>
                    <h3 className="text-subheading font-display text-ink mb-2">
                      {step.title}
                    </h3>
                    <p className="text-body text-ink/70">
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
"use client";

import Link from "next/link";
import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";

const values = [
  {
    title: "Patient-Centered Approach",
    description: "Every treatment plan is tailored to your individual needs and lifestyle.",
  },
  {
    title: "Advanced Technology",
    description: "State-of-the-art diagnostic and treatment equipment for optimal outcomes.",
  },
  {
    title: "Compassionate Care",
    description: "We treat every patient with dignity, respect, and genuine concern for their wellbeing.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-until bg-paper border-y border-ink">
      <div className="container-until">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimatedSection direction="left">
            <div className="relative">
              <p className="label-olive mb-3">[ The studio ]</p>
              <div className="rounded-[32px] overflow-hidden aspect-[4/3] relative border border-ink">
                <Image
                  src="https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=900&h=680&fit=crop"
                  alt="Nurse assisting patient"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="absolute -bottom-6 left-6 bg-parchment border border-ink rounded-full px-5 py-3">
                <p className="mono-caption text-olive-branch">
                  10+ years of trusted care
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <p className="mono-caption text-olive-branch mb-5">
              [ The founders ]
            </p>
            <h2 className="text-heading font-display text-ink mb-8">
              Where the Two Paths Meet
            </h2>
            <p className="text-body text-ink/70 mb-5">
              Vividus wasn&apos;t built in a boardroom. It was built in a
              treatment room &mdash; by two people who had spent years watching
              the same problem from opposite ends, and finally ended up in the
              same place at the same time.
            </p>
            <p className="text-body text-ink/70 mb-10">
              We listen before we treat. We understand before we recommend. We
              care beyond the treatment room. We&apos;re committed to your
              recovery &mdash; not just your appointment. In Vividus, you are
              not alone.
            </p>

            <div className="divide-y divide-ink/20 border-y border-ink/20 mb-10">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="py-5 grid grid-cols-[auto_1fr] gap-5 items-baseline"
                >
                  <span className="mono-caption text-olive-branch">
                    | {index + 1} |
                  </span>
                  <div>
                    <h4 className="text-subheading font-display text-ink mb-1">
                      {value.title}
                    </h4>
                    <p className="text-body-sm text-ink/70">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/#approach" className="btn-pill">
              Our Full Story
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
      </div>
    </section>
  );
}
"use client";

import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

interface CtaBannerProps {
  clinicPhone?: string;
}

export default function CtaBanner({ clinicPhone }: CtaBannerProps) {
  return (
    <section className="section-until bg-parchment">
      <hr className="sunset-rule" />
      <div className="container-until text-center">
        <AnimatedSection>
          <h2 className="text-heading-lg font-display text-ink mb-5">
            Your Feet Carry You Every Day.
            <br />
            <span className="text-olive-branch">Let Us Carry You Forward.</span>
          </h2>
          <p className="text-body text-ink/70 max-w-xl mx-auto mb-10">
            Book your comprehensive foot assessment today and discover why
            hundreds of patients trust Vividus Wellness for their recovery.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/book" className="btn-pill">
              Book Your Foot Assessment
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
            {clinicPhone && (
              <a
                href={`tel:${clinicPhone}`}
                className="btn-pill-ghost"
              >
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
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
                Speak With Our Team
              </a>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
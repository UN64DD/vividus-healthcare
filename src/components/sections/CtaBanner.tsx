"use client";

import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

interface CtaBannerProps {
  clinicPhone?: string;
}

export default function CtaBanner({ clinicPhone }: CtaBannerProps) {
  return (
    <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #467a35 0%, #0F766E 50%, #14B8A6 100%)' }}>
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-lime-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-sage/10 rounded-full blur-3xl" />
      </div>
      <div className="container-custom relative z-10 text-center">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Your Feet Carry You Every Day.
            <br />
            <span className="text-lime-accent">Let Us Carry You Forward.</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
            Book your comprehensive foot assessment today and discover why
            hundreds of patients trust Vividus Wellness for their recovery.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-green-forest font-semibold rounded-xl hover:bg-lime-accent/20 hover:shadow-xl transition-all duration-300"
            >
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
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
            {clinicPhone && (
              <a
                href={`tel:${clinicPhone}`}
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/30 transition-all duration-300"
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
                    strokeWidth={2}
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

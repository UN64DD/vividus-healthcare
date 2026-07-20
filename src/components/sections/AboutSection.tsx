"use client";

import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

export default function AboutSection() {
  return (
    <section id="about" className="section-padding section-green-cream">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="rounded-3xl p-12 flex items-center justify-center aspect-[4/3]" style={{ background: 'linear-gradient(135deg, rgba(70,122,53,0.08), rgba(163,198,168,0.15))' }}>
                <div className="text-center">
                  <div className="w-20 h-20 gradient-green rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-forest/20">
                    <svg
                      className="w-10 h-10 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Vividus Wellness
                  </h3>
                  <p className="text-gray-500">
                    Excellence in Podiatric Medicine
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-green-sage/30">
                <div className="flex items-center gap-3">
                  <div className="icon-green">
                    <svg
                      className="w-5 h-5 text-green-forest"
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
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Certified Experts
                    </p>
                    <p className="text-xs text-gray-500">
                      Board-certified podiatrists
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-xl p-4 border border-green-sage/30">
                <div className="flex items-center gap-3">
                  <div className="icon-green">
                    <svg
                      className="w-5 h-5 text-green-forest"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      10+ Years
                    </p>
                    <p className="text-xs text-gray-500">
                      of trusted care
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <span className="inline-block px-4 py-1.5 bg-green-mint text-green-forest text-xs font-semibold tracking-wide uppercase rounded-full mb-4">
              The Founders
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Where the Two Paths Meet
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Vividus wasn&apos;t built in a boardroom. It was built in a
              treatment room &mdash; by two people who had spent years watching
              the same problem from opposite ends, and finally ended up in the
              same place at the same time.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              We listen before we treat. We understand before we recommend. We
              care beyond the treatment room. We&apos;re committed to your
              recovery &mdash; not just your appointment. In Vividus, you are
              not alone.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="icon-green flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-green-forest"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Patient-Centered Approach
                  </h4>
                  <p className="text-sm text-gray-500">
                    Every treatment plan is tailored to your individual needs
                    and lifestyle.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="icon-green flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-green-forest"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Advanced Technology
                  </h4>
                  <p className="text-sm text-gray-500">
                    State-of-the-art diagnostic and treatment equipment for
                    optimal outcomes.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="icon-green flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-green-forest"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Compassionate Care
                  </h4>
                  <p className="text-sm text-gray-500">
                    We treat every patient with dignity, respect, and genuine
                    concern for their wellbeing.
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/#approach"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-forest text-white font-semibold rounded-xl hover:bg-green-deep hover:shadow-lg hover:shadow-green-forest/25 transition-all duration-200"
            >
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
                  strokeWidth={2}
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

"use client";

import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const practitioners = [
  {
    name: "Dr. Sarah Mitchell",
    title: "Lead Podiatrist",
    specialty: "Biomechanics & Gait Analysis",
    bio: "Board-certified podiatrist with over 12 years of experience in advanced foot mechanics and rehabilitation.",
    initials: "SM",
    gradient: "gradient-green",
  },
  {
    name: "Dr. James Chen",
    title: "Sports Podiatrist",
    specialty: "Sports Injuries & Recovery",
    bio: "Specialist in athletic foot care, helping active individuals return to peak performance.",
    initials: "JC",
    gradient: "gradient-green-dark",
  },
  {
    name: "Dr. Emily Rodriguez",
    title: "Diabetic Care Specialist",
    specialty: "Diabetic Foot Health",
    bio: "Dedicated to preventing complications and maintaining foot health for diabetic patients.",
    initials: "ER",
    gradient: "gradient-green",
  },
  {
    name: "Dr. Michael Thompson",
    title: "Orthotic Engineer",
    specialty: "Custom Orthotics & Biomechanics",
    bio: "Combines engineering precision with clinical expertise to create custom orthotic solutions.",
    initials: "MT",
    gradient: "gradient-green-dark",
  },
];

export default function TeamSection() {
  return (
    <section className="section-padding section-green-cream">
      <div className="container-custom">
        <SectionHeading
          badge="Our Team"
          title="Meet Our Practitioners"
          subtitle="Experienced professionals dedicated to your foot health and recovery."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {practitioners.map((person, index) => (
            <AnimatedSection key={person.name} delay={index * 0.1}>
              <div className="card p-6 h-full flex flex-col text-center group">
                <div className="relative mx-auto mb-4">
                  <div
                    className={`w-24 h-24 bg-gradient-to-br ${person.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}
                  >
                    <span className="text-white font-bold text-2xl">
                      {person.initials}
                    </span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-sage rounded-lg flex items-center justify-center border-2 border-white">
                    <svg
                      className="w-4 h-4 text-green-deep"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>

                <h3 className="font-bold text-gray-900 mb-1">{person.name}</h3>
                <p className="text-sm font-medium text-green-forest mb-1">
                  {person.title}
                </p>
                <p className="text-xs text-gray-400 mb-3">
                  {person.specialty}
                </p>
                <p className="text-sm text-gray-500 leading-relaxed flex-1 mb-4">
                  {person.bio}
                </p>

                <Link
                  href="/book"
                  className="text-sm font-semibold text-green-forest hover:text-green-deep transition-colors inline-flex items-center justify-center gap-1 group/link"
                >
                  Book with {person.name.split(" ")[1]}
                  <svg
                    className="w-4 h-4 group-hover/link:translate-x-0.5 transition-transform"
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
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const practitioners = [
  {
    name: "Dr. Sarah Mitchell",
    title: "Lead Podiatrist",
    specialty: "Biomechanics & Gait Analysis",
    bio: "Board-certified podiatrist with over 12 years of experience in advanced foot mechanics and rehabilitation.",
    image: "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=600&h=650&fit=crop",
  },
  {
    name: "Dr. James Chen",
    title: "Sports Podiatrist",
    specialty: "Sports Injuries & Recovery",
    bio: "Specialist in athletic foot care, helping active individuals return to peak performance.",
    image: "https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=600&h=650&fit=crop",
  },
  {
    name: "Dr. Emily Rodriguez",
    title: "Diabetic Care Specialist",
    specialty: "Diabetic Foot Health",
    bio: "Dedicated to preventing complications and maintaining foot health for diabetic patients.",
    image: "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=600&h=650&fit=crop",
  },
  {
    name: "Dr. Michael Thompson",
    title: "Orthotic Engineer",
    specialty: "Custom Orthotics & Biomechanics",
    bio: "Combines engineering precision with clinical expertise to create custom orthotic solutions.",
    image: "https://images.pexels.com/photos/5215025/pexels-photo-5215025.jpeg?auto=compress&cs=tinysrgb&w=600&h=650&fit=crop",
  },
];

export default function TeamSection() {
  return (
    <section className="section-until bg-paper border-y border-ink">
      <div className="container-until">
        <SectionHeading
          badge="Our Team"
          title="Meet Our Practitioners"
          subtitle="Experienced professionals dedicated to your foot health and recovery."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {practitioners.map((person, index) => (
            <AnimatedSection key={person.name} delay={index * 0.1}>
              <div className="h-full">
                <p className="label-olive mb-2">| {index + 1} |</p>
                <div className="bg-parchment border border-ink rounded-[32px] overflow-hidden shadow-subtle">
                  <div className="relative aspect-[4/4.3] overflow-hidden">
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-subheading font-display text-ink mb-1">
                      {person.name}
                    </h3>
                    <p className="mono-caption text-olive-branch mb-3">
                      {person.title}
                    </p>
                    <p className="text-caption text-ink/60 mb-4">
                      {person.specialty}
                    </p>
                    <p className="text-body-sm text-ink/70 leading-relaxed mb-5">
                      {person.bio}
                    </p>
                    <Link
                      href="/book"
                      className="btn-pill-ghost w-full text-center"
                    >
                      Book with {person.name.split(" ")[1]}
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
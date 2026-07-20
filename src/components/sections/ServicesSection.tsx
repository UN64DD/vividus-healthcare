"use client";

import Link from "next/link";
import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

interface DisplayService {
  id: string;
  title: string;
  name: string;
  description: string | null;
  icon: string;
  duration: number;
  price: number | null;
  image: string;
}

const defaultServices: DisplayService[] = [
  {
    id: "general-podiatry",
    title: "General Podiatry",
    name: "General Podiatry",
    description: "Comprehensive foot health assessments, nail care, callus removal, and treatment for common foot conditions.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    duration: 30,
    price: null,
    image: "https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
  },
  {
    id: "diabetic-foot-care",
    title: "Diabetic Foot Care",
    name: "Diabetic Foot Care",
    description: "Specialized monitoring and preventive care for diabetic patients to maintain foot health and prevent complications.",
    icon: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z",
    duration: 45,
    price: null,
    image: "https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
  },
  {
    id: "sports-injury",
    title: "Sports Injury Treatment",
    name: "Sports Injury Treatment",
    description: "Expert diagnosis and rehabilitation for sports-related foot and ankle injuries to get you back in the game.",
    icon: "M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z",
    duration: 60,
    price: null,
    image: "https://images.pexels.com/photos/7108344/pexels-photo-7108344.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
  },
  {
    id: "nail-skin-care",
    title: "Nail & Skin Care",
    name: "Nail & Skin Care",
    description: "Professional treatment for ingrown toenails, fungal infections, warts, and dermatological foot conditions.",
    icon: "M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5",
    duration: 30,
    price: null,
    image: "https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
  },
  {
    id: "heel-arch-pain",
    title: "Heel & Arch Pain",
    name: "Heel & Arch Pain",
    description: "Advanced treatment for plantar fasciitis, heel spurs, and arch-related discomfort using modern techniques.",
    icon: "M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18",
    duration: 45,
    price: null,
    image: "https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
  },
  {
    id: "custom-orthotics",
    title: "Custom Orthotics",
    name: "Custom Orthotics",
    description: "Personalized biomechanical assessments and custom-made orthotic devices for optimal foot support and alignment.",
    icon: "M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9",
    duration: 60,
    price: null,
    image: "https://images.pexels.com/photos/7108344/pexels-photo-7108344.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
  },
];

export default function ServicesSection({
  services,
}: {
  services: { id: string; name: string; description: string | null; duration: number; price: number | null }[];
}) {
  const displayServices =
    services.length > 0
      ? services.map((s, i) => ({
          ...s,
          title: s.name,
          icon: defaultServices[i % defaultServices.length].icon,
          image: defaultServices[i % defaultServices.length].image,
        }))
      : defaultServices;

  return (
    <section id="services" className="section-padding section-green-light">
      <div className="container-custom">
        <SectionHeading
          badge="What We Offer"
          title="Our Services"
          subtitle="Comprehensive foot healthcare delivered by experienced professionals using the latest techniques and technology."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayServices.map((service, index) => (
            <AnimatedSection key={service.id} delay={index * 0.1}>
              <div className="card-green h-full flex flex-col group overflow-hidden">
                {index === 0 && (
                  <span className="badge-lime self-start mt-6 ms-6 mb-0">
                    Most Popular
                  </span>
                )}

                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-deep/30 to-transparent" />
                </div>

                <div className="p-8 flex flex-col flex-1">
                  <div className="icon-green mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-7 h-7 text-green-forest"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d={service.icon}
                      />
                    </svg>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>

                {service.description && (
                  <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-1">
                    {service.description}
                  </p>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-green-sage/20">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4 text-green-forest"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {service.duration} min
                    </span>
                    {service.price != null && (
                      <span className="font-bold text-green-forest text-base">
                        ${service.price}
                      </span>
                    )}
                  </div>
                  <Link
                    href="/book"
                    className="text-sm font-semibold text-green-forest hover:text-green-deep transition-colors inline-flex items-center gap-1 group/link"
                  >
                    Book Assessment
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
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import AnimatedSection from "./AnimatedSection";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <AnimatedSection
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : "text-left"}`}
    >
      {badge && (
        <span
          className={`mono-caption mb-4 block ${
            light ? "text-white/80" : "text-olive-branch"
          }`}
        >
          [ {badge.toLowerCase()} ]
        </span>
      )}
      <h2
        className={`text-heading font-display mb-4 ${
          light ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-body max-w-2xl ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/70" : "text-ink/70"}`}
        >
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  );
}
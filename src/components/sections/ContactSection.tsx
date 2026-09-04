"use client";

import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

interface ContactSectionProps {
  settings: Record<string, string>;
}

export default function ContactSection({ settings }: ContactSectionProps) {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formSubmitting, setFormSubmitting] = useState(false);

  const clinicPhone = settings.clinic_phone || "+60 11-1062 2828";
  const clinicEmail = settings.clinic_email || "vividuscustomerservice@gmail.com";
  const clinicAddress = settings.clinic_address || "6-0, Lorong Batu Nilam 3b, Bandar Bukit Tinggi 1, 41200 Klang, Selangor";

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);
    setTimeout(() => {
      setFormSubmitting(false);
      setContactForm({ name: "", email: "", phone: "", message: "" });
    }, 1500);
  };

  const fieldLabel = "block mono-caption text-ink mb-2";

  return (
    <section id="contact" className="section-until bg-parchment">
      <div className="container-until">
        <SectionHeading
          badge="Get in Touch"
          title="Contact Us"
          subtitle="Have a question or ready to book? We'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <AnimatedSection direction="left" className="lg:col-span-3">
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className={fieldLabel}>
                    Full Name <span className="text-ink/40">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    className="input-until"
                    placeholder="Your full name"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={fieldLabel}>
                    Email Address <span className="text-ink/40">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    className="input-until"
                    placeholder="you@example.com"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        email: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-phone" className={fieldLabel}>
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  className="input-until"
                  placeholder="+60 11-1062 2828"
                  value={contactForm.phone}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, phone: e.target.value })
                  }
                />
              </div>
              <div>
                <label htmlFor="contact-message" className={fieldLabel}>
                  Message <span className="text-ink/40">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  className="input-until resize-none"
                  placeholder="How can we help you?"
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm({
                      ...contactForm,
                      message: e.target.value,
                    })
                  }
                />
              </div>
              <div className="flex items-center gap-4">
                <button type="submit" disabled={formSubmitting} className="btn-pill">
                  {formSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="w-4 h-4 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Your Message"
                  )}
                </button>
                <span className="text-caption text-ink/60">
                  We respond within 24 hours
                </span>
              </div>
            </form>
          </AnimatedSection>

          <AnimatedSection direction="right" className="lg:col-span-2">
            <div className="space-y-6">
              {/* Map */}
              <div className="rounded-[32px] overflow-hidden border border-ink h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.3149362767813!2d101.43203817587457!3d3.009718753992059!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cdad7e16a711cb%3A0x14f1d6aaeb374c16!2sVividus%20Wellness!5e0!3m2!1sen!2smy!4v1784540335472!5m2!1sen!2smy"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Vividus Wellness Location"
                />
              </div>

              <div className="bg-paper border border-ink rounded-[32px] p-8">
                <h3 className="text-subheading font-display text-ink mb-6">
                  Clinic Information
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <p className="mono-caption text-olive-branch mt-0.5">
                      Address
                    </p>
                    <p className="text-body-sm text-ink/70">{clinicAddress}</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <p className="mono-caption text-olive-branch mt-0.5">
                      Phone
                    </p>
                    <a
                      href={`tel:${clinicPhone}`}
                      className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
                    >
                      {clinicPhone}
                    </a>
                  </div>
                  <div className="flex items-start gap-4">
                    <p className="mono-caption text-olive-branch mt-0.5">
                      Email
                    </p>
                    <a
                      href={`mailto:${clinicEmail}`}
                      className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors break-all"
                    >
                      {clinicEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-paper border border-ink rounded-[32px] p-8">
                <h3 className="text-subheading font-display text-ink mb-5">
                  Opening Hours
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="mono-caption text-ink/60">Mon - Fri</span>
                    <span className="text-body-sm font-medium text-ink">
                      8:00 AM - 6:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="mono-caption text-ink/60">Saturday</span>
                    <span className="text-body-sm font-medium text-ink">
                      9:00 AM - 2:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="mono-caption text-ink/60">Sunday</span>
                    <span className="text-body-sm font-medium text-ink">
                      Closed
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-parchment border border-ink rounded-[32px] p-8">
                <h3 className="text-subheading font-display text-ink mb-3">
                  Emergency Contact
                </h3>
                <p className="text-body-sm text-ink/70 mb-4">
                  For urgent after-hours foot emergencies, please call our
                  emergency line.
                </p>
                <a
                  href="tel:911"
                  className="inline-flex items-center gap-2 text-body-sm font-medium text-olive-branch hover:text-ink transition-colors"
                >
                  Call Emergency Line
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
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
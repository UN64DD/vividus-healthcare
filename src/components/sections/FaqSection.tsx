"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const categories = ["All", "General", "Treatment", "Booking", "Insurance"];

const faqData = [
  {
    category: "Treatment",
    question: "What is biomechanical assessment?",
    answer:
      "A biomechanical assessment evaluates how your feet, ankles, and lower limbs function during movement. We use advanced gait analysis and pressure mapping to identify structural issues that may be causing pain or dysfunction. This comprehensive evaluation forms the foundation of your personalized treatment plan.",
  },
  {
    category: "Treatment",
    question: "How do custom orthotics work?",
    answer:
      "Custom orthotics are precision-made devices designed specifically for your feet. Unlike over-the-counter inserts, they're engineered based on your unique biomechanical profile to correct alignment issues, redistribute pressure, and support optimal foot function. They work by addressing the root cause of your condition, not just masking symptoms.",
  },
  {
    category: "General",
    question: "What conditions do you treat?",
    answer:
      "We specialize in a wide range of foot and ankle conditions including plantar fasciitis, bunions, ingrown toenails, diabetic foot care, sports injuries, heel spurs, fungal infections, gait abnormalities, and general foot health maintenance. Our biomechanical approach is particularly effective for chronic conditions that haven't responded to standard treatment.",
  },
  {
    category: "Booking",
    question: "How do I book an appointment?",
    answer:
      "Simply click the 'Book Your Foot Assessment' button on our website, select your preferred service, choose a convenient date and time, and fill in your details. You'll receive a booking reference number that you can use to manage your appointment. The entire process takes just a minute.",
  },
  {
    category: "Booking",
    question: "What should I bring to my appointment?",
    answer:
      "Please bring a valid form of identification, any relevant medical records or referral letters, your insurance information (if applicable), and a list of any medications you're currently taking. Wear comfortable clothing that allows easy access to your feet, and if possible, bring the shoes you wear most often.",
  },
  {
    category: "Insurance",
    question: "Do you accept insurance?",
    answer:
      "We accept most major insurance plans. Please contact our office with your insurance details prior to your appointment, and we'll be happy to verify your coverage. We also offer flexible payment options for uninsured patients and can provide documentation for out-of-network reimbursement.",
  },
  {
    category: "General",
    question: "Is parking available?",
    answer:
      "Yes, we provide complimentary parking for all patients. Our clinic is also easily accessible by public transportation. If you need assistance with directions, please don't hesitate to call our office.",
  },
  {
    category: "Booking",
    question: "Can I reschedule or cancel my appointment?",
    answer:
      "Yes, you can reschedule or cancel your appointment using your booking reference number. We kindly ask for at least 24 hours' notice for cancellations or rescheduling to allow us to serve other patients.",
  },
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredFaqs =
    activeCategory === "All"
      ? faqData
      : faqData.filter((faq) => faq.category === activeCategory);

  return (
    <section id="faq" className="section-until bg-parchment">
      <div className="container-until">
        <SectionHeading
          badge="FAQ"
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about our services, booking process, and what to expect during your visit."
        />

        {/* Category filters */}
        <AnimatedSection className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setOpenFaq(null);
              }}
              className={`px-5 py-2 rounded-full text-[14px] font-medium tracking-[-0.35px] border transition-all duration-200 ${
                activeCategory === category
                  ? "bg-ink text-paper border-ink"
                  : "bg-transparent text-ink border-ink/40 hover:border-ink"
              }`}
            >
              {category}
            </button>
          ))}
        </AnimatedSection>

        <div className="max-w-3xl mx-auto space-y-4">
          <AnimatePresence mode="wait">
            {filteredFaqs.map((faq, index) => {
              const globalIndex = faqData.indexOf(faq);
              return (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                >
                  <div className="bg-paper border border-ink rounded-3xl overflow-hidden">
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === globalIndex ? null : globalIndex)
                      }
                      className="w-full flex items-center justify-between p-6 text-left"
                      aria-expanded={openFaq === globalIndex}
                    >
                      <div className="flex items-center gap-4">
                        <span className="label-olive hidden sm:block">
                          [{faq.category.toLowerCase()}]
                        </span>
                        <span className="font-display text-subheading text-ink pr-4">
                          {faq.question}
                        </span>
                      </div>
                      <span
                        className={`mono-caption text-olive-branch flex-shrink-0 transition-transform duration-300 ${
                          openFaq === globalIndex ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                    <AnimatePresence>
                      {openFaq === globalIndex && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="px-6 pb-6">
                            <p className="text-body text-ink/70 leading-relaxed border-t border-ink/15 pt-5">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
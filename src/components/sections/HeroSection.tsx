"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-ink">
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop"
          alt="Nurse assisting a patient to walk"
          fill
          sizes="100vw"
          className="object-cover"
          unoptimized
          priority
        />
      </motion.div>

      <div className="container-until relative z-10 w-full pb-16 md:pb-24 pt-40">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mono-caption text-olive-branch mb-5"
        >
          [ Now accepting new patients ]
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-hero font-display font-normal text-white mb-8 max-w-4xl"
        >
          Walk Freely.
          <br />
          Live Vividly.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-body text-white/90 max-w-xl mb-10"
        >
          Not a product. A recovery system. The Vividus Structural Rebuild
          System (VSRS) rebuilds how your body moves &mdash; not just in the
          clinic, but long after you leave it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/book"
            className="btn-pill bg-white"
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
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
          <Link
            href="/#approach"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/70 px-6 py-3 text-[14px] font-medium tracking-[-0.35px] text-white hover:bg-white/10 transition-all duration-200"
          >
            Explore Our Approach
          </Link>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="mono-caption absolute bottom-6 right-6 md:bottom-8 md:right-10 text-white z-10"
      >
        [ Scroll to discover ]
      </motion.p>
    </section>
  );
}
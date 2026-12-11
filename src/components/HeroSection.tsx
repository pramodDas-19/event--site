"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#292622]"
    >
      {/* Background Image with subtle editorial scale */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="/images/curated/hero-enhanced-2.jpg"
          alt="Luxury Indian wedding floral mandap in a heritage palace courtyard"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Light Editorial Overlay that preserves the photo's warm glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#292622]/35 via-[#292622]/20 to-[#292622]/55" />

      {/* Subtle localized radial scrim behind text only, keeping outer photo radiant */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(25,20,16,0.48)_0%,rgba(25,20,16,0.18)_48%,transparent_80%)]" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-24 pb-20 text-center text-white sm:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 text-[11px] font-semibold tracking-[0.34em] uppercase text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] sm:text-xs"
        >
          WEDDINGS &bull; CELEBRATIONS &bull; EXPERIENCES
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-serif text-4xl font-medium leading-[1.12] tracking-tight text-white drop-shadow-[0_3px_16px_rgba(0,0,0,0.7)] sm:text-6xl md:text-7xl"
        >
          Your Story.
          <br />
          <span className="font-editorial italic font-medium text-white drop-shadow-[0_3px_16px_rgba(0,0,0,0.75)]">
            Our Artistry.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mx-auto mt-7 max-w-2xl text-sm font-normal leading-relaxed text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-base md:text-lg"
        >
          We transform your dreams into extraordinary celebrations, crafting
          timeless experiences filled with beauty, emotion, and unforgettable
          memories.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
        >
          <button
            type="button"
            onClick={() => scrollToSection("#services")}
            className="w-full cursor-pointer border border-[#B69A72] bg-[#B69A72] px-8 py-4 text-xs font-semibold tracking-[0.22em] uppercase text-white shadow-md transition-all duration-300 hover:bg-[#a18660] sm:w-auto"
          >
            EXPLORE OUR SERVICES
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("#contact")}
            className="w-full cursor-pointer border border-white/85 bg-[#292622]/40 px-8 py-4 text-xs font-semibold tracking-[0.22em] uppercase text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-[#292622] sm:w-auto"
          >
            PLAN YOUR EVENT
          </button>
        </motion.div>
      </div>

      {/* Subtle Scroll-Down Indicator */}
      <motion.button
        type="button"
        aria-label="Scroll down to About section"
        onClick={() => scrollToSection("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-2 text-white/75 transition-colors hover:text-white"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 stroke-[1.25]" />
        </motion.div>
      </motion.button>
    </section>
  );
}

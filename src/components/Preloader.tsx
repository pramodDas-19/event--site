"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND_CONFIG } from "@/data/atelierData";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const minDisplayMs = 1500;
    const start = performance.now();
    let timerId: ReturnType<typeof setTimeout>;

    const hidePreloader = () => {
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, minDisplayMs - elapsed);
      timerId = setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = "";
      }, remaining);
    };

    if (document.readyState === "complete") {
      hidePreloader();
    } else {
      window.addEventListener("load", hidePreloader, { once: true });
    }

    return () => {
      clearTimeout(timerId);
      window.removeEventListener("load", hidePreloader);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="atelier-preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8F5EF] px-6 text-[#292622]"
          aria-label="Loading The Wedding Atelier"
          role="status"
        >
          {/* Subtle Architectural Corner Hairlines */}
          <div className="pointer-events-none absolute inset-6 border border-[#E8DED0]/80 sm:inset-10" />

          {/* Monogram Emblem with Rotating Champagne Ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32"
          >
            {/* Outer rotating champagne arc */}
            <motion.svg
              viewBox="0 0 120 120"
              className="absolute inset-0 h-full w-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <circle
                cx="60"
                cy="60"
                r="57"
                fill="none"
                stroke="#E8DED0"
                strokeWidth="1"
              />
              <circle
                cx="60"
                cy="60"
                r="57"
                fill="none"
                stroke="#B69A72"
                strokeWidth="1.5"
                strokeDasharray="90 270"
                strokeLinecap="round"
              />
            </motion.svg>

            {/* Circular White Badge with WA Logo */}
            <div className="flex h-22 w-22 items-center justify-center rounded-full bg-white p-1.5 shadow-sm ring-1 ring-[#B69A72]/25 sm:h-24 sm:w-24">
              <img
                src="/images/logo-wa.png"
                alt="The Wedding Atelier Logo"
                className="h-full w-full object-contain"
              />
            </div>
          </motion.div>

          {/* Brand Wordmark & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-center"
          >
            <p className="font-serif text-base font-medium tracking-[0.28em] uppercase text-[#292622] sm:text-lg">
              {BRAND_CONFIG.name}
            </p>
            <p className="mt-2 font-editorial text-lg italic text-[#735B48] sm:text-xl">
              {BRAND_CONFIG.tagline}
            </p>
          </motion.div>

          {/* Champagne Gold Progress Hairline */}
          <div className="mt-8 h-[1px] w-44 overflow-hidden bg-[#E8DED0] sm:w-56">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left bg-[#B69A72]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

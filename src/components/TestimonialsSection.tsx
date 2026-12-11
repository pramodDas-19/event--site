"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/atelierData";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="bg-[#E8DED0]/65 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center"
        >
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#735B48]">
            CLIENT EXPERIENCES &bull; DEMO TESTIMONIALS
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal text-[#292622] sm:text-4xl lg:text-5xl">
            Words From{" "}
            <span className="font-editorial italic text-[#735B48]">
              Our Clients
            </span>
          </h2>
          <div className="mx-auto mt-6 h-[1px] w-16 bg-[#B69A72]" />
        </motion.div>

        {/* Desktop 3-Card Grid (with active highlight) */}
        <div className="mt-16 hidden grid-cols-3 gap-8 lg:grid">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
                onClick={() => setActiveIndex(idx)}
                className={`flex cursor-pointer flex-col justify-between border p-10 transition-all duration-300 ${
                  isActive
                    ? "border-[#B69A72] bg-white"
                    : "border-[#D9CEBE] bg-[#F8F5EF]/90 hover:border-[#B69A72]/60"
                }`}
              >
                <div>
                  <span className="font-editorial text-5xl leading-none text-[#B69A72]">
                    &ldquo;
                  </span>
                  <p className="mt-3 font-editorial text-xl leading-relaxed italic text-[#292622]">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#E8DED0] pt-6">
                  <p className="font-serif text-base text-[#292622]">
                    {item.client}
                  </p>
                  <p className="mt-1 text-[11px] font-medium tracking-[0.2em] uppercase text-[#735B48]">
                    {item.eventType}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Mobile / Tablet Carousel View */}
        <div className="mt-14 lg:hidden">
          <div className="relative overflow-hidden border border-[#B69A72]/60 bg-white p-8 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.article
                key={TESTIMONIALS[activeIndex].id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col justify-between"
              >
                <div>
                  <span className="font-editorial text-5xl leading-none text-[#B69A72]">
                    &ldquo;
                  </span>
                  <p className="mt-3 font-editorial text-xl leading-relaxed italic text-[#292622]">
                    {TESTIMONIALS[activeIndex].quote}
                  </p>
                </div>
                <div className="mt-8 border-t border-[#E8DED0] pt-6">
                  <p className="font-serif text-base text-[#292622]">
                    {TESTIMONIALS[activeIndex].client}
                  </p>
                  <p className="mt-1 text-[11px] font-medium tracking-[0.2em] uppercase text-[#735B48]">
                    {TESTIMONIALS[activeIndex].eventType}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#735B48]/40 text-[#292622] transition-colors hover:border-[#B69A72] hover:bg-[#B69A72] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2.5">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View testimonial ${idx + 1}`}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-7 bg-[#B69A72]"
                    : "w-2 bg-[#735B48]/30 hover:bg-[#735B48]/60"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#735B48]/40 text-[#292622] transition-colors hover:border-[#B69A72] hover:bg-[#B69A72] hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

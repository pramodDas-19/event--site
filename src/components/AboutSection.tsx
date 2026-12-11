"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HIGHLIGHTS = [
  "Personalised Experiences",
  "Thoughtful Planning",
  "Flawless Execution",
];

export function AboutSection() {
  const scrollToServices = () => {
    const el = document.querySelector("#services");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="bg-[#F8F5EF] py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left: Luxury Wedding Photography */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E8DED0]">
            <img
              src="/images/curated/hero-petals-couple.jpg"
              alt="Luxury Indian wedding couple surrounded by floral petals"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          {/* Subtle Architectural Gold Frame Accent */}
          <div className="pointer-events-none absolute -right-4 -bottom-4 hidden h-full w-full border border-[#B69A72]/40 sm:block" />
        </motion.div>

        {/* Right: Editorial Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:pl-6"
        >
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#B69A72]">
            WHO WE ARE
          </p>

          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-[#292622] sm:text-4xl lg:text-5xl">
            Creating Moments That{" "}
            <span className="font-editorial italic text-[#735B48]">
              Last Forever
            </span>
          </h2>

          <p className="mt-6 text-base leading-relaxed text-[#292622]/80">
            We believe every celebration tells a unique story. Our team combines
            creativity, thoughtful planning, and flawless execution to bring
            extraordinary experiences to life.
          </p>

          {/* Three Small Highlights */}
          <div className="mt-9 space-y-4 border-t border-[#E8DED0] pt-8">
            {HIGHLIGHTS.map((item, idx) => (
              <div key={item} className="flex items-center gap-4">
                <span className="font-serif text-xs text-[#B69A72]">
                  0{idx + 1}
                </span>
                <span className="h-[1px] w-6 bg-[#B69A72]/60" />
                <span className="text-sm font-medium tracking-wide text-[#292622]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Decorative Line & CTA */}
          <div className="mt-10 flex items-center gap-6">
            <span className="h-[1px] w-14 bg-[#B69A72]" />
            <button
              type="button"
              onClick={scrollToServices}
              className="group inline-flex cursor-pointer items-center gap-3 text-xs font-medium tracking-[0.22em] uppercase text-[#292622] transition-colors hover:text-[#B69A72]"
            >
              <span>DISCOVER OUR STORY</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

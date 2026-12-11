"use client";

import { motion } from "framer-motion";
import { Sparkles, Palette, Handshake, ShieldCheck } from "lucide-react";
import { WHY_CHOOSE_ITEMS, WhyChooseItem } from "@/data/atelierData";

function FeatureIcon({ name }: { name: WhyChooseItem["iconName"] }) {
  const iconClass = "h-5 w-5 stroke-[1.35] text-[#B69A72]";
  switch (name) {
    case "sparkles":
      return <Sparkles className={iconClass} />;
    case "palette":
      return <Palette className={iconClass} />;
    case "handshake":
      return <Handshake className={iconClass} />;
    case "shield-check":
      return <ShieldCheck className={iconClass} />;
  }
}

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="border-t border-[#E8DED0] bg-[#F8F5EF] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#B69A72]">
            THE ATELIER DIFFERENCE
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal text-[#292622] sm:text-4xl lg:text-5xl">
            Every Detail{" "}
            <span className="font-editorial italic text-[#735B48]">
              Matters
            </span>
          </h2>
          <div className="mx-auto mt-6 h-[1px] w-16 bg-[#B69A72]" />
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              className="group border border-[#E8DED0] bg-white/60 p-8 transition-all duration-300 hover:border-[#B69A72]/70 hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl font-normal text-[#B69A72]">
                  {item.number}
                </span>
                <div className="flex h-10 w-10 items-center justify-center border border-[#E8DED0] bg-[#F8F5EF] transition-colors duration-300 group-hover:border-[#B69A72]">
                  <FeatureIcon name={item.iconName} />
                </div>
              </div>

              <h3 className="mt-8 font-serif text-xl font-normal text-[#292622]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#292622]/75">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

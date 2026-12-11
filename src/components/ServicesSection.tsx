"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/data/atelierData";

export function ServicesSection() {
  return (
    <section id="services" className="bg-[#E8DED0]/65 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#735B48]">
            WHAT WE DO
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal text-[#292622] sm:text-4xl lg:text-5xl">
            Celebrations,{" "}
            <span className="font-editorial italic text-[#735B48]">
              Beautifully Curated
            </span>
          </h2>
          <div className="mx-auto mt-6 h-[1px] w-16 bg-[#B69A72]" />
        </motion.div>

        {/* Four Premium Service Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col bg-[#F8F5EF] transition-colors duration-300"
            >
              {/* Image Container with subtle zoom */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E8DED0]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#292622]/10 transition-opacity duration-500 group-hover:opacity-0" />
              </div>

              {/* Card Copy */}
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-5 bg-[#B69A72] transition-all duration-300 group-hover:w-8" />
                  <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#B69A72]">
                    {service.tag}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-normal text-[#292622]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#292622]/75">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

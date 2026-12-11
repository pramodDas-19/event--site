"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { STATS_ITEMS } from "@/data/atelierData";

function AnimatedCounter({
  target,
  suffix,
  start,
}: {
  target: number;
  suffix: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frameId: number;
    const duration = 1400;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [start, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.35 });

  return (
    <section
      ref={containerRef}
      className="bg-[#292622] py-20 text-[#F8F5EF] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-8">
          {STATS_ITEMS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              className="flex flex-col items-center text-center md:border-r md:border-[#F8F5EF]/15 md:last:border-r-0"
            >
              <span className="font-serif text-4xl font-normal text-[#B69A72] sm:text-5xl">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  start={isInView}
                />
              </span>
              <span className="mt-3 text-xs font-medium tracking-[0.2em] uppercase text-[#E8DED0]/90">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-center text-[11px] tracking-[0.18em] uppercase text-[#E8DED0]/45">
          Illustrative demo portfolio figures
        </p>
      </div>
    </section>
  );
}

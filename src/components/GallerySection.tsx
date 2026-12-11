"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from "@/data/atelierData";

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("ALL");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems: GalleryItem[] =
    activeCategory === "ALL"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <section id="gallery" className="bg-[#F8F5EF] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center"
        >
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#B69A72]">
            OUR WORK
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal text-[#292622] sm:text-4xl lg:text-5xl">
            Stories We&apos;ve{" "}
            <span className="font-editorial italic text-[#735B48]">
              Helped Create
            </span>
          </h2>

          {/* Category Filters (Horizontal Slider on Mobile, Centered on Desktop) */}
          <div
            className="mt-10 flex w-full max-w-full flex-nowrap items-center justify-start gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-center sm:gap-4 sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Gallery categories"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  className={`shrink-0 cursor-pointer whitespace-nowrap px-5 py-2.5 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-300 ${
                    isActive
                      ? "border border-[#292622] bg-[#292622] text-[#F8F5EF]"
                      : "border border-[#E8DED0] bg-transparent text-[#292622]/75 hover:border-[#B69A72] hover:text-[#292622]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Masonry-Style Gallery Grid (2 columns on Mobile, 3 on Desktop) */}
        <motion.div
          layout
          className="mt-10 columns-2 gap-3.5 space-y-3.5 sm:mt-14 sm:gap-6 sm:space-y-6 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group relative block w-full cursor-pointer overflow-hidden bg-[#E8DED0] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A72]"
                >
                  <div className={`w-full overflow-hidden ${item.aspectClass}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#292622]/80 via-[#292622]/20 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-6">
                    <div className="flex justify-end">
                      <span className="inline-flex h-7 w-7 items-center justify-center border border-white/40 bg-[#292622]/40 text-white backdrop-blur-sm sm:h-9 sm:w-9">
                        <Expand className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </span>
                    </div>
                    <div>
                      <p className="text-[9px] font-medium tracking-[0.22em] uppercase text-[#E8DED0] sm:text-[10px] sm:tracking-[0.25em]">
                        {item.category}
                      </p>
                      <h3 className="mt-0.5 font-serif text-sm text-white sm:mt-1 sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 hidden text-xs text-white/80 sm:block">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && filteredItems[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#292622]/92 p-4 backdrop-blur-sm sm:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={filteredItems[selectedIndex].title}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-10 cursor-pointer border border-white/25 bg-[#292622]/60 p-2.5 text-white transition-colors hover:border-[#B69A72] hover:text-[#B69A72]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Prev Button */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-4 z-10 cursor-pointer border border-white/20 bg-[#292622]/60 p-3 text-white transition-colors hover:border-[#B69A72] hover:text-[#B69A72] sm:left-8"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            {/* Image & Caption */}
            <motion.div
              key={filteredItems[selectedIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] max-w-4xl flex-col items-center"
            >
              <img
                src={filteredItems[selectedIndex].image}
                alt={filteredItems[selectedIndex].title}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />
              <div className="mt-5 text-center">
                <p className="text-[10px] font-medium tracking-[0.26em] uppercase text-[#B69A72]">
                  {filteredItems[selectedIndex].category}
                </p>
                <h3 className="mt-1 font-serif text-xl text-white sm:text-2xl">
                  {filteredItems[selectedIndex].title}
                </h3>
                <p className="mt-1 text-xs text-[#E8DED0]/80">
                  {filteredItems[selectedIndex].subtitle}
                </p>
              </div>
            </motion.div>

            {/* Next Button */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-4 z-10 cursor-pointer border border-white/20 bg-[#292622]/60 p-3 text-white transition-colors hover:border-[#B69A72] hover:text-[#B69A72] sm:right-8"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BRAND_CONFIG, NAV_LINKS } from "@/data/atelierData";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#E8DED0] py-2.5 text-[#292622]"
          : "bg-transparent py-4 text-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Luxury Monogram Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          aria-label={BRAND_CONFIG.name}
          className="group flex items-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white p-1 shadow-sm ring-1 ring-[#B69A72]/35 transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20">
            <img
              src="/images/logo-wa.png"
              alt="The Wedding Atelier Logo"
              className="h-full w-full object-contain"
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className={`group relative text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-300 ${
                scrolled
                  ? "text-[#292622]/85 hover:text-[#292622]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-[#B69A72] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className={`hidden rounded-none border px-6 py-2.5 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-300 lg:inline-block ${
              scrolled
                ? "border-[#292622] bg-[#292622] text-[#F8F5EF] hover:border-[#B69A72] hover:bg-[#B69A72] hover:text-white"
                : "border-white/70 bg-white/10 text-white backdrop-blur-sm hover:border-[#B69A72] hover:bg-[#B69A72]"
            }`}
          >
            LET&apos;S PLAN
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex items-center justify-center p-2 transition-colors lg:hidden ${
              scrolled ? "text-[#292622]" : "text-white"
            }`}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-b border-[#E8DED0] bg-[#F8F5EF] text-[#292622] lg:hidden"
          >
            <nav
              className="flex flex-col space-y-1 px-6 py-6"
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="border-b border-[#E8DED0]/60 py-3 text-xs font-medium tracking-[0.2em] uppercase text-[#292622] transition-colors hover:text-[#B69A72]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#contact");
                  }}
                  className="block w-full bg-[#292622] py-3.5 text-center text-xs font-medium tracking-[0.22em] uppercase text-[#F8F5EF] transition-colors hover:bg-[#B69A72]"
                >
                  LET&apos;S PLAN
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

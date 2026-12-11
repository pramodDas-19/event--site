"use client";

import { BRAND_CONFIG, NAV_LINKS, SERVICES } from "@/data/atelierData";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 20l4-9" />
      <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
    </svg>
  );
}

export function Footer() {
  const currentYear = 2026;

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#292622] text-[#F8F5EF]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F8F5EF]/15 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white p-1 ring-1 ring-[#B69A72]/40">
                <img
                  src="/images/logo-wa.png"
                  alt="The Wedding Atelier Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-medium tracking-[0.22em] uppercase text-white">
                  {BRAND_CONFIG.name}
                </p>
                <p className="mt-1 font-editorial text-lg italic text-[#B69A72]">
                  {BRAND_CONFIG.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#E8DED0]/75">
              {BRAND_CONFIG.footerTagline}
            </p>

            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center border border-[#F8F5EF]/20 text-[#E8DED0] transition-colors hover:border-[#B69A72] hover:text-[#B69A72]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center border border-[#F8F5EF]/20 text-[#E8DED0] transition-colors hover:border-[#B69A72] hover:text-[#B69A72]"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="flex h-9 w-9 items-center justify-center border border-[#F8F5EF]/20 text-[#E8DED0] transition-colors hover:border-[#B69A72] hover:text-[#B69A72]"
              >
                <PinterestIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#B69A72]">
              Navigation
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-sm text-[#E8DED0]/80 transition-colors hover:text-[#B69A72]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#B69A72]">
              Services
            </p>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#services");
                    }}
                    className="text-sm text-[#E8DED0]/80 transition-colors hover:text-[#B69A72]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#B69A72]">
              Contact
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#E8DED0]/80">
              <li>
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="transition-colors hover:text-[#B69A72]"
                >
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#B69A72]"
                >
                  {BRAND_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>{BRAND_CONFIG.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#E8DED0]/60 sm:flex-row">
          <p>
            &copy; {currentYear} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-editorial italic text-sm text-[#E8DED0]/75">
            {BRAND_CONFIG.footerTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}

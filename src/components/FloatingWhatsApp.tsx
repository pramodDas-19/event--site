"use client";

import { MessageCircle } from "lucide-react";
import { BRAND_CONFIG } from "@/data/atelierData";

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-6 bottom-6 z-40 flex h-13 w-13 items-center justify-center rounded-full border border-[#B69A72]/50 bg-[#292622] text-[#F8F5EF] shadow-lg transition-all duration-300 hover:scale-105 hover:border-[#B69A72] hover:bg-[#B69A72] hover:text-white"
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  );
}

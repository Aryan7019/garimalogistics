"use client";

import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";

export function FloatingWhatsApp() {
  return (
    <>
      {/* Floating WhatsApp Button (Desktop & Mobile) */}
      <a
        href={COMPANY.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Garima Logistics"
        className="group fixed right-4 bottom-20 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] transition-all duration-300 hover:scale-105 hover:bg-[#1EBE5D] sm:right-6 sm:bottom-6 sm:pr-5"
      >
        {/* Soft subtle halo pulse */}
        <span className="absolute inset-0 -z-10 rounded-full bg-[#25D366]/30 animate-beacon" />
        <MessageCircle className="h-6 w-6 fill-current" />
        <span className="hidden text-xs font-semibold tracking-wide sm:inline">
          WhatsApp Us
        </span>
      </a>

      {/* Compact Sticky Mobile Bottom Bar (Call + Connect) */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-[#E2EBE6] bg-white/95 px-3 py-2.5 backdrop-blur-md sm:hidden">
        <a
          href={COMPANY.tollFreeHref}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#CBE0D6] bg-[#F6FAF8] py-2.5 text-xs font-semibold text-[#0F1F18]"
        >
          <Phone className="h-3.5 w-3.5 text-[#076D4B]" />
          {COMPANY.tollFree}
        </a>
        <Link
          href="/contact#quote"
          className="flex flex-1 items-center justify-center rounded-full bg-[#076D4B] py-2.5 text-xs font-semibold text-white shadow-xs"
        >
          Connect
        </Link>
      </div>
    </>
  );
}

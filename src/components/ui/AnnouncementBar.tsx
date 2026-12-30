"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="relative z-50 bg-[#076D4B] text-white">
      <div className="mx-auto flex max-w-[1380px] items-center justify-center gap-2.5 px-9 py-2 text-center text-[11.5px] sm:text-xs">
        <span className="inline-flex shrink-0 items-center rounded-full bg-[#C9A24B] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#0F1F18]">
          New
        </span>
        <span className="truncate sm:whitespace-normal">
          Now Offering <strong>Pan-India Car Rental Service</strong> — Daily, Weekly,
          Monthly &amp; On-Demand
        </span>
        <Link
          href="/car-rental"
          className="inline-flex shrink-0 items-center gap-1 font-semibold underline decoration-white/60 underline-offset-2 transition hover:text-[#A7F3D0]"
        >
          Explore
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white sm:right-4"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

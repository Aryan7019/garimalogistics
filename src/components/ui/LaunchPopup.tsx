"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CarFront, X } from "lucide-react";

const STORAGE_KEY = "gl_car_rental_popup_dismissed";

export function LaunchPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/car-rental") {
      setOpen(false);
      return;
    }
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // ignore storage errors
    }
    const timer = window.setTimeout(() => setOpen(true), 1600);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-20 left-4 z-40 hidden max-w-[300px] rounded-2xl border border-[#CBE2D6] bg-white/98 p-4 shadow-[0_14px_40px_rgba(7,109,75,0.16)] backdrop-blur-md sm:block sm:bottom-6 sm:left-6"
          role="region"
          aria-label="New Car Rental Service announcement"
        >
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close launch notice"
            className="absolute right-2.5 top-2.5 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#5B6E66] transition hover:bg-[#EDF6F1] hover:text-[#0F1F18]"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-start gap-3 pr-4">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDF6F1] text-[#076D4B]">
              <CarFront className="h-4.5 w-4.5" />
            </div>
            <div className="space-y-1">
              <span className="inline-flex items-center rounded-full bg-[#FBF5E6] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#9A7422] ring-1 ring-[#EAD5A0]">
                Newly Launched
              </span>
              <p className="text-xs font-bold leading-snug text-[#0F1F18]">
                Pan-India Car Rental Service
              </p>
              <p className="text-[11px] leading-relaxed text-[#4B5E56]">
                Sedans, MPVs &amp; mini buses — daily, weekly, monthly &amp; on-demand.
              </p>
              <Link
                href="/car-rental"
                onClick={dismiss}
                className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#076D4B] hover:text-[#044A32]"
              >
                Explore Car Rental
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

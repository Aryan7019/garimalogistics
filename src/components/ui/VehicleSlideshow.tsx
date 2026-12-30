"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CAR_RENTAL_SLIDES } from "@/data/car-rental";
import { cn } from "@/lib/utils";

interface VehicleSlideshowProps {
  className?: string;
  intervalMs?: number;
  aspectClass?: string;
  showCaption?: boolean;
  showArrows?: boolean;
}

export function VehicleSlideshow({
  className,
  intervalMs = 3600,
  aspectClass = "aspect-[16/10]",
  showCaption = true,
  showArrows = true,
}: VehicleSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % CAR_RENTAL_SLIDES.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [paused, intervalMs]);

  const current = CAR_RENTAL_SLIDES[index];
  const go = (delta: number) =>
    setIndex(
      (prev) => (prev + delta + CAR_RENTAL_SLIDES.length) % CAR_RENTAL_SLIDES.length
    );

  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border border-[#D4E6DD] bg-[#F4F8F6] shadow-[0_12px_34px_rgba(7,109,75,0.08)]",
        aspectClass,
        className
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Available rental vehicle categories"
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={current.src}
          src={current.src}
          alt={current.alt}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
        />
      </AnimatePresence>

      {/* Subtle bottom gradient for readable caption & dots */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07150F]/82 via-[#07150F]/35 to-transparent" />

      {/* Optional subtle prev/next buttons on hover */}
      {showArrows && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous vehicle"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#0F1F18] opacity-0 shadow-sm backdrop-blur-xs transition group-hover:opacity-100 hover:bg-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next vehicle"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#0F1F18] opacity-0 shadow-sm backdrop-blur-xs transition group-hover:opacity-100 hover:bg-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      )}

      {/* Caption & progress dots */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
        {showCaption ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="text-white"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7BE3B7]">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(CAR_RENTAL_SLIDES.length).padStart(2, "0")} · Vehicle Option
              </p>
              <p className="mt-0.5 text-sm font-bold sm:text-base">{current.title}</p>
              <p className="hidden text-[11px] text-white/82 sm:block">
                {current.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-1.5 pb-1">
          {CAR_RENTAL_SLIDES.map((slide, idx) => {
            const active = idx === index;
            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Show ${slide.title}`}
                className={cn(
                  "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                  active ? "w-6 bg-[#34D399]" : "w-1.5 bg-white/60 hover:bg-white"
                )}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

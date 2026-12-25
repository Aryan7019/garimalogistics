"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  MapPin,
  Network,
  Warehouse,
} from "lucide-react";
import type { TimelineMilestone } from "@/data/timeline";
import { IndiaMiniMap } from "./IndiaMiniMap";
import { Lightbox } from "./Lightbox";
import { cn } from "@/lib/utils";

interface TimelineProps {
  data: TimelineMilestone[];
}

const FEATURE_ICONS = {
  warehouse: Warehouse,
  network: Network,
  layers: Layers,
};

export function Timeline({ data }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState<{
    images: { src: string; caption?: string }[];
    index: number;
  } | null>(null);

  // Observe which milestone is currently prominent on screen
  useEffect(() => {
    const nodes = data
      .map((item) => document.getElementById(`milestone-${item.id}`))
      .filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const idx = nodes.findIndex((n) => n === visible[0].target);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  // GPU-composited spring scaleY (zero layout thrashing while scrolling!)
  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const activeMilestone = data[activeIndex] ?? data[0];
  const progressPct = Math.round(((activeIndex + 1) / data.length) * 100);

  const jumpTo = (id: string) => {
    const el = document.getElementById(`milestone-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      id="journey"
      ref={containerRef}
      className="bg-blueprint-dots relative w-full border-y border-[#E2EBE6] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Balanced Full-Width Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#E2EBE6]/80 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
              Our Journey · 2005 — Present
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F1F18] sm:text-4xl lg:text-[2.65rem]">
              Two Decades of{" "}
              <span className="font-serif italic font-semibold text-[#076D4B]">
                Heavy Freight Excellence
              </span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#4B5E56] sm:text-[15px]">
              From a modest North India freight hub to turnkey Pan-India ODC, railway, and
              3PL operations. Milestone details below are ready to update with your exact
              year-by-year achievements anytime.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {["20+ Years", "Pan-India Reach", "Turnkey Execution"].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-[#CBE0D6] bg-white px-4 py-2 font-mono text-xs font-semibold text-[#0F1F18] shadow-xs"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* 3-Column Full-Width Editorial Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_36px_minmax(0,1fr)] lg:gap-6">
          {/* LEFT: Sticky Chapter Jump Rail + Live Reading Progress + Expanding Mini India Map */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-5 rounded-2xl border border-[#DCE9E2] bg-white/95 p-4 shadow-[0_6px_24px_rgba(15,31,24,0.04)] backdrop-blur-sm">
              <div>
                <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4B5E56]">
                  Milestones
                </p>
                <nav className="space-y-1">
                  {data.map((m, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => jumpTo(m.id)}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-all",
                          isActive
                            ? "bg-[#076D4B] text-white shadow-xs"
                            : "text-[#4B5E56] hover:bg-[#F1F7F4] hover:text-[#076D4B]"
                        )}
                      >
                        <span className="truncate">{m.chapterLabel}</span>
                        <span
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full",
                            isActive ? "bg-[#34D399]" : "bg-[#C8DCD2]"
                          )}
                        />
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Progress bar */}
              <div className="border-t border-[#E6EFEA] pt-4">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E6EFEA]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#076D4B] to-[#10B981]"
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.35 }}
                  />
                </div>
                <p className="mt-2 font-mono text-[11px] text-[#4B5E56]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(data.length).padStart(2, "0")} Milestones
                </p>
              </div>

              {/* Live Scroll-Synced India Mini-Map */}
              <IndiaMiniMap
                activeStates={activeMilestone.activeStates}
                label={activeMilestone.activeRegionLabel}
              />
            </div>
          </aside>

          {/* CENTER: GPU-Composited Glowing Vertical Scroll Beam */}
          <div ref={trackRef} className="relative hidden lg:flex lg:flex-col lg:items-center">
            <div className="absolute top-0 bottom-0 w-[2.5px] rounded-full bg-[#E2EBE6]" />
            <motion.div
              style={{ scaleY: smoothScaleY, transformOrigin: "top" }}
              className="absolute top-0 bottom-0 w-[3px] rounded-full bg-gradient-to-b from-[#076D4B] via-[#10B981] to-[#34D399] shadow-[0_0_12px_rgba(16,185,129,0.38)] will-change-transform"
            />
          </div>

          {/* RIGHT: Wide Alternating Split Cards */}
          <div className="space-y-8">
            {data.map((item, idx) => {
              const isActive = idx === activeIndex;
              const isGold = item.badgeVariant === "gold";

              return (
                <motion.article
                  key={item.id}
                  id={`milestone-${item.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "group relative rounded-2xl border bg-white p-5 transition-all duration-300 sm:p-7",
                    isActive
                      ? "border-[#076D4B]/45 shadow-[0_14px_40px_rgba(7,109,75,0.08)]"
                      : "border-[#E2EBE6] shadow-[0_4px_18px_rgba(15,31,24,0.03)] hover:border-[#BDD8CA]"
                  )}
                >
                  {/* Active left accent stripe */}
                  {isActive && (
                    <span className="absolute top-5 bottom-5 left-0 w-1 rounded-r-full bg-[#076D4B]" />
                  )}

                  {/* Beam node dot on desktop */}
                  <span
                    className={cn(
                      "hidden lg:flex absolute -left-[49px] top-9 h-5 w-5 items-center justify-center rounded-full border-2 bg-white transition-all",
                      isActive
                        ? "border-[#076D4B] scale-110 shadow-[0_0_0_5px_rgba(16,185,129,0.16)]"
                        : "border-[#BDD8CA]"
                    )}
                  >
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        isActive ? "bg-[#076D4B]" : "bg-[#B7D1C4]"
                      )}
                    />
                  </span>

                  {/* Mobile year label */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 lg:hidden">
                    <span className="font-mono text-lg font-bold text-[#076D4B]">
                      {item.year}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#4B5E56]">
                      {item.activeRegionLabel}
                    </span>
                  </div>

                  {/* Card Layout Variant: Features */}
                  {item.layout === "features" && item.features ? (
                    <div className="space-y-6">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="max-w-2xl">
                          <span className="inline-flex items-center rounded-full bg-[#E9F5EF] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#076D4B]">
                            {item.year} · {item.badge}
                          </span>
                          <h3 className="mt-3 text-xl font-bold text-[#0F1F18] sm:text-2xl">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#4B5E56]">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {item.features.map((feat) => {
                          const Icon = FEATURE_ICONS[feat.icon];
                          return (
                            <div
                              key={feat.title}
                              className="rounded-xl border border-[#DCE9E2] bg-[#F6FAF8] p-4 transition-colors hover:border-[#076D4B]/40"
                            >
                              <div className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#076D4B] shadow-xs">
                                <Icon className="h-4.5 w-4.5" />
                              </div>
                              <p className="text-sm font-bold text-[#0F1F18]">
                                {feat.title}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-[#4B5E56]">
                                {feat.subtitle}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    /* Split Card: text-left OR media-left */
                    <div
                      className={cn(
                        "grid grid-cols-1 items-center gap-6 xl:grid-cols-12",
                        item.layout === "media-left" && "xl:[&>*:first-child]:order-2"
                      )}
                    >
                      {/* Copy Column */}
                      <div className="xl:col-span-6 space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em]",
                              isGold
                                ? "bg-[#FBF5E6] text-[#9A7422] border border-[#EAD5A0]"
                                : "bg-[#E9F5EF] text-[#076D4B]"
                            )}
                          >
                            {item.badge}
                          </span>
                          <span className="hidden lg:inline font-mono text-xs font-semibold text-[#4B5E56]">
                            {item.year}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold tracking-tight text-[#0F1F18] sm:text-2xl">
                          {item.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-[#4B5E56]">
                          {item.description}
                        </p>

                        {/* Bullet highlights */}
                        <ul className="space-y-1.5">
                          {item.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2 text-xs text-[#2B3E36] sm:text-[13px]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#076D4B]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Pills */}
                        {item.pills && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.pills.map((pill) => (
                              <span
                                key={pill}
                                className="rounded-full border border-[#DCE9E2] bg-[#F8FBF9] px-2.5 py-1 text-[11px] font-medium text-[#375146]"
                              >
                                {pill}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* KPI mini-boxes */}
                        {item.stats && (
                          <div className="grid grid-cols-2 gap-3 pt-1">
                            {item.stats.map((st) => (
                              <div
                                key={st.label}
                                className="rounded-xl border border-[#E2EBE6] bg-[#F8FBF9] px-3.5 py-2.5"
                              >
                                <p className="text-sm font-bold text-[#0F1F18] sm:text-base">
                                  {st.value}
                                </p>
                                <p className="text-[11px] text-[#4B5E56]">{st.label}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {item.ctaHref && item.ctaLabel && (
                          <Link
                            href={item.ctaHref}
                            className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#076D4B] transition-colors hover:text-[#044A32]"
                          >
                            {item.ctaLabel}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </div>

                      {/* Media Column */}
                      <div className="xl:col-span-6">
                        {item.images.length === 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setLightbox({
                                images: item.images.map((im) => ({
                                  src: im.src,
                                  caption: im.alt,
                                })),
                                index: 0,
                              })
                            }
                            className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#E2EBE6] bg-[#F4F8F6] text-left"
                          >
                            <img
                              src={item.images[0].src}
                              alt={item.images[0].alt}
                              loading="lazy"
                              decoding="async"
                              className="h-56 w-full object-cover transition-transform duration-500 hover:scale-[1.03] sm:h-64"
                            />
                            {item.locationTag && (
                              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#0F1F18] shadow-sm">
                                <MapPin className="h-3 w-3 text-[#076D4B]" />
                                {item.locationTag}
                              </span>
                            )}
                          </button>
                        )}

                        {item.images.length === 2 && (
                          <div className="grid grid-cols-2 gap-3">
                            {item.images.map((im, i) => (
                              <button
                                key={im.src}
                                type="button"
                                onClick={() =>
                                  setLightbox({
                                    images: item.images.map((x) => ({
                                      src: x.src,
                                      caption: x.alt,
                                    })),
                                    index: i,
                                  })
                                }
                                className="overflow-hidden rounded-xl border border-[#E2EBE6] bg-[#F4F8F6] cursor-zoom-in"
                              >
                                <img
                                  src={im.src}
                                  alt={im.alt}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-44 w-full object-cover transition-transform duration-500 hover:scale-[1.04] sm:h-52"
                                />
                              </button>
                            ))}
                          </div>
                        )}

                        {item.images.length >= 4 && (
                          <div className="grid grid-cols-2 gap-2.5">
                            {item.images.slice(0, 4).map((im, i) => (
                              <button
                                key={im.src}
                                type="button"
                                onClick={() =>
                                  setLightbox({
                                    images: item.images.map((x) => ({
                                      src: x.src,
                                      caption: x.alt,
                                    })),
                                    index: i,
                                  })
                                }
                                className="overflow-hidden rounded-xl border border-[#E2EBE6] bg-[#F4F8F6] cursor-zoom-in"
                              >
                                <img
                                  src={im.src}
                                  alt={im.alt}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-32 w-full object-cover transition-transform duration-500 hover:scale-[1.05] sm:h-36"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {lightbox && (
        <Lightbox
          images={lightbox.images}
          currentIndex={lightbox.index}
          onClose={() => setLightbox(null)}
          onNavigate={(index) => setLightbox((prev) => (prev ? { ...prev, index } : null))}
        />
      )}
    </section>
  );
}

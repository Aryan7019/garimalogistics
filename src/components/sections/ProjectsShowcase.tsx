"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";

interface ProjectsShowcaseProps {
  limit?: number;
  showViewAll?: boolean;
}

export function ProjectsShowcase({ limit, showViewAll = false }: ProjectsShowcaseProps) {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [lightbox, setLightbox] = useState<{
    images: { src: string; caption?: string }[];
    index: number;
  } | null>(null);

  const filtered = useMemo(() => {
    const base =
      filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    return limit ? base.slice(0, limit) : base;
  }, [filter, limit]);

  return (
    <section className="bg-white py-18 lg:py-22">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Header + Filters */}
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
              Authentic Field Archive
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F1F18] sm:text-4xl">
              Proven{" "}
              <span className="font-serif italic font-semibold text-[#076D4B]">
                Field Execution
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PROJECT_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200",
                    active
                      ? "text-white"
                      : "border border-[#D8E7DF] bg-white text-[#4B5E56] hover:border-[#076D4B]/50 hover:text-[#076D4B]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#076D4B] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className={cn(
            "grid grid-cols-1 gap-5 sm:grid-cols-2",
            limit === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          )}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((proj) => (
              <motion.article
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={() =>
                  setLightbox({
                    images: proj.gallery.map((g) => ({
                      src: g.src,
                      caption: `${proj.title} — ${g.caption}`,
                    })),
                    index: 0,
                  })
                }
                className="group relative cursor-zoom-in overflow-hidden rounded-2xl border border-[#DCE8E1] bg-[#0F1F18] shadow-xs transition-all hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(15,31,24,0.14)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={proj.coverImage}
                    alt={proj.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Clean bottom gradient caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#08150F]/92 via-[#08150F]/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#E6C46A]">
                      {proj.tag}
                    </span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] backdrop-blur-sm">
                      {proj.gallery.length} photos
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold leading-snug">
                    {proj.title}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-white/80">
                    <MapPin className="h-3 w-3 text-[#34D399]" />
                    {proj.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {showViewAll && (
          <div className="mt-9 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-[#CBE0D6] bg-white px-6 py-2.5 text-sm font-semibold text-[#076D4B] transition hover:border-[#076D4B] hover:bg-[#F4F9F6]"
            >
              View Full Project Archive ({PROJECTS.length} Case Studies)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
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

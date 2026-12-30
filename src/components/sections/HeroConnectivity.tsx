"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { IndiaMap } from "@/components/ui/IndiaMap";
import { COMPANY } from "@/data/company";

const TAGLINE_WORDS = "Beyond Boundaries".split("");

export function HeroConnectivity() {
  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-14 lg:pt-12 lg:pb-18">
      {/* Very subtle ambient emerald corner tint on pure white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-[#076D4B]/[0.035] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* LEFT COLUMN (42% / 5 cols) */}
        <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-wrap items-center justify-center gap-2 lg:justify-start"
          >
            <Link
              href="/car-rental"
              className="group inline-flex items-center gap-2 rounded-full border border-[#CBE2D6] bg-[#EFF7F3] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#076D4B] transition hover:border-[#076D4B] hover:bg-[#E4F3EC]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              New: Pan-India Car Rental Service
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="text-4xl font-bold leading-[1.08] tracking-tight text-[#0F1F18] sm:text-5xl xl:text-[3.6rem]"
          >
            Business
            <br />
            <span className="font-serif italic font-semibold text-[#076D4B]">
              {TAGLINE_WORDS.map((ch, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.14 + idx * 0.03 }}
                  className="inline-block"
                >
                  {ch === " " ? "\u00A0" : ch}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="mx-auto max-w-md text-[15px] leading-relaxed text-[#4B5E56] sm:text-base lg:mx-0"
          >
            Multi-modal freight, heavy ODC engineering, railway project handling &amp;
            3PL warehousing — connecting every major industrial hub across India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href="#journey"
              className="inline-flex items-center gap-2 rounded-full bg-[#076D4B] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(7,109,75,0.22)] transition-all hover:bg-[#044A32] hover:shadow-[0_10px_28px_rgba(7,109,75,0.28)]"
            >
              Explore Our Journey
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact#quote"
              className="inline-flex items-center justify-center rounded-full border border-[#CBE0D6] bg-white px-6 py-3 text-sm font-semibold text-[#0F1F18] transition-all hover:border-[#076D4B] hover:text-[#076D4B]"
            >
              Connect With Us
            </Link>
          </motion.div>

          {/* #6 Compact Hero Mini Launch Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.38 }}
            className="mx-auto max-w-md lg:mx-0"
          >
            <Link
              href="/car-rental"
              className="group flex items-center gap-3.5 rounded-2xl border border-[#DCE8E1] bg-[#F8FBF9] p-2.5 text-left transition hover:border-[#076D4B]/50 hover:bg-white hover:shadow-[0_8px_24px_rgba(7,109,75,0.08)]"
            >
              <img
                src="/images/services/car-rental-innova.jpg"
                alt="Car Rental Service"
                className="h-14 w-22 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#9A7422]">
                  Newly Launched
                </p>
                <p className="truncate text-xs font-bold text-[#0F1F18]">
                  Car Rental Service
                </p>
                <p className="truncate text-[11px] text-[#4B5E56]">
                  Corporates, Govt, NGOs &amp; Outstation
                </p>
              </div>
              <ArrowRight className="mr-1.5 h-4 w-4 shrink-0 text-[#076D4B] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          {/* Compact Trust Metrics Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#E6EFEA] pt-6 text-xs text-[#4B5E56] lg:justify-start"
          >
            <span className="font-semibold text-[#0F1F18]">Est. 2005</span>
            <span className="h-3.5 w-px bg-[#D6E3DC]" aria-hidden="true" />
            <span>Transportation &amp; Car Rental</span>
            <span className="h-3.5 w-px bg-[#D6E3DC]" aria-hidden="true" />
            <span>Pan-India Reach</span>
            <span className="h-3.5 w-px bg-[#D6E3DC]" aria-hidden="true" />
            <a
              href={COMPANY.tollFreeHref}
              className="font-mono font-semibold text-[#076D4B] hover:underline"
            >
              {COMPANY.tollFree}
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN (58% / 7 cols — HUGE India-only centerpiece!) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="lg:col-span-7"
        >
          <IndiaMap />
        </motion.div>
      </div>
    </section>
  );
}

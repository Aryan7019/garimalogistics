"use client";

import { motion } from "motion/react";
import { Phone } from "lucide-react";
import { COMPANY } from "@/data/company";

export function LeadershipBand() {
  const { chairman } = COMPANY;

  return (
    <section className="bg-white py-18 lg:py-22">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl border border-[#DCE8E1] bg-white p-6 shadow-[0_10px_34px_rgba(15,31,24,0.045)] sm:p-10"
        >
          {/* Crisp left brand accent bar */}
          <span className="absolute inset-y-0 left-0 w-1.5 bg-[#076D4B]" />

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[200px_1fr] lg:grid-cols-[220px_1fr]">
            {/* Chairman Portrait */}
            <div className="mx-auto w-44 overflow-hidden rounded-2xl border border-[#DCE8E1] bg-white shadow-xs md:mx-0 md:w-full">
              {chairman.photo ? (
                <img
                  src={chairman.photo}
                  alt={chairman.name}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full bg-white object-cover object-top"
                />
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4F9F6] to-[#E5F1EB] p-4 text-center">
                  <span className="font-serif text-5xl font-semibold tracking-tight text-[#076D4B]">
                    SKG
                  </span>
                  <span className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#4B5E56]">
                    Photo Coming Soon
                  </span>
                </div>
              )}
            </div>

            {/* Bio & Group Companies */}
            <div className="space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7422]">
                {chairman.title} · {chairman.since}
              </p>

              <h2 className="text-2xl font-bold tracking-tight text-[#0F1F18] sm:text-3xl">
                {chairman.name}
              </h2>

              <p className="max-w-2xl text-sm leading-relaxed text-[#4B5E56] sm:text-[15px]">
                {chairman.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`tel:${chairman.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8E1] bg-[#F8FBF9] px-3.5 py-1.5 font-mono text-xs font-medium text-[#076D4B] transition hover:border-[#076D4B]"
                >
                  <Phone className="h-3 w-3" />
                  {chairman.phone}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Construction,
  Forklift,
  Warehouse,
} from "lucide-react";
import { SERVICES } from "@/data/services";

export function ServicesBento() {
  const [road, carRental, odc, threePl, equipment] = SERVICES;

  return (
    <section className="bg-[#F6FAF8] py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
              Core Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F1F18] sm:text-4xl">
              Engineered{" "}
              <span className="font-serif italic font-semibold text-[#076D4B]">
                Transportation Solutions
              </span>
            </h2>
          </div>
          <Link
            href="/car-rental"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#076D4B] hover:text-[#044A32]"
          >
            Explore Car Rental Service
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Balanced 5-Card Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Row 1, Card 1: #1 Road Transportation Hero Card (7 cols, signature #076D4B!) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <Link
              href="/contact?service=transportation#quote"
              className="group relative flex h-full min-h-[255px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#076D4B] to-[#044A32] p-7 text-white shadow-[0_14px_34px_rgba(7,109,75,0.18)] transition-all hover:shadow-[0_18px_40px_rgba(7,109,75,0.26)] sm:p-8"
            >
              {/* Subtle brass-gold highway truck blueprint motif */}
              <svg
                viewBox="0 0 210 120"
                className="pointer-events-none absolute -right-4 bottom-2 h-36 w-56 opacity-25 transition-transform duration-500 group-hover:scale-105"
                fill="none"
                stroke="#C9A24B"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="18" y="28" width="110" height="54" rx="4" />
                <path d="M18 46h110M54 28v54M90 28v54" opacity="0.45" />
                <path d="M128 44h36l18 20v18h-54z" />
                <path d="M138 50h22l12 14h-34z" opacity="0.6" />
                <circle cx="52" cy="88" r="11" fill="#044A32" />
                <circle cx="52" cy="88" r="4.5" />
                <circle cx="152" cy="88" r="11" fill="#044A32" />
                <circle cx="152" cy="88" r="4.5" />
                <path d="M6 104h196" strokeDasharray="8 6" opacity="0.7" />
              </svg>

              <div className="relative z-10 max-w-md space-y-4">
                {road.badge && (
                  <span className="inline-flex items-center rounded-full bg-[#C9A24B] px-3 py-1 text-[11px] font-bold text-[#0F1F18]">
                    {road.badge}
                  </span>
                )}
                <h3 className="text-2xl font-bold tracking-tight sm:text-[1.8rem]">
                  {road.shortTitle}
                </h3>
                <p className="text-sm leading-relaxed text-[#D8EFE5]">{road.summary}</p>
              </div>

              <div className="relative z-10 mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/95">
                Connect for Transportation
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </motion.div>

          {/* Row 1, Card 2: #2 Enhanced Car Rental Card with Photo + Gold JUST LAUNCHED badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-5"
          >
            <Link
              href="/car-rental"
              className="group relative flex h-full min-h-[255px] flex-col justify-between overflow-hidden rounded-2xl border border-[#B9DAC9] bg-[#EAF4EF] p-5 shadow-xs transition-all hover:border-[#076D4B] hover:shadow-[0_14px_34px_rgba(7,109,75,0.12)] sm:p-6"
            >
              <div className="space-y-3.5">
                <div className="relative overflow-hidden rounded-xl border border-[#C7DFD3] bg-white">
                  <img
                    src="/images/services/car-rental-innova.jpg"
                    alt="Car Rental Service"
                    loading="lazy"
                    decoding="async"
                    className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center rounded-full bg-[#C9A24B] px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#0F1F18] shadow-xs">
                    Just Launched
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0F1F18]">{carRental.title}</h3>
                  <p className="mt-0.5 font-serif italic text-[14.5px] text-[#076D4B]">
                    {carRental.tagline}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3E534A]">
                    Daily, weekly, monthly &amp; on-demand sedans, MPVs &amp; mini buses.
                  </p>
                </div>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#076D4B]">
                Explore Car Rental Page
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </motion.div>

          {/* Row 2: 3 Balanced Crisp White Cards (ODC, 3PL, Equipment Hire) */}
          {[
            {
              item: odc,
              Icon: Construction,
              cta: "View Executed Projects",
              href: "/projects",
            },
            {
              item: threePl,
              Icon: Warehouse,
              cta: "Connect With Our Team",
              href: "/contact?service=transportation#quote",
            },
            {
              item: equipment,
              Icon: Forklift,
              cta: "Inquire for Equipment",
              href: "/contact?service=transportation#quote",
            },
          ].map(({ item, Icon, cta, href }, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.45, delay: 0.08 + idx * 0.05 }}
              className="lg:col-span-4"
            >
              <Link
                href={href}
                className="group flex h-full min-h-[210px] flex-col justify-between rounded-2xl border border-[#DCE8E1] bg-white p-6 shadow-xs transition-all hover:border-[#076D4B]/45 hover:shadow-[0_12px_30px_rgba(7,109,75,0.07)] sm:p-7"
              >
                <div className="space-y-3.5">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF6F1] text-[#076D4B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F1F18] sm:text-xl">
                    {item.shortTitle}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#4B5E56] sm:text-[13.5px]">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#076D4B]">
                  {cta}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { CAR_RENTAL_DATA, CAR_RENTAL_WHATSAPP_HREF } from "@/data/car-rental";
import { VehicleSlideshow } from "@/components/ui/VehicleSlideshow";

export function CarRentalSpotlight() {
  return (
    <section className="bg-white py-14 lg:py-18">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl border border-[#CBE2D6] bg-gradient-to-br from-[#F4FAF7] via-white to-[#EDF6F1] p-6 shadow-[0_12px_40px_rgba(7,109,75,0.06)] sm:p-9 lg:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#076D4B] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                  Now Available · Pan-India
                </span>
                <span className="inline-flex items-center rounded-full bg-[#FBF5E6] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9A7422] ring-1 ring-[#EAD5A0]">
                  Just Launched
                </span>
              </div>

              <div>
                <h2 className="text-3xl font-bold tracking-tight text-[#0F1F18] sm:text-4xl">
                  Car Rental{" "}
                  <span className="font-serif italic font-semibold text-[#076D4B]">
                    Service
                  </span>
                </h2>
                <p className="mt-1.5 font-serif italic text-lg text-[#076D4B]">
                  {CAR_RENTAL_DATA.tagline}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#4B5E56] sm:text-[15px]">
                Dependable vehicle hiring for corporates, government departments, NGOs,
                educational institutions, and businesses across India — flexible daily,
                weekly, monthly, and on-demand options with experienced drivers.
              </p>

              {/* Compact hiring chips */}
              <div className="flex flex-wrap gap-2">
                {["Daily", "Weekly", "Monthly", "Long-Term", "Outstation"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#CBE0D6] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F1F18]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <ul className="grid grid-cols-1 gap-1.5 text-xs text-[#2B3E36] sm:grid-cols-2 sm:text-[13px]">
                {[
                  "Sedans, MPVs & Mini Buses",
                  "Experienced professional drivers",
                  "Single or multi-vehicle fleets",
                  "Transparent Pan-India pricing",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#076D4B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/car-rental"
                  className="inline-flex items-center gap-2 rounded-full bg-[#076D4B] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#044A32]"
                >
                  Explore Car Rental
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={CAR_RENTAL_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBE0D6] bg-white px-5 py-3 text-sm font-semibold text-[#0F1F18] transition hover:border-[#25D366] hover:text-[#0F1F18]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Right Single Auto-Playing Vehicle Slideshow */}
            <div className="lg:col-span-6">
              <VehicleSlideshow intervalMs={3500} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { FLEET_SPECS, SERVICES } from "@/data/services";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Services & Fleet",
  description:
    "Explore Garima Logistics services: Road Transportation (FTL/LCV/Containers), Car Rental Service (Corporate, Govt, NGO, Outstation & Monthly), ODC Projects, 3PL & WMS, and Equipment Hire.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services & Fleet | Garima Logistics",
    description:
      "Pan-India Road Transportation, Car Rental Service (sedans, MPVs & mini buses), ODC project movements, 3PL & equipment hire.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="border-b border-[#E6EFEA] bg-[#F8FBF9] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
            Core Capabilities · Pan-India
          </p>
          <h1 className="mt-2 max-w-2xl text-4xl font-bold tracking-tight text-[#0F1F18] sm:text-5xl">
            Services Built for{" "}
            <span className="font-serif italic font-semibold text-[#076D4B]">
              Every Journey
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5E56]">
            Anchored by Pan-India road transportation and car rental service,
            complemented by turnkey project logistics, specialized ODC movements,
            warehousing, and equipment support.
          </p>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] space-y-16 px-4 sm:px-6 lg:px-10">
          {SERVICES.map((srv, idx) => (
            <article
              key={srv.id}
              id={srv.id}
              className="scroll-mt-24 rounded-2xl border border-[#DCE8E1] bg-white p-6 shadow-xs sm:p-10"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div
                  className={`space-y-5 lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#E9F5EF] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#076D4B]">
                      {srv.eyebrow}
                    </span>
                    {srv.badge && (
                      <span className="rounded-full bg-[#FBF5E6] px-3 py-1 text-[11px] font-semibold text-[#9A7422] ring-1 ring-[#EAD5A0]">
                        {srv.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-[#0F1F18] sm:text-3xl">
                      {srv.title}
                    </h2>
                    {srv.tagline && (
                      <p className="mt-1.5 font-serif italic text-lg text-[#076D4B]">
                        {srv.tagline}
                      </p>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed text-[#4B5E56] sm:text-[15px]">
                    {srv.description}
                  </p>

                  {srv.subServices ? (
                    <div className="space-y-2.5">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0F1F18]">
                        Our Services
                      </p>
                      <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {srv.subServices.map((s, sIdx) => (
                          <li
                            key={s}
                            className="flex items-start gap-2.5 rounded-xl border border-[#E2EBE6] bg-[#F8FBF9] px-3 py-2 text-xs font-medium text-[#1E332B]"
                          >
                            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#076D4B] font-mono text-[10px] font-bold text-white">
                              {sIdx + 1}
                            </span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {srv.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm text-[#2A3E36]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#076D4B]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {srv.sectors.map((sec) => (
                      <span
                        key={sec}
                        className="rounded-full border border-[#DCE8E1] bg-[#F8FBF9] px-3 py-1 text-[11px] font-medium text-[#3C5349]"
                      >
                        {sec}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/contact?service=${srv.slug}#quote`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#076D4B] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#044A32]"
                  >
                    Inquire About {srv.shortTitle}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className={`space-y-3 lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  {srv.secondaryImage ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                      <div className="overflow-hidden rounded-2xl border border-[#DCE8E1] bg-[#F4F8F6]">
                        <img
                          src={srv.image}
                          alt={srv.title}
                          loading="lazy"
                          decoding="async"
                          className="h-56 w-full object-cover sm:h-60"
                        />
                      </div>
                      <div className="overflow-hidden rounded-2xl border border-[#DCE8E1] bg-[#F4F8F6]">
                        <img
                          src={srv.secondaryImage}
                          alt={`${srv.title} — Tempo Traveller mini bus rental`}
                          loading="lazy"
                          decoding="async"
                          className="h-48 w-full object-cover sm:h-52"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-2xl border border-[#DCE8E1] bg-[#F4F8F6]">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        loading="lazy"
                        decoding="async"
                        className="h-64 w-full object-cover sm:h-80"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {srv.equipment.map((eq) => (
                      <span
                        key={eq}
                        className="rounded-lg bg-[#F1F7F4] px-3 py-1.5 font-mono text-[11px] font-medium text-[#076D4B]"
                      >
                        {eq}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Extended Why Choose Us & Commitment panel for Car Rental */}
              {(srv.whyChooseUs || srv.commitment) && (
                <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#E6EFEA] pt-8 lg:grid-cols-12">
                  {srv.whyChooseUs && (
                    <div className="rounded-2xl border border-[#DCE8E1] bg-[#F8FBF9] p-6 lg:col-span-7">
                      <h3 className="text-base font-bold text-[#0F1F18]">
                        Why Choose Us?
                      </h3>
                      <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {srv.whyChooseUs.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#2A3E36]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#076D4B]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {srv.commitment && (
                    <div className="flex flex-col justify-between rounded-2xl border border-[#CBE2D6] bg-[#EDF6F1] p-6 lg:col-span-5">
                      <div>
                        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#076D4B] shadow-xs">
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <h3 className="text-base font-bold text-[#0F1F18]">
                          Our Commitment
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#2F463D] sm:text-[13px]">
                          {srv.commitment}
                        </p>
                      </div>
                      <Link
                        href={`/contact?service=${srv.slug}#quote`}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#076D4B] hover:underline"
                      >
                        Connect with our team →
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Fleet & Equipment Grid */}
      <section className="border-t border-[#E6EFEA] bg-[#F6FAF8] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
              Asset Lineup
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0F1F18]">
              Fleet &amp; Equipment Matrix
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FLEET_SPECS.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[#DCE8E1] bg-white p-6 shadow-xs"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF6F1] text-[#076D4B]">
                  <Truck className="h-5 w-5" />
                </div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#9A7422]">
                  {item.category}
                </p>
                <h3 className="mt-1 text-base font-bold text-[#0F1F18]">{item.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5E56]">{item.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-12">
        <CtaBanner />
      </div>
    </div>
  );
}

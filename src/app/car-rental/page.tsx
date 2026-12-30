import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import {
  CAR_RENTAL_DATA,
  CAR_RENTAL_WHATSAPP_HREF,
} from "@/data/car-rental";
import { VehicleSlideshow } from "@/components/ui/VehicleSlideshow";

export const metadata: Metadata = {
  title: "Car Rental Service — Corporate, Government, NGO & Outstation",
  description:
    "Pan-India Car Rental Service by Garima Logistics: daily, weekly, monthly & long-term sedans, MPVs (Innova-style), and Tempo Traveller mini buses with experienced drivers. Call 0120-425-4974.",
  keywords: [
    "car rental service Ghaziabad",
    "corporate car rental Delhi NCR",
    "monthly car rental India",
    "government vehicle hiring India",
    "NGO vehicle rental India",
    "outstation car rental Delhi NCR",
    "Innova rental corporate India",
    "tempo traveller rental Ghaziabad",
    "mini bus rental corporate India",
    "Garima Logistics car rental",
  ],
  alternates: { canonical: "/car-rental" },
  openGraph: {
    title: "Car Rental Service | Garima Logistics",
    description:
      "Reliable Vehicles. Comfortable Journeys. Professional Service. Daily, weekly, monthly & on-demand sedans, MPVs & mini buses across India.",
    url: "/car-rental",
    type: "website",
    locale: "en_IN",
    siteName: "Garima Logistics",
  },
  twitter: {
    card: "summary_large_image",
    title: "Car Rental Service | Garima Logistics",
    description:
      "Pan-India corporate, government, NGO, institutional & outstation car rental service with professional drivers.",
  },
};

export default function CarRentalPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.website;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Car Rental Service — Garima Logistics",
    serviceType: "Car Rental Service",
    provider: {
      "@type": "Organization",
      name: COMPANY.name,
      url: siteUrl,
      telephone: "+91-120-425-4974",
      email: COMPANY.email,
    },
    areaServed: { "@type": "Country", name: "India" },
    description: CAR_RENTAL_DATA.intro,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Car Rental Offerings",
      itemListElement: CAR_RENTAL_DATA.offerings.map((o) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: o.title, description: o.description },
      })),
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CAR_RENTAL_DATA.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Split Hero with Single Auto-Playing Vehicle Slideshow */}
      <section className="border-b border-[#E6EFEA] bg-gradient-to-b from-[#F4FAF7] to-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#076D4B] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                Pan-India Service
              </span>
              <span className="inline-flex items-center rounded-full bg-[#FBF5E6] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9A7422] ring-1 ring-[#EAD5A0]">
                Newly Launched
              </span>
            </div>

            <div>
              <h1 className="text-4xl font-bold tracking-tight text-[#0F1F18] sm:text-5xl">
                Car Rental{" "}
                <span className="font-serif italic font-semibold text-[#076D4B]">
                  Service
                </span>
              </h1>
              <p className="mt-2 font-serif italic text-xl text-[#076D4B]">
                {CAR_RENTAL_DATA.tagline}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#4B5E56] sm:text-[15.5px]">
              {CAR_RENTAL_DATA.intro}
            </p>
            <p className="text-sm leading-relaxed text-[#4B5E56]">
              {CAR_RENTAL_DATA.detail}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/contact?service=car-rental#quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#076D4B] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#044A32]"
              >
                Connect With Us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={CAR_RENTAL_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#CBE0D6] bg-white px-6 py-3 text-sm font-semibold text-[#0F1F18] transition hover:border-[#25D366]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <VehicleSlideshow intervalMs={3500} aspectClass="aspect-[16/10]" />
          </div>
        </div>
      </section>

      {/* 2. Flexible Hiring Plans */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
              Flexible Options
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#0F1F18] sm:text-3xl">
              Hiring Durations Tailored to Your Schedule
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAR_RENTAL_DATA.hiringPlans.map((plan) => (
              <div
                key={plan.title}
                className="rounded-2xl border border-[#DCE8E1] bg-[#F8FBF9] p-5 transition hover:border-[#076D4B]/45"
              >
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#076D4B] shadow-xs">
                  <CalendarClock className="h-4.5 w-4.5" />
                </div>
                <h3 className="text-base font-bold text-[#0F1F18]">{plan.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5E56]">
                  {plan.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Five Core Car Rental Offerings */}
      <section className="border-y border-[#E6EFEA] bg-[#F6FAF8] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
              Our Services
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#0F1F18]">
              Comprehensive Car Rental{" "}
              <span className="font-serif italic font-semibold text-[#076D4B]">
                Solutions
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CAR_RENTAL_DATA.offerings.map((item, idx) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#DCE8E1] bg-white p-6 shadow-xs transition hover:border-[#076D4B]/45"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#076D4B] font-mono text-xs font-bold text-white">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#0F1F18]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5E56] sm:text-sm">
                  {item.description}
                </p>
              </article>
            ))}

            {/* Clean Who We Serve panel filling the 6th grid cell seamlessly */}
            <div className="rounded-2xl border border-[#CBE2D6] bg-[#EDF6F1] p-6">
              <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#076D4B] shadow-xs">
                <Building2 className="h-4 w-4" />
              </div>
              <h3 className="text-lg font-bold text-[#0F1F18]">Who We Serve</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {CAR_RENTAL_DATA.whoWeServe.map((sec) => (
                  <span
                    key={sec}
                    className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#1E332B] ring-1 ring-[#D4E6DD]"
                  >
                    {sec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us & Our Commitment */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="rounded-2xl border border-[#DCE8E1] bg-white p-7 shadow-xs lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
              Service Standards
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#0F1F18]">Why Choose Us?</h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CAR_RENTAL_DATA.whyChooseUs.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-sm text-[#2A3E36]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#076D4B]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#CBE2D6] bg-gradient-to-br from-[#076D4B] to-[#044A32] p-7 text-white shadow-[0_14px_34px_rgba(7,109,75,0.16)] lg:col-span-5">
            <div>
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-[#7BE3B7]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold">Our Commitment</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D8EFE5]">
                {CAR_RENTAL_DATA.commitment}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact?service=car-rental#quote"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#076D4B] transition hover:bg-[#EAF5EF]"
              >
                Connect With Us
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={COMPANY.tollFreeHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-5 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="h-3.5 w-3.5" />
                {COMPANY.tollFree}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Concise FAQ Section */}
      <section className="border-t border-[#E6EFEA] bg-[#F8FBF9] py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6">
          <div className="mb-8 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
              Quick Answers
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#0F1F18] sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {CAR_RENTAL_DATA.faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-[#DCE8E1] bg-white px-5 py-4 transition open:border-[#076D4B]/45"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#0F1F18]">
                  <span>{faq.q}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#076D4B] transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-2.5 text-xs leading-relaxed text-[#4B5E56] sm:text-sm">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Car-Rental-Specific CTA */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#CBE2D6] bg-[#F1F7F4] p-7 sm:p-9 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-bold text-[#0F1F18] sm:text-[1.75rem]">
                Looking for reliable Car Rental Service?
              </h2>
              <p className="mt-1.5 text-sm text-[#4B5E56]">
                Single or multiple vehicles — daily, weekly, monthly &amp; long-term
                Pan-India support.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact?service=car-rental#quote"
                className="inline-flex items-center justify-center rounded-full bg-[#076D4B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#044A32]"
              >
                Connect With Us
              </Link>
              <a
                href={CAR_RENTAL_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1EBE5D]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

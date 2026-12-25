import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, ExternalLink } from "lucide-react";
import { COMPANY } from "@/data/company";
import { QuoteForm } from "@/components/sections/QuoteForm";

export const metadata: Metadata = {
  title: "Contact & Connect",
  description:
    "Reach Garima Logistics Central Customer Care (0120-425-4974), Ghaziabad HQ (Delhi–UP Border), WhatsApp, or email garimalogistics@gmail.com.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & Connect | Garima Logistics",
    description:
      "Customer Care 0120-425-4974, Head Office Ghaziabad (Delhi–UP Border), WhatsApp, and garimalogistics@gmail.com.",
    url: "/contact",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const defaultService =
    params?.service === "car-rental" ? "car-rental" : "transportation";

  return (
    <div className="bg-white">
      <section className="border-b border-[#E6EFEA] bg-[#F8FBF9] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
            Central Customer Care · All India
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#0F1F18] sm:text-5xl">
            Let&apos;s Plan Your{" "}
            <span className="font-serif italic font-semibold text-[#076D4B]">
              Next Journey
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#4B5E56]">
            Call customer care, message us on WhatsApp, or share your requirement using
            the quick query form below.
          </p>
        </div>
      </section>

      <section id="quote" className="scroll-mt-20 py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          {/* Quote Form (7 cols) */}
          <div className="lg:col-span-7">
            <QuoteForm defaultService={defaultService} />
          </div>

          {/* Contact Details (5 cols — Chairman Sh. Satish Kumar Gupta ONLY!) */}
          <div className="space-y-5 lg:col-span-5">
            {/* Customer Care Card */}
            <div className="rounded-2xl border border-[#CBE2D6] bg-[#F1F7F4] p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#076D4B]">
                Central Customer Care · All India
              </p>
              <a
                href={COMPANY.tollFreeHref}
                className="mt-2 inline-flex items-center gap-2.5 font-mono text-2xl font-bold text-[#0F1F18] hover:text-[#076D4B] sm:text-3xl"
              >
                <Phone className="h-6 w-6 text-[#076D4B]" />
                {COMPANY.tollFree}
              </a>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1EBE5D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE0D6] bg-white px-4 py-2 text-xs font-semibold text-[#0F1F18] hover:border-[#076D4B]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#076D4B]" />
                  Email Desk
                </a>
              </div>
            </div>

            {/* Headquarters Address */}
            <div className="rounded-2xl border border-[#DCE8E1] bg-white p-6">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF6F1] text-[#076D4B]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-1.5 text-sm text-[#4B5E56]">
                  <h2 className="text-base font-bold text-[#0F1F18]">
                    Head Office
                  </h2>
                  <address className="not-italic leading-relaxed">
                    {COMPANY.hqAddress.line1}
                    <br />
                    {COMPANY.hqAddress.line2}
                    <br />
                    {COMPANY.hqAddress.line3}
                    <br />
                    {COMPANY.hqAddress.city}
                  </address>
                  <a
                    href={COMPANY.hqAddress.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#076D4B] hover:underline"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="rounded-2xl border border-[#DCE8E1] bg-white p-6">
              <h2 className="text-base font-bold text-[#0F1F18]">
                Email Us Directly
              </h2>
              <p className="mt-1 text-xs text-[#4B5E56]">
                All queries, bookings, accounts &amp; general inquiries go to:
              </p>
              <a
                href={`mailto:${COMPANY.email}`}
                className="mt-3 inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#076D4B] hover:underline"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {COMPANY.email}
              </a>
            </div>

            {/* Direct Contact: Chairman ONLY */}
            <div className="rounded-2xl border border-[#DCE8E1] bg-white p-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#9A7422]">
                {COMPANY.chairman.title}
              </p>
              <h2 className="mt-1 text-base font-bold text-[#0F1F18]">
                {COMPANY.chairman.name}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={`tel:${COMPANY.chairman.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8E1] bg-[#F8FBF9] px-3.5 py-1.5 font-mono text-xs font-medium text-[#076D4B] hover:border-[#076D4B]"
                >
                  <Phone className="h-3 w-3" />
                  {COMPANY.chairman.phone}
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1EBE5D]"
                >
                  <MessageCircle className="h-3 w-3" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

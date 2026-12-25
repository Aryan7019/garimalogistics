import type { Metadata } from "next";
import { Compass, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/company";
import { LeadershipBand } from "@/components/sections/LeadershipBand";
import { Timeline } from "@/components/ui/Timeline";
import { TIMELINE_MILESTONES } from "@/data/timeline";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded in 2005 by Sh. Satish Kumar Gupta as Trans India Roadlines, Garima Logistics delivers Pan-India road transportation, car rental service, and turnkey logistics.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Garima Logistics",
    description:
      "Our journey since 2005, leadership by Founder & Chairman Sh. Satish Kumar Gupta, Quality Policy, and Vision.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-[#E6EFEA] bg-[#F8FBF9] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
            About Garima Logistics · Est. {COMPANY.foundedYear}
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight text-[#0F1F18] sm:text-5xl">
            Committed to{" "}
            <span className="font-serif italic font-semibold text-[#076D4B]">
              Business Beyond Boundaries
            </span>
          </h1>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {COMPANY.introduction.map((para, i) => (
              <p
                key={i}
                className="text-sm leading-relaxed text-[#4B5E56] sm:text-[15px]"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      <LeadershipBand />

      {/* Quality Policy & Vision */}
      <section className="border-y border-[#E6EFEA] bg-[#F6FAF8] py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-10">
          <div className="rounded-2xl border border-[#DCE8E1] bg-white p-8 shadow-xs">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF6F1] text-[#076D4B]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-bold text-[#0F1F18]">Our Quality Policy</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5E56] sm:text-[15px]">
              {COMPANY.qualityPolicy}
            </p>
          </div>
          <div className="rounded-2xl border border-[#DCE8E1] bg-white p-8 shadow-xs">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF6F1] text-[#076D4B]">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-bold text-[#0F1F18]">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5E56] sm:text-[15px]">
              {COMPANY.vision}
            </p>
          </div>
        </div>
      </section>

      <Timeline data={TIMELINE_MILESTONES} />
      <div className="pt-12">
        <CtaBanner />
      </div>
    </div>
  );
}

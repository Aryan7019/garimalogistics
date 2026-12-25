import type { Metadata } from "next";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PROJECTS } from "@/data/projects";
import { CheckCircle2, MapPin } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects & Field Execution",
  description:
    "Executed transportation & project archive of Garima Logistics: Agartala cement plant shifting, Anand Vihar Railway Station, Jammu P-Way railway sleepers, multi-axle ODC transformers & North-East rigging.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects & Field Execution | Garima Logistics",
    description:
      "Cement plant shifting in Agartala, Anand Vihar & Jammu railway projects, multi-axle ODC hauls and North-East rigging.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-[#E6EFEA] bg-[#F8FBF9] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#076D4B]">
            Proven Execution · Field Archive
          </p>
          <h1 className="mt-2 max-w-2xl text-4xl font-bold tracking-tight text-[#0F1F18] sm:text-5xl">
            Projects Across{" "}
            <span className="font-serif italic font-semibold text-[#076D4B]">
              India&apos;s Toughest Terrains
            </span>
          </h1>
        </div>
      </section>

      <ProjectsShowcase />

      {/* Detailed Case Study Breakdown */}
      <section className="border-t border-[#E6EFEA] bg-[#F6FAF8] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] space-y-6 px-4 sm:px-6 lg:px-10">
          <h2 className="text-2xl font-bold text-[#0F1F18] sm:text-3xl">
            Project Highlights
          </h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PROJECTS.map((p) => (
              <article
                key={p.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE8E1] bg-white p-6 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9A7422]">
                      {p.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#4B5E56]">
                      <MapPin className="h-3.5 w-3.5 text-[#076D4B]" />
                      {p.location}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0F1F18]">{p.title}</h3>
                  {p.client && (
                    <p className="text-xs font-semibold text-[#076D4B]">
                      Client: {p.client}
                    </p>
                  )}
                  <p className="text-xs leading-relaxed text-[#4B5E56] sm:text-sm">
                    {p.description}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {p.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-[#2A3E36]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#076D4B]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 border-t border-[#E6EFEA] pt-4">
                  <Link
                    href={`/contact?service=${p.serviceSlug}#quote`}
                    className="text-xs font-semibold text-[#076D4B] hover:underline"
                  >
                    Inquire about similar project movement →
                  </Link>
                </div>
              </article>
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

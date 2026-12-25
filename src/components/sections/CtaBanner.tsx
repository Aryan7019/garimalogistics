import Link from "next/link";
import { Phone } from "lucide-react";
import { COMPANY } from "@/data/company";

export function CtaBanner() {
  return (
    <section className="bg-white pb-16 pt-2">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#CBE2D6] bg-[#F1F7F4] p-7 sm:p-9 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F1F18] sm:text-[1.75rem]">
              Ready to move cargo across India?
            </h2>
            <p className="mt-1.5 text-sm text-[#4B5E56]">
              Pan-India ODC movement, heavy cranes, FTL fleet &amp; turnkey 3PL logistics.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact#quote"
              className="inline-flex items-center justify-center rounded-full bg-[#076D4B] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#044A32]"
            >
              Connect With Us
            </Link>
            <a
              href={COMPANY.tollFreeHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#076D4B] bg-white px-6 py-3 font-mono text-sm font-semibold text-[#0F1F18] transition hover:bg-[#E9F5EF]"
            >
              <Phone className="h-4 w-4 text-[#076D4B]" />
              Call {COMPANY.tollFree}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

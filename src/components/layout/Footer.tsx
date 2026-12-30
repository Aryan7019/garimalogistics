import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { COMPANY } from "@/data/company";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/car-rental", label: "Car Rental" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#E2EBE6] bg-white pb-16 sm:pb-0">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Group */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="lg" />
            <p className="font-serif italic text-lg text-[#076D4B]">
              {COMPANY.tagline}
            </p>
            <p className="max-w-xs text-xs leading-relaxed text-[#4B5E56]">
              Pan-India multi-modal logistics, heavy ODC engineering, railway project
              movement, and technology-backed 3PL warehousing since {COMPANY.foundedYear}.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F1F18]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5E56]">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="transition-colors hover:text-[#076D4B]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Central Customer Care & HQ */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F1F18]">
              Headquarters
            </h3>
            <div>
              <p className="text-xs text-[#4B5E56]">Central Customer Care</p>
              <a
                href={COMPANY.tollFreeHref}
                className="mt-1 inline-flex items-center gap-2 font-mono text-lg font-bold text-[#076D4B] hover:text-[#044A32]"
              >
                <Phone className="h-4 w-4" />
                {COMPANY.tollFree}
              </a>
            </div>
            <div className="flex items-start gap-2 text-xs leading-relaxed text-[#4B5E56]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#076D4B]" />
              <address className="not-italic">
                {COMPANY.hqAddress.line1}
                <br />
                {COMPANY.hqAddress.line2}
                <br />
                {COMPANY.hqAddress.line3}
                <br />
                {COMPANY.hqAddress.city}
              </address>
            </div>
          </div>

          {/* Column 4: Direct Contact (Chairman Sh. Satish Kumar Gupta ONLY) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F1F18]">
              Direct Contact
            </h3>
            <div className="flex items-center gap-2 text-xs text-[#4B5E56]">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#076D4B]" />
              <a
                href={`mailto:${COMPANY.email}`}
                className="font-mono font-medium hover:text-[#076D4B]"
              >
                {COMPANY.email}
              </a>
            </div>

            <div className="rounded-xl border border-[#E2EBE6] bg-[#F8FBF9] p-3 text-xs">
              <p className="font-semibold text-[#0F1F18]">{COMPANY.chairman.name}</p>
              <p className="text-[11px] text-[#4B5E56]">{COMPANY.chairman.title}</p>
              <a
                href={`tel:${COMPANY.chairman.phone.replace(/[^+\d]/g, "")}`}
                className="mt-1.5 inline-block font-mono text-[11px] font-medium text-[#076D4B] hover:underline"
              >
                {COMPANY.chairman.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-[#E6EFEA] pt-6 text-center text-[11px] text-[#5B6E66] sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved. Pan-India
            Logistics &amp; Heavy Engineering.
          </p>
          <p>
            Ghaziabad (Delhi–UP Border) · Customer Care{" "}
            <span className="font-mono font-semibold text-[#076D4B]">
              {COMPANY.tollFree}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";

const NAV_LINKS: { href: string; label: string; isNew?: boolean }[] = [
  { href: "/", label: "Home" },
  { href: "/car-rental", label: "Car Rental", isNew: true },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-all duration-300",
        scrolled
          ? "border-[#DCE8E1] bg-white/95 shadow-[0_4px_20px_rgba(15,31,24,0.04)] backdrop-blur-md"
          : "border-[#E9F0EC] bg-white/90 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Brand Logo */}
        <BrandLogo />

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative inline-flex items-center gap-1.5 px-3.5 py-2 text-[13.5px] font-medium transition-colors",
                  isActive ? "text-[#076D4B]" : "text-[#394D45] hover:text-[#076D4B]"
                )}
              >
                {link.label}
                {link.isNew && (
                  <span className="rounded-full bg-[#C9A24B] px-1.5 py-[1px] font-mono text-[9px] font-bold uppercase leading-tight text-[#0F1F18]">
                    New
                  </span>
                )}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-3.5 bottom-0.5 h-[2px] rounded-full bg-[#076D4B]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={COMPANY.tollFreeHref}
            className="inline-flex items-center gap-1.5 font-mono text-[13px] font-medium text-[#2A3E36] transition-colors hover:text-[#076D4B]"
          >
            <Phone className="h-3.5 w-3.5 text-[#076D4B]" />
            {COMPANY.tollFree}
          </a>
          <Link
            href="/contact#quote"
            className="inline-flex items-center justify-center rounded-full bg-[#076D4B] px-5 py-2.5 text-[13px] font-semibold text-white shadow-xs transition-all hover:bg-[#044A32] hover:shadow-md"
          >
            Connect With Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE8E1] text-[#0F1F18] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#E6EFEA] bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[#E9F5EF] text-[#076D4B]"
                        : "text-[#2A3E36] hover:bg-[#F6FAF8]"
                    )}
                  >
                    <span>{link.label}</span>
                    {link.isNew && (
                      <span className="rounded-full bg-[#C9A24B] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase text-[#0F1F18]">
                        New
                      </span>
                    )}
                  </Link>
                );
              })}
              <div className="mt-3 flex flex-col gap-2 border-t border-[#E6EFEA] pt-3">
                <a
                  href={COMPANY.tollFreeHref}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#D4E4DC] py-2.5 font-mono text-sm font-medium text-[#0F1F18]"
                >
                  <Phone className="h-4 w-4 text-[#076D4B]" />
                  {COMPANY.tollFree}
                </a>
                <Link
                  href="/contact#quote"
                  className="flex items-center justify-center rounded-xl bg-[#076D4B] py-2.5 text-sm font-semibold text-white"
                >
                  Connect With Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

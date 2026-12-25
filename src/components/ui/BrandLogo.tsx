import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "lg";
  asLink?: boolean;
}

/**
 * Exact real-life stacked Garima Logistics brand mark:
 * crisp supersampled transparent GL monogram directly above the sharp #076D4B
 * horizontal banner with italic serif "GARIMA Logistics" wordmark.
 */
export function BrandLogo({ className, size = "sm", asLink = true }: BrandLogoProps) {
  const isLg = size === "lg";

  const inner = (
    <span
      className={cn(
        "inline-flex flex-col items-center select-none group transition-transform duration-300",
        isLg ? "gap-1.5" : "gap-[3px]",
        className
      )}
    >
      <img
        src="/brand/gl-monogram.png"
        alt="GL monogram"
        decoding="async"
        fetchPriority="high"
        className={cn(
          "w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]",
          isLg ? "h-12" : "h-[30px]"
        )}
      />
      <span
        className={cn(
          "inline-flex items-center justify-center bg-[#076D4B] transition-colors duration-300 group-hover:bg-[#044A32]",
          isLg ? "px-5 py-1.5" : "px-2.5 py-[3px]"
        )}
      >
        <span
          className={cn(
            "italic leading-none text-white whitespace-nowrap tracking-[0.02em]",
            isLg ? "text-[19px]" : "text-[10.5px]"
          )}
          style={{
            fontFamily: "Georgia, 'Times New Roman', var(--font-cormorant-garamond), serif",
          }}
        >
          GARIMA Logistics
        </span>
      </span>
    </span>
  );

  if (!asLink) return inner;
  return (
    <Link href="/" aria-label="Garima Logistics — Home" className="inline-flex items-center">
      {inner}
    </Link>
  );
}

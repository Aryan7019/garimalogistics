import { COMPANY } from "@/data/company";

export function SectorMarquee() {
  const items = [...COMPANY.industries, ...COMPANY.industries];

  return (
    <section
      aria-label="Industries served across India"
      className="overflow-hidden border-y border-[#E6EFEA] bg-[#F8FBF9] py-4"
    >
      <div className="animate-marquee items-center gap-10">
        {items.map((sector, idx) => (
          <span
            key={`${sector}-${idx}`}
            className="inline-flex items-center gap-10 whitespace-nowrap font-mono text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#4B5E56]"
          >
            <span>{sector}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#076D4B]/45" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  );
}

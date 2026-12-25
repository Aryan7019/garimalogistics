"use client";

import { memo, useMemo } from "react";
import { INDIA_STATES, INDIA_VIEWBOX } from "@/data/india-map";

interface IndiaMiniMapProps {
  activeStates: string[];
  label: string;
}

export const IndiaMiniMap = memo(function IndiaMiniMap({
  activeStates,
  label,
}: IndiaMiniMapProps) {
  const activeSet = useMemo(() => new Set(activeStates), [activeStates]);

  return (
    <div className="rounded-xl border border-[#E2EBE6] bg-[#F7FBF9] p-3">
      <div className="mx-auto w-full max-w-[175px]">
        <svg
          viewBox={INDIA_VIEWBOX}
          className="h-auto w-full"
          role="img"
          aria-label={`Active regions in India: ${label}`}
        >
          {INDIA_STATES.map((st) => {
            const active = activeSet.has(st.id);
            return (
              <path
                key={st.id}
                d={st.d}
                fill={active ? "#076D4B" : "#DFEAE4"}
                fillOpacity={active ? 0.88 : 0.9}
                stroke={active ? "#FFFFFF" : "#C8DCD2"}
                strokeWidth={active ? "1.1" : "0.7"}
                className="transition-colors duration-500 ease-out"
              />
            );
          })}
        </svg>
      </div>
      <p className="mt-2 text-center font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#076D4B]">
        {label}
      </p>
    </div>
  );
});

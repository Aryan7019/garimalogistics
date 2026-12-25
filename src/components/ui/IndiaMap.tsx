"use client";

import { memo, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { INDIA_STATES, INDIA_VIEWBOX, projectIndiaCoord } from "@/data/india-map";
import {
  INDIA_HUBS,
  INDIA_ROUTES,
  ROUTE_FILTERS,
  type IndiaHub,
  type IndiaRoute,
  type RouteCategory,
} from "@/data/routes";
import { cn } from "@/lib/utils";

interface IndiaMapProps {
  className?: string;
  showFilters?: boolean;
  defaultFilter?: RouteCategory;
}

const HIGHLIGHTED_STATES = new Set([
  "delhi",
  "tripura",
  "jammu-and-kashmir",
  "assam",
]);

/**
 * Memoized static silhouette layer: prevents re-rendering 34 multi-polygon paths
 * and the dot-matrix clip when hovering pins or switching route filters.
 */
const IndiaBaseLayer = memo(function IndiaBaseLayer() {
  return (
    <>
      <defs>
        <pattern
          id="indiaDotMatrix"
          x="0"
          y="0"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.05" fill="#9ACBB6" fillOpacity="0.48" />
        </pattern>

        <linearGradient id="routeArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C9A24B" />
          <stop offset="30%" stopColor="#076D4B" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>

        <clipPath id="indiaStatesClip">
          {INDIA_STATES.map((st) => (
            <path key={st.id} d={st.d} />
          ))}
        </clipPath>
      </defs>

      {/* Lightweight GPU radial halo (replaces expensive SVG feDropShadow filter!) */}
      <ellipse
        cx="295"
        cy="325"
        rx="215"
        ry="235"
        fill="#076D4B"
        fillOpacity="0.032"
      />

      {/* Clean state silhouettes */}
      <g>
        {INDIA_STATES.map((st) => {
          const isHighlighted = HIGHLIGHTED_STATES.has(st.id);
          return (
            <path
              key={st.id}
              d={st.d}
              fill={isHighlighted ? "#DEEEE6" : "#EEF6F2"}
              stroke={isHighlighted ? "#B2D5C5" : "#D4E6DD"}
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
          );
        })}
      </g>

      {/* Crisp dot-matrix texture clipped cleanly to India */}
      <rect
        x="0"
        y="0"
        width="600"
        height="660"
        fill="url(#indiaDotMatrix)"
        clipPath="url(#indiaStatesClip)"
        pointerEvents="none"
      />
    </>
  );
});

function buildCurvePath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  curveOffset = -32
) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * curveOffset;
  const cy = my + ny * curveOffset;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export function IndiaMap({
  className,
  showFilters = true,
  defaultFilter = "all",
}: IndiaMapProps) {
  const [filter, setFilter] = useState<RouteCategory>(defaultFilter);
  const [hoveredRouteId, setHoveredRouteId] = useState<string | null>("delhi-agartala");
  const [hoveredHubId, setHoveredHubId] = useState<string | null>(null);

  const hubCoords = useMemo(() => {
    const map: Record<string, { x: number; y: number; hub: IndiaHub }> = {};
    for (const hub of INDIA_HUBS) {
      const { x, y } = projectIndiaCoord(hub.lng, hub.lat);
      map[hub.id] = { x, y, hub };
    }
    return map;
  }, []);

  const routePaths = useMemo(() => {
    const paths: Record<string, string> = {};
    for (const route of INDIA_ROUTES) {
      const start = hubCoords[route.from];
      const end = hubCoords[route.to];
      if (start && end) {
        paths[route.id] = buildCurvePath(
          start.x,
          start.y,
          end.x,
          end.y,
          route.curve ?? -30
        );
      }
    }
    return paths;
  }, [hubCoords]);

  const visibleRoutes = useMemo(() => {
    if (filter === "all") return INDIA_ROUTES;
    return INDIA_ROUTES.filter((r) => r.category === filter);
  }, [filter]);

  const activeRoute: IndiaRoute | undefined = useMemo(() => {
    if (hoveredRouteId) {
      const found = visibleRoutes.find((r) => r.id === hoveredRouteId);
      if (found) return found;
    }
    if (hoveredHubId) {
      const found = visibleRoutes.find(
        (r) => r.to === hoveredHubId || r.from === hoveredHubId
      );
      if (found) return found;
    }
    return visibleRoutes.find((r) => r.highlight) ?? visibleRoutes[0];
  }, [hoveredRouteId, hoveredHubId, visibleRoutes]);

  const activeHub: IndiaHub | undefined = hoveredHubId
    ? hubCoords[hoveredHubId]?.hub
    : activeRoute
    ? hubCoords[activeRoute.to]?.hub
    : undefined;

  return (
    <div className={cn("relative w-full", className)}>
      {/* Filter pill bar with smooth sliding active indicator */}
      {showFilters && (
        <div className="mb-3 flex flex-wrap items-center justify-center gap-1.5 lg:justify-end">
          {ROUTE_FILTERS.map((f) => {
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setHoveredHubId(null);
                  const first =
                    f.id === "all"
                      ? INDIA_ROUTES.find((r) => r.highlight)
                      : INDIA_ROUTES.find((r) => r.category === f.id);
                  setHoveredRouteId(first?.id ?? null);
                }}
                className={cn(
                  "relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200",
                  isActive
                    ? "text-white"
                    : "border border-[#D8E7DF] bg-white text-[#4B5E56] hover:border-[#076D4B]/45 hover:text-[#076D4B]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="map-route-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#076D4B] shadow-xs"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Map canvas */}
      <div className="relative mx-auto w-full max-w-[660px]">
        {/* Smooth spring tooltip */}
        <AnimatePresence mode="wait">
          {activeRoute && (
            <motion.div
              key={activeRoute.id}
              initial={{ opacity: 0, y: 5, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -3, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="pointer-events-auto z-20 mb-2 will-change-transform sm:mb-0 sm:absolute sm:right-2 sm:top-8 md:right-4 md:top-12"
            >
              <div className="inline-flex flex-col rounded-xl border border-[#DCE9E2] bg-white/95 px-3.5 py-2.5 shadow-[0_8px_24px_rgba(7,109,75,0.08)] backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0F1F18]">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  <span>{activeRoute.label}</span>
                </div>
                <p className="mt-0.5 pl-4 text-[11px] text-[#4B5E56]">
                  {activeRoute.mode}
                </p>
                {activeHub && !activeHub.isHQ && (
                  <p className="mt-1 pl-4 font-mono text-[10px] uppercase tracking-wider text-[#076D4B]">
                    {activeHub.state}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle GPU drop shadow on container (zero SVG filter lag!) */}
        <svg
          viewBox={INDIA_VIEWBOX}
          className="h-auto w-full overflow-visible select-none will-change-transform"
          style={{ filter: "drop-shadow(0 10px 22px rgba(7, 109, 75, 0.08))" }}
          role="img"
          aria-label="Pan-India logistics connectivity map centered on Delhi NCR HQ"
        >
          <IndiaBaseLayer />

          {/* Smooth route arcs */}
          <g>
            {visibleRoutes.map((route, idx) => {
              const d = routePaths[route.id];
              if (!d) return null;
              const isSelected = activeRoute?.id === route.id;
              return (
                <g
                  key={route.id}
                  className="cursor-pointer"
                  onMouseEnter={() => {
                    setHoveredRouteId(route.id);
                    setHoveredHubId(null);
                  }}
                  onClick={() => setHoveredRouteId(route.id)}
                >
                  <path d={d} fill="none" stroke="transparent" strokeWidth="16" />

                  <motion.path
                    d={d}
                    fill="none"
                    stroke={isSelected ? "url(#routeArcGrad)" : "#076D4B"}
                    strokeWidth={isSelected ? 2.6 : 1.5}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: 1,
                      opacity: isSelected ? 0.96 : 0.3,
                    }}
                    transition={{
                      pathLength: {
                        duration: 0.75,
                        delay: idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      opacity: { duration: 0.25 },
                    }}
                  />

                  {isSelected && (
                    <path
                      d={d}
                      fill="none"
                      stroke="#34D399"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      className="animate-route-flow pointer-events-none"
                      opacity="0.92"
                    />
                  )}
                </g>
              );
            })}
          </g>

          {/* Hub pins & labels */}
          <g>
            {INDIA_HUBS.map((hub) => {
              const coord = hubCoords[hub.id];
              if (!coord) return null;
              const isActiveInFilter =
                filter === "all" || Boolean(hub.categories?.includes(filter));
              const isSelected =
                hub.isHQ ||
                hoveredHubId === hub.id ||
                activeRoute?.to === hub.id;
              const dx = hub.labelOffset?.dx ?? 10;
              const dy = hub.labelOffset?.dy ?? 4;
              const anchor = hub.labelOffset?.anchor ?? "start";

              return (
                <g
                  key={hub.id}
                  transform={`translate(${coord.x}, ${coord.y})`}
                  className={cn(
                    "cursor-pointer transition-opacity duration-300",
                    isActiveInFilter ? "opacity-100" : "opacity-30"
                  )}
                  onMouseEnter={() => {
                    setHoveredHubId(hub.id);
                    const match = visibleRoutes.find((r) => r.to === hub.id);
                    if (match) setHoveredRouteId(match.id);
                  }}
                  onMouseLeave={() => setHoveredHubId(null)}
                >
                  {hub.isHQ ? (
                    <>
                      <circle r="13" fill="#C9A24B" fillOpacity="0.22" className="animate-beacon" />
                      <circle r="10" fill="#C9A24B" fillOpacity="0.16" />
                      <circle r="6" fill="#C9A24B" stroke="#FFFFFF" strokeWidth="2.2" />
                      <circle r="2.2" fill="#FFFFFF" />
                    </>
                  ) : (
                    <>
                      {isSelected && (
                        <circle
                          r="9"
                          fill="#10B981"
                          fillOpacity="0.22"
                          className="animate-beacon"
                        />
                      )}
                      <circle
                        r={isSelected ? 5.2 : 4}
                        fill={isSelected ? "#076D4B" : "#10B981"}
                        stroke="#FFFFFF"
                        strokeWidth="1.8"
                        className="transition-all duration-200"
                      />
                    </>
                  )}

                  <text
                    x={dx}
                    y={dy}
                    textAnchor={anchor}
                    fill={hub.isHQ ? "#0F1F18" : isSelected ? "#076D4B" : "#2D423A"}
                    fontSize={hub.isHQ ? "13" : "11.5"}
                    fontWeight={hub.isHQ || isSelected ? "700" : "600"}
                    className="transition-colors duration-200"
                    style={{
                      paintOrder: "stroke",
                      stroke: "#FFFFFF",
                      strokeWidth: "3.5px",
                      strokeLinejoin: "round",
                    }}
                  >
                    {hub.name}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Legend bar below map */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2EBE6] bg-[#F8FBF9] px-4 py-2.5 text-xs text-[#4B5E56]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C9A24B] ring-2 ring-[#C9A24B]/25" />
              HQ: Ghaziabad (Delhi–UP Border)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#076D4B]" />
              {INDIA_HUBS.length - 1} Major Corridor Hubs
            </span>
          </div>
          <Link
            href="/contact#quote"
            className="inline-flex items-center gap-1 font-semibold text-[#076D4B] transition-colors hover:text-[#044A32]"
          >
            Inquire on this route
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

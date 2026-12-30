import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.website;
  const entries: { route: string; priority: number }[] = [
    { route: "", priority: 1 },
    { route: "/car-rental", priority: 0.95 },
    { route: "/projects", priority: 0.8 },
    { route: "/about", priority: 0.8 },
    { route: "/contact", priority: 0.85 },
  ];
  return entries.map(({ route, priority }) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/car-rental" ? "weekly" : "monthly",
    priority,
  }));
}

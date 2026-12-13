import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";

import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/services", "/portfolio", "/contact", "/privacy"];
  const projectRoutes = PROJECTS.map((p) => `/portfolio/${p.slug}`);

  return [...staticRoutes, ...projectRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route.startsWith("/portfolio/") ? 0.7 : 0.8,
  }));
}

import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/links";

// /styleguide is internal and deliberately left out.
const routes = ["", "/services", "/work", "/pricing", "/process", "/startups", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${SITE_URL}${r}`,
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1 : r === "/privacy" || r === "/terms" ? 0.3 : 0.8,
  }));
}

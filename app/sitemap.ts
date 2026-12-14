import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { divisions } from "@/data/services";
import { articles } from "@/data/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/projects", "/contact", "/tech-health-check", "/resources", "/join-our-network", "/privacy", "/terms"];
  const urls = [...pages, ...divisions.map((d) => `/services/${d.slug}`), ...articles.map((a) => `/resources/${a.slug}`)];
  return urls.map((p) => ({ url: new URL(p, site.url).toString(), lastModified: new Date() }));
}

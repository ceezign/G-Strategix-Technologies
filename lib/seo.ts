import type { Metadata } from "next";
import { site } from "@/data/site";

export function pageMeta(title: string, description: string, path = "/"): Metadata {
  const url = new URL(path, site.url).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type: "website", locale: "en_NG" },
    twitter: { card: "summary_large_image", title, description },
  };
}

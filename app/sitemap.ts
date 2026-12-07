import type { MetadataRoute } from "next";
import { brand } from "@/lib/config";
import { properties } from "@/data/properties";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/privacy",
    "/terms",
    ...properties.map((p) => `/homes/${p.slug}`),
  ].map((path) => ({ url: `${brand.url}${path}` }));
}

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/nfse/", "/iflow/", "/invest/"].map((path) => ({
    url: `${site.url}${path || "/"}`,
    changeFrequency: "weekly",
    priority: path ? 0.8 : 1,
  }));
}

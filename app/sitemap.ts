import type { MetadataRoute } from "next";
import { INDEXABLE_PATHS, SITE } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_PATHS.map((path) => ({
    url: new URL(path, SITE).toString(),
  }));
}

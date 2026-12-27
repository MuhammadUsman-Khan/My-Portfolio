import type { MetadataRoute } from "next";
import { siteUrl } from "@/components/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }];
}

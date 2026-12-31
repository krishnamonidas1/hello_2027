import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/send-wish", "/about", "/future-self", "/my-2026", "/wish-jar", "/friendship-quiz"].map((path) => ({ url: `${SITE_URL}${path}` }));
}

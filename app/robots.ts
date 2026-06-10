import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/salon-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Adminbereich nicht indexieren
      disallow: ["/admin", "/api"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

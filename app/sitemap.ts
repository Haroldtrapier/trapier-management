import type { MetadataRoute } from "next";
import { PRODUCTS, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/ai-maturity-model", "/ai-maturity-assessment", "/roi-calculator", "/contact", ...PRODUCTS.map((p) => `/products/${p.slug}`)];
  return routes.map((r) => ({ url: `${SITE.url}${r}`, lastModified: new Date(), changeFrequency: "monthly", priority: r === "" ? 1 : 0.7 }));
}

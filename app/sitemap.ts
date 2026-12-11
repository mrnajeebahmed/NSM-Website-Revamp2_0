import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { industries } from "@/lib/industries";
import { services } from "@/lib/services";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/products/agentguard", "/services", "/industries", "/solutions", "/assess", "/approach", "/about", "/contact", "/privacy", "/terms"];
  const urls = [
    ...staticRoutes,
    ...services.map((service) => `/services/${service.slug}`),
    ...industries.map((industry) => `/industries/${industry.slug}`),
  ];
  return urls.map((path) => ({
    url: `${siteUrl()}${path}`,
  }));
}

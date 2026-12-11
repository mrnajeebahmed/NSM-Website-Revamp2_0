import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { industries } from "@/lib/industries";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/industries", "/solutions", "/assess", "/approach", "/about", "/contact", "/privacy", "/terms"];
  const urls = [
    ...staticRoutes,
    ...services.map((service) => `/services/${service.slug}`),
    ...industries.map((industry) => `/industries/${industry.slug}`),
  ];
  return urls.map((path) => ({
    url: `${siteUrl()}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}

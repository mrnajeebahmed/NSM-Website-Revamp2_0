import { headers } from "next/headers";
import type { Metadata } from "next";

const og = [{ url: "/images/og-image-1200x630.jpg", width: 1200, height: 630, alt: "NSM Technologies wordmark beside blue glass ribbons on black." }];

export async function siteIndexable() {
  const host = (await headers()).get("host")?.split(":")[0].toLowerCase();
  const production = host === "nsmtechnologies.com" || host === "www.nsmtechnologies.com";
  const setting = process.env.SITE_INDEXABLE;
  return production && (!setting || setting === "true");
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://nsmtechnologies.com").replace(/\/$/, "");
}

export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "NSM Technologies", type: "website", images: og },
    twitter: { title, description, card: "summary_large_image", images: ["/images/og-image-1200x630.jpg"] },
  };
}

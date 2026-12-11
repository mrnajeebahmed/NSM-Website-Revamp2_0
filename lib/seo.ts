import type { Metadata } from "next";

const og = [{ url: "/images/og-image-1200x630.jpg", width: 1200, height: 630, alt: "NSM Technologies wordmark beside blue glass ribbons on black." }];

export function siteIndexable() {
  return process.env.SITE_INDEXABLE === "true";
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://nsmtechnologies.com").replace(/\/$/, "");
}

export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: og },
    twitter: { card: "summary_large_image", images: ["/images/og-image-1200x630.jpg"] },
  };
}

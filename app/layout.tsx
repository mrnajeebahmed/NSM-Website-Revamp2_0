import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ChatWidget } from "@/components/chat-widget";
import { company } from "@/lib/company";
import { siteIndexable, siteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const indexable = await siteIndexable();
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: "NSM Technologies | AI Strategy, Automation and Copilots for Growing Businesses",
      template: "%s | NSM Technologies",
    },
    description: company.description,
    applicationName: company.name,
    authors: [{ name: company.name }],
    openGraph: {
      title: "NSM Technologies | AI Digital Solutions for Growing Businesses",
      description: company.description,
      siteName: company.name,
      type: "website",
      url: siteUrl(),
      images: [{ url: "/images/og-image-1200x630.jpg", width: 1200, height: 630, alt: "NSM Technologies wordmark beside blue glass ribbons on black." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "NSM Technologies | AI Digital Solutions for Growing Businesses",
      description: company.description,
      images: ["/images/og-image-1200x630.jpg"],
    },
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": siteUrl() + "/#organization",
    logo: siteUrl() + "/brand/mark.svg",
    name: company.name,
    url: siteUrl(),
    email: company.email,
    description: company.description,
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\u003c") }} />
        <a href="#main" className="skip sr-only">
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <ChatWidget />
        </Providers>
      </body>
    </html>
  );
}

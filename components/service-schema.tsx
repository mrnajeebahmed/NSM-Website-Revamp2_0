import { siteUrl } from "@/lib/seo";

export function ServiceSchema({ path, name, description }: {
  path: string;
  name: string;
  description: string;
}) {
  const url = siteUrl() + path;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": url + "#service",
    url, name, description,
    provider: { "@id": siteUrl() + "/#organization" },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}

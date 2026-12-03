import { SITE, blockIndexing } from "@/lib/site";

// Production: allow everything (same text as the old static robots.txt).
// Vercel preview/development deployments: block everything.
export default function robots() {
  if (blockIndexing()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}

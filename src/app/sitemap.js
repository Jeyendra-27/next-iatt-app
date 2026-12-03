import { ROUTES } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

// Every page in src/lib/routes.js, with the date its content last changed.
// (changeFrequency and priority are left out: Google ignores them.)
export default function sitemap() {
  return ROUTES.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: r.lastModified,
  }));
}

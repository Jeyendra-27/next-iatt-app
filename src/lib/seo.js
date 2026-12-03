import { SITE, absoluteUrl, blockIndexing } from "@/lib/site";
import { getRoute } from "@/lib/routes";

/**
 * The title as it appears in the browser tab: the root layout's template adds
 * " — IAT Solutions" unless the page uses { absolute: "..." }.
 */
export function fullTitle(title) {
  return typeof title === "object" ? title.absolute : `${title}${SITE.titleSeparator}${SITE.name}`;
}

/**
 * Per-page metadata: title, description, canonical, robots, Open Graph and
 * Twitter. `ogDescription` optionally gives social previews a different
 * (shorter) description than the meta description.
 */
export function buildMetadata({ path, title, description, ogDescription }) {
  getRoute(path); // every page with metadata must be in routes.js
  const url = absoluteUrl(path);
  const shareTitle = fullTitle(title);
  const shareDescription = ogDescription ?? description;
  const index = !blockIndexing();

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index, follow: index },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: SITE.locale,
      url,
      title: shareTitle,
      description: shareDescription,
      images: [SITE.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      images: [SITE.ogImage.url],
    },
  };
}

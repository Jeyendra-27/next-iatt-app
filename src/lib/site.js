// Central site facts, used by metadata, JSON-LD, the sitemap and robots.txt.
// Values confirmed by the site owner (see CLAUDE.md "Project facts").

export const SITE = {
  name: "IAT Solutions",
  legalName: "IAT Solutions",
  url: "https://www.iatsolutions.co", // preferred host, no trailing slash
  language: "en",
  locale: "en_IN",
  titleSeparator: " — ", // used by the title template: "%s — IAT Solutions"
  defaultTitle: "Custom Software & AI Development Company in Chennai | IAT Solutions",
  defaultDescription:
    "IAT Solutions is a custom software development company in Chennai building web apps, mobile apps, and AI solutions for businesses that have outgrown off-the-shelf tools.",
  email: "contact@iatsolutions.co",
  telephone: "+91 89256 71055",
  logo: { url: "/images/iatt-logo.png", width: 179, height: 198 },
  ogImage: {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "IAT Solutions — Custom Software & AI Development in Chennai",
  },
  sameAs: ["https://www.instagram.com/iat_solutions/"],
  parentOrganization: { name: "IAT Technologies", url: "https://iattechnologies.com" },

  // Office details. Shown on /contact today; NOT used in structured data until
  // the owner confirms the Google Business Profile shows them (LocalBusiness is
  // on hold, SEO-PLAN 2C).
  address: {
    streetAddress:
      "RV Towers, 10, Grand Southern Trunk Road, Opp. HTC Global, SIDCO Industrial Estate, Guindy",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600032",
    addressCountry: "IN",
  },
  openingHours: { days: "Monday–Saturday", opens: "09:30", closes: "18:30" },
};

/**
 * Absolute URL on the preferred host. The home page is written without a final
 * slash ("https://www.iatsolutions.co"), the form Next.js uses for canonical
 * and og:url and the old sitemap used; it is the same URL as ".../".
 */
export function absoluteUrl(path) {
  return path === "/" ? SITE.url : `${SITE.url}${path}`;
}

/**
 * True only on Vercel preview and development deployments. Fails safe: any
 * other value, including a missing VERCEL_ENV (e.g. a local `next start`),
 * counts as production and stays indexable. next.config.mjs repeats this check
 * for the X-Robots-Tag header.
 */
export function blockIndexing() {
  const env = process.env.VERCEL_ENV;
  return env === "preview" || env === "development";
}

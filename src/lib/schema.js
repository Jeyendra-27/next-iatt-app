// JSON-LD builders. Only facts confirmed in src/lib/site.js: no ratings,
// reviews, prices or addresses. LocalBusiness is on hold (SEO-PLAN 2C).
import { SITE, absoluteUrl } from "@/lib/site";
import { getRoute } from "@/lib/routes";

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

// Base for a page's "#..." ids: "https://www.iatsolutions.co/#webpage" on home.
const idBase = (path) => (path === "/" ? `${SITE.url}/` : absoluteUrl(path));

export function organization() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: `${SITE.url}${SITE.logo.url}`,
      width: SITE.logo.width,
      height: SITE.logo.height,
    },
    email: SITE.email,
    telephone: SITE.telephone,
    sameAs: SITE.sameAs,
    parentOrganization: {
      "@type": "Organization",
      name: SITE.parentOrganization.name,
      url: SITE.parentOrganization.url,
    },
  };
}

export function website() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    url: absoluteUrl("/"),
    inLanguage: SITE.language,
    publisher: { "@id": ORG_ID },
  };
}

export function webPage({ path, name, description }) {
  const url = absoluteUrl(path);
  return {
    "@type": "WebPage",
    "@id": `${idBase(path)}#webpage`,
    url,
    name,
    description,
    inLanguage: SITE.language,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    ...(path === "/" ? {} : { breadcrumb: { "@id": `${idBase(path)}#breadcrumb` } }),
  };
}

/** Home › (parent) › page, following the site navigation. */
export function breadcrumbList(path) {
  const chain = [];
  for (let r = getRoute(path); r; r = r.parent ? getRoute(r.parent) : null) chain.unshift(r);
  const items = [getRoute("/"), ...chain];
  return {
    "@type": "BreadcrumbList",
    "@id": `${idBase(path)}#breadcrumb`,
    itemListElement: items.map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: r.name,
      item: absoluteUrl(r.path),
    })),
  };
}

export function service({ path, name, description }) {
  const url = absoluteUrl(path);
  return {
    "@type": "Service",
    "@id": `${idBase(path)}#service`,
    name,
    serviceType: name,
    description,
    url,
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "City", name: "Chennai" },
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
      "Worldwide",
    ],
    mainEntityOfPage: { "@id": `${idBase(path)}#webpage` },
  };
}

/** Everything for one page, as a single @graph. */
export function pageGraph({ path, title, description }) {
  const route = getRoute(path);
  const graph = [organization(), website(), webPage({ path, name: title, description })];
  if (path !== "/") graph.push(breadcrumbList(path));
  if (route.service) graph.push(service({ path, name: route.service, description }));
  return { "@context": "https://schema.org", "@graph": graph };
}

// Every indexable page on the site. The sitemap, breadcrumbs and per-page
// metadata read from this list, so a page missing here fails the build.
//
// lastModified: the date of the last real change to the page's own content
// (not styling, accessibility or site-wide footer changes). Update it when you
// change what a visitor reads on the page.
// parent: the page shown before this one in breadcrumbs (home is implied).
// service: the service name for Service structured data (service pages only).

export const ROUTES = [
  { path: "/", name: "Home", lastModified: "2026-12-03" },
  { path: "/about", name: "About", lastModified: "2026-07-12" },
  { path: "/services", name: "Services", lastModified: "2026-12-03" },
  { path: "/contact", name: "Contact", lastModified: "2026-12-02" },

  // Our Works
  { path: "/solutions", name: "Custom Solutions", lastModified: "2026-12-03" },
  { path: "/ai-solutions", name: "AI Solutions", lastModified: "2026-12-03" },
  { path: "/web-ecommerce", name: "Web & E-commerce", lastModified: "2026-12-03" },

  // Service pages
  {
    path: "/services/crm-hrm-erp",
    name: "CRM, HRMS & ERP",
    parent: "/services",
    service: "Custom CRM, HRMS & ERP Development",
    lastModified: "2026-12-03",
  },
  {
    path: "/services/mobile-app-development",
    name: "Mobile App Development",
    parent: "/services",
    service: "Custom Mobile App Development",
    lastModified: "2026-12-03",
  },
  {
    path: "/services/custom-web-applications",
    name: "Custom Web Applications",
    parent: "/services",
    service: "Custom Web Application Development",
    lastModified: "2026-12-03",
  },
  {
    path: "/services/cms-website-development",
    name: "CMS & Website Development",
    parent: "/services",
    service: "CMS & Website Development",
    lastModified: "2026-12-03",
  },
  {
    path: "/services/ai-ml-solutions",
    name: "AI & Machine Learning",
    parent: "/services",
    service: "AI & Machine Learning Solutions",
    lastModified: "2026-12-03",
  },
  {
    path: "/services/software-testing-qa",
    name: "Software Testing & QA",
    parent: "/services",
    service: "Software Testing & QA",
    lastModified: "2026-12-03",
  },

  // Legal
  { path: "/terms", name: "Terms & Conditions", lastModified: "2026-08-06" },
  { path: "/privacy", name: "Privacy Policy", lastModified: "2026-08-06" },
];

export function getRoute(path) {
  const route = ROUTES.find((r) => r.path === path);
  if (!route) {
    throw new Error(`"${path}" is not in src/lib/routes.js. Add it so it gets a sitemap entry.`);
  }
  return route;
}

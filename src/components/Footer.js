import Link from "next/link";
import { SITE } from "@/lib/site";

// Server Component: no client JavaScript. Rendered from server files only
// (the home page passes it in as a prop; other pages render it from their
// layout.js), so it never joins a client bundle.

const SERVICE_LINKS = [
  { href: "/services/crm-hrm-erp", label: "CRM, HRMS & ERP" },
  { href: "/services/mobile-app-development", label: "Mobile App Development" },
  { href: "/services/custom-web-applications", label: "Custom Web Applications" },
  { href: "/services/cms-website-development", label: "CMS & Website Development" },
  { href: "/services/ai-ml-solutions", label: "AI & Machine Learning" },
  { href: "/services/software-testing-qa", label: "Software Testing & QA" },
];

// Our Works pages, grouped to match the "Our Works" nav dropdown.
const WORKS_LINKS = [
  { href: "/solutions", label: "Custom Solutions" },
  { href: "/ai-solutions", label: "AI Solutions" },
  { href: "/web-ecommerce", label: "Web & E-commerce" },
];

const COMPANY_LINKS = [
  { href: "/services", label: "What We Do" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Column titles are styled <p>s, not headings, so the footer adds nothing
// to each page's heading outline.
const COLUMNS = [
  { id: "sf-h-services", title: "Our Services", links: SERVICE_LINKS },
  { id: "sf-h-works", title: "Our Works", links: WORKS_LINKS },
  { id: "sf-h-company", title: "Company", links: COMPANY_LINKS },
];

// Contact details come from the same source as the Organization schema.
const TEL_HREF = `tel:${SITE.telephone.replace(/\s/g, "")}`;
const ADDRESS = `${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion} ${SITE.address.postalCode}, India`;
const HOURS = "Mon–Sat 09:30–18:30";

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="sf-wrap">
        <div className="sf-top">
          {/* left: statement + contact details */}
          <div className="sf-intro">
            <p className="sf-statement">
              Custom software and AI solutions for businesses that have outgrown
              off-the-shelf tools.
            </p>
            <div className="sf-contact">
              <a className="sf-email" href={`mailto:${SITE.email}`}>
                <span>
                  <span className="sr-only">Email us at </span>
                  {SITE.email}
                </span>
                <span className="arr" aria-hidden="true">→</span>
              </a>
              <ul className="sf-details">
                <li>
                  <a href={TEL_HREF}>
                    <span className="sr-only">Call us on </span>
                    {SITE.telephone}
                  </a>
                </li>
                <li>
                  <address>{ADDRESS}</address>
                </li>
                <li>{HOURS}</li>
              </ul>
            </div>
          </div>

          {/* right: three link columns */}
          <nav className="sf-cols" aria-label="Footer">
            {COLUMNS.map((c) => (
              <div className="sf-col" key={c.id}>
                <p className="sf-head" id={c.id}>
                  {c.title}
                </p>
                <ul aria-labelledby={c.id}>
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* bottom bar: legal links + copyright (left) · socials (right) */}
        <div className="sf-bottom">
          <Link href="/privacy" className="sf-legal">
            Privacy Policy
          </Link>
          <Link href="/terms" className="sf-legal">
            Terms &amp; Conditions
          </Link>
          <span>© {new Date().getFullYear()} IAT Solutions all rights reserved</span>

          <div className="sf-socials">
            {/* add your profile URLs in place of "#" */}
            <a className="sf-soc" href="#" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4 0 4.75 2.65 4.75 6.1V21H19v-5.6c0-1.34-.02-3.06-1.86-3.06-1.86 0-2.15 1.46-2.15 2.96V21h-4z" />
              </svg>
            </a>
            <a className="sf-soc" href="https://www.instagram.com/iat_solutions/" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fillRule="evenodd" clipRule="evenodd" aria-hidden="true" focusable="false">
                <path d="M12 2c2.7 0 3.05.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.22.6 1.77 1.16.56.55.9 1.11 1.16 1.77.25.64.42 1.37.47 2.43.05 1.07.06 1.41.06 4.14 0 2.7-.01 3.05-.06 4.12-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 01-1.16 1.77c-.55.56-1.11.9-1.77 1.16-.64.25-1.37.42-2.43.47-1.07.05-1.42.06-4.12.06-2.7 0-3.05-.01-4.12-.06-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 01-1.77-1.16 4.9 4.9 0 01-1.16-1.77c-.25-.64-.42-1.37-.47-2.43C2.01 15.05 2 14.7 2 12c0-2.7.01-3.05.06-4.12.05-1.06.22-1.79.47-2.43.26-.66.6-1.22 1.16-1.77.55-.56 1.11-.9 1.77-1.16.64-.25 1.37-.42 2.43-.47C8.95 2.01 9.3 2 12 2zm0 1.8c-2.66 0-2.98.01-4.03.06-.97.04-1.5.21-1.85.34-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.13.35-.3.88-.34 1.85C3.83 9.02 3.82 9.34 3.82 12s.01 2.98.06 4.03c.04.97.21 1.5.34 1.85.18.47.4.8.75 1.15.35.35.68.57 1.15.75.35.13.88.3 1.85.34 1.05.05 1.37.06 4.03.06s2.98-.01 4.03-.06c.97-.04 1.5-.21 1.85-.34.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.13-.35.3-.88.34-1.85.05-1.05.06-1.37.06-4.03s-.01-2.98-.06-4.03c-.04-.97-.21-1.5-.34-1.85a3.1 3.1 0 00-.75-1.15 3.1 3.1 0 00-1.15-.75c-.35-.13-.88-.3-1.85-.34C14.98 3.81 14.66 3.8 12 3.8zm0 3.06a5.14 5.14 0 110 10.28 5.14 5.14 0 010-10.28zm0 1.8a3.34 3.34 0 100 6.68 3.34 3.34 0 000-6.68zm5.34-.9a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
              </svg>
            </a>
            <a className="sf-soc" href="#" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Decorative full-width wordmark: spans the whole footer (outside the
          container) and is cropped by the footer's bottom edge.
          Centring: the viewBox is fitted to the letters' real ink, not the
          text's advance width. In Space Grotesk Bold at 144 units the ink runs
          from 9.50 to 997.06 (the "I" and "S" have unequal built-in side
          spacing), so the viewBox starts 7 units before the ink and ends 7
          units after it: equal margins, in viewBox units, at every width.
          textLength (the font's own advance width) keeps the fallback font
          the same width while the web font loads, and the fixed viewBox
          reserves the height, so nothing shifts. Baseline 106 in a 90-unit
          box shows about 83% of the letter height. */}
      <svg
        className="sf-word"
        viewBox="2.5 0 1001.55 90"
        width="1001.55"
        height="90"
        aria-hidden="true"
        focusable="false"
      >
        <text x="0" y="106" textLength="1001.7" lengthAdjust="spacingAndGlyphs">
          IAT SOLUTIONS
        </text>
      </svg>
    </footer>
  );
}

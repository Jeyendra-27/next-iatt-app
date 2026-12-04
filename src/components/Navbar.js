import Link from "next/link";
import Image from "next/image";
import NavShell from "@/components/NavShell";

// Server Component: the logo and every menu link render on the server and are
// in the HTML of every page, even while the menu is closed (the closed panel
// is hidden with CSS and `inert`). Only the open/close behaviour lives in the
// small client component <NavShell>.

const MAIN_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "What We Do" },
  { href: "/contact", label: "Contact" },
];

// Dedicated service pages: add more here as we build them.
const SERVICE_PAGES = [
  { href: "/services/crm-hrm-erp", label: "CRM, HRMS & ERP" },
  { href: "/services/mobile-app-development", label: "Mobile App Development" },
  { href: "/services/custom-web-applications", label: "Custom Web Applications" },
  { href: "/services/cms-website-development", label: "CMS & Website Development" },
  { href: "/services/ai-ml-solutions", label: "AI & Machine Learning" },
  { href: "/services/software-testing-qa", label: "Software Testing & QA" },
];

// Our Works pages.
const WORKS_PAGES = [
  { href: "/solutions", label: "Custom Solutions" },
  { href: "/ai-solutions", label: "AI Solutions" },
  { href: "/web-ecommerce", label: "Web & E-commerce" },
];

// --i sets each item's place in the short open stagger (per column).
const item = (i) => ({ "--i": i });

export default function Navbar() {
  const logo = (
    <Link href="/" className="nav-logo" aria-label="IAT Solutions home">
      <Image
        src="/images/iatt-logo.png"
        alt=""
        width={26}
        height={26}
        loading="eager"
      />
      <span aria-hidden="true">IAT Solutions</span>
    </Link>
  );

  const panel = (
    <>
      <div className="nav-groups">
        <ul className="nav-main">
          {MAIN_LINKS.map((l, i) => (
            <li key={l.href} style={item(i)}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>

        <div className="nav-group">
          <p className="nav-group-title" id="nav-h-services" style={item(0)}>
            Our Services
          </p>
          <ul aria-labelledby="nav-h-services">
            {SERVICE_PAGES.map((l, i) => (
              <li key={l.href} style={item(i + 1)}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="nav-group">
          <p className="nav-group-title" id="nav-h-works" style={item(0)}>
            Our Works
          </p>
          <ul aria-labelledby="nav-h-works">
            {WORKS_PAGES.map((l, i) => (
              <li key={l.href} style={item(i + 1)}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="nav-foot" style={item(6)}>
        <Link href="/contact" className="nav-cta">
          Start a project <span className="arr" aria-hidden="true">→</span>
        </Link>
      </div>
    </>
  );

  return <NavShell logo={logo} panel={panel} />;
}

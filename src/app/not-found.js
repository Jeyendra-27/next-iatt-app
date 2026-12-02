import Link from "next/link";
import Footer from "@/components/Footer";
import "./status-pages.css";

// Next.js returns a real 404 status for this page and adds
// <meta name="robots" content="noindex"> automatically.
export const metadata = {
  title: "Page not found",
  description: "The page you're looking for doesn't exist or has moved.",
};

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Our services" },
  { href: "/solutions", label: "Our work" },
  { href: "/contact", label: "Contact us" },
];

export default function NotFound() {
  return (
    <div className="status-page">
      <main id="main" tabIndex={-1} className="sp-wrap">
        <p className="sp-code">Error 404</p>
        <h1>Page not found.</h1>
        <p className="sp-lead">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Try one of
          these instead:
        </p>
        <ul className="sp-links" aria-label="Helpful links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}

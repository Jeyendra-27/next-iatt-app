import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import "./related-services.css";

const SERVICES = ROUTES.filter((r) => r.parent === "/services");

/**
 * "Related services" row for the end of each /services/* page: links to the
 * other service pages (from src/lib/routes.js), plus optional extra links.
 */
export default function RelatedServices({ current, extra = [] }) {
  return (
    <section className="related-services rv" aria-labelledby="related-services-title">
      <h2 className="sec-title" id="related-services-title">
        Related services
      </h2>
      <ul>
        {SERVICES.filter((s) => s.path !== current).map((s) => (
          <li key={s.path}>
            <Link href={s.path} className="rs-link">
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
      {extra.map((x) => (
        <p className="rs-extra" key={x.href}>
          <Link href={x.href}>
            {x.label}
            {"\u00a0"}
            <span aria-hidden="true">→</span>
          </Link>
        </p>
      ))}
    </section>
  );
}

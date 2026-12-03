// Server component: renders structured data. `<` is escaped so page text can
// never close the script tag early.
import { pageGraph } from "@/lib/schema";
import { fullTitle } from "@/lib/seo";

export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** The page's Organization, WebSite, WebPage, BreadcrumbList (and Service) graph. */
export function PageJsonLd({ path, title, description }) {
  return <JsonLd data={pageGraph({ path, title: fullTitle(title), description })} />;
}

import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/seo/JsonLd";

const PAGE = {
  path: "/services/cms-website-development",
  title: { absolute: "Website & CMS Development Company in Chennai | IAT Solutions" },
  description:
    "Website and CMS development company in Chennai. IAT Solutions builds fast, SEO-ready business websites and content-managed platforms your team can update without code.",
};

export const metadata = buildMetadata(PAGE);

export default function CmsWebLayout({ children }) {
  return (
    <>
      <PageJsonLd {...PAGE} />
      {children}
    </>
  );
}
